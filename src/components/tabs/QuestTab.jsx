import React, { useMemo, useState } from 'react';
import { PRIORITIES, PRIORITY_LIST } from '../../data/catalog';

export default function QuestTab({
  quests,
  onAddQuest,
  onToggleQuest,
  onDeleteQuest,
}) {
  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState('A');
  const [sortMode, setSortMode] = useState('incomplete'); // 'incomplete' | 'priority'

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) return;
    onAddQuest({ title: trimmed, priority });
    setTitle('');
  };

  const sortedQuests = useMemo(() => {
    const list = [...quests];
    if (sortMode === 'priority') {
      list.sort((a, b) => {
        const pDiff = PRIORITIES[a.priority].order - PRIORITIES[b.priority].order;
        if (pDiff !== 0) return pDiff;
        if (a.completed !== b.completed) return a.completed ? 1 : -1;
        return b.createdAt - a.createdAt;
      });
    } else {
      list.sort((a, b) => {
        if (a.completed !== b.completed) return a.completed ? 1 : -1;
        const pDiff = PRIORITIES[a.priority].order - PRIORITIES[b.priority].order;
        if (pDiff !== 0) return pDiff;
        return b.createdAt - a.createdAt;
      });
    }
    return list;
  }, [quests, sortMode]);

  const completedCount = quests.filter((q) => q.completed).length;
  const remainingCount = quests.length - completedCount;

  return (
    <div className="space-y-3 animate-fade-up">
      {/* 퀘스트 추가 폼 카드 */}
      <form
        onSubmit={handleSubmit}
        className="rounded-3xl border border-cream-300/90 bg-white p-3.5 shadow-soft"
      >
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-sm font-bold text-cocoa-900 flex items-center gap-1.5">
            <span>➕</span>
            <span>새 퀘스트 추가</span>
          </h2>
          <span className="text-[11px] text-cocoa-400">완료 시 코인 &amp; XP 지급</span>
        </div>

        <div className="flex gap-2">
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="예: 영단어 20개 외우기"
            maxLength={50}
            className="flex-1 min-w-0 rounded-2xl border border-cream-300 bg-cream-50 px-3.5 py-2.5 text-sm text-cocoa-900 placeholder:text-cocoa-400 focus:border-peach-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-peach-100 transition"
          />
          <button
            type="submit"
            disabled={!title.trim()}
            className="shrink-0 rounded-2xl bg-peach-500 px-4 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-peach-600 active:scale-95 disabled:opacity-45 disabled:active:scale-100"
          >
            추가
          </button>
        </div>

        {/* 중요도(우선순위) 선택 */}
        <div className="mt-2.5 grid grid-cols-3 gap-1.5">
          {PRIORITY_LIST.map((p) => {
            const isSelected = priority === p.id;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => setPriority(p.id)}
                className={`rounded-xl border px-2 py-1.5 text-center transition active:scale-95 ${
                  isSelected
                    ? p.activeBtnClass
                    : 'border-cream-300 bg-cream-50 text-cocoa-700 hover:bg-cream-100'
                }`}
              >
                <div className="text-xs font-extrabold leading-tight">
                  {p.label} · {p.subLabel.split(' / ')[0]}
                </div>
                <div className={`text-[10px] mt-0.5 ${isSelected ? 'text-white/90' : 'text-cocoa-400'}`}>
                  +{p.coins}코인 / +{p.xp}XP
                </div>
              </button>
            );
          })}
        </div>
      </form>

      {/* 정렬 필터 & 진행 현황 */}
      <div className="flex items-center justify-between gap-2 px-1">
        <div className="flex items-center gap-1.5 text-xs font-bold text-cocoa-500">
          <span>남은 퀘스트</span>
          <span className="rounded-full bg-peach-100 px-2 py-0.5 text-peach-600 tabular-nums">
            {remainingCount}
          </span>
          <span className="text-cocoa-400 font-normal">/ 완료 {completedCount}</span>
        </div>

        <div className="inline-flex rounded-xl border border-cream-300 bg-white p-0.5 shadow-sm">
          <button
            type="button"
            onClick={() => setSortMode('incomplete')}
            className={`rounded-lg px-2.5 py-1 text-[11px] font-bold transition ${
              sortMode === 'incomplete'
                ? 'bg-cocoa-900 text-cream-50'
                : 'text-cocoa-500 hover:text-cocoa-700'
            }`}
          >
            미완료 먼저
          </button>
          <button
            type="button"
            onClick={() => setSortMode('priority')}
            className={`rounded-lg px-2.5 py-1 text-[11px] font-bold transition ${
              sortMode === 'priority'
                ? 'bg-cocoa-900 text-cream-50'
                : 'text-cocoa-500 hover:text-cocoa-700'
            }`}
          >
            우선순위 순
          </button>
        </div>
      </div>

      {/* 퀘스트 목록 */}
      {sortedQuests.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-cream-400 bg-white/70 py-10 px-4 text-center">
          <p className="text-3xl mb-2">📝</p>
          <p className="text-sm font-bold text-cocoa-700">등록된 퀘스트가 없어요</p>
          <p className="text-xs text-cocoa-400 mt-1">위 입력창에서 오늘의 퀘스트를 추가해 보세요!</p>
        </div>
      ) : (
        <ul className="space-y-2.5">
          {sortedQuests.map((quest) => {
            const p = PRIORITIES[quest.priority] || PRIORITIES.A;
            return (
              <li
                key={quest.id}
                className={`group flex items-center gap-3 rounded-2xl border p-3 shadow-soft transition-all duration-200 ${
                  quest.completed
                    ? 'border-cream-200 bg-cream-50/80 opacity-80'
                    : 'border-cream-300/90 bg-white hover:border-peach-300'
                }`}
              >
                {/* 완료 체크 버튼 */}
                <button
                  type="button"
                  onClick={() => onToggleQuest(quest.id)}
                  aria-label={quest.completed ? '퀘스트 완료 되돌리기' : '퀘스트 완료하기'}
                  title={quest.completed ? '클릭하여 완료 취소' : '클릭하여 완료'}
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 transition-all active:scale-90 ${
                    quest.completed
                      ? 'border-sage-500 bg-sage-500 text-white shadow-sm'
                      : 'border-cream-400 bg-white text-transparent hover:border-peach-400 hover:bg-peach-50'
                  }`}
                >
                  <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none">
                    <path
                      d="M5 10.5L8.5 14L15 6.5"
                      stroke="currentColor"
                      strokeWidth="2.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>

                {/* 내용 & 뱃지 */}
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-1.5 mb-1">
                    <span
                      className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-extrabold leading-none ${p.badgeClass}`}
                    >
                      <span className={`h-1.5 w-1.5 rounded-full ${p.dotClass}`} />
                      {p.label}
                    </span>
                    <span className="text-[11px] font-semibold text-amber-700">
                      +{p.coins}💰
                    </span>
                    <span className="text-[11px] font-semibold text-peach-600">
                      +{p.xp}XP
                    </span>
                    {quest.completed && (
                      <span className="rounded-full bg-sage-100 px-2 py-0.5 text-[10px] font-bold text-sage-500">
                        완료됨
                      </span>
                    )}
                  </div>

                  <p
                    className={`text-sm font-semibold break-words leading-snug ${
                      quest.completed ? 'line-through text-cocoa-400' : 'text-cocoa-900'
                    }`}
                  >
                    {quest.title}
                  </p>
                </div>

                {/* 되돌리기(완료 시) & 삭제 버튼 */}
                <div className="flex shrink-0 items-center gap-1">
                  {quest.completed && (
                    <button
                      type="button"
                      onClick={() => onToggleQuest(quest.id)}
                      className="rounded-xl border border-cream-300 bg-white px-2 py-1 text-[11px] font-bold text-cocoa-500 hover:bg-cream-100 active:scale-95 transition"
                      title="완료 취소"
                    >
                      되돌리기
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => onDeleteQuest(quest.id)}
                    aria-label="퀘스트 삭제"
                    title="삭제"
                    className="flex h-8 w-8 items-center justify-center rounded-xl text-cocoa-400 hover:bg-rose-50 hover:text-rose-500 active:scale-90 transition"
                  >
                    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.2">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M6 7h12M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2m-7 0 1 12a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2l1-12" />
                    </svg>
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
