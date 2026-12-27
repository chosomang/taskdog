import {
  ACCESSORY_MAP,
  BREED_MAP,
  LEVEL_UP_BONUS_COINS,
  PRIORITIES,
  STORAGE_KEY,
  XP_PER_LEVEL,
  createSampleQuests,
} from '../data/catalog';

export const CURRENT_SCHEMA_VERSION = 1;
const REQUIRED_BACKUP_KEYS = ['dog', 'stats', 'quests'];
const DANGEROUS_KEYS = new Set(['__proto__', 'constructor', 'prototype']);

export const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

export function isPlainObject(value) {
  return Boolean(value) && typeof value === 'object' && !Array.isArray(value);
}

/**
 * 기본값(defaults)과 저장된 데이터(saved)를 재귀적으로 깊은 병합(deep merge)합니다.
 * - 새 버전에서 추가된 중첩 필드가 기존 데이터에 없어도 자동으로 기본값이 채워집니다.
 * - 타입이 깨졌거나 null/undefined인 값은 기본값으로 안전하게 폴백합니다.
 * - 기존 사용자의 알 수 없는 확장 필드(향후 추가 필드)는 유실 없이 보존합니다.
 */
export function deepMergeWithDefaults(defaults, saved) {
  if (!isPlainObject(defaults)) {
    return saved !== undefined && saved !== null ? saved : defaults;
  }

  const result = {};

  // 1) defaults의 모든 키를 기준으로 병합
  for (const key of Object.keys(defaults)) {
    if (DANGEROUS_KEYS.has(key)) continue;
    const defaultVal = defaults[key];
    const savedVal = isPlainObject(saved) ? saved[key] : undefined;

    if (isPlainObject(defaultVal)) {
      result[key] = isPlainObject(savedVal)
        ? deepMergeWithDefaults(defaultVal, savedVal)
        : deepMergeWithDefaults(defaultVal, {});
    } else if (Array.isArray(defaultVal)) {
      result[key] = Array.isArray(savedVal) ? savedVal : [...defaultVal];
    } else if (savedVal === undefined || savedVal === null) {
      result[key] = defaultVal;
    } else {
      result[key] = savedVal;
    }
  }

  // 2) saved에만 존재하는 확장 필드도 보존 (예: 미래 버전 데이터 하위 호환)
  if (isPlainObject(saved)) {
    for (const key of Object.keys(saved)) {
      if (DANGEROUS_KEYS.has(key)) continue;
      if (!(key in result) && saved[key] !== undefined) {
        result[key] = saved[key];
      }
    }
  }

  return result;
}

/**
 * 버전별 스키마 마이그레이션 레지스트리
 * 추후 v2 필드가 추가될 때 `1: (data) => ({ ...data, version: 2, ... })` 형태로 추가하세요.
 */
const MIGRATIONS = {
  // 예시:
  // 1: (data) => ({
  //   ...data,
  //   version: 2,
  //   streak: data.streak ?? { current: 0, best: 0, lastCompletedDate: null },
  // }),
};

function runVersionMigrations(data) {
  let current = { ...data };
  let version = Number(current.version) || 1;
  let guard = 0;

  while (version < CURRENT_SCHEMA_VERSION && MIGRATIONS[version] && guard < 20) {
    current = MIGRATIONS[version](current);
    version = Number(current.version) || version + 1;
    guard += 1;
  }

  current.version = Math.max(CURRENT_SCHEMA_VERSION, version);
  return current;
}

function safeFiniteNumber(value, fallback) {
  const num = Number(value);
  return Number.isFinite(num) ? num : fallback;
}

export function createDefaultState() {
  return {
    version: CURRENT_SCHEMA_VERSION,
    hasOnboarded: false,
    dog: {
      breed: 'pompitz',
      name: '아야',
    },
    stats: {
      level: 1,
      xp: 0,
      coins: 40, // 첫 시작 환영 코인
      mood: 75, // 친밀도/기분 (0~100)
      hunger: 65, // 포만감/배고픔 (0~100)
    },
    quests: createSampleQuests(),
    ownedAccessories: [],
    equipped: {
      head: null,
      eyes: null,
      neck: null,
    },
    totalCompletedCount: 0,
  };
}

