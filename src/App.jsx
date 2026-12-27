import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  ACCESSORY_MAP,
  BREED_MAP,
  LEVEL_UP_PRAISE_MESSAGES,
  QUEST_PRAISE_MESSAGES,
  S_QUEST_PRAISE_MESSAGES,
  SLOT_MAP,
} from './data/catalog';
import {
  applyQuestCompletion,
  clamp,
  clearState,
  createDefaultState,
  loadState,
  parseAndValidateBackup,
  revertQuestCompletion,
  saveState,
} from './utils/storage';
import OnboardingView from './components/onboarding/OnboardingView';
import StatusHeader from './components/layout/StatusHeader';
import BottomNav from './components/layout/BottomNav';
import DogStage from './components/dog/DogStage';
import QuestTab from './components/tabs/QuestTab';
import ShopTab from './components/tabs/ShopTab';
import ClosetTab from './components/tabs/ClosetTab';
import SettingsTab from './components/tabs/SettingsTab';
import Toast from './components/ui/Toast';

function createParticles(symbols, count = 8, spread = 46) {
  const now = Date.now() + Math.random();
  return Array.from({ length: count }, (_, idx) => ({
    id: `p-${now}-${idx}`,
    symbol: symbols[idx % symbols.length],
    x: 50 + (Math.random() - 0.5) * spread,
    y: 44 + (Math.random() - 0.5) * 26,
    driftX: (Math.random() - 0.5) * 76,
    rot: (Math.random() - 0.5) * 32,
    size: 16 + Math.floor(Math.random() * 12),
    delay: idx * 0.055,
    duration: 1.05 + Math.random() * 0.45,
  }));
}

