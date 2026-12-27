import React, { useMemo, useState } from 'react';
import {
  CATEGORY_MAP,
  DEFAULT_CATEGORY,
  PRIORITIES,
  PRIORITY_LIST,
  ROUTINE_ALL_CLEAR_BONUS_COINS,
  STREAK_MILESTONES,
} from '../../data/catalog';
import { addDays, getKoreanWeekday, parseDateStr } from '../../utils/date';
import { getActiveStreakDays } from '../../utils/storage';
import {
  CategoryBadge,
  CategoryFilterChips,
  CategoryPicker,
} from '../ui/CategoryChips';
import ProgressBar from '../ui/ProgressBar';

function RoutineFormCard({
  heading = '새 일일 루틴 추가',
  submitLabel = '추가',
  initialTitle = '',
  initialPriority = 'A',
  initialCategory = DEFAULT_CATEGORY,
  onSubmit,
  onCancel = null,
  compact = false,
}) {
  const [title, setTitle] = useState(initialTitle);
  const [priority, setPriority] = useState(initialPriority);
  const [category, setCategory] = useState(
    CATEGORY_MAP[initialCategory] ? initialCategory : DEFAULT_CATEGORY
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) return;
    onSubmit({ title: trimmed, priority, category });
    if (!onCancel) {
      setTitle('');
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className={
        compact
          ? 'rounded-2xl border border-sage-400/50 bg-cream-50 p-3 space-y-2.5'
          : 'rounded-3xl border border-cream-300/90 bg-white p-3.5 shadow-soft space-y-2.5'
      }
    >
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-bold text-cocoa-900 flex items-center gap-1.5">
          <span>{onCancel ? '✏️' : '🔁'}</span>
          <span>{heading}</span>
        </h2>
        {onCancel ? (
          <button
            type="button"
            onClick={onCancel}
            className="text-[11px] font-bold text-cocoa-500 hover:text-cocoa-700"
          >
            닫기
          </button>
        ) : (
          <span className="text-[11px] text-cocoa-400">매일 자정 자동 초기화</span>
        )}
      </div>

      <div className="flex gap-2">
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="예: 물 1컵 마시기, 영양제 챙기기"
          maxLength={50}
          className="flex-1 min-w-0 rounded-2xl border border-cream-300 bg-cream-50 px-3.5 py-2.5 text-sm text-cocoa-900 placeholder:text-cocoa-400 focus:border-peach-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-peach-100 transition"
        />
        <button
          type="submit"
          disabled={!title.trim()}
          className="shrink-0 rounded-2xl bg-sage-500 px-4 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-emerald-600 active:scale-95 disabled:opacity-45 disabled:active:scale-100"
        >
          {submitLabel}
        </button>
      </div>

      {/* 카테고리 선택 */}
      <div>
        <p className="text-[10px] font-bold text-cocoa-400 mb-1 px-0.5">카테고리</p>
        <CategoryPicker value={category} onChange={setCategory} compact />
      </div>

      {/* 중요도 선택 */}
      <div>
        <p className="text-[10px] font-bold text-cocoa-400 mb-1 px-0.5">중요도</p>
        <div className="grid grid-cols-3 gap-1.5">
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
      </div>

      {onCancel && (
        <div className="flex justify-end pt-0.5">
          <button
            type="button"
            onClick={onCancel}
            className="rounded-xl border border-cream-300 bg-white px-3 py-1.5 text-xs font-bold text-cocoa-600 hover:bg-cream-100 transition"
          >
            취소
          </button>
        </div>
      )}
    </form>
  );
}

