import { BreedHealthProfile } from '../types';
import { MASTER_SUPPLEMENTS } from './breedHealthAndToysData';

/**
 * 건강 프로필 추가분 — 강아지.
 * 품종마다 실제로 다른 골격·호흡기·피부 구조에서 오는 문제만 적는다.
 * 어느 품종에나 해당하는 일반론을 복사해 두면 페이지가 서로 똑같아진다.
 */
export const DOG_HEALTH_PROFILES: Record<string, BreedHealthProfile> = {
  'dog-corgi': {
    breedId: 'dog-corgi',
    breedNameKo: '웰시 코기',
    vulnerableParts: [
      {
        part: 'joints',
        title: '허리 디스크(추간판) & 척추',
        iconName: 'Activity',
        riskLevel: '고위험',
        description:
          '연골이형성 품종이라 다리가 짧고 몸통이 깁니다. 척추가 지렛대처럼 버텨야 해서 추간판이 또래 견종보다 이르게 굳고 터집니다.',
      },
      {
        part: 'joints',
        title: '고관절 & 뒷다리 근력',
        iconName: 'Activity',
        riskLevel: '경고',
        description:
          '목축견 출신이라 근육량이 많지만 관절 각도가 특이해 고관절 이형성이 나타나기 쉽습니다. 뒷다리 근력이 빠지면 허리 부담이 곧장 커집니다.',
      },
      {
        part: 'organs',
        title: '체중 & 대사',
        iconName: 'Heart',
        riskLevel: '고위험',
        description:
          '식탐이 매우 강하고 포만감을 잘 못 느낍니다. 1kg만 늘어도 짧은 다리와 긴 허리에 실리는 하중이 눈에 띄게 커집니다.',
      },
      {
        part: 'skin',
        title: '이중모 & 피부',
        iconName: 'Sparkles',
        riskLevel: '경고',
        description:
          '속털이 빽빽한 이중모라 환절기에 털이 뭉텅이로 빠집니다. 죽은 속털이 깔린 채 습기가 차면 피부에 열이 오르고 습진이 생깁니다.',
      },
      {
        part: 'gut',
        title: '소화기 & 식탐',
        iconName: 'Utensils',
        riskLevel: '주의',
        description: '급하게 삼키는 습관 때문에 구토와 트림이 잦고, 대형견처럼 위염전 위험도 완전히 배제하기 어렵습니다.',
      },
    ],
    majorDiseases: [
      {
        name: '추간판 질환 (IVDD)',
        category: 'joints',
        whyVulnerable:
          '연골이형성 유전자를 가진 품종이라 추간판 수핵이 어린 나이부터 석회처럼 굳습니다. 굳은 수핵은 충격을 흡수하지 못하고 척수 쪽으로 튀어나옵니다.',
        earlySigns: [
          '안아 올릴 때 "깽" 하고 비명을 지름',
          '계단이나 소파에 올라가려다 멈칫하고 포기함',
          '등을 활처럼 굽히고 고개를 숙인 자세로 서 있음',
          '뒷다리를 끌거나 발등이 접힌 채로 디딤',
        ],
        solutions: [
          '소파·침대에 반려동물용 경사로를 두고 점프를 아예 차단합니다',
          '두 발로 서서 안아달라고 조르는 행동을 습관으로 굳히지 않습니다',
          '하네스를 쓰고 목줄로 목을 당기지 않습니다',
          '뒷다리 끌림이 보이면 24시간 안에 병원에 갑니다. IVDD는 시간이 예후를 좌우합니다',
        ],
      },
      {
        name: '퇴행성 척수병증 (DM)',
        category: 'joints',
        whyVulnerable:
          '웰시 코기에서 비교적 흔하게 보고되는 SOD1 유전자 변이와 관련된 진행성 신경 질환입니다. 통증 없이 뒷다리 마비가 서서히 진행됩니다.',
        earlySigns: [
          '아프지 않은데 뒷발등을 바닥에 끌며 걸음',
          '발톱 바깥쪽만 유독 빨리 닳음',
          '뒷다리가 자꾸 미끄러지듯 벌어짐',
        ],
        solutions: [
          '통증이 없다는 이유로 넘기지 말고 신경 검사를 받습니다',
          '수영이나 수중 러닝머신처럼 관절 부담이 적은 운동으로 근육을 오래 붙잡습니다',
          '미끄럼 방지 매트로 넘어지는 2차 부상을 막습니다',
          '유전자 검사로 보인자 여부를 확인하면 관리 계획을 미리 세울 수 있습니다',
        ],
      },
      {
        name: '비만 및 대사 질환',
        category: 'organs',
        whyVulnerable:
          '식욕 조절과 관련된 품종 특성에 더해, 짧은 다리 탓에 같은 산책 시간에도 실제 소모 열량이 큰 개보다 적습니다.',
        earlySigns: [
          '위에서 봤을 때 허리 잘록한 선이 사라짐',
          '갈비뼈를 만지려면 눌러야 함',
          '산책 중 자주 주저앉고 헐떡임이 길어짐',
        ],
        solutions: [
          '눈대중 급여를 그만두고 계량컵이나 저울로 정량을 잽니다',
          '간식은 하루 총 열량의 10%를 넘기지 않습니다',
          '노즈워크로 사료를 나눠 먹이면 같은 양으로도 포만감과 활동량이 함께 올라갑니다',
          '월 1회 같은 조건에서 체중을 재고 기록합니다',
        ],
      },
    ],
    homeCareRoutine: [
      '매일: 거실과 복도 동선에 미끄럼 방지 매트가 들려 있지 않은지 확인',
      '매일: 사료를 저울로 계량해 급여하고 간식량을 따로 기록',
      '주 2~3회: 언더코트 빗으로 죽은 속털 제거 (환절기에는 매일)',
      '월 1회: 체중 측정과 허리 라인 사진 기록으로 변화 추적',
    ],
    recommendedSupplements: [
      MASTER_SUPPLEMENTS.joint_mush,
      MASTER_SUPPLEMENTS.skin_omega3,
      MASTER_SUPPLEMENTS.probiotics_gut,
    ],
    toys: [
      {
        id: 'toy-corgi-1',
        name: '저속 급여 슬로우 피딩 노즈워크 매트',
        category: '노즈워크/식이',
        material: '세탁 가능한 폴리에스터 펠트',
        safetyRating: '삼킴 위험 낮음',
        whyFit: '식탐이 강한 코기에게 같은 사료로 더 긴 만족감을 주고, 급하게 삼켜 생기는 구토를 줄입니다.',
        howToPlay: '한 끼 사료의 절반을 매트에 뿌려 코로 찾아 먹게 합니다. 다 먹는 데 10분 이상 걸리는 것이 목표입니다.',
        searchKeyword: '강아지 노즈워크 매트 슬로우 피딩',
      },
      {
        id: 'toy-corgi-2',
        name: '바닥형 미끄럼 방지 터그 로프',
        category: '터그/교감',
        material: '면 혼방 로프',
        safetyRating: '척추 부담 낮음',
        whyFit: '허리를 세우지 않고 바닥에서 낮게 당길 수 있어 추간판에 실리는 수직 하중을 피할 수 있습니다.',
        howToPlay: '로프를 바닥에 붙인 채 좌우로만 움직입니다. 위로 들어 올려 뛰게 하는 동작은 하지 않습니다.',
        searchKeyword: '강아지 터그 로프 장난감',
      },
    ],
  },

  'dog-shiba': {
    breedId: 'dog-shiba',
    breedNameKo: '시바견',
    vulnerableParts: [
      {
        part: 'skin',
        title: '피부 알레르기 & 아토피',
        iconName: 'Sparkles',
        riskLevel: '고위험',
        description:
          '시바견에서 가장 흔한 만성 문제입니다. 발가락 사이, 겨드랑이, 사타구니처럼 털이 얇은 곳부터 붉어지고 핥기 시작합니다.',
      },
      {
        part: 'joints',
        title: '슬개골 & 무릎',
        iconName: 'Activity',
        riskLevel: '경고',
        description: '중형견치고 다리가 가늘어 슬개골 탈구가 나타납니다. 마룻바닥 생활과 반복 점프가 진행을 앞당깁니다.',
      },
      {
        part: 'eyes',
        title: '녹내장 & 안구',
        iconName: 'Eye',
        riskLevel: '경고',
        description:
          '일본 견종에서 원발성 녹내장 보고가 있습니다. 안압이 오르면 통증이 심하고 며칠 안에 시력을 잃을 수 있습니다.',
      },
      {
        part: 'organs',
        title: '갑상선 기능',
        iconName: 'Heart',
        riskLevel: '주의',
        description:
          '중년 이후 갑상선 기능 저하가 나타나면 살이 찌고 털이 푸석해집니다. 게을러진 것으로 오해해 넘기기 쉽습니다.',
      },
      {
        part: 'gut',
        title: '식이 알레르기 & 장',
        iconName: 'Utensils',
        riskLevel: '주의',
        description: '단백질원에 반응해 무른 변과 가려움이 함께 오는 경우가 많아, 피부 문제와 장 문제를 같이 봐야 합니다.',
      },
    ],
    majorDiseases: [
      {
        name: '아토피성 피부염',
        category: 'skin',
        whyVulnerable:
          '피부 장벽을 이루는 세라마이드가 유전적으로 부족해 집먼지진드기·꽃가루 같은 흔한 물질에도 면역이 과하게 반응합니다.',
        earlySigns: [
          '앞발을 계속 핥아 발가락 사이 털이 붉게 착색됨',
          '얼굴이나 귀를 바닥·가구에 문지름',
          '배와 사타구니 피부가 분홍빛으로 붉어짐',
          '긁는 소리 때문에 밤에 잠을 설침',
        ],
        solutions: [
          '산책 후 발과 배를 미온수로 헹구고 완전히 말립니다. 물기가 남으면 오히려 악화됩니다',
          '보습제로 피부 장벽을 매일 보충합니다. 씻기기만 해서는 부족합니다',
          '오메가3를 꾸준히 급여해 염증 반응을 낮춥니다',
          '단백질원을 하나만 쓰는 사료로 8주 이상 시험해 식이 요인을 가려냅니다',
        ],
      },
      {
        name: '원발성 녹내장',
        category: 'eyes',
        whyVulnerable: '안방수가 빠져나가는 배출각이 선천적으로 좁아 안압이 급격히 오를 수 있습니다.',
        earlySigns: [
          '한쪽 눈이 유난히 충혈되고 눈을 반쯤 감음',
          '각막이 뿌옇게 흐려짐',
          '눈을 만지려 하면 피하고 예민해짐',
          '평소보다 어두운 곳에서 부딪힘',
        ],
        solutions: [
          '급성 녹내장은 응급입니다. 위 증상이 보이면 그날 안으로 안과 진료를 받습니다',
          '한쪽에 발생하면 반대쪽도 위험하므로 정기 안압 측정을 시작합니다',
          '목줄 대신 하네스를 써서 목 압박으로 안압이 오르지 않게 합니다',
        ],
      },
      {
        name: '슬개골 탈구',
        category: 'joints',
        whyVulnerable: '무릎뼈가 지나가는 홈이 얕은 개체가 있어, 반복 점프와 미끄러짐이 겹치면 탈구가 습관처럼 굳습니다.',
        earlySigns: ['걷다가 뒷다리 하나를 잠깐 들고 깡충 뜀', '앉을 때 한쪽 다리를 옆으로 뻗음', '무릎에서 딸깍 소리가 남'],
        solutions: [
          '주 생활 동선에 미끄럼 방지 매트를 깝니다',
          '발바닥 털을 2주마다 정리해 접지력을 확보합니다',
          '평지 산책으로 허벅지 근육을 유지하되 점프 놀이는 줄입니다',
        ],
      },
    ],
    homeCareRoutine: [
      '매일: 산책 후 발가락 사이와 배 헹구고 완전히 건조',
      '매일: 발 핥는 횟수와 부위를 눈으로 확인 (악화 신호를 가장 먼저 알려줍니다)',
      '주 2회: 보습제 도포로 피부 장벽 보충',
      '환절기 매일: 언더코트 빗질로 죽은 속털 제거',
    ],
    recommendedSupplements: [
      MASTER_SUPPLEMENTS.skin_omega3,
      MASTER_SUPPLEMENTS.probiotics_gut,
      MASTER_SUPPLEMENTS.eye_lutein,
      MASTER_SUPPLEMENTS.joint_mush,
    ],
    toys: [
      {
        id: 'toy-shiba-1',
        name: '세탁 가능한 실리콘 노즈워크 롤',
        category: '노즈워크/후각',
        material: '식품용 실리콘',
        safetyRating: '알레르기 안전',
        whyFit: '천 재질과 달리 삶거나 세척이 쉬워, 진드기와 곰팡이가 붙는 것을 막아야 하는 아토피 시바견에게 맞습니다.',
        howToPlay: '간식을 홈에 끼워 코로 빼먹게 합니다. 사용 후 매번 세척해 말립니다.',
        searchKeyword: '강아지 실리콘 노즈워크 장난감',
      },
      {
        id: 'toy-shiba-2',
        name: '독립성 존중형 혼자 노는 지능 퍼즐',
        category: '두뇌/독립',
        material: '무독성 ABS',
        safetyRating: '치아 안전 A',
        whyFit: '거리를 두고 싶어 하는 시바견의 기질에 맞게, 보호자가 붙어 있지 않아도 스스로 몰입할 수 있습니다.',
        howToPlay: '난이도를 가장 낮은 단계부터 시작해 성공 경험을 쌓은 뒤 단계를 올립니다.',
        searchKeyword: '강아지 지능 퍼즐 장난감',
      },
    ],
  },

  'dog-dachshund': {
    breedId: 'dog-dachshund',
    breedNameKo: '닥스훈트',
    vulnerableParts: [
      {
        part: 'joints',
        title: '허리 디스크(추간판)',
        iconName: 'Activity',
        riskLevel: '고위험',
        description:
          '전체 견종을 통틀어 추간판 질환 발생률이 가장 높습니다. 오소리 굴을 파고들도록 만들어진 긴 몸통과 짧은 다리가 그대로 약점이 됩니다.',
      },
      {
        part: 'organs',
        title: '체중 & 허리 하중',
        iconName: 'Heart',
        riskLevel: '고위험',
        description: '닥스훈트에게 비만은 미용 문제가 아니라 디스크 위험을 직접 끌어올리는 요인입니다.',
      },
      {
        part: 'eyes',
        title: '진행성 망막 위축 (PRA)',
        iconName: 'Eye',
        riskLevel: '경고',
        description: '유전성 망막 질환으로 밤눈부터 어두워지며 서서히 시야를 잃습니다.',
      },
      {
        part: 'skin',
        title: '치아 & 잇몸',
        iconName: 'Sparkles',
        riskLevel: '경고',
        description: '턱이 좁고 길어 치석이 쌓이기 쉽습니다. 치주염이 심해지면 턱뼈가 약해지고 심장에도 부담이 갑니다.',
      },
      {
        part: 'gut',
        title: '소화기',
        iconName: 'Utensils',
        riskLevel: '주의',
        description: '간식 과다와 운동 부족이 겹치면 무른 변과 체중 증가가 함께 나타납니다.',
      },
    ],
    majorDiseases: [
      {
        name: '추간판 질환 (IVDD)',
        category: 'joints',
        whyVulnerable:
          '연골이형성 품종 중에서도 발생률이 가장 높습니다. 추간판 수핵이 1세 무렵부터 굳기 시작해 젊은 나이에도 파열될 수 있습니다.',
        earlySigns: [
          '안거나 만졌을 때 갑자기 비명을 지름',
          '등을 굽히고 배에 힘을 준 채 굳어 있음',
          '평소 잘 오르던 소파를 갑자기 피함',
          '뒷다리에 힘이 빠지거나 발등을 끌며 걸음',
        ],
        solutions: [
          '소파와 침대에 경사로를 설치하고 뛰어내리지 못하게 합니다. 이 한 가지가 예방 효과가 가장 큽니다',
          '안을 때는 반드시 가슴과 엉덩이를 함께 받쳐 허리가 처지지 않게 합니다',
          '두 발로 서는 자세를 칭찬하거나 유도하지 않습니다',
          '뒷다리 마비나 배뇨 곤란이 보이면 즉시 응급 진료를 받습니다',
        ],
      },
      {
        name: '진행성 망막 위축 (PRA)',
        category: 'eyes',
        whyVulnerable: '망막의 광수용체가 유전적으로 서서히 퇴행하는 질환으로, 통증 없이 진행돼 발견이 늦습니다.',
        earlySigns: [
          '어두워지면 벽이나 가구에 부딪힘',
          '밤 산책을 유난히 무서워하고 뒷걸음질함',
          '눈동자가 평소보다 크게 열려 있고 반사광이 강함',
        ],
        solutions: [
          '가구 배치를 바꾸지 않아 익숙한 동선을 유지합니다',
          '루테인 계열 눈 영양제로 남은 망막 기능을 관리합니다',
          '시력이 떨어져도 소리와 냄새 신호를 정해두면 생활에 큰 지장이 없습니다',
        ],
      },
      {
        name: '치주 질환',
        category: 'organs',
        whyVulnerable: '좁고 긴 턱에 치아가 밀집해 있어 치석이 잇몸 아래로 파고들기 쉽습니다.',
        earlySigns: ['입 냄새가 시큼하고 강해짐', '딱딱한 사료를 씹다 흘림', '잇몸 경계가 붉게 부음'],
        solutions: [
          '하루 1회 칫솔질을 목표로 하되, 어렵다면 최소 이틀에 한 번은 합니다',
          '치석 제거는 마취 스케일링으로만 가능합니다. 무마취 시술은 잇몸 아래 치석을 건드리지 못합니다',
          '딱딱한 뼈나 뿔 간식은 치아 파절 위험이 있어 피합니다',
        ],
      },
    ],
    homeCareRoutine: [
      '매일: 소파·침대 경사로가 제자리에 있는지 확인',
      '매일: 칫솔질 (최소 이틀에 한 번)',
      '매일: 사료 계량 급여로 체중 유지',
      '주 1회: 등을 손으로 훑어 통증 반응이 있는지 확인',
    ],
    recommendedSupplements: [
      MASTER_SUPPLEMENTS.joint_mush,
      MASTER_SUPPLEMENTS.eye_lutein,
      MASTER_SUPPLEMENTS.probiotics_gut,
    ],
    toys: [
      {
        id: 'toy-dachshund-1',
        name: '바닥 밀착형 스너플 매트',
        category: '노즈워크/후각',
        material: '펠트 패브릭',
        safetyRating: '척추 부담 없음',
        whyFit: '고개만 숙이면 되는 낮은 자세라 허리를 세우지 않고도 오래 몰입할 수 있습니다.',
        howToPlay: '사료를 흩뿌려 코로 찾게 합니다. 매트를 들어 올려 점프를 유도하지 않습니다.',
        searchKeyword: '강아지 스너플 매트',
      },
      {
        id: 'toy-dachshund-2',
        name: '굴 파기 본능 자극 터널 인형',
        category: '본능/탐색',
        material: '부드러운 극세사',
        safetyRating: '삼킴 위험 낮음',
        whyFit: '굴을 파고 들어가던 사냥 습성을 안전하게 풀어줍니다. 점프 없이 본능을 채울 수 있는 몇 안 되는 놀이입니다.',
        howToPlay: '터널 안에 간식이나 작은 인형을 숨겨 파고 들어가 꺼내게 합니다.',
        searchKeyword: '강아지 터널 노즈워크 인형',
      },
    ],
  },

  'dog-border-collie': {
    breedId: 'dog-border-collie',
    breedNameKo: '보더 콜리',
    vulnerableParts: [
      {
        part: 'joints',
        title: '고관절 & 팔꿈치',
        iconName: 'Activity',
        riskLevel: '경고',
        description: '전력 질주와 급회전을 반복하는 목축견 움직임이 관절에 누적 부담을 줍니다.',
      },
      {
        part: 'eyes',
        title: '콜리 안구 기형 (CEA)',
        iconName: 'Eye',
        riskLevel: '고위험',
        description: '콜리 계열 특유의 유전성 안구 기형으로, 태어날 때부터 맥락막이 얇게 형성됩니다.',
      },
      {
        part: 'organs',
        title: 'MDR1 약물 과민증',
        iconName: 'Shield',
        riskLevel: '고위험',
        description:
          'MDR1 유전자 변이가 있으면 일부 구충제와 마취제가 뇌로 넘어가 중독을 일으킵니다. 보호자가 반드시 알고 있어야 하는 항목입니다.',
      },
      {
        part: 'organs',
        title: '스트레스 & 강박 행동',
        iconName: 'Heart',
        riskLevel: '경고',
        description:
          '지능과 작업 욕구가 매우 높아 할 일이 없으면 그림자 쫓기, 꼬리 물기 같은 강박 행동으로 넘어갑니다.',
      },
      {
        part: 'gut',
        title: '소화기',
        iconName: 'Utensils',
        riskLevel: '주의',
        description: '예민한 기질 탓에 환경이 바뀌면 식욕 저하와 무른 변이 함께 나타납니다.',
      },
    ],
    majorDiseases: [
      {
        name: 'MDR1 유전자 변이에 의한 약물 과민증',
        category: 'organs',
        whyVulnerable:
          '뇌로 들어가는 약물을 걸러내는 단백질을 만드는 유전자에 변이가 있으면, 일반 용량의 약도 신경 독성을 일으킬 수 있습니다.',
        earlySigns: [
          '구충제나 마취 후 침을 심하게 흘리고 비틀거림',
          '동공이 풀리고 반응이 느려짐',
          '떨림이나 발작',
        ],
        solutions: [
          '유전자 검사를 미리 받아 결과를 진료 기록에 남깁니다. 검사 한 번이 평생을 지킵니다',
          '병원에 갈 때마다 "보더 콜리, MDR1 확인 필요"라고 먼저 알립니다',
          '보호자 판단으로 구충제를 임의 투여하지 않습니다',
        ],
      },
      {
        name: '콜리 안구 기형 (CEA)',
        category: 'eyes',
        whyVulnerable: '유전적으로 맥락막이 제대로 발달하지 않아 망막이 들뜨거나 시신경 결손이 생길 수 있습니다.',
        earlySigns: [
          '어두운 곳에서 유난히 자신 없이 움직임',
          '던진 공을 놓치는 일이 잦아짐',
          '한쪽 방향에서 다가가면 놀람',
        ],
        solutions: [
          '자견 시기에 안과 검진으로 상태를 확인해 둡니다',
          '가벼운 형태는 시력에 큰 지장이 없지만, 망막 박리로 진행하는지 정기 관찰이 필요합니다',
          '원반 던지기처럼 순간 시야에 의존하는 놀이는 상태를 확인한 뒤 결정합니다',
        ],
      },
      {
        name: '강박 행동 (상동 장애)',
        category: 'organs',
        whyVulnerable:
          '하루 종일 무리를 몰던 견종입니다. 몸만 지치게 하는 운동으로는 채워지지 않는 작업 욕구가 남아 반복 행동으로 새어 나옵니다.',
        earlySigns: [
          '빛이나 그림자를 계속 쫓음',
          '자기 꼬리를 돌며 물려고 함',
          '움직이는 자전거·차에 과하게 반응함',
          '멈추게 하면 다시 시작함',
        ],
        solutions: [
          '달리기만 늘리지 말고 코와 머리를 쓰는 과제를 줍니다. 노즈워크와 지시 훈련이 더 효과적입니다',
          '하루 15분씩 두 번, 짧고 명확한 과제로 성공 경험을 만듭니다',
          '그림자 쫓기가 시작되면 야단치지 말고 다른 과제로 방향을 돌립니다',
          '이미 굳어진 강박은 행동 전문가의 개입이 필요합니다',
        ],
      },
    ],
    homeCareRoutine: [
      '매일: 머리를 쓰는 과제 15분 × 2회 (지시 훈련, 노즈워크)',
      '매일: 산책과 별개로 냄새 맡을 시간을 충분히 허용',
      '주 1회: 강박 행동이 늘었는지 기록으로 점검',
      '연 1회: 안과 검진 및 관절 상태 확인',
    ],
    recommendedSupplements: [
      MASTER_SUPPLEMENTS.joint_mush,
      MASTER_SUPPLEMENTS.eye_lutein,
      MASTER_SUPPLEMENTS.probiotics_gut,
      MASTER_SUPPLEMENTS.skin_omega3,
    ],
    toys: [
      {
        id: 'toy-border-1',
        name: '다단계 슬라이딩 지능 퍼즐',
        category: '두뇌/문제해결',
        material: '무독성 ABS',
        safetyRating: '치아 안전 A',
        whyFit: '단순 반복이 아니라 순서를 풀어야 해서, 몸만 지치게 하는 운동으로는 채워지지 않는 작업 욕구를 씁니다.',
        howToPlay: '난이도를 올려가며 매번 다른 조합으로 배치합니다. 같은 패턴이 반복되면 금세 흥미를 잃습니다.',
        searchKeyword: '강아지 고난도 지능 퍼즐',
      },
      {
        id: 'toy-border-2',
        name: '허딩 본능 대체용 헤딩볼',
        category: '본능/운동',
        material: '내구성 PVC',
        safetyRating: '치아 손상 낮음',
        whyFit: '입으로 물지 않고 코와 몸으로 밀어 모는 놀이라, 무리를 몰던 본능을 안전하게 재현합니다.',
        howToPlay: '넓은 곳에서 공을 굴려 특정 방향으로 몰게 합니다. 급회전을 반복시키지 않습니다.',
        searchKeyword: '강아지 허딩볼 헤딩볼',
      },
    ],
  },

  'dog-shihtzu': {
    breedId: 'dog-shihtzu',
    breedNameKo: '시츄',
    vulnerableParts: [
      {
        part: 'organs',
        title: '단두종 기도 & 호흡',
        iconName: 'Shield',
        riskLevel: '고위험',
        description:
          '코가 눌린 단두종이라 콧구멍이 좁고 연구개가 늘어져 있습니다. 더위와 흥분에 특히 약합니다.',
      },
      {
        part: 'eyes',
        title: '돌출된 안구 & 각막',
        iconName: 'Eye',
        riskLevel: '고위험',
        description:
          '안구가 얕은 눈두덩에 크게 자리해 밖으로 노출됩니다. 작은 충격이나 털 찔림에도 각막이 쉽게 긁힙니다.',
      },
      {
        part: 'skin',
        title: '피부 주름 & 외이도',
        iconName: 'Sparkles',
        riskLevel: '경고',
        description: '얼굴 주름 사이와 처진 귀 안쪽에 습기가 차 세균과 효모가 번식하기 좋습니다.',
      },
      {
        part: 'organs',
        title: '신장',
        iconName: 'Heart',
        riskLevel: '경고',
        description: '시츄에서 신장 이형성이 보고됩니다. 어린 나이에 물을 많이 마시고 소변량이 늘면 살펴야 합니다.',
      },
      {
        part: 'joints',
        title: '슬개골 & 척추',
        iconName: 'Activity',
        riskLevel: '주의',
        description: '몸통이 다부지고 다리가 짧아 점프 착지 시 무릎과 허리에 충격이 쌓입니다.',
      },
    ],
    majorDiseases: [
      {
        name: '단두종 기도 증후군 (BOAS)',
        category: 'organs',
        whyVulnerable: '두개골은 짧아졌지만 안쪽 연부 조직은 그대로여서, 좁은 공간에 조직이 밀려 기도를 막습니다.',
        earlySigns: [
          '잘 때 코를 심하게 골고 숨이 막히듯 끊김',
          '조금만 걸어도 혀를 길게 빼고 헐떡임',
          '흥분하면 켁켁거리며 역재채기를 함',
          '더운 날 잇몸이 붉어지고 침을 많이 흘림',
        ],
        solutions: [
          '여름에는 산책을 이른 아침이나 늦은 밤으로 옮깁니다',
          '목줄 대신 하네스를 씁니다. 목 압박은 기도를 더 좁힙니다',
          '체중이 늘면 목 주변 지방이 기도를 눌러 증상이 바로 악화됩니다',
          '수면 중 호흡이 멎는 듯한 순간이 보이면 수술적 교정을 상담합니다',
        ],
      },
      {
        name: '각막 궤양 및 안구 건조증',
        category: 'eyes',
        whyVulnerable:
          '안구가 돌출돼 눈을 완전히 감기 어렵고, 코 옆 털이 각막을 직접 찌릅니다. 눈물막도 고르게 퍼지지 않습니다.',
        earlySigns: [
          '한쪽 눈을 자주 깜빡이거나 반쯤 감고 있음',
          '눈물이 갑자기 많아지고 눈곱이 끈적해짐',
          '각막 표면에 뿌연 점이나 흐린 부분이 보임',
          '앞발로 눈을 비비려 함',
        ],
        solutions: [
          '눈 주변 털을 2주마다 짧게 정리해 각막 찔림을 막습니다',
          '인공눈물로 눈물막을 보충합니다',
          '얼굴 높이의 모서리 가구에 보호대를 대 충돌을 줄입니다',
          '각막이 뿌옇게 보이면 그날 안에 진료를 받습니다. 궤양은 빠르게 깊어집니다',
        ],
      },
      {
        name: '외이염 및 얼굴 주름 피부염',
        category: 'skin',
        whyVulnerable: '귀가 완전히 덮여 통풍이 되지 않고, 얼굴 주름 사이에 눈물과 음식물이 남아 습해집니다.',
        earlySigns: [
          '머리를 자주 흔들고 한쪽으로 기울임',
          '귀에서 시큼하거나 비린 냄새가 남',
          '주름 사이 피부가 붉고 끈적함',
        ],
        solutions: [
          '주 1~2회 귀 세정제로 닦고 반드시 말립니다',
          '식사 후 얼굴 주름 사이를 마른 거즈로 닦습니다',
          '목욕 후 귀 안쪽까지 완전히 건조합니다',
        ],
      },
    ],
    homeCareRoutine: [
      '매일: 눈가와 얼굴 주름 닦기 (아침·저녁)',
      '매일: 호흡 소리 확인 — 평소보다 거칠면 활동량을 줄입니다',
      '주 1~2회: 귀 세정 후 완전 건조',
      '2주 1회: 눈 주변 잔털 정리',
    ],
    recommendedSupplements: [
      MASTER_SUPPLEMENTS.eye_lutein,
      MASTER_SUPPLEMENTS.skin_omega3,
      MASTER_SUPPLEMENTS.kidney_urinary,
      MASTER_SUPPLEMENTS.probiotics_gut,
    ],
    toys: [
      {
        id: 'toy-shihtzu-1',
        name: '저강도 실내 스너플 볼',
        category: '노즈워크/후각',
        material: '통기성 패브릭',
        safetyRating: '호흡 부담 낮음',
        whyFit: '숨이 차지 않는 속도로 코만 쓰게 해, 단두종이 안전하게 즐길 수 있는 몇 안 되는 놀이입니다.',
        howToPlay: '5~10분 짧게 하고 헐떡임이 시작되면 바로 멈춰 쉬게 합니다.',
        searchKeyword: '강아지 스너플 볼 노즈워크',
      },
      {
        id: 'toy-shihtzu-2',
        name: '눈 보호 라운드형 무각 인형',
        category: '교감/안정',
        material: '모서리 없는 극세사',
        safetyRating: '안구 충돌 위험 낮음',
        whyFit: '뾰족한 부분이 없어 돌출된 안구를 찌를 위험이 적습니다.',
        howToPlay: '바닥에서 낮게 굴리며 놀아줍니다. 얼굴 쪽으로 던지지 않습니다.',
        searchKeyword: '강아지 무각 봉제 인형',
      },
    ],
  },

  'dog-french-bulldog': {
    breedId: 'dog-french-bulldog',
    breedNameKo: '프렌치 불독',
    vulnerableParts: [
      {
        part: 'organs',
        title: '기도 & 체온 조절',
        iconName: 'Shield',
        riskLevel: '고위험',
        description:
          '단두종 중에서도 기도가 특히 좁습니다. 개는 헐떡임으로 체온을 내리는데, 그 통로가 막혀 있어 열사병 위험이 매우 큽니다.',
      },
      {
        part: 'joints',
        title: '척추 (반척추골) & 디스크',
        iconName: 'Activity',
        riskLevel: '고위험',
        description:
          '말린 꼬리를 만드는 유전 형질이 척추뼈 기형(반척추골)과 함께 나타나는 경우가 있어, 젊은 나이에 신경 증상이 올 수 있습니다.',
      },
      {
        part: 'skin',
        title: '얼굴 주름 & 알레르기',
        iconName: 'Sparkles',
        riskLevel: '고위험',
        description: '깊은 주름 사이가 늘 습해 습진이 생기고, 아토피 발생률도 높은 편입니다.',
      },
      {
        part: 'eyes',
        title: '각막 & 안검',
        iconName: 'Eye',
        riskLevel: '경고',
        description: '눈이 크게 노출돼 각막 궤양이 잦고, 눈꺼풀이 안으로 말리는 안검내반이 나타나기도 합니다.',
      },
      {
        part: 'gut',
        title: '소화기 & 식이 알레르기',
        iconName: 'Utensils',
        riskLevel: '경고',
        description: '가스가 잦고 특정 단백질에 민감한 개체가 많아, 피부 가려움과 무른 변이 함께 옵니다.',
      },
    ],
    majorDiseases: [
      {
        name: '단두종 기도 증후군 및 열사병',
        category: 'organs',
        whyVulnerable:
          '콧구멍 협착, 늘어진 연구개, 좁은 기관이 겹칩니다. 헐떡여도 열이 빠지지 않아 짧은 시간에 체온이 위험 수위로 오릅니다.',
        earlySigns: [
          '가만히 있어도 어깨를 들썩이며 숨을 쉼',
          '혀가 유난히 붉거나 보랏빛을 띔',
          '잇몸이 끈적하고 침을 심하게 흘림',
          '조금 걷고 주저앉아 일어나지 못함',
        ],
        solutions: [
          '여름철 낮 산책을 하지 않습니다. 기온 25도 이상이면 실내 활동으로 대체합니다',
          '차 안이나 밀폐된 공간에 잠깐도 혼자 두지 않습니다',
          '열사병이 의심되면 미지근한 물로 몸을 적시며 즉시 병원으로 이동합니다. 얼음물은 오히려 위험합니다',
          '체중 관리가 곧 호흡 관리입니다',
        ],
      },
      {
        name: '반척추골 및 추간판 질환',
        category: 'joints',
        whyVulnerable: '척추뼈 일부가 쐐기 모양으로 형성되면 그 지점에 힘이 몰려 신경을 누를 수 있습니다.',
        earlySigns: [
          '뒷다리가 자꾸 꼬이거나 힘이 빠짐',
          '배변·배뇨 실수가 갑자기 늘어남',
          '허리를 만지면 굳으며 피함',
        ],
        solutions: [
          '점프와 계단을 차단하고 경사로를 씁니다',
          '증상이 없어도 어릴 때 척추 X-ray로 기형 여부를 확인해 두면 대응이 빠릅니다',
          '체중을 늘리지 않는 것이 가장 확실한 예방입니다',
        ],
      },
      {
        name: '주름 피부염 및 아토피',
        category: 'skin',
        whyVulnerable: '주름 사이는 통풍이 되지 않아 세균과 효모가 번식하기 좋고, 피부 장벽도 약한 편입니다.',
        earlySigns: [
          '주름 사이에서 시큼한 냄새가 남',
          '코 위 주름이 붉게 짓무름',
          '발가락 사이를 계속 핥음',
          '꼬리 아래 주름이 축축하고 붉음',
        ],
        solutions: [
          '매일 주름 사이를 닦고 반드시 말립니다. 닦기만 하고 두면 더 나빠집니다',
          '꼬리 아래 주름도 잊지 않습니다. 가장 자주 놓치는 부위입니다',
          '오메가3로 피부 장벽을 보강합니다',
          '단백질원을 바꿔 8주 시험 급여로 식이 요인을 확인합니다',
        ],
      },
    ],
    homeCareRoutine: [
      '매일: 얼굴·꼬리 아래 주름 닦고 완전 건조',
      '매일: 실내 온도와 호흡 상태 확인 (여름철에는 하루 여러 번)',
      '매일: 계량 급여로 체중 유지',
      '주 1회: 발가락 사이와 귀 상태 점검',
    ],
    recommendedSupplements: [
      MASTER_SUPPLEMENTS.skin_omega3,
      MASTER_SUPPLEMENTS.probiotics_gut,
      MASTER_SUPPLEMENTS.joint_mush,
      MASTER_SUPPLEMENTS.eye_lutein,
    ],
    toys: [
      {
        id: 'toy-frenchie-1',
        name: '냉장 보관 가능한 쿨링 치발 장난감',
        category: '쿨링/구강',
        material: '식품용 실리콘',
        safetyRating: '치아 안전 A',
        whyFit: '체온을 스스로 내리기 어려운 품종이라, 차갑게 식힌 장난감이 실제로 도움이 됩니다.',
        howToPlay: '냉장고에서 식힌 뒤 10분 내외로 물게 합니다. 얼려서 딱딱해진 상태는 치아에 위험합니다.',
        searchKeyword: '강아지 쿨링 치발기',
      },
      {
        id: 'toy-frenchie-2',
        name: '저충격 바닥형 노즈워크 롤',
        category: '노즈워크/후각',
        material: '세탁 가능한 패브릭',
        safetyRating: '호흡·척추 부담 낮음',
        whyFit: '뛰지 않고 코만 쓰기 때문에 기도와 척추 양쪽에 부담이 가지 않습니다.',
        howToPlay: '앉은 자세에서 5~10분 진행하고, 호흡이 거칠어지면 바로 중단합니다.',
        searchKeyword: '강아지 노즈워크 롤',
      },
    ],
  },

  'dog-jindo': {
    breedId: 'dog-jindo',
    breedNameKo: '진돗개',
    vulnerableParts: [
      {
        part: 'organs',
        title: '분리불안 & 영역 스트레스',
        iconName: 'Heart',
        riskLevel: '경고',
        description:
          '한 사람에게 강하게 결속하는 기질이라, 보호자와 떨어지거나 낯선 이가 영역에 들어오면 스트레스가 크게 오릅니다.',
      },
      {
        part: 'joints',
        title: '고관절 & 십자인대',
        iconName: 'Activity',
        riskLevel: '경고',
        description: '활동량이 매우 많아 급회전과 도약이 반복되면 십자인대와 고관절에 부담이 쌓입니다.',
      },
      {
        part: 'skin',
        title: '이중모 & 피부 알레르기',
        iconName: 'Sparkles',
        riskLevel: '경고',
        description:
          '빽빽한 이중모라 환절기 털갈이가 극심합니다. 죽은 속털이 쌓이면 통풍이 막혀 습진과 핫스팟이 생깁니다.',
      },
      {
        part: 'gut',
        title: '소화기',
        iconName: 'Utensils',
        riskLevel: '주의',
        description: '환경 변화에 예민해 이사나 낯선 사람 방문 후 설사와 식욕 저하가 오는 경우가 있습니다.',
      },
      {
        part: 'eyes',
        title: '안구',
        iconName: 'Eye',
        riskLevel: '주의',
        description: '야외 활동이 많아 이물질에 의한 결막염과 각막 손상이 상대적으로 잦습니다.',
      },
    ],
    majorDiseases: [
      {
        name: '분리불안 및 과잉 경계',
        category: 'organs',
        whyVulnerable:
          '독립적으로 판단하며 집과 사람을 지키도록 길러진 견종입니다. 지킬 대상이 사라지거나 위협으로 느껴지면 불안이 크게 올라갑니다.',
        earlySigns: [
          '보호자가 나가면 문 앞에서 하울링하거나 짖음',
          '현관 매트나 문틀을 물어뜯음',
          '집에 사람이 오면 짖음이 멎지 않음',
          '혼자 있는 동안 배변 실수를 함',
        ],
        solutions: [
          '외출 전후로 인사를 크게 하지 않습니다. 나가고 들어오는 일을 평범한 사건으로 만듭니다',
          '5분, 10분, 30분처럼 짧게 나갔다 오는 연습을 단계적으로 늘립니다',
          '방문객이 올 때 개를 억지로 인사시키지 말고, 스스로 다가올 때까지 기다립니다',
          '짖는다고 야단치면 경계심이 더 커집니다. 대체 행동을 가르치는 편이 빠릅니다',
        ],
      },
      {
        name: '십자인대 파열 및 고관절 이형성',
        category: 'joints',
        whyVulnerable: '순간 가속과 급회전이 잦은 활동 패턴이 무릎 인대에 반복 하중을 줍니다.',
        earlySigns: [
          '뛰고 난 뒤 뒷다리를 들고 걸음',
          '앉을 때 한쪽 다리를 옆으로 뻗음',
          '계단을 오를 때 앞다리로만 끌어올림',
        ],
        solutions: [
          '준비운동 없이 전력 질주로 시작하지 않습니다',
          '공을 급하게 꺾어 잡는 놀이는 횟수를 줄입니다',
          '체중을 마른 편으로 유지해 관절 하중을 낮춥니다',
          '한쪽 다리를 계속 아끼면 반대쪽까지 무리가 가므로 조기에 진료합니다',
        ],
      },
      {
        name: '핫스팟 (급성 습성 피부염)',
        category: 'skin',
        whyVulnerable: '두꺼운 이중모 아래 습기가 갇히면 하루 이틀 만에 피부가 짓무를 정도로 빠르게 번집니다.',
        earlySigns: [
          '한 부위를 집요하게 핥거나 물어뜯음',
          '털을 헤쳐보면 붉고 진물이 남',
          '만지면 아파하며 피함',
        ],
        solutions: [
          '환절기에는 매일 언더코트를 빗어 죽은 털을 걷어냅니다',
          '목욕 후 드라이로 속털까지 완전히 말립니다. 겉만 말리면 안쪽이 젖은 채 남습니다',
          '진물이 보이면 자가 처치 대신 진료를 받습니다. 번지는 속도가 매우 빠릅니다',
        ],
      },
    ],
    homeCareRoutine: [
      '매일: 산책과 별도로 냄새 탐색 시간 확보 (경계 스트레스를 낮춥니다)',
      '환절기 매일 / 평소 주 2회: 언더코트 빗질',
      '목욕 때마다: 속털까지 완전 건조',
      '주 1회: 뒷다리 절뚝임과 피부 붉은 부위 점검',
    ],
    recommendedSupplements: [
      MASTER_SUPPLEMENTS.joint_mush,
      MASTER_SUPPLEMENTS.skin_omega3,
      MASTER_SUPPLEMENTS.probiotics_gut,
    ],
    toys: [
      {
        id: 'toy-jindo-1',
        name: '내구성 강화 고무 츄잉 콩',
        category: '치발/에너지',
        material: '천연 고무',
        safetyRating: '치아 안전 A+',
        whyFit: '무는 힘이 강한 진돗개가 오래 물어도 조각나지 않아, 혼자 있는 시간의 불안을 씹기로 풀 수 있습니다.',
        howToPlay: '안에 간식을 채워 얼렸다가 외출 직전에 줍니다. 외출을 좋은 일과 연결 짓게 만듭니다.',
        searchKeyword: '강아지 노즈워크 콩 장난감',
      },
      {
        id: 'toy-jindo-2',
        name: '장거리 탐색용 트래킹 로프 라인',
        category: '탐색/운동',
        material: '경량 나일론',
        safetyRating: '목 부담 낮음 (하네스 연동)',
        whyFit: '넓은 반경을 스스로 탐색하게 해, 독립적으로 판단하려는 기질을 억누르지 않고 채워줍니다.',
        howToPlay: '개활지에서 5~10m 라인을 달고 자유롭게 냄새를 따라가게 합니다. 반드시 하네스에 연결합니다.',
        searchKeyword: '강아지 트래킹 롱리드',
      },
    ],
  },
};
