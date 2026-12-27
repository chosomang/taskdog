import { getTodayDateStr } from '../utils/date';

// 앱 전체 데이터 카탈로그 (강아지 종류, 우선순위 보상, 카테고리, 루틴, 간식, 악세서리, 샘플 데이터)

export const XP_PER_LEVEL = 100;
export const LEVEL_UP_BONUS_COINS = 30;
export const ROUTINE_ALL_CLEAR_BONUS_COINS = 20;
export const STORAGE_KEY = 'taskdog_state_v1';

/**
 * 3종의 강아지 품종 정의
 * 추후 PNG/SVG 이미지 에셋으로 교체할 경우, 각 항목에 `imageSrc` 필드를 추가하고
 * DogAvatar.jsx에서 렌더링 경로만 전환하면 됩니다.
 */
export const DOG_BREEDS = [
  {
    id: 'pompitz',
    name: '폼피츠',
    englishName: 'Pompitz',
    badge: '폭신폭신 솜사탕',
    personality: '애교가 많고 반짝이는 걸 좋아해요',
    themeColor: '#FFF0E1',
    accentColor: '#E59A5D',
    // imageSrc: '/assets/dogs/pompitz.png', // 향후 에셋 교체용 예시
  },
  {
    id: 'shiba',
    name: '시바견',
    englishName: 'Shiba Inu',
    badge: '씩씩한 집 지킴이',
    personality: '오늘 할 일을 척척 해내는 걸 자랑스러워해요',
    themeColor: '#FCE9D5',
    accentColor: '#D47B3E',
    // imageSrc: '/assets/dogs/shiba.png',
  },
  {
    id: 'golden',
    name: '골든 리트리버',
    englishName: 'Golden Retriever',
    badge: '따뜻한 천사견',
    personality: '언제나 햇살 같은 미소로 응원해줘요',
    themeColor: '#FDF0CF',
    accentColor: '#D89F3C',
    // imageSrc: '/assets/dogs/golden.png',
  },
];

export const BREED_MAP = Object.fromEntries(DOG_BREEDS.map((b) => [b.id, b]));

/**
 * 퀘스트 우선순위 및 보상 설정
 */
export const PRIORITIES = {
  S: {
    id: 'S',
    label: 'S급',
    subLabel: '높음 / 메인',
    coins: 50,
    xp: 40,
    order: 0,
    badgeClass: 'bg-rose-100 text-rose-600 border-rose-200',
    dotClass: 'bg-rose-500',
    activeBtnClass: 'bg-rose-500 text-white border-rose-500 shadow-sm',
  },
  A: {
    id: 'A',
    label: 'A급',
    subLabel: '보통 / 데일리',
    coins: 20,
    xp: 20,
    order: 1,
    badgeClass: 'bg-amber-100 text-amber-700 border-amber-200',
    dotClass: 'bg-amber-500',
    activeBtnClass: 'bg-amber-500 text-white border-amber-500 shadow-sm',
  },
  B: {
    id: 'B',
    label: 'B급',
    subLabel: '낮음 / 사소한 일',
    coins: 5,
    xp: 10,
    order: 2,
    badgeClass: 'bg-emerald-100 text-emerald-700 border-emerald-200',
    dotClass: 'bg-emerald-500',
    activeBtnClass: 'bg-emerald-500 text-white border-emerald-500 shadow-sm',
  },
};

export const PRIORITY_LIST = [PRIORITIES.S, PRIORITIES.A, PRIORITIES.B];

/**
 * 퀘스트 / 일일 루틴 공통 카테고리
 */
export const DEFAULT_CATEGORY = 'work';

export const CATEGORIES = {
  health: {
    id: 'health',
    label: '건강/운동',
    shortLabel: '건강',
    emoji: '💪',
    badgeClass: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    activeBtnClass: 'bg-emerald-500 text-white border-emerald-500 shadow-sm',
  },
  study: {
    id: 'study',
    label: '공부/자기계발',
    shortLabel: '공부',
    emoji: '📚',
    badgeClass: 'bg-sky-50 text-sky-700 border-sky-200',
    activeBtnClass: 'bg-sky-500 text-white border-sky-500 shadow-sm',
  },
  home: {
    id: 'home',
    label: '집안일/생활',
    shortLabel: '생활',
    emoji: '🏠',
    badgeClass: 'bg-amber-50 text-amber-700 border-amber-200',
    activeBtnClass: 'bg-amber-500 text-white border-amber-500 shadow-sm',
  },
  work: {
    id: 'work',
    label: '업무/기타',
    shortLabel: '업무/기타',
    emoji: '💼',
    badgeClass: 'bg-violet-50 text-violet-700 border-violet-200',
    activeBtnClass: 'bg-violet-500 text-white border-violet-500 shadow-sm',
  },
};

export const CATEGORY_LIST = [
  CATEGORIES.health,
  CATEGORIES.study,
  CATEGORIES.home,
  CATEGORIES.work,
];

export const CATEGORY_MAP = CATEGORIES;

/**
 * 스트릭 마일스톤 보상 (3일, 7일, 14일, 30일)
 */
