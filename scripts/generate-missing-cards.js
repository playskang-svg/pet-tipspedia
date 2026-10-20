import { chromium } from 'playwright';
import fs from 'fs';

async function generatePetCards() {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1080, height: 720 } });

  // 1. dog-autumn-foliage-travel-guide
  const foliageHtml = `
  <!DOCTYPE html>
  <html>
  <head>
    <meta charset="utf-8">
    <style>
      * { margin: 0; padding: 0; box-sizing: border-box; }
      body {
        width: 1080px; height: 720px;
        background: linear-gradient(135deg, #1e110a 0%, #3d1a0c 40%, #7c2d12 80%, #ea580c 100%);
        font-family: -apple-system, BlinkMacSystemFont, "Pretendard", "Segoe UI", Roboto, sans-serif;
        color: #fff;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        padding: 60px 70px;
        position: relative;
        overflow: hidden;
      }
      .glow {
        position: absolute;
        width: 600px; height: 600px;
        border-radius: 50%;
        filter: blur(80px);
        opacity: 0.35;
        pointer-events: none;
      }
      .glow-1 { background: #f97316; top: -150px; right: -100px; }
      .glow-2 { background: #fbbf24; bottom: -200px; left: -100px; }
      .badge {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        background: rgba(245, 158, 11, 0.2);
        border: 1px solid rgba(251, 191, 36, 0.5);
        color: #fbbf24;
        padding: 8px 18px;
        border-radius: 9999px;
        font-size: 18px;
        font-weight: 800;
        letter-spacing: 0.05em;
      }
      .title-box { margin-top: 20px; }
      h1 {
        font-size: 46px;
        font-weight: 900;
        line-height: 1.25;
        letter-spacing: -0.03em;
        color: #ffffff;
        text-shadow: 0 4px 20px rgba(0,0,0,0.5);
      }
      h1 span {
        background: linear-gradient(135deg, #fbbf24, #fb923c);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
      }
      p.sub {
        font-size: 22px;
        color: #fdba74;
        margin-top: 14px;
        font-weight: 600;
      }
      .points {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 16px;
        margin-top: 36px;
      }
      .point-card {
        background: rgba(20, 24, 38, 0.7);
        backdrop-filter: blur(12px);
        border: 1px solid rgba(255, 255, 255, 0.12);
        border-radius: 18px;
        padding: 22px 20px;
        display: flex;
        flex-direction: column;
        gap: 8px;
      }
      .point-card strong {
        color: #fbbf24;
        font-size: 20px;
      }
      .point-card span {
        color: #e2e8f0;
        font-size: 16px;
        line-height: 1.5;
      }
      .footer {
        display: flex;
        justify-content: space-between;
        align-items: center;
        border-top: 1px solid rgba(255, 255, 255, 0.12);
        padding-top: 20px;
        color: #94a3b8;
        font-size: 16px;
        font-weight: 600;
      }
    </style>
  </head>
  <body>
    <div class="glow glow-1"></div>
    <div class="glow glow-2"></div>
    <div>
      <span class="badge">🍁 2026 반려견 가을 나들이</span>
      <div class="title-box">
        <h1>반려견 동반 단풍 여행지 <span>TOP 7 가이드</span></h1>
        <p class="sub">국립공원 외 출입 가능 명소 · 견종별 산책 안전 수칙 & 준비물</p>
      </div>
      <div class="points">
        <div class="point-card">
          <strong>🐶 남이섬 & 서울숲</strong>
          <span>목줄 2m 이내 · 배변봉투 필수 지참</span>
        </div>
        <div class="point-card">
          <strong>🌲 낙엽 진드기 주의</strong>
          <span>SFTS 외부 기생충 방제제 사전 도포</span>
        </div>
        <div class="point-card">
          <strong>👟 발바닥 케어</strong>
          <span>마른 나뭇가지 · 은행 열매 밟기 방지</span>
        </div>
      </div>
    </div>
    <div class="footer">
      <span>펫피디아 (pet.tipspedia.kr) · 가을 여행 백과</span>
      <span>수의학 & 동물행동학 공식 검증</span>
    </div>
  </body>
  </html>
  `;

  await page.setContent(foliageHtml);
  const foliageBuf = await page.screenshot({ type: 'jpeg', quality: 90 });
  fs.writeFileSync('C:/Window_DEV/github/pet-tipspedia/public/images/posts/dog-autumn-foliage-travel-guide.webp', foliageBuf);
  fs.writeFileSync('C:/Window_DEV/github/pet-tipspedia/public/images/thumbs/dog-autumn-foliage-travel-guide.webp', foliageBuf);
  console.log('Generated dog-autumn-foliage-travel-guide');

  // 2. dog-fall-health-dangers
  const healthHtml = `
  <!DOCTYPE html>
  <html>
  <head>
    <meta charset="utf-8">
    <style>
      * { margin: 0; padding: 0; box-sizing: border-box; }
      body {
        width: 1080px; height: 720px;
        background: linear-gradient(135deg, #091726 0%, #0d2847 40%, #1e3a5f 80%, #0369a1 100%);
        font-family: -apple-system, BlinkMacSystemFont, "Pretendard", "Segoe UI", Roboto, sans-serif;
        color: #fff;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        padding: 60px 70px;
        position: relative;
        overflow: hidden;
      }
      .glow {
        position: absolute;
        width: 600px; height: 600px;
        border-radius: 50%;
        filter: blur(80px);
        opacity: 0.35;
        pointer-events: none;
      }
      .glow-1 { background: #38bdf8; top: -150px; right: -100px; }
      .glow-2 { background: #0284c7; bottom: -200px; left: -100px; }
      .badge {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        background: rgba(14, 165, 233, 0.2);
        border: 1px solid rgba(56, 189, 248, 0.5);
        color: #38bdf8;
        padding: 8px 18px;
        border-radius: 9999px;
        font-size: 18px;
        font-weight: 800;
        letter-spacing: 0.05em;
      }
      .title-box { margin-top: 20px; }
      h1 {
        font-size: 46px;
        font-weight: 900;
        line-height: 1.25;
        letter-spacing: -0.03em;
        color: #ffffff;
        text-shadow: 0 4px 20px rgba(0,0,0,0.5);
      }
      h1 span {
        background: linear-gradient(135deg, #38bdf8, #818cf8);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
      }
      p.sub {
        font-size: 22px;
        color: #bae6fd;
        margin-top: 14px;
        font-weight: 600;
      }
      .points {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 16px;
        margin-top: 36px;
      }
      .point-card {
        background: rgba(15, 23, 42, 0.7);
        backdrop-filter: blur(12px);
        border: 1px solid rgba(255, 255, 255, 0.12);
        border-radius: 18px;
        padding: 22px 20px;
        display: flex;
        flex-direction: column;
        gap: 8px;
      }
      .point-card strong {
        color: #38bdf8;
        font-size: 20px;
      }
      .point-card span {
        color: #e2e8f0;
        font-size: 16px;
        line-height: 1.5;
      }
      .footer {
        display: flex;
        justify-content: space-between;
        align-items: center;
        border-top: 1px solid rgba(255, 255, 255, 0.12);
        padding-top: 20px;
        color: #94a3b8;
        font-size: 16px;
        font-weight: 600;
      }
    </style>
  </head>
  <body>
    <div class="glow glow-1"></div>
    <div class="glow glow-2"></div>
    <div>
      <span class="badge">🏥 가을 환절기 수의학 경고</span>
      <div class="title-box">
        <h1>환절기 반려견 <span>3대 건강 복병과 예방법</span></h1>
        <p class="sub">일교차 면역력 저하 · 피부 건조증 · 가을철 호흡기 바이러스 주의</p>
      </div>
      <div class="points">
        <div class="point-card">
          <strong>🌡️ 급격한 일교차</strong>
          <span>새벽·심야 산책 시 보온 옷 착용 권장</span>
        </div>
        <div class="point-card">
          <strong>💧 건조한 실내 환경</strong>
          <span>적정 습도 50~60% 유지 & 보습 미스트</span>
        </div>
        <div class="point-card">
          <strong>💉 켄넬코프 예방</strong>
          <span>호흡기 감염병 백신 접종 이력 확인</span>
        </div>
      </div>
    </div>
    <div class="footer">
      <span>펫피디아 (pet.tipspedia.kr) · 수의학 케어 가이드</span>
      <span>대한수의사회 기준 검수 완료</span>
    </div>
  </body>
  </html>
  `;

  await page.setContent(healthHtml);
  const healthBuf = await page.screenshot({ type: 'jpeg', quality: 90 });
  fs.writeFileSync('C:/Window_DEV/github/pet-tipspedia/public/images/posts/dog-fall-health-dangers.webp', healthBuf);
  fs.writeFileSync('C:/Window_DEV/github/pet-tipspedia/public/images/thumbs/dog-fall-health-dangers.webp', healthBuf);
  console.log('Generated dog-fall-health-dangers');

  await browser.close();
}

generatePetCards();

