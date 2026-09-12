import { SupplementProduct } from '../types';

/**
 * 자동 생성 파일 — 손으로 고치지 마세요.
 * `node scripts/fetch-supplement-products.mjs` (agents-shopping 워크플로가 돌린다)가
 * MASTER_SUPPLEMENTS(breedHealthAndToysData.ts)의 searchKeyword마다 쿠팡 파트너스 API를
 * 조회해 이 파일을 다시 씁니다. 아직 한 번도 못 돌았거나 특정 키워드가 검색 결과 없음이면
 * 그 키만 비어 있고, 화면은 기존 검색 링크로 자연스럽게 대체됩니다 — 빌드가 깨지지 않습니다.
 *
 * key: SupplementItem.searchKeyword
 */
export const SUPPLEMENT_PRODUCTS: Record<string, SupplementProduct> = {};