export default function App() {
  const [state, setState] = useState(() => loadState());
  const [activeTab, setActiveTab] = useState('quests');
  const [reaction, setReaction] = useState({ type: 'idle', seq: 0 });
  const [praise, setPraise] = useState(null);
  const [effects, setEffects] = useState({ particles: [], labels: [] });
  const [toast, setToast] = useState(null);

  const reactionTimerRef = useRef(null);
  const praiseTimerRef = useRef(null);
  const effectTimerRef = useRef(null);
  const toastTimerRef = useRef(null);
  const lastPraiseRef = useRef('');
  const stageTopRef = useRef(null);

  // 온보딩 완료 후 모든 상태 변경 시 localStorage 자동 저장
  useEffect(() => {
    if (state.hasOnboarded) {
      saveState(state);
    }
  }, [state]);

  // 언마운트 시 타이머 정리
  useEffect(() => {
    return () => {
      if (reactionTimerRef.current) clearTimeout(reactionTimerRef.current);
      if (praiseTimerRef.current) clearTimeout(praiseTimerRef.current);
      if (effectTimerRef.current) clearTimeout(effectTimerRef.current);
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  // 직전 문구와 겹치지 않게 랜덤 칭찬 문구 선택
  const pickPraiseMessage = useCallback(
    ({ priority, levelUps, newLevel, dogName }) => {
      const pool =
        levelUps > 0
          ? LEVEL_UP_PRAISE_MESSAGES
          : priority === 'S'
            ? [...S_QUEST_PRAISE_MESSAGES, ...QUEST_PRAISE_MESSAGES]
            : QUEST_PRAISE_MESSAGES;

      const candidates = pool.filter((msg) => msg !== lastPraiseRef.current);
      const source = candidates.length > 0 ? candidates : pool;
      const picked = source[Math.floor(Math.random() * source.length)];
      lastPraiseRef.current = picked;

      return picked
        .replaceAll('{name}', dogName)
        .replaceAll('{level}', String(newLevel));
    },
    []
  );

  const showPraise = useCallback((text, isSpecial = false, duration = 2800) => {
    if (praiseTimerRef.current) clearTimeout(praiseTimerRef.current);
    setPraise({ id: Date.now() + Math.random(), text, isSpecial });
    praiseTimerRef.current = setTimeout(() => {
      setPraise(null);
    }, duration);
  }, []);

  const showToast = useCallback((message, tone = 'info', emoji = '🐾', duration = 2600) => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    setToast({ id: Date.now() + Math.random(), message, tone, emoji });
    toastTimerRef.current = setTimeout(() => {
      setToast(null);
    }, duration);
  }, []);

  const triggerReaction = useCallback(
    (type, { particles = [], labels = [], duration = 1000, scrollToStage = false } = {}) => {
      if (reactionTimerRef.current) clearTimeout(reactionTimerRef.current);
      if (effectTimerRef.current) clearTimeout(effectTimerRef.current);

      setReaction((prev) => ({ type, seq: prev.seq + 1 }));
      setEffects({ particles, labels });

      if (scrollToStage && stageTopRef.current) {
        stageTopRef.current.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }

      reactionTimerRef.current = setTimeout(() => {
        setReaction((prev) => ({ ...prev, type: 'idle' }));
      }, duration);

      effectTimerRef.current = setTimeout(() => {
        setEffects({ particles: [], labels: [] });
      }, Math.max(duration + 750, 1850));
    },
    []
  );

  // 온보딩 완료
  const handleCompleteOnboarding = useCallback(
    ({ breed, name }) => {
      const next = {
        ...createDefaultState(),
        hasOnboarded: true,
        dog: { breed, name },
      };
      setState(next);
      saveState(next);
      setActiveTab('quests');
      showToast(`${name}와 함께 즐거운 퀘스트를 시작해요!`, 'celebrate', '🎉');
      setTimeout(() => {
        triggerReaction('jump', {
          particles: createParticles(['✨', '💖', '🐾', '⭐'], 9),
          labels: [
            {
              id: `l-welcome-${Date.now()}`,
              text: `반가워! 나는 ${name}야!`,
              x: 50,
              y: 26,
              colorClass: 'bg-white text-peach-600 border-peach-200',
            },
          ],
          duration: 1000,
        });
      }, 180);
    },
    [showToast, triggerReaction]
  );

  // 강아지 쓰다듬기 (캐릭터 클릭)
  const handlePetDog = useCallback(() => {
    setState((prev) => ({
      ...prev,
      stats: {
        ...prev.stats,
        mood: clamp(prev.stats.mood + 1, 0, 100),
      },
    }));

    triggerReaction('pet', {
      particles: createParticles(['💕', '💖', '✨'], 5, 36),
      labels: [
        {
          id: `l-pet-${Date.now()}`,
          text: '친밀도 +1 💕',
          x: 50,
          y: 28,
          colorClass: 'bg-rose-50 text-rose-600 border-rose-200',
        },
      ],
      duration: 600,
    });
  }, [triggerReaction]);

  // 퀘스트 추가
  const handleAddQuest = useCallback(
    ({ title, priority }) => {
      const newQuest = {
        id: `q-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        title,
        priority,
        completed: false,
        createdAt: Date.now(),
        earnedLevelUps: 0,
      };
      setState((prev) => ({
        ...prev,
        quests: [newQuest, ...prev.quests],
      }));
      showToast('새 퀘스트가 추가됐어요!', 'info', '📝', 1800);
    },
    [showToast]
  );

  // 퀘스트 완료 / 되돌리기 토글
  const handleToggleQuest = useCallback(
    (questId) => {
      const target = state.quests.find((q) => q.id === questId);
      if (!target) return;

      if (!target.completed) {
        // 완료 처리: 코인 & XP 지급, 레벨업 확인
        const result = applyQuestCompletion(state.stats, target.priority);
        const { rewardCoins, rewardXp, levelUps, bonusCoins, nextStats } = result;
        const now = Date.now();
        const isLevelUp = levelUps > 0;

        setState((prev) => ({
          ...prev,
          stats: nextStats,
          totalCompletedCount: prev.totalCompletedCount + 1,
          quests: prev.quests.map((q) =>
            q.id === questId ? { ...q, completed: true, earnedLevelUps: levelUps } : q
          ),
        }));

        triggerReaction('jump', {
          particles: createParticles(
            isLevelUp ? ['🎉', '✨', '💖', '⭐', '👑'] : ['✨', '💖', '⭐', '💕'],
            isLevelUp ? 14 : 9,
            isLevelUp ? 62 : 48
          ),
          labels: [
            {
              id: `l-reward-${now}`,
              text: `+${rewardCoins}코인 · +${rewardXp}XP`,
              x: 50,
              y: 26,
              colorClass: 'bg-amber-50 text-amber-700 border-amber-200',
            },
            ...(isLevelUp
              ? [
                  {
                    id: `l-lv-${now}`,
                    text: `LEVEL UP! Lv.${nextStats.level} (+${bonusCoins}코인)`,
                    x: 50,
                    y: 12,
                    delay: 0.14,
                    colorClass: 'bg-gradient-to-r from-amber-400 to-peach-500 text-white border-amber-200',
                  },
                ]
              : []),
          ],
          duration: 1000,
        });

        const praiseMessage = pickPraiseMessage({
          priority: target.priority,
          levelUps,
          newLevel: nextStats.level,
          dogName: state.dog.name,
        });

        showPraise(praiseMessage, isLevelUp || target.priority === 'S', isLevelUp ? 3600 : 2800);

        if (isLevelUp) {
          showToast(
            `${praiseMessage} (+${bonusCoins} 보너스 코인)`,
            'celebrate',
            '🎊',
            3800
          );
        } else {
          showToast(
            `${praiseMessage} (+${rewardCoins}코인 · +${rewardXp}XP)`,
            target.priority === 'S' ? 'celebrate' : 'success',
            target.priority === 'S' ? '🏆' : '✨',
            2800
          );
        }
      } else {
        // 완료 되돌리기: 보상 안전 롤백
        const rolledBackStats = revertQuestCompletion(
          state.stats,
          target.priority,
          target.earnedLevelUps || 0
        );

        setState((prev) => ({
          ...prev,
          stats: rolledBackStats,
          totalCompletedCount: Math.max(0, prev.totalCompletedCount - 1),
          quests: prev.quests.map((q) =>
            q.id === questId ? { ...q, completed: false, earnedLevelUps: 0 } : q
          ),
        }));

        showToast('퀘스트 완료를 되돌렸어요 (보상도 함께 조정됨)', 'info', '↩️', 2200);
      }
    },
    [pickPraiseMessage, showPraise, showToast, state.dog.name, state.quests, state.stats, triggerReaction]
  );

  // 퀘스트 삭제
  const handleDeleteQuest = useCallback(
    (questId) => {
      setState((prev) => ({
        ...prev,
        quests: prev.quests.filter((q) => q.id !== questId),
      }));
      showToast('퀘스트를 삭제했어요', 'info', '🗑️', 1600);
    },
    [showToast]
  );

  // 간식 구매 & 즉시 먹이기
  const handleBuySnack = useCallback(
    (snack) => {
      if (state.stats.coins < snack.price) {
        showToast('코인이 부족해요! 퀘스트를 완료해 보세요.', 'warning', '🪙', 2600);
        return;
      }

      setState((prev) => ({
        ...prev,
        stats: {
          ...prev.stats,
          coins: prev.stats.coins - snack.price,
          hunger: clamp(prev.stats.hunger + snack.hunger, 0, 100),
          mood: clamp(prev.stats.mood + snack.mood, 0, 100),
        },
      }));

      const now = Date.now();
      const particles = snack.special
        ? createParticles(['💖', '❤️', '💗', '💕', '✨', '🥩'], 15, 64)
        : createParticles(['💕', '✨', snack.emoji, '💛'], 8, 42);

      triggerReaction('eat', {
        particles,
        labels: [
          {
            id: `l-snack-${now}`,
            text: `포만감 +${snack.hunger} · 친밀도 +${snack.mood}`,
            x: 50,
            y: 26,
            colorClass: snack.special
              ? 'bg-rose-500 text-white border-rose-300'
              : 'bg-orange-50 text-orange-700 border-orange-200',
          },
        ],
        duration: 1000,
        scrollToStage: true,
      });

      showToast(
        snack.special
          ? `${snack.name} 대성공! 특별 하트가 팡팡 터졌어요!`
          : `${snack.name} 냠냠! 배고픔 +${snack.hunger}, 친밀도 +${snack.mood}`,
        snack.special ? 'celebrate' : 'success',
        snack.special ? '💖' : snack.emoji,
        2800
      );
    },
    [showToast, state.stats.coins, triggerReaction]
  );

  // 옷/악세서리 구매 (영구 해금 + 즉시 착용)
  const handleBuyAccessory = useCallback(
    (item) => {
      if (state.ownedAccessories.includes(item.id)) {
        showToast('이미 보유 중인 아이템이에요!', 'info', '👗', 2000);
        return;
      }

      if (state.stats.coins < item.price) {
        showToast('코인이 부족해요! 퀘스트를 완료해 보세요.', 'warning', '🪙', 2600);
        return;
      }

      setState((prev) => ({
        ...prev,
        stats: {
          ...prev.stats,
          coins: prev.stats.coins - item.price,
          mood: clamp(prev.stats.mood + 5, 0, 100),
        },
        ownedAccessories: [...prev.ownedAccessories, item.id],
        equipped: {
          ...prev.equipped,
          [item.slot]: item.id,
        },
      }));

      triggerReaction('jump', {
        particles: createParticles(['✨', '🎀', '💖', '⭐'], 10, 50),
        labels: [
          {
            id: `l-item-${Date.now()}`,
            text: `${item.name} 착용 완료!`,
            x: 50,
            y: 26,
            colorClass: 'bg-white text-peach-600 border-peach-200',
          },
        ],
        duration: 950,
        scrollToStage: true,
      });

      showToast(
        `${item.name} 구매 완료! 바로 입혀드렸어요 ✨`,
        'celebrate',
        item.emoji,
        2600
      );
    },
    [showToast, state.ownedAccessories, state.stats.coins, triggerReaction]
  );

  // 옷장: 부위별 착용 / 해제 토글
  const handleToggleEquip = useCallback(
    (itemId) => {
      const item = ACCESSORY_MAP[itemId];
      if (!item) return;

      const isCurrentlyEquipped = state.equipped[item.slot] === itemId;
      setState((prev) => ({
        ...prev,
        equipped: {
          ...prev.equipped,
          [item.slot]: prev.equipped[item.slot] === itemId ? null : itemId,
        },
      }));

      if (!isCurrentlyEquipped) {
        triggerReaction('pet', {
          particles: createParticles(['✨', '💫'], 5, 36),
          duration: 550,
        });
        showToast(
          `${SLOT_MAP[item.slot]?.label}에 ${item.name}을(를) 착용했어요`,
          'success',
          item.emoji,
          1800
        );
      } else {
        showToast(`${item.name}을(를) 해제했어요`, 'info', '👗', 1600);
      }
    },
    [showToast, state.equipped, triggerReaction]
  );

  const handleClearEquipped = useCallback(() => {
    setState((prev) => ({
      ...prev,
      equipped: { head: null, eyes: null, neck: null },
    }));
    showToast('착용 중인 악세서리를 모두 해제했어요', 'info', '✨', 1800);
  }, [showToast]);

  // 설정: 강아지 품종 변경
  const handleChangeBreed = useCallback(
    (breedId) => {
      const breed = BREED_MAP[breedId];
      if (!breed) return;
      setState((prev) => ({
        ...prev,
        dog: { ...prev.dog, breed: breedId },
      }));
      triggerReaction('jump', {
        particles: createParticles(['✨', '🐾', '💖'], 7, 42),
        duration: 850,
      });
      showToast(`${breed.name}(으)로 변경했어요!`, 'success', '🐶', 2000);
    },
    [showToast, triggerReaction]
  );

  // 설정: 이름 변경
  const handleChangeName = useCallback(
    (name) => {
      setState((prev) => ({
        ...prev,
        dog: { ...prev.dog, name },
      }));
      showToast(`이름이 '${name}'(으)로 변경됐어요!`, 'success', '🏷️', 2000);
    },
    [showToast]
  );

  // 설정: JSON 백업 데이터 복원
  const handleRestoreBackup = useCallback(
    (jsonText) => {
      const result = parseAndValidateBackup(jsonText);
      if (!result.ok) {
        showToast(result.error, 'warning', '⚠️', 3200);
        return false;
      }

      setState(result.state);
      saveState(result.state);
      triggerReaction('jump', {
        particles: createParticles(['✨', '💖', '🐾', '🎉'], 9, 48),
        labels: [
          {
            id: `l-restore-${Date.now()}`,
            text: '복원 완료! 다시 만나서 반가워!',
            x: 50,
            y: 26,
            colorClass: 'bg-emerald-50 text-emerald-700 border-emerald-200',
          },
        ],
        duration: 950,
        scrollToStage: true,
      });
      showToast(
        `${result.state.dog.name}(Lv.${result.state.stats.level}) 데이터를 성공적으로 복원했어요!`,
        'celebrate',
        '🎉',
        3200
      );
      return true;
    },
    [showToast, triggerReaction]
  );

  // 설정: 전체 데이터 초기화
  const handleResetAll = useCallback(() => {
    clearState();
    setState(createDefaultState());
    setActiveTab('quests');
    setPraise(null);
    setEffects({ particles: [], labels: [] });
    setReaction({ type: 'idle', seq: 0 });
    showToast('모든 데이터가 초기화됐어요', 'info', '🔄', 2200);
  }, [showToast]);

  // 온보딩 화면
  if (!state.hasOnboarded) {
    return (
      <>
        <Toast toast={toast} />
        <OnboardingView onComplete={handleCompleteOnboarding} />
      </>
    );
  }

  const incompleteCount = state.quests.filter((q) => !q.completed).length;

  return (
    <div className="min-h-screen w-full bg-[#F5EADF] flex justify-center">
      {/* 모바일 퍼스트 앱 프레임 */}
      <div className="relative flex min-h-screen w-full max-w-[440px] flex-col bg-cream-100 shadow-[0_0_50px_-15px_rgba(92,62,40,0.22)]">
        <Toast toast={toast} />

        {/* 메인 스크롤 영역 */}
        <main className="flex-1 custom-scroll px-4 pt-3.5 pb-6 space-y-3.5">
          {/* 상단 상태 바 */}
          <StatusHeader dog={state.dog} stats={state.stats} />

          {/* 중앙 강아지 스테이지 */}
          <div ref={stageTopRef}>
            <DogStage
              dog={state.dog}
              stats={state.stats}
              equipped={state.equipped}
              reaction={reaction}
              praise={praise}
              effects={effects}
              onPetDog={handlePetDog}
            />
          </div>

          {/* 활성 탭 콘텐츠 */}
          <section aria-label="탭 내용" className="pt-0.5">
            {activeTab === 'quests' && (
              <QuestTab
                quests={state.quests}
                onAddQuest={handleAddQuest}
                onToggleQuest={handleToggleQuest}
                onDeleteQuest={handleDeleteQuest}
              />
            )}

            {activeTab === 'shop' && (
              <ShopTab
                coins={state.stats.coins}
                ownedAccessories={state.ownedAccessories}
                equipped={state.equipped}
                onBuySnack={handleBuySnack}
                onBuyAccessory={handleBuyAccessory}
                onGoCloset={() => setActiveTab('closet')}
              />
            )}

            {activeTab === 'closet' && (
              <ClosetTab
                ownedAccessories={state.ownedAccessories}
                equipped={state.equipped}
                onToggleEquip={handleToggleEquip}
                onClearAll={handleClearEquipped}
                onGoShop={() => setActiveTab('shop')}
              />
            )}

            {activeTab === 'settings' && (
              <SettingsTab
                state={state}
                dog={state.dog}
                stats={state.stats}
                ownedCount={state.ownedAccessories.length}
                totalCompletedCount={state.totalCompletedCount}
                onChangeBreed={handleChangeBreed}
                onChangeName={handleChangeName}
                onRestoreBackup={handleRestoreBackup}
                onNotify={showToast}
                onResetAll={handleResetAll}
              />
            )}
          </section>
        </main>

        {/* 하단 탭 네비게이션 */}
        <BottomNav
          activeTab={activeTab}
          onChangeTab={setActiveTab}
          incompleteCount={incompleteCount}
          ownedCount={state.ownedAccessories.length}
        />
      </div>
    </div>
  );
}
