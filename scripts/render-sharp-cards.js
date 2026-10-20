import sharp from 'sharp';
import fs from 'fs';

async function createSvgCards() {
  // Card 1: dog-autumn-foliage-travel-guide
  const foliageSvg = `
  <svg width="1080" height="720" viewBox="0 0 1080 720" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="bg1" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#1c0f07" />
        <stop offset="40%" stop-color="#3b1b0b" />
        <stop offset="80%" stop-color="#7c2d12" />
        <stop offset="100%" stop-color="#ea580c" />
      </linearGradient>
      <radialGradient id="glow1" cx="80%" cy="20%" r="50%">
        <stop offset="0%" stop-color="#f97316" stop-opacity="0.5" />
        <stop offset="100%" stop-color="#f97316" stop-opacity="0" />
      </radialGradient>
      <radialGradient id="glow2" cx="20%" cy="80%" r="50%">
        <stop offset="0%" stop-color="#fbbf24" stop-opacity="0.3" />
        <stop offset="100%" stop-color="#fbbf24" stop-opacity="0" />
      </radialGradient>
    </defs>

    <rect width="1080" height="720" fill="url(#bg1)" />
    <rect width="1080" height="720" fill="url(#glow1)" />
    <rect width="1080" height="720" fill="url(#glow2)" />

    <!-- Badge -->
    <rect x="70" y="70" width="260" height="42" rx="21" fill="#f59e0b" fill-opacity="0.2" stroke="#fbbf24" stroke-width="1.5" />
    <text x="200" y="97" font-family="'Pretendard', sans-serif" font-size="17" font-weight="800" fill="#fbbf24" text-anchor="middle">🍁 2026 반려견 가을 나들이</text>

    <!-- Title -->
    <text x="70" y="180" font-family="'Pretendard', sans-serif" font-size="46" font-weight="900" fill="#ffffff" letter-spacing="-1">반려견 동반 단풍 여행지 TOP 7</text>
    <text x="70" y="235" font-family="'Pretendard', sans-serif" font-size="22" font-weight="600" fill="#fdba74">국립공원 외 출입 가능 명소 · 견종별 산책 안전 수칙 &amp; 준비물</text>

    <!-- 3 Points Cards -->
    <g transform="translate(70, 310)">
      <!-- Box 1 -->
      <rect x="0" y="0" width="295" height="230" rx="20" fill="#141826" fill-opacity="0.75" stroke="rgba(255,255,255,0.15)" stroke-width="1.5" />
      <text x="25" y="55" font-family="'Pretendard', sans-serif" font-size="34">🐶</text>
      <text x="25" y="115" font-family="'Pretendard', sans-serif" font-size="21" font-weight="800" fill="#fbbf24">남이섬 &amp; 서울숲</text>
      <text x="25" y="155" font-family="'Pretendard', sans-serif" font-size="16" fill="#cbd5e1">목줄 2m 이내 준수</text>
      <text x="25" y="185" font-family="'Pretendard', sans-serif" font-size="16" fill="#cbd5e1">배변봉투 필수 지참</text>

      <!-- Box 2 -->
      <rect x="322" y="0" width="295" height="230" rx="20" fill="#141826" fill-opacity="0.75" stroke="rgba(255,255,255,0.15)" stroke-width="1.5" />
      <text x="347" y="55" font-family="'Pretendard', sans-serif" font-size="34">🌲</text>
      <text x="347" y="115" font-family="'Pretendard', sans-serif" font-size="21" font-weight="800" fill="#fbbf24">낙엽 진드기 주의</text>
      <text x="347" y="155" font-family="'Pretendard', sans-serif" font-size="16" fill="#cbd5e1">SFTS 감염 예방</text>
      <text x="347" y="185" font-family="'Pretendard', sans-serif" font-size="16" fill="#cbd5e1">외부 기생충제 도포</text>

      <!-- Box 3 -->
      <rect x="645" y="0" width="295" height="230" rx="20" fill="#141826" fill-opacity="0.75" stroke="rgba(255,255,255,0.15)" stroke-width="1.5" />
      <text x="670" y="55" font-family="'Pretendard', sans-serif" font-size="34">👟</text>
      <text x="670" y="115" font-family="'Pretendard', sans-serif" font-size="21" font-weight="800" fill="#fbbf24">발바닥 케어</text>
      <text x="670" y="155" font-family="'Pretendard', sans-serif" font-size="16" fill="#cbd5e1">마른 나뭇가지 주의</text>
      <text x="670" y="185" font-family="'Pretendard', sans-serif" font-size="16" fill="#cbd5e1">은행 열매 밟기 방지</text>
    </g>

    <!-- Footer -->
    <line x1="70" y1="620" x2="1010" y2="620" stroke="rgba(255,255,255,0.12)" stroke-width="1" />
    <text x="70" y="660" font-family="'Pretendard', sans-serif" font-size="16" font-weight="600" fill="#94a3b8">펫피디아 (pet.tipspedia.kr) · 가을 여행 백과</text>
    <text x="1010" y="660" font-family="'Pretendard', sans-serif" font-size="16" font-weight="600" fill="#94a3b8" text-anchor="end">수의학 &amp; 행동학 공식 검증</text>
  </svg>
  `;

  // Card 2: dog-fall-health-dangers
  const healthSvg = `
  <svg width="1080" height="720" viewBox="0 0 1080 720" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="bg2" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#0a192f" />
        <stop offset="40%" stop-color="#0e2a47" />
        <stop offset="80%" stop-color="#1e3a5f" />
        <stop offset="100%" stop-color="#0284c7" />
      </linearGradient>
      <radialGradient id="glow3" cx="80%" cy="20%" r="50%">
        <stop offset="0%" stop-color="#38bdf8" stop-opacity="0.45" />
        <stop offset="100%" stop-color="#38bdf8" stop-opacity="0" />
      </radialGradient>
      <radialGradient id="glow4" cx="20%" cy="80%" r="50%">
        <stop offset="0%" stop-color="#818cf8" stop-opacity="0.3" />
        <stop offset="100%" stop-color="#818cf8" stop-opacity="0" />
      </radialGradient>
    </defs>

    <rect width="1080" height="720" fill="url(#bg2)" />
    <rect width="1080" height="720" fill="url(#glow3)" />
    <rect width="1080" height="720" fill="url(#glow4)" />

    <!-- Badge -->
    <rect x="70" y="70" width="260" height="42" rx="21" fill="#0284c7" fill-opacity="0.25" stroke="#38bdf8" stroke-width="1.5" />
    <text x="200" y="97" font-family="'Pretendard', sans-serif" font-size="17" font-weight="800" fill="#38bdf8" text-anchor="middle">🏥 가을 환절기 수의학 경고</text>

    <!-- Title -->
    <text x="70" y="180" font-family="'Pretendard', sans-serif" font-size="46" font-weight="900" fill="#ffffff" letter-spacing="-1">환절기 반려견 3대 건강 복병</text>
    <text x="70" y="235" font-family="'Pretendard', sans-serif" font-size="22" font-weight="600" fill="#bae6fd">일교차 면역력 저하 · 피부 건조증 · 가을철 호흡기 바이러스 주의</text>

    <!-- 3 Points Cards -->
    <g transform="translate(70, 310)">
      <!-- Box 1 -->
      <rect x="0" y="0" width="295" height="230" rx="20" fill="#0f172a" fill-opacity="0.75" stroke="rgba(255,255,255,0.15)" stroke-width="1.5" />
      <text x="25" y="55" font-family="'Pretendard', sans-serif" font-size="34">🌡️</text>
      <text x="25" y="115" font-family="'Pretendard', sans-serif" font-size="21" font-weight="800" fill="#38bdf8">급격한 일교차</text>
      <text x="25" y="155" font-family="'Pretendard', sans-serif" font-size="16" fill="#cbd5e1">체온 조절 능력 저하</text>
      <text x="25" y="185" font-family="'Pretendard', sans-serif" font-size="16" fill="#cbd5e1">산책 시 보온 옷 착용</text>

      <!-- Box 2 -->
      <rect x="322" y="0" width="295" height="230" rx="20" fill="#0f172a" fill-opacity="0.75" stroke="rgba(255,255,255,0.15)" stroke-width="1.5" />
      <text x="347" y="55" font-family="'Pretendard', sans-serif" font-size="34">💧</text>
      <text x="347" y="115" font-family="'Pretendard', sans-serif" font-size="21" font-weight="800" fill="#38bdf8">피부 건조증</text>
      <text x="347" y="155" font-family="'Pretendard', sans-serif" font-size="16" fill="#cbd5e1">실내 습도 50~60%</text>
      <text x="347" y="185" font-family="'Pretendard', sans-serif" font-size="16" fill="#cbd5e1">보습제 및 빗질 관리</text>

      <!-- Box 3 -->
      <rect x="645" y="0" width="295" height="230" rx="20" fill="#0f172a" fill-opacity="0.75" stroke="rgba(255,255,255,0.15)" stroke-width="1.5" />
      <text x="670" y="55" font-family="'Pretendard', sans-serif" font-size="34">💉</text>
      <text x="670" y="115" font-family="'Pretendard', sans-serif" font-size="21" font-weight="800" fill="#38bdf8">호흡기 감염병</text>
      <text x="670" y="155" font-family="'Pretendard', sans-serif" font-size="16" fill="#cbd5e1">켄넬코프 예방 접종</text>
      <text x="670" y="185" font-family="'Pretendard', sans-serif" font-size="16" fill="#cbd5e1">기침 신호 즉시 진료</text>
    </g>

    <!-- Footer -->
    <line x1="70" y1="620" x2="1010" y2="620" stroke="rgba(255,255,255,0.12)" stroke-width="1" />
    <text x="70" y="660" font-family="'Pretendard', sans-serif" font-size="16" font-weight="600" fill="#94a3b8">펫피디아 (pet.tipspedia.kr) · 수의학 케어 가이드</text>
    <text x="1010" y="660" font-family="'Pretendard', sans-serif" font-size="16" font-weight="600" fill="#94a3b8" text-anchor="end">대한수의사회 기준 검증</text>
  </svg>
  `;

  // Render to WebP using sharp
  const foliageWebp = await sharp(Buffer.from(foliageSvg)).webp({ quality: 90 }).toBuffer();
  fs.writeFileSync('C:/Window_DEV/github/pet-tipspedia/public/images/posts/dog-autumn-foliage-travel-guide.webp', foliageWebp);
  fs.writeFileSync('C:/Window_DEV/github/pet-tipspedia/public/images/thumbs/dog-autumn-foliage-travel-guide.webp', foliageWebp);
  console.log('Successfully generated dog-autumn-foliage-travel-guide.webp');

  const healthWebp = await sharp(Buffer.from(healthSvg)).webp({ quality: 90 }).toBuffer();
  fs.writeFileSync('C:/Window_DEV/github/pet-tipspedia/public/images/posts/dog-fall-health-dangers.webp', healthWebp);
  fs.writeFileSync('C:/Window_DEV/github/pet-tipspedia/public/images/thumbs/dog-fall-health-dangers.webp', healthWebp);
  console.log('Successfully generated dog-fall-health-dangers.webp');
}

createSvgCards();