export default function RoutineTab({
  routines,
  streak,
  todayStr,
  lastRoutineAllClearDate,
  onAddRoutine,
  onUpdateRoutine,
  onToggleRoutine,
  onDeleteRoutine,
}) {
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [editingId, setEditingId] = useState(null);

  const totalCount = routines.length;
  const completedCount = routines.filter((r) => r.completed).length;
  const percent = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;
  const allClearedToday = totalCount > 0 && completedCount === totalCount;
  const bonusClaimedToday = lastRoutineAllClearDate === todayStr;

  const activeStreak = getActiveStreakDays(streak, todayStr);
  const bestStreak = Math.max(activeStreak, streak?.best || 0);
  const nextMilestone = STREAK_MILESTONES.find((m) => m.days > activeStreak) || null;
  const completedTodayForStreak = streak?.lastCompletedDate === todayStr;

  const todayLabel = useMemo(() => {
    const todayDate = parseDateStr(todayStr) || new Date();
    const weekday = getKoreanWeekday(todayStr) || ['일', '월', '화', '수', '목', '금', '토'][todayDate.getDay()];
    return `${todayDate.getFullYear()}년 ${todayDate.getMonth() + 1}월 ${todayDate.getDate()}일 (${weekday})`;
  }, [todayStr]);

  const weekDays = useMemo(() => {
    const todayDate = parseDateStr(todayStr) || new Date();
    const dayOfWeek = todayDate.getDay(); // 0(일) ~ 6(토)
    const offsetFromMonday = dayOfWeek === 0 ? -6 : 1 - dayOfWeek;
    const mondayStr = addDays(todayStr, offsetFromMonday);
    const labels = ['월', '화', '수', '목', '금', '토', '일'];
    const streakEndStr = streak?.lastCompletedDate || null;
    const streakStartStr =
      activeStreak > 0 && streakEndStr ? addDays(streakEndStr, -(activeStreak - 1)) : null;

    return labels.map((label, idx) => {
      const dateStr = addDays(mondayStr, idx);
      const parsed = parseDateStr(dateStr);
      const isToday = dateStr === todayStr;
      const isFuture = dateStr > todayStr;
      const isAllClear =
        (isToday && (allClearedToday || bonusClaimedToday)) ||
        (!isFuture && dateStr === lastRoutineAllClearDate);
      const isPartialToday = isToday && !isAllClear && completedCount > 0;
      const inStreak =
        !isFuture &&
        Boolean(streakStartStr && streakEndStr && dateStr >= streakStartStr && dateStr <= streakEndStr);

      return {
        dateStr,
        label,
        day: parsed ? parsed.getDate() : '',
        isToday,
        isFuture,
        isAllClear,
        isPartialToday,
        inStreak,
      };
    });
  }, [todayStr, activeStreak, streak?.lastCompletedDate, allClearedToday, bonusClaimedToday, lastRoutineAllClearDate, completedCount]);

  // 카테고리별 전체 루틴 개수 (칩 뱃지)
  const categoryCounts = useMemo(() => {
    const counts = { all: 0 };
    for (const r of routines) {
      if (r.completed) continue;
      const catId = CATEGORY_MAP[r.category] ? r.category : DEFAULT_CATEGORY;
      counts.all += 1;
      counts[catId] = (counts[catId] || 0) + 1;
    }
    return counts;
  }, [routines]);

  const filteredRoutines = useMemo(() => {
    const base =
      categoryFilter === 'all'
        ? routines
        : routines.filter(
            (r) => (CATEGORY_MAP[r.category] ? r.category : DEFAULT_CATEGORY) === categoryFilter
          );

    return [...base].sort((a, b) => {
      if (a.completed !== b.completed) return a.completed ? 1 : -1;
      const pA = PRIORITIES[a.priority] ? PRIORITIES[a.priority].order : 1;
      const pB = PRIORITIES[b.priority] ? PRIORITIES[b.priority].order : 1;
      if (pA !== pB) return pA - pB;
      return (b.createdAt || 0) - (a.createdAt || 0);
    });
  }, [routines, categoryFilter]);

  return (
    <div className="space-y-3 animate-fade-up">
      {/* 오늘 날짜 및 주간(월~일) 미니 스트립 */}
      <section className="rounded-3xl border border-cream-300/90 bg-white px-4 py-3 shadow-soft space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <p className="text-sm font-extrabold text-cocoa-900 tabular-nums">
            {todayLabel}
          </p>
          <span className="text-[11px] font-bold text-sage-500 whitespace-nowrap tabular-nums">
            {allClearedToday || bonusClaimedToday
              ? '오늘 완료'
              : completedCount > 0
                ? `${completedCount}/${totalCount} 진행`
                : '이번 주'}
          </span>
        </div>

        <div className="grid grid-cols-7 gap-1">
          {weekDays.map((d) => {
            const indicator = d.isFuture ? null : d.isAllClear ? (
              <span className="text-[10px] font-extrabold leading-none text-emerald-600" aria-label="완료">
                ✓
              </span>
            ) : d.isPartialToday || d.inStreak ? (
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  d.isPartialToday ? 'bg-sage-500' : 'bg-orange-400'
                }`}
                aria-label="달성"
              />
            ) : (
              <span className="h-1.5 w-1.5 rounded-full bg-cream-200" aria-label="미달성" />
            );

            return (
              <div
                key={d.dateStr}
                className={`flex flex-col items-center justify-center rounded-2xl border py-1.5 px-0.5 transition ${
                  d.isToday
                    ? 'border-sage-400 bg-sage-100/70 shadow-sm'
                    : d.isFuture
                      ? 'border-transparent bg-cream-50/60 opacity-50'
                      : 'border-cream-200/80 bg-cream-50/70'
                }`}
              >
                <span
                  className={`text-[10px] font-bold leading-none ${
                    d.isToday ? 'text-emerald-700' : 'text-cocoa-400'
                  }`}
                >
                  {d.label}
                </span>
                <span
                  className={`mt-1 text-xs font-extrabold leading-none tabular-nums ${
                    d.isToday ? 'text-cocoa-900' : 'text-cocoa-600'
                  }`}
                >
                  {d.day}
                </span>
                <div className="mt-1 flex h-2.5 items-center justify-center">
                  {indicator}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 오늘 루틴 진행률 카드 */}
      <section className="rounded-3xl border border-cream-300/90 bg-white p-4 shadow-soft space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <div>
            <h2 className="text-sm font-bold text-cocoa-900 flex items-center gap-1.5">
              <span>🔁</span>
              <span>오늘 루틴 진행률</span>
            </h2>
            <p className="text-[11px] text-cocoa-500 mt-0.5 tabular-nums">
              {totalCount === 0
                ? '루틴을 추가해 매일 습관을 만들어 보세요'
                : `${completedCount}/${totalCount} 완료 (${percent}%)`}
            </p>
          </div>

          <span
            className={`shrink-0 rounded-full border px-2.5 py-1 text-[10px] font-extrabold whitespace-nowrap ${
              bonusClaimedToday || allClearedToday
                ? 'border-emerald-200 bg-emerald-50 text-emerald-700'
                : 'border-amber-200 bg-honey-100 text-amber-800'
            }`}
          >
            {bonusClaimedToday
              ? `올클리어 +${ROUTINE_ALL_CLEAR_BONUS_COINS}💰 완료`
              : `100% 보너스 +${ROUTINE_ALL_CLEAR_BONUS_COINS}💰`}
          </span>
        </div>

        <ProgressBar
          value={completedCount}
          max={totalCount > 0 ? totalCount : 1}
          trackClass="bg-sage-100/80"
          fillClass={
            allClearedToday
              ? 'bg-gradient-to-r from-emerald-400 to-teal-500'
              : 'bg-gradient-to-r from-sage-400 to-emerald-500'
          }
          heightClass="h-3"
        />

        {/* 연속 달성(스트릭) 미니 요약 바 */}
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-orange-200/70 bg-gradient-to-r from-orange-50 to-amber-50/70 px-3 py-2">
          <div className="flex items-center gap-2 min-w-0">
            <span className="text-base leading-none">🔥</span>
            <div className="leading-tight">
              <p className="text-xs font-extrabold text-orange-800 tabular-nums">
                {activeStreak > 0 ? `${activeStreak}일 연속 달성 중!` : '오늘 첫 달성으로 스트릭 시작!'}
              </p>
              <p className="text-[10px] text-orange-700/80 tabular-nums">
                최장 기록 {bestStreak}일
                {completedTodayForStreak ? ' · 오늘 출석 완료' : ''}
              </p>
            </div>
          </div>

          {nextMilestone ? (
            <span className="shrink-0 rounded-full bg-white/90 border border-orange-200 px-2 py-0.5 text-[10px] font-bold text-orange-700 whitespace-nowrap tabular-nums">
              {nextMilestone.days}일까지 {nextMilestone.days - activeStreak}일 · +{nextMilestone.coins}💰
            </span>
          ) : (
            <span className="shrink-0 rounded-full bg-amber-400 px-2 py-0.5 text-[10px] font-extrabold text-white whitespace-nowrap">
              👑 전설의 마스터!
            </span>
          )}
        </div>
      </section>

      {/* 카테고리 필터 칩 */}
      <CategoryFilterChips
        value={categoryFilter}
        onChange={setCategoryFilter}
        counts={categoryCounts}
      />

      {/* 일일 루틴 추가 폼 */}
      <RoutineFormCard
        heading="새 일일 루틴 추가"
        submitLabel="추가"
        initialCategory={categoryFilter === 'all' ? DEFAULT_CATEGORY : categoryFilter}
        onSubmit={onAddRoutine}
      />

      {/* 루틴 목록 */}
      {filteredRoutines.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-cream-400 bg-white/70 py-9 px-4 text-center">
          <p className="text-3xl mb-1.5">🌱</p>
          <p className="text-sm font-bold text-cocoa-700">
            {categoryFilter === 'all'
              ? '등록된 일일 루틴이 없어요'
              : '이 카테고리에 루틴이 없어요'}
          </p>
          <p className="text-xs text-cocoa-400 mt-1">
            매일 반복하고 싶은 작은 습관을 위에서 추가해 보세요!
          </p>
        </div>
      ) : (
        <ul className="space-y-2">
          {filteredRoutines.map((routine) => {
            if (editingId === routine.id) {
              return (
                <li key={routine.id}>
                  <RoutineFormCard
                    compact
                    heading="루틴 수정"
                    submitLabel="저장"
                    initialTitle={routine.title}
                    initialPriority={routine.priority}
                    initialCategory={routine.category || DEFAULT_CATEGORY}
                    onSubmit={(updated) => {
                      onUpdateRoutine(routine.id, updated);
                      setEditingId(null);
                    }}
                    onCancel={() => setEditingId(null)}
                  />
                </li>
              );
            }

            const p = PRIORITIES[routine.priority] || PRIORITIES.A;
            return (
              <li
                key={routine.id}
                className={`group flex items-center gap-2.5 rounded-2xl border p-3 shadow-soft transition-all duration-200 ${
                  routine.completed
                    ? 'border-cream-200 bg-cream-50/80 opacity-80'
                    : 'border-cream-300/90 bg-white hover:border-sage-400'
                }`}
              >
                <button
                  type="button"
                  onClick={() => onToggleRoutine(routine.id)}
                  aria-label={routine.completed ? '루틴 완료 되돌리기' : '루틴 완료하기'}
                  title={routine.completed ? '클릭하여 완료 취소' : '클릭하여 완료'}
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 transition-all active:scale-90 ${
                    routine.completed
                      ? 'border-sage-500 bg-sage-500 text-white shadow-sm'
                      : 'border-cream-400 bg-white text-transparent hover:border-sage-400 hover:bg-sage-100'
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

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-1 mb-1">
                    <span
                      className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-extrabold leading-none ${p.badgeClass}`}
                    >
                      <span className={`h-1.5 w-1.5 rounded-full ${p.dotClass}`} />
                      {p.label}
                    </span>
                    <CategoryBadge categoryId={routine.category} />
                    <span className="text-[10px] font-semibold text-amber-700">+{p.coins}💰</span>
                    <span className="text-[10px] font-semibold text-peach-600">+{p.xp}XP</span>
                    {routine.completed ? (
                      <span className="inline-flex items-center gap-0.5 rounded-full border border-emerald-200 bg-emerald-50 px-1.5 py-0.5 text-[10px] font-bold text-emerald-700 leading-none">
                        <span>✓</span>
                        <span>오늘 완료</span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-0.5 rounded-full border border-cream-300 bg-cream-50 px-1.5 py-0.5 text-[10px] font-bold text-cocoa-500 leading-none">
                        <span>오늘 대기</span>
                      </span>
                    )}
                  </div>

                  <p
                    className={`text-sm font-semibold break-words leading-snug ${
                      routine.completed ? 'line-through text-cocoa-400' : 'text-cocoa-900'
                    }`}
                  >
                    {routine.title}
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-0.5">
                  {routine.completed ? (
                    <button
                      type="button"
                      onClick={() => onToggleRoutine(routine.id)}
                      className="rounded-xl border border-cream-300 bg-white px-2 py-1 text-[10px] font-bold text-cocoa-500 hover:bg-cream-100 active:scale-95 transition"
                      title="완료 취소"
                    >
                      되돌리기
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setEditingId(routine.id)}
                      aria-label="루틴 수정"
                      title="수정"
                      className="flex h-7 w-7 items-center justify-center rounded-xl text-cocoa-400 hover:bg-peach-50 hover:text-peach-600 active:scale-90 transition"
                    >
                      <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2.2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 3.487a2.121 2.121 0 1 1 3 3L7.5 18.85 3 20l1.15-4.5L16.862 3.487Z" />
                      </svg>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => onDeleteRoutine(routine.id)}
                    aria-label="루틴 삭제"
                    title="삭제"
                    className="flex h-7 w-7 items-center justify-center rounded-xl text-cocoa-400 hover:bg-rose-50 hover:text-rose-500 active:scale-90 transition"
                  >
                    <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2.2">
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