export const STREAK_MILESTONES = [
  { days: 3, coins: 15, emoji: '🔥', label: '3일 연속 달성!' },
  { days: 7, coins: 40, emoji: '🏅', label: '7일 연속 달성!' },
  { days: 14, coins: 80, emoji: '💎', label: '14일 연속 달성!' },
  { days: 30, coins: 200, emoji: '👑', label: '30일 연속 달성!' },
];

export const STREAK_MILESTONE_MAP = Object.fromEntries(
  STREAK_MILESTONES.map((m) => [m.days, m])
);

/**
 * 상점 간식 (소모품)
 */
export const SNACKS = [
  {
    id: 'gum',
    name: '일반 개껌',
    emoji: '🦴',
    price: 15,
    hunger: 20,
    mood: 5,
    description: '오물오물 씹는 맛이 좋은 기본 개껌',
    special: false,
    tag: '인기 기본템',
    bgClass: 'bg-amber-50 border-amber-200/80',
  },
  {
    id: 'jerky',
    name: '수제 닭가슴살 육포',
    emoji: '🍗',
    price: 40,
    hunger: 50,
    mood: 15,
    description: '고소하고 담백한 수제 영양 간식',
    special: false,
    tag: '영양 만점',
    bgClass: 'bg-orange-50 border-orange-200/80',
  },
  {
    id: 'steak',
    name: '최고급 한우 스테이크',
    emoji: '🥩',
    price: 100,
    hunger: 100,
    mood: 40,
    description: '특별 하트 이펙트! 최고의 만찬 선물',
    special: true,
    tag: '스페셜 하트',
    bgClass: 'bg-rose-50 border-rose-200',
  },
];

/**
 * 착용 부위 (부위별 1개씩, 서로 다른 부위는 자유롭게 동시 조합 가능)
 */
export const ACCESSORY_SLOTS = [
  { id: 'head', label: '머리/모자', emoji: '🎀' },
  { id: 'eyes', label: '눈', emoji: '🕶️' },
  { id: 'neck', label: '목', emoji: '🧣' },
];

export const SLOT_MAP = Object.fromEntries(ACCESSORY_SLOTS.map((s) => [s.id, s]));

/**
 * 상점 옷/악세서리 (영구 해금)
 * 좌표(placement)는 240x240 강아지 스테이지 기준 % 값입니다.
 * position: absolute 로 강아지 위에 정확하게 겹쳐 표시됩니다.
 */
export const ACCESSORIES = [
  {
    id: 'red_ribbon',
    name: '빨간 리본',
    slot: 'head',
    price: 30,
    emoji: '🎀',
    description: '귀 옆에 톡! 사랑스러운 포인트 리본',
    bgClass: 'bg-rose-50 border-rose-200/80',
    placement: {
      top: '18.5%',
      left: '61%',
      width: '22%',
      transform: 'translate(-50%, -50%) rotate(14deg)',
      zIndex: 24,
    },
    breedOverrides: {
      golden: { top: '20%', left: '62%' },
      pompitz: { top: '17.5%', left: '62%' },
    },
  },
  {
    id: 'crown',
    name: '황금 왕관',
    slot: 'head',
    price: 120,
    emoji: '👑',
    description: '우리 집 주인공을 위한 반짝이는 왕관',
    bgClass: 'bg-amber-50 border-amber-200',
    placement: {
      top: '15.5%',
      left: '50%',
      width: '28%',
      transform: 'translate(-50%, -50%)',
      zIndex: 25,
    },
    breedOverrides: {
      pompitz: { top: '13.5%', width: '27%' },
      golden: { top: '16.5%' },
    },
  },
  {
    id: 'sunglasses',
    name: '힙한 선글라스',
    slot: 'eyes',
    price: 60,
    emoji: '🕶️',
    description: '산책길 시선 집중! 멋쟁이 썬글라스',
    bgClass: 'bg-slate-50 border-slate-200',
    placement: {
      top: '44.5%',
      left: '50%',
      width: '41%',
      transform: 'translate(-50%, -50%)',
      zIndex: 22,
    },
    breedOverrides: {
      pompitz: { top: '44.2%', width: '40%' },
      golden: { top: '45%' },
    },
  },
  {
    id: 'round_glasses',
    name: '동글 안경',
    slot: 'eyes',
    price: 45,
    emoji: '🤓',
    description: '똑똑해 보이는 레트로 금테 동글 안경',
    bgClass: 'bg-sky-50 border-sky-200/80',
    placement: {
      top: '44.8%',
      left: '50%',
      width: '40%',
      transform: 'translate(-50%, -50%)',
      zIndex: 22,
    },
    breedOverrides: {
      pompitz: { top: '44.4%', width: '39%' },
      golden: { top: '45.2%' },
    },
  },
  {
    id: 'check_scarf',
    name: '체크 목도리',
    slot: 'neck',
    price: 80,
    emoji: '🧣',
    description: '포근하고 클래식한 타탄 체크 머플러',
    bgClass: 'bg-orange-50 border-orange-200/80',
    placement: {
      top: '68.5%',
      left: '50%',
      width: '47%',
      transform: 'translate(-50%, -50%)',
      zIndex: 21,
    },
    breedOverrides: {
      pompitz: { top: '69%', width: '49%' },
      golden: { top: '68.5%', width: '48%' },
    },
  },
  {
    id: 'bell_collar',
    name: '방울 목걸이',
    slot: 'neck',
    price: 50,
    emoji: '🔔',
    description: '걸을 때마다 딸랑! 황금 방울 가죽 목걸이',
    bgClass: 'bg-emerald-50 border-emerald-200/80',
    placement: {
      top: '67.5%',
      left: '50%',
      width: '39%',
      transform: 'translate(-50%, -50%)',
      zIndex: 21,
    },
    breedOverrides: {
      pompitz: { top: '68.5%', width: '41%' },
      golden: { top: '67.5%', width: '40%' },
    },
  },
];