/**
 * 임의의 저장 데이터(localStorage 또는 백업 JSON)를 기본값과 깊은 병합하고
 * 각 필드 타입·범위를 안전하게 정규화합니다.
 */
export function migrateAndNormalizeState(rawInput, { forceOnboarded = false } = {}) {
  const defaults = createDefaultState();
  if (!isPlainObject(rawInput)) return defaults;

  const migrated = runVersionMigrations(rawInput);
  const merged = deepMergeWithDefaults(defaults, migrated);

  // 강아지 정보 보정
  const breed = BREED_MAP[merged.dog?.breed] ? merged.dog.breed : defaults.dog.breed;
  const name =
    typeof merged.dog?.name === 'string' && merged.dog.name.trim()
      ? merged.dog.name.trim().slice(0, 12)
      : defaults.dog.name;

  // 보유 악세서리 중복 제거 및 유효 ID 필터링
  const rawOwned = Array.isArray(merged.ownedAccessories) ? merged.ownedAccessories : [];
  const ownedAccessories = [
    ...new Set(rawOwned.filter((id) => typeof id === 'string' && Boolean(ACCESSORY_MAP[id]))),
  ];

  // 착용 슬롯 보정 (새 슬롯이 defaults.equipped에 추가되어도 자동 포함됨)
  const equipped = {};
  for (const slot of Object.keys(defaults.equipped)) {
    const val = merged.equipped?.[slot];
    equipped[slot] =
      typeof val === 'string' &&
      ownedAccessories.includes(val) &&
      ACCESSORY_MAP[val]?.slot === slot
        ? val
        : null;
  }

  // 퀘스트 목록 안전 보정
  const quests = Array.isArray(merged.quests)
    ? merged.quests
        .filter((q) => isPlainObject(q) && typeof q.title === 'string' && q.title.trim())
        .map((q, idx) => ({
          ...q,
          id:
            typeof q.id === 'string' && q.id.trim()
              ? q.id
              : `q-restored-${Date.now()}-${idx}`,
          title: q.title.trim(),
          priority: PRIORITIES[q.priority] ? q.priority : 'A',
          completed: Boolean(q.completed),
          createdAt: safeFiniteNumber(q.createdAt, Date.now() - idx),
          earnedLevelUps: Math.max(0, Math.floor(safeFiniteNumber(q.earnedLevelUps, 0))),
        }))
    : defaults.quests;

  // 스탯 안전 보정 (향후 추가 스탯도 defaults 통해 보존)
  const normalizedStats = {
    ...merged.stats,
    level: Math.max(1, Math.floor(safeFiniteNumber(merged.stats?.level, defaults.stats.level))),
    xp: clamp(Math.floor(safeFiniteNumber(merged.stats?.xp, defaults.stats.xp)), 0, XP_PER_LEVEL - 1),
    coins: Math.max(0, Math.floor(safeFiniteNumber(merged.stats?.coins, defaults.stats.coins))),
    mood: clamp(Math.floor(safeFiniteNumber(merged.stats?.mood, defaults.stats.mood)), 0, 100),
    hunger: clamp(Math.floor(safeFiniteNumber(merged.stats?.hunger, defaults.stats.hunger)), 0, 100),
  };

  return {
    ...merged,
    version: Math.max(CURRENT_SCHEMA_VERSION, safeFiniteNumber(merged.version, CURRENT_SCHEMA_VERSION)),
    hasOnboarded: forceOnboarded ? true : Boolean(merged.hasOnboarded),
    dog: {
      ...merged.dog,
      breed,
      name,
    },
    stats: normalizedStats,
    quests,
    ownedAccessories,
    equipped,
    totalCompletedCount: Math.max(0, Math.floor(safeFiniteNumber(merged.totalCompletedCount, 0))),
  };
}

/**
 * localStorage에서 안전하게 상태를 불러옵니다. (기존 키 이름 유지: taskdog_state_v1)
 */
export function loadState() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createDefaultState();

    const parsed = JSON.parse(raw);
    return migrateAndNormalizeState(parsed);
  } catch {
    return createDefaultState();
  }
}

export function saveState(state) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // 저장 공간 초과 등 예외 상황은 앱 중단 없이 무시
  }
}

