#!/usr/bin/env node
/**
 * fetch-supplement-products.mjs — 영양제 실제 쿠팡 상품(사진·가격·구매링크) 조회
 *
 * MASTER_SUPPLEMENTS(6종 공통 영양제, breedHealthAndToysData.ts)의 searchKeyword마다
 * 쿠팡 파트너스 Open API로 대표 상품 1건을 찾아 src/data/supplementProducts.ts에 씁니다.
 * 쿠팡 API 연동 자체는 adbles-agents(_agents)의 coupang-client.mjs를 그대로 가져다 쓴다 —
 * 서명 로직을 이 저장소에 다시 만들지 않는다. 이미 이 저장소 CI에서 검증된 코드다.
 *
 * 실행: npx tsx scripts/fetch-supplement-products.mjs   (.ts 데이터 파일을 import하므로 tsx 필요)
 * 필요: COUPANG_ACCESS_KEY, COUPANG_SECRET_KEY (env)
 *       AGENTS_DIR (기본 ./_agents) 에 adbles-agents가 체크아웃돼 있어야 한다.
 *
 * 키워드 하나가 검색 결과 없음/실패여도 나머지는 계속 진행한다 — 화면은 그 키만
 * 기존 검색 링크로 자연스럽게 폴백하지, 전체가 깨지지 않는다. 이번 회차에 실패한
 * 키워드는 이전에 받아둔 상품 정보를 그대로 남긴다 — 일시적 API 오류로 멀쩡히 떠
 * 있던 사진이 사라지면 안 되기 때문이다.
 */
import { writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const AGENTS_DIR = process.env.AGENTS_DIR || join(ROOT, '_agents');
const OUT_FILE = join(ROOT, 'src', 'data', 'supplementProducts.ts');

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function writeOutput(results) {
  const body = `import { SupplementProduct } from '../types';

/**
 * 자동 생성 파일 — 손으로 고치지 마세요.
 * npx tsx scripts/fetch-supplement-products.mjs (agents-shopping 워크플로가 돌린다)가
 * MASTER_SUPPLEMENTS(breedHealthAndToysData.ts)의 searchKeyword마다 쿠팡 파트너스 API를
 * 조회해 이 파일을 다시 씁니다. 아직 한 번도 못 돌았거나 특정 키워드가 검색 결과 없음이면
 * 그 키만 비어 있고, 화면은 기존 검색 링크로 자연스럽게 대체됩니다 — 빌드가 깨지지 않습니다.
 *
 * 마지막 갱신: ${new Date().toISOString()}
 * key: SupplementItem.searchKeyword
 */
export const SUPPLEMENT_PRODUCTS: Record<string, SupplementProduct> = ${JSON.stringify(results, null, 2)};
`;
  writeFileSync(OUT_FILE, body, 'utf8');
}

async function main() {
  if (!process.env.COUPANG_ACCESS_KEY || !process.env.COUPANG_SECRET_KEY) {
    console.error('COUPANG_ACCESS_KEY / COUPANG_SECRET_KEY 가 없습니다 — 건너뜁니다.');
    process.exit(0);
  }

  const coupangClientPath = join(AGENTS_DIR, 'agents', 'linkmgr', 'scripts', 'coupang-client.mjs');
  let searchCoupang;
  try {
    ({ searchCoupang } = await import(`file://${coupangClientPath}`));
  } catch (e) {
    console.error(`쿠팡 클라이언트를 못 찾았습니다: ${coupangClientPath}`);
    console.error('AGENTS_DIR에 adbles-agents가 체크아웃돼 있는지 확인하세요.');
    console.error(e.message);
    process.exit(1);
  }

  const { MASTER_SUPPLEMENTS } = await import(`file://${join(ROOT, 'src', 'data', 'breedHealthAndToysData.ts')}`);
  const keywords = [...new Set(Object.values(MASTER_SUPPLEMENTS).map((s) => s.searchKeyword))];

  // 이전 결과를 베이스로 깐다 — 이번에 실패한 키워드는 이전 값을 그대로 유지한다.
  let results = {};
  try {
    ({ SUPPLEMENT_PRODUCTS: results } = await import(`file://${OUT_FILE}?t=${Date.now()}`));
    results = { ...results };
  } catch {
    // 첫 실행이거나 파일이 비정상 — 빈 상태로 시작
  }

  console.log(`영양제 키워드 ${keywords.length}건 조회 시작\n`);

  let ok = 0;
  let fail = 0;

  for (const keyword of keywords) {
    try {
      const { products, fromCache } = await searchCoupang(keyword, { limit: 1, subId: 'petpedia-supplement' });
      const top = products[0];
      if (!top) {
        console.log(`  ⚠ "${keyword}" — 검색 결과 없음 (이전 값 유지)`);
        fail++;
        continue;
      }
      results[keyword] = {
        id: top.id,
        name: top.name,
        price: top.price,
        priceFormatted: top.priceFormatted,
        imageUrl: top.imageUrl,
        url: top.url,
        isRocket: top.isRocket,
        isFreeShipping: top.isFreeShipping,
        fetchedAt: new Date().toISOString(),
      };
      console.log(`  ✓ "${keyword}" → ${top.name} (${top.priceFormatted}${fromCache ? ', 캐시' : ''})`);
      ok++;
    } catch (e) {
      console.log(`  ✖ "${keyword}" — ${e.message} (이전 값 유지)`);
      fail++;
    }
    await sleep(400);
  }

  writeOutput(results);
  console.log(`\n성공 ${ok}건 · 실패 ${fail}건 · 최종 ${Object.keys(results).length}건 → ${OUT_FILE}`);
}

main().catch((e) => {
  console.error('예상치 못한 오류:', e);
  process.exit(1);
});