export const ACCESSORY_MAP = Object.fromEntries(ACCESSORIES.map((a) => [a.id, a]));

/**
 * 퀘스트 완료 시 랜덤으로 표시되는 칭찬 문구 모음
 * ({name} 자리에 강아지 이름이 들어갑니다)
 */
export const QUEST_PRAISE_MESSAGES = [
  '와아~ 최고야! {name}가 기뻐서 폴짝폴짝! 🎉',
  '진짜 멋지다! 오늘의 주인공은 바로 너야 ✨',
  '해낼 줄 알았어! {name} 꼬리가 헬리콥터처럼 돌아가! 🐾',
  '우와 대단해! 이 기세면 뭐든 척척이겠는걸? 💪',
  '수고했어~ 너무 자랑스러워! 쓰담쓰담 해줘 💖',
  '짝짝짝! 하나 끝낼 때마다 빛이 나네 ✨',
  '역시 믿고 있었다구! {name}가 제일 좋아해 🥰',
  '완벽해! 잠깐 기지개 한 번 쭉 펴자~ 🌿',
  '굿굿 베리굿! 오늘도 한 걸음 더 성장했어 🌟',
  '기분 최고야! 보상으로 맛있는 간식 사줄래? 🍖',
  '멋짐 폭발! {name}가 힘차게 응원 중이야 📣',
  '깔끔하게 클리어! 역시 능력자야 😎',
];

export const S_QUEST_PRAISE_MESSAGES = [
  '우와아아! 큰일 해냈다! {name}가 왕관 씌워줄래 👑',
  '대박 사건! S급 메인 퀘스트 완전 정복!! 🔥',
  '전설이다 진짜... 너무 수고 많았어!! 🏆',
  '오늘 최대 난관 돌파! {name}가 폭풍 박수 치는 중 👏',
  '이 정도면 오늘 하루 다 이긴 거나 다름없어! ✨',
];

export const LEVEL_UP_PRAISE_MESSAGES = [
  '축하해! Lv.{level} 달성! {name}가 더 씩씩해졌어!',
  '레벨업 대성공! Lv.{level} 돌파! 보너스 코인 챙겨!',
  '반짝반짝 Lv.{level}! 우리 정말 환상의 콤비야!',
  '야호! Lv.{level} 업! 오늘 완전 럭키데이~',
];

/**
 * 첫 접속 시 미리 넣어둘 샘플 퀘스트 3개 (S, A, B 골고루 구성)
 */
export function createSampleQuests() {
  const now = Date.now();
  const today = getTodayDateStr();
  return [
    {
      id: `q-sample-1`,
      title: '오늘 가장 중요한 핵심 업무 끝내기',
      priority: 'S',
      category: 'work',
      dueDate: today,
      completed: false,
      createdAt: now - 3000,
      earnedLevelUps: 0,
    },
    {
      id: `q-sample-2`,
      title: '물 500ml 마시고 10분 스트레칭하기',
      priority: 'A',
      category: 'health',
      dueDate: today,
      completed: false,
      createdAt: now - 2000,
      earnedLevelUps: 0,
    },
    {
      id: `q-sample-3`,
      title: '책상 위 정리하고 환기하기',
      priority: 'B',
      category: 'home',
      dueDate: today,
      completed: false,
      createdAt: now - 1000,
      earnedLevelUps: 0,
    },
  ];
}

/**
 * 최초 1회만 기본 제공되는 샘플 일일 루틴 3개
 */
export function createSampleRoutines() {
  const now = Date.now();
  return [
    {
      id: 'r-sample-1',
      title: '아침 물 1컵 마시기',
      category: 'health',
      priority: 'B',
      completed: false,
      createdAt: now - 3000,
      earnedLevelUps: 0,
    },
    {
      id: 'r-sample-2',
      title: '영양제 챙겨 먹기',
      category: 'health',
      priority: 'A',
      completed: false,
      createdAt: now - 2000,
      earnedLevelUps: 0,
    },
    {
      id: 'r-sample-3',
      title: '오늘 할 일 10초 점검하기',
      category: 'study',
      priority: 'B',
      completed: false,
      createdAt: now - 1000,
      earnedLevelUps: 0,
    },
  ];
}