export function clearState() {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // ignore
  }
}

/**
 * 현재 localStorage의 게임 데이터를 보기 좋은 JSON 문자열로 내보냅니다.
 */
export function exportStateAsJson(currentState) {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const dataToExport = raw ? JSON.parse(raw) : currentState;
    return JSON.stringify(dataToExport, null, 2);
  } catch {
    return JSON.stringify(currentState, null, 2);
  }
}

/**
 * 백업 JSON 문자열을 파싱 및 검증한 뒤 안전하게 마이그레이션하여 반환합니다.
 * 유효하지 않거나 필수 키가 없으면 기존 데이터를 건드리지 않도록 에러 메시지를 반환합니다.
 */
export function parseAndValidateBackup(jsonText) {
  if (typeof jsonText !== 'string' || !jsonText.trim()) {
    return { ok: false, error: '복원할 JSON 데이터를 입력하거나 파일을 선택해 주세요.' };
  }

  let parsed;
  try {
    parsed = JSON.parse(jsonText.trim());
  } catch {
    return { ok: false, error: '올바른 JSON 형식이 아니에요. 따옴표나 괄호를 확인해 주세요.' };
  }

  if (!isPlainObject(parsed)) {
    return { ok: false, error: 'JSON 최상위 구조가 객체({ ... }) 형태여야 해요.' };
  }

  const missingKeys = REQUIRED_BACKUP_KEYS.filter((key) => !(key in parsed));
  if (missingKeys.length > 0) {
    return {
      ok: false,
      error: `필수 항목이 빠져 있어요: ${missingKeys.join(', ')}`,
    };
  }

  if (!isPlainObject(parsed.dog)) {
    return { ok: false, error: 'dog 항목 형식이 올바르지 않아요.' };
  }
  if (!isPlainObject(parsed.stats)) {
    return { ok: false, error: 'stats 항목 형식이 올바르지 않아요.' };
  }
  if (!Array.isArray(parsed.quests)) {
    return { ok: false, error: 'quests 항목은 배열([ ... ]) 형태여야 해요.' };
  }

  const normalized = migrateAndNormalizeState(parsed, { forceOnboarded: true });
  return { ok: true, state: normalized };
}

/**
 * 퀘스트 완료 보상 계산 (100 XP마다 레벨업 + 보너스 코인 30)
 */
export function applyQuestCompletion(stats, priority) {
  const reward = PRIORITIES[priority] || PRIORITIES.A;
  let newLevel = stats.level;
  let newXp = stats.xp + reward.xp;
  let levelUps = 0;

  while (newXp >= XP_PER_LEVEL) {
    newXp -= XP_PER_LEVEL;
    newLevel += 1;
    levelUps += 1;
  }

  const bonusCoins = levelUps * LEVEL_UP_BONUS_COINS;
  const newCoins = stats.coins + reward.coins + bonusCoins;
  const newMood = clamp(stats.mood + 6, 0, 100);

  return {
    nextStats: {
      ...stats,
      level: newLevel,
      xp: newXp,
      coins: newCoins,
      mood: newMood,
    },
    rewardCoins: reward.coins,
    rewardXp: reward.xp,
    levelUps,
    bonusCoins,
  };
}

/**
 * 완료된 퀘스트를 되돌릴 때 보상 롤백 (무한 보상 어뷰징 방지)
 */
export function revertQuestCompletion(stats, priority, earnedLevelUps = 0) {
  const reward = PRIORITIES[priority] || PRIORITIES.A;
  let newLevel = stats.level;
  let newXp = stats.xp - reward.xp;

  while (newXp < 0 && newLevel > 1) {
    newXp += XP_PER_LEVEL;
    newLevel -= 1;
  }
  if (newXp < 0) newXp = 0;

  const bonusToRevert = Math.max(0, earnedLevelUps) * LEVEL_UP_BONUS_COINS;
  const newCoins = Math.max(0, stats.coins - reward.coins - bonusToRevert);
  const newMood = clamp(stats.mood - 6, 0, 100);

  return {
    ...stats,
    level: newLevel,
    xp: newXp,
    coins: newCoins,
    mood: newMood,
  };
}
