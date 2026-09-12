export type Species = 'dog' | 'cat';

export type SizeCategory = '소형' | '중형' | '중대형' | '대형';
export type CoatType = '단모' | '중모' | '장모' | '이중모' | '무모';

export interface TraitScores {
  friendliness: number; // 친화력 (1-5)
  energy: number;       // 활동량/에너지 (1-5)
  shedding: number;     // 털 빠짐 (1-5, 1: 적음, 5: 많음)
  vocalization: number; // 짖음/울음 (1-5)
  trainability: number; // 훈련/학습 난이도 (1-5, 높을수록 수월)
  careDifficulty: number; // 케어 난이도 (1-5, 높을수록 까다로움)
}

export interface PlayRecommendation {
  title: string;
  recommendedTime: string; // e.g., "하루 30~45분 (2~3회 분할)"
  bestGames: string[];     // e.g., ["터그놀이", "노즈워크 매트", "어질리티"]
  recommendedToys: string[]; // e.g., ["로프 터그", "스너플매트", "KONG 장난감"]
  cautionRules: string[];  // e.g., ["디스크 위험으로 높은 곳 점프 금지", "과흥분 시 타임아웃"]
  description: string;
}

export interface Breed {
  id: string;
  nameKo: string;
  nameEn: string;
  species: Species;
  origin: string;
  size: SizeCategory;
  coatType: CoatType;
  averageWeight: string; // e.g. "3 ~ 4 kg"
  lifespan: string;      // e.g. "12 ~ 15 년"
  tagline: string;       // e.g. "인형 같은 외모와 넘치는 애교의 국민 반려견"
  summary: string;
  imageUrl: string;
  traits: TraitScores;
  keyFeatures: string[];
  play: PlayRecommendation;
  healthConcerns: string[];
  beginnerFriendly: boolean;
  apartmentFriendly: boolean;
  curatorTip: string;
}

export interface PlayGuideItem {
  id: string;
  title: string;
  targetSpecies: Species | 'both';
  difficulty: '초급' | '중급' | '고급';
  duration: string;
  icon: string;
  shortDesc: string;
  whyImportant: string;
  stepByStep: string[];
  goldenRules: string[];
  dangerWarnings: string[];
  recommendedToys: string[];
  /** 보호자가 실제로 가장 많이 틀리는 지점과 교정법. */
  commonMistakes?: { mistake: string; fix: string }[];
  /** 제대로 되고 있다는 신호. 효과를 눈으로 확인할 기준이 없으면 며칠 만에 그만두게 된다. */
  signsItsWorking?: string[];
  /** 나이와 체급에 따라 바꿔야 하는 부분. */
  ageAdaptation?: { stage: string; guidance: string }[];
}

export interface ToyItem {
  id: string;
  name: string;
  category: string;
  material: string;
  safetyRating: string;
  whyFit: string;
  howToPlay: string;
  searchKeyword: string;
}

export interface SupplementItem {
  id: string;
  name: string;
  category: 'probiotics' | 'joint' | 'skin' | 'eye' | 'immune' | 'heart' | 'general';
  categoryKo: string;
  targetEffect: string;
  keyIngredients: string[];
  recommendReason: string;
  intakeTip: string;
  searchKeyword: string;
}

/**
 * 쿠팡 파트너스 API로 실제 조회한 상품 하나.
 * searchKeyword를 키로 SUPPLEMENT_PRODUCTS(src/data/supplementProducts.ts)에서 찾는다 —
 * 수기로 관리하는 SupplementItem 콘텐츠와 자동 갱신되는 상품 정보를 분리해 둔다.
 */
export interface SupplementProduct {
  id: string;
  name: string;
  price: number | null;
  priceFormatted: string;
  imageUrl: string | null;
  /** 쿠팡 파트너스 딥링크 — 이미 제휴 추적 파라미터가 포함돼 있다. */
  url: string;
  isRocket: boolean;
  isFreeShipping: boolean;
  fetchedAt: string;
}

export interface VulnerablePart {
  part: 'skin' | 'eyes' | 'gut' | 'joints' | 'organs';
  title: string;
  iconName: string;
  riskLevel: '주의' | '경고' | '고위험';
  description: string;
}

export interface DiseaseInfo {
  name: string;
  category: 'skin' | 'eyes' | 'gut' | 'joints' | 'organs';
  whyVulnerable: string; // 어떤 이유로 잘 걸리는지
  earlySigns: string[];  // 조기 위험 증상
  solutions: string[];   // 구체적 케어 솔루션
}

export interface BreedHealthProfile {
  breedId: string;
  breedNameKo: string;
  vulnerableParts: VulnerablePart[];
  majorDiseases: DiseaseInfo[];
  homeCareRoutine: string[];
  recommendedSupplements: SupplementItem[];
  toys: ToyItem[];
}

export interface BlogPostSection {
  heading: string;
  paragraphs?: string[];
  list?: string[];
}

export interface BlogPostSource {
  label: string;
  href: string;
}

export interface BlogPost {
  id: string; // URL slug — /blog/{id}
  title: string;
  category: string;
  /** 검색 노출을 노리는 대표 키워드. 카드·본문 상단에 태그로 노출된다. */
  keyword: string;
  publishedAt: string; // YYYY-MM-DD
  excerpt: string;
  readingMinutes: number;
  /** 내부링크로 걸 관련 견종 id (breedsData 기준). */
  relatedBreedIds?: string[];
  /** 내부링크로 걸 관련 다른 블로그 글 id. */
  relatedPostIds?: string[];
  sections: BlogPostSection[];
  sources: BlogPostSource[];
}
