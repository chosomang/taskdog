import React, { useMemo, useRef, useState } from 'react';
import {
  CATEGORY_MAP,
  DEFAULT_CATEGORY,
  PRIORITIES,
  PRIORITY_LIST,
} from '../../data/catalog';
import {
  formatMonthDayLabel,
  formatRelativeDayLabel,
  getUpcomingDates,
  isValidDateStr,
  parseDateStr,
} from '../../utils/date';
import {
  CategoryBadge,
  CategoryFilterChips,
  CategoryPicker,
} from '../ui/CategoryChips';
import QuestCalendar from './QuestCalendar';

function sortQuests(list, sortMode) {
  const copy = [...list];
  copy.sort((a, b) => {
    const pA = PRIORITIES[a.priority] ? PRIORITIES[a.priority].order : 1;
    const pB = PRIORITIES[b.priority] ? PRIORITIES[b.priority].order : 1;
    if (sortMode === 'priority') {
      if (pA !== pB) return pA - pB;
      if (a.completed !== b.completed) return a.completed ? 1 : -1;
      return (b.createdAt || 0) - (a.createdAt || 0);
    }
    if (a.completed !== b.completed) return a.completed ? 1 : -1;
    if (pA !== pB) return pA - pB;
    return (b.createdAt || 0) - (a.createdAt || 0);
  });
  return copy;
}

function QuestFormCard({
  heading = '새 퀘스트 추가',
  submitLabel = '추가',
  initialTitle = '',
  initialPriority = 'A',
  initialCategory = DEFAULT_CATEGORY,
  initialDueDate = '',
  titleInputRef = null,
  onSubmit,
  onCancel = null,
  compact = false,
}) {
  const [title, setTitle] = useState(initialTitle);
  const [priority, setPriority] = useState(initialPriority);
  const [category, setCategory] = useState(
    CATEGORY_MAP[initialCategory] ? initialCategory : DEFAULT_CATEGORY
  );
  const [dueDate, setDueDate] = useState(
    isValidDateStr(initialDueDate) ? initialDueDate : ''
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) return;
    onSubmit({
      title: trimmed,
      priority,
      category,
      dueDate: isValidDateStr(dueDate) ? dueDate : null,
    });
    if (!onCancel) {
      setTitle('');
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className={
        compact
          ? 'rounded-2xl border border-peach-200 bg-cream-50 p-3 space-y-2.5'
          : 'rounded-3xl border border-cream-300/90 bg-white p-3.5 shadow-soft space-y-2.5'
      }
    >
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-bold text-cocoa-900 flex items-center gap-1.5">
          <span>{onCancel ? '✏️' : '➕'}</span>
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
          <span className="text-[11px] text-cocoa-400">완료 시 코인 &amp; XP 지급</span>
        )}
      </div>

      {/* 제목 입력 */}
      <div className="flex gap-2">
        <input
          ref={titleInputRef}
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
          {submitLabel}
        </button>
      </div>

      {/* 날짜 선택 + 날짜 없음 토글 */}
      <div className="flex items-center gap-2">
        <label className="sr-only" htmlFor={onCancel ? 'edit-quest-date' : 'new-quest-date'}>
          마감 날짜
        </label>
        <input
          id={onCancel ? 'edit-quest-date' : 'new-quest-date'}
          type="date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
          className="flex-1 min-w-0 rounded-xl border border-cream-300 bg-cream-50 px-3 py-1.5 text-xs font-semibold text-cocoa-900 focus:border-peach-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-peach-100"
        />
        <button
          type="button"
          onClick={() => setDueDate('')}
          className={`shrink-0 rounded-xl border px-2.5 py-1.5 text-[11px] font-bold transition active:scale-95 ${
            !dueDate
              ? 'border-cocoa-900 bg-cocoa-900 text-cream-50'
              : 'border-cream-300 bg-white text-cocoa-600 hover:bg-cream-100'
          }`}
        >
          날짜 없음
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
        <div className="flex justify-end gap-1.5 pt-0.5">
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

function QuestItem({
  quest,
  isEditing,
  onStartEdit,
  onCancelEdit,
  onUpdateQuest,
  onToggleQuest,
  onDeleteQuest,
  showDateBadge = false,
  todayStr,
}) {
  if (isEditing) {
    return (
      <li>
        <QuestFormCard
          compact
          heading="퀘스트 수정"
          submitLabel="저장"
          initialTitle={quest.title}
          initialPriority={quest.priority}
          initialCategory={quest.category || DEFAULT_CATEGORY}
          initialDueDate={quest.dueDate || ''}
          onSubmit={(updated) => {
            onUpdateQuest(quest.id, updated);
            onCancelEdit();
          }}
          onCancel={onCancelEdit}
        />
      </li>
    );
  }

  const p = PRIORITIES[quest.priority] || PRIORITIES.A;
  const isOverdue = Boolean(
    quest.dueDate && !quest.completed && quest.dueDate < todayStr
  );

  return (
    <li
      className={`group flex items-center gap-2.5 rounded-2xl border p-3 shadow-soft transition-all duration-200 ${
        quest.completed
          ? 'border-cream-200 bg-cream-50/80 opacity-80'
          : isOverdue
            ? 'border-orange-200 bg-orange-50/40 hover:border-orange-300'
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
        <div className="flex flex-wrap items-center gap-1 mb-1">
          <span
            className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-extrabold leading-none ${p.badgeClass}`}
          >
            <span className={`h-1.5 w-1.5 rounded-full ${p.dotClass}`} />
            {p.label}
          </span>
          <CategoryBadge categoryId={quest.category} />
          <span className="text-[10px] font-semibold text-amber-700">+{p.coins}💰</span>
          <span className="text-[10px] font-semibold text-peach-600">+{p.xp}XP</span>
          {showDateBadge && quest.dueDate && (
            <span
              className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold leading-none ${
                isOverdue
                  ? 'bg-orange-100 text-orange-700'
                  : 'bg-cream-200 text-cocoa-600'
              }`}
            >
              {quest.dueDate.slice(5)}
            </span>
          )}
          {quest.completed && (
            <span className="rounded-full bg-sage-100 px-1.5 py-0.5 text-[10px] font-bold text-sage-500 leading-none">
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

      {/* 수정 / 되돌리기 / 삭제 버튼 */}
      <div className="flex shrink-0 items-center gap-0.5">
        {quest.completed ? (
          <button
            type="button"
            onClick={() => onToggleQuest(quest.id)}
            className="rounded-xl border border-cream-300 bg-white px-2 py-1 text-[10px] font-bold text-cocoa-500 hover:bg-cream-100 active:scale-95 transition"
            title="완료 취소"
          >
            되돌리기
          </button>
        ) : (
          <button
            type="button"
            onClick={() => onStartEdit(quest.id)}
            aria-label="퀘스트 수정"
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
          onClick={() => onDeleteQuest(quest.id)}
          aria-label="퀘스트 삭제"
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
}

const VIEW_MODES = [
  { id: 'today', label: '오늘' },
  { id: 'week', label: '1주일' },
  { id: 'month', label: '1달' },
];

export default function QuestTab({
  quests,
  todayStr,
  onAddQuest,
  onUpdateQuest,
  onToggleQuest,
  onDeleteQuest,
  onMoveOverdueToToday,
}) {
  const [viewMode, setViewMode] = useState('today'); // 'today' | 'week' | 'month'
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [sortMode, setSortMode] = useState('incomplete'); // 'incomplete' | 'priority'
  const [hideCompleted, setHideCompleted] = useState(false);
  const [editingId, setEditingId] = useState(null);

  // 1달 캘린더 상태
  const todayDate = parseDateStr(todayStr) || new Date();
  const [calYear, setCalYear] = useState(todayDate.getFullYear());
  const [calMonth, setCalMonth] = useState(todayDate.getMonth());
  const [selectedDate, setSelectedDate] = useState(todayStr);

  // 추가 폼 열림/날짜 기본값 연동 (특히 1달/1주일 뷰에서 '+ 퀘스트 추가' 클릭 시)
  const [showAddForm, setShowAddForm] = useState(false);
  const [formKey, setFormKey] = useState(0);
  const [formDefaultDate, setFormDefaultDate] = useState(todayStr);
  const addInputRef = useRef(null);
  const formWrapperRef = useRef(null);

  const openAddFormWithDate = (dateStr) => {
    setFormDefaultDate(dateStr);
    setFormKey((k) => k + 1);
    setShowAddForm(true);
    setTimeout(() => {
      formWrapperRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      addInputRef.current?.focus();
    }, 40);
  };

  // 지난 날짜의 미완료 퀘스트 (전체 기준)
  const overdueQuests = useMemo(
    () =>
      quests.filter(
        (q) => !q.completed && isValidDateStr(q.dueDate) && q.dueDate < todayStr
      ),
    [quests, todayStr]
  );

  // 카테고리 필터 적용된 퀘스트
  const categoryFilteredQuests = useMemo(() => {
    if (categoryFilter === 'all') return quests;
    return quests.filter(
      (q) => (CATEGORY_MAP[q.category] ? q.category : DEFAULT_CATEGORY) === categoryFilter
    );
  }, [quests, categoryFilter]);

  // 카테고리별 미완료 수 (오늘/전체 기준 칩 뱃지용)
  const categoryCounts = useMemo(() => {
    const counts = { all: 0 };
    for (const q of quests) {
      if (q.completed) continue;
      const catId = CATEGORY_MAP[q.category] ? q.category : DEFAULT_CATEGORY;
      counts.all += 1;
      counts[catId] = (counts[catId] || 0) + 1;
    }
    return counts;
  }, [quests]);

  // 완료 숨기기 적용 도우미
  const applyCompletedFilter = (list) =>
    hideCompleted ? list.filter((q) => !q.completed) : list;

  // 오늘 뷰 데이터
  const todayQuestsAll = useMemo(
    () => categoryFilteredQuests.filter((q) => q.dueDate === todayStr),
    [categoryFilteredQuests, todayStr]
  );
  const undatedQuestsAll = useMemo(
    () => categoryFilteredQuests.filter((q) => !isValidDateStr(q.dueDate)),
    [categoryFilteredQuests]
  );
  const todayVisibleQuests = useMemo(
    () => sortQuests(applyCompletedFilter(todayQuestsAll), sortMode),
    [todayQuestsAll, hideCompleted, sortMode]
  );
  const undatedVisibleQuests = useMemo(
    () => sortQuests(applyCompletedFilter(undatedQuestsAll), sortMode),
    [undatedQuestsAll, hideCompleted, sortMode]
  );

  // 1주일 뷰 데이터 (오늘부터 7일간)
  const weekDates = useMemo(() => getUpcomingDates(todayStr, 7), [todayStr]);
  const weekGroups = useMemo(
    () =>
      weekDates.map((dateStr) => {
        const allForDay = categoryFilteredQuests.filter((q) => q.dueDate === dateStr);
        const visible = sortQuests(applyCompletedFilter(allForDay), sortMode);
        const remaining = allForDay.filter((q) => !q.completed).length;
        const completed = allForDay.length - remaining;
        return { dateStr, allForDay, visible, remaining, completed };
      }),
    [weekDates, categoryFilteredQuests, hideCompleted, sortMode]
  );

  // 1달 캘린더 상태 점 매핑 (주황: 미완료 있음, 초록: 모두 완료)
  const statusByDate = useMemo(() => {
    const grouped = {};
    for (const q of categoryFilteredQuests) {
      if (!isValidDateStr(q.dueDate)) continue;
      if (!grouped[q.dueDate]) {
        grouped[q.dueDate] = { total: 0, incomplete: 0 };
      }
      grouped[q.dueDate].total += 1;
      if (!q.completed) grouped[q.dueDate].incomplete += 1;
    }

    const result = {};
    for (const [dateStr, info] of Object.entries(grouped)) {
      if (info.total > 0) {
        result[dateStr] = info.incomplete > 0 ? 'pending' : 'done';
      }
    }
    return result;
  }, [categoryFilteredQuests]);

  const selectedDateQuestsAll = useMemo(
    () => categoryFilteredQuests.filter((q) => q.dueDate === selectedDate),
    [categoryFilteredQuests, selectedDate]
  );
  const selectedDateVisibleQuests = useMemo(
    () => sortQuests(applyCompletedFilter(selectedDateQuestsAll), sortMode),
    [selectedDateQuestsAll, hideCompleted, sortMode]
  );

  // 현재 뷰의 남은/완료 요약
  const viewStats = useMemo(() => {
    if (viewMode === 'today') {
      const combined = [...todayQuestsAll, ...undatedQuestsAll];
      const done = combined.filter((q) => q.completed).length;
      return { remaining: combined.length - done, done };
    }
    if (viewMode === 'week') {
      const weekSet = new Set(weekDates);
      const combined = categoryFilteredQuests.filter((q) => weekSet.has(q.dueDate));
      const done = combined.filter((q) => q.completed).length;
      return { remaining: combined.length - done, done };
    }
    const done = selectedDateQuestsAll.filter((q) => q.completed).length;
    return { remaining: selectedDateQuestsAll.length - done, done };
  }, [
    viewMode,
    todayQuestsAll,
    undatedQuestsAll,
    weekDates,
    categoryFilteredQuests,
    selectedDateQuestsAll,
  ]);

  const handleSelectViewMode = (mode) => {
    setViewMode(mode);
    setEditingId(null);
    if (mode === 'month') {
      const d = parseDateStr(selectedDate) || parseDateStr(todayStr) || new Date();
      setCalYear(d.getFullYear());
      setCalMonth(d.getMonth());
    }
    if (mode === 'today') {
      setFormDefaultDate(todayStr);
    }
  };

  const handlePrevMonth = () => {
    if (calMonth === 0) {
      setCalYear((y) => y - 1);
      setCalMonth(11);
    } else {
      setCalMonth((m) => m - 1);
    }
  };

  const handleNextMonth = () => {
    if (calMonth === 11) {
      setCalYear((y) => y + 1);
      setCalMonth(0);
    } else {
      setCalMonth((m) => m + 1);
    }
  };

  const handleGoToday = () => {
    const d = parseDateStr(todayStr) || new Date();
    setCalYear(d.getFullYear());
    setCalMonth(d.getMonth());
    setSelectedDate(todayStr);
    if (showAddForm) {
      setFormDefaultDate(todayStr);
      setFormKey((k) => k + 1);
    }
  };

  const handleCalendarSelectDate = (dateStr) => {
    setSelectedDate(dateStr);
    const d = parseDateStr(dateStr);
    if (d) {
      setCalYear(d.getFullYear());
      setCalMonth(d.getMonth());
    }
    if (showAddForm) {
      setFormDefaultDate(dateStr);
      setFormKey((k) => k + 1);
    }
  };

  const handleAddSubmit = (payload) => {
    onAddQuest(payload);
    if (viewMode === 'month') {
      if (isValidDateStr(payload.dueDate)) {
        handleCalendarSelectDate(payload.dueDate);
      }
      setShowAddForm(false);
    } else if (viewMode === 'week') {
      setShowAddForm(false);
    }
  };

  return (
    <div className="space-y-3 animate-fade-up">
      {/* 상단 3단 세그먼트 토글: 오늘 / 1주일 / 1달 */}
      <div
        className="grid grid-cols-3 gap-1 rounded-2xl border border-cream-300/90 bg-white p-1 shadow-soft"
        role="tablist"
        aria-label="퀘스트 기간 보기"
      >
        {VIEW_MODES.map((mode) => {
          const isActive = viewMode === mode.id;
          return (
            <button
              key={mode.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => handleSelectViewMode(mode.id)}
              className={`rounded-xl py-2 text-xs font-extrabold transition active:scale-[0.98] ${
                isActive
                  ? 'bg-peach-500 text-white shadow-sm'
                  : 'text-cocoa-500 hover:bg-cream-100 hover:text-cocoa-700'
              }`}
            >
              {mode.label}
            </button>
          );
        })}
      </div>

      {/* 카테고리 필터 칩 (가로 스크롤) */}
      <CategoryFilterChips
        value={categoryFilter}
        onChange={setCategoryFilter}
        counts={categoryCounts}
      />

      {/* 지난 날짜 미완료 알림 배너 (오늘 뷰) */}
      {viewMode === 'today' && overdueQuests.length > 0 && (
        <div className="flex items-center justify-between gap-2 rounded-2xl border border-orange-200 bg-orange-50/90 px-3.5 py-2.5 shadow-sm">
          <div className="min-w-0 flex-1">
            <p className="text-xs font-extrabold text-orange-800">
              ⏰ 지난 미완료 퀘스트 {overdueQuests.length}개
            </p>
            <p className="text-[11px] text-orange-700/80 truncate">
              오늘 일정으로 옮겨서 차근차근 해결해 보세요!
            </p>
          </div>
          <button
            type="button"
            onClick={onMoveOverdueToToday}
            className="shrink-0 rounded-xl bg-orange-500 px-3 py-1.5 text-[11px] font-extrabold text-white shadow-sm hover:bg-orange-600 active:scale-95 transition whitespace-nowrap"
          >
            오늘로 이동
          </button>
        </div>
      )}

      {/* 퀘스트 추가 폼 (오늘 뷰에서는 항상 노출, 1주일/1달 뷰에서는 필요 시 토글) */}
      {viewMode === 'today' && (
        <div ref={formWrapperRef}>
          <QuestFormCard
            key={`today-form-${formKey}-${todayStr}`}
            heading="새 퀘스트 추가"
            submitLabel="추가"
            initialDueDate={formDefaultDate || todayStr}
            initialCategory={categoryFilter === 'all' ? DEFAULT_CATEGORY : categoryFilter}
            titleInputRef={addInputRef}
            onSubmit={handleAddSubmit}
          />
        </div>
      )}

      {/* 1달 뷰: 월간 캘린더 */}
      {viewMode === 'month' && (
        <QuestCalendar
          viewYear={calYear}
          viewMonth={calMonth}
          selectedDate={selectedDate}
          todayStr={todayStr}
          statusByDate={statusByDate}
          onPrevMonth={handlePrevMonth}
          onNextMonth={handleNextMonth}
          onSelectDate={handleCalendarSelectDate}
          onGoToday={handleGoToday}
        />
      )}

      {/* 진행 현황 + 완료 숨기기/보기 + 정렬 토글 */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-0.5">
        <div className="flex items-center gap-1.5 text-xs font-bold text-cocoa-500">
          <span>남음</span>
          <span className="rounded-full bg-peach-100 px-2 py-0.5 text-peach-600 tabular-nums">
            {viewStats.remaining}
          </span>
          <span className="text-cocoa-400 font-normal">/ 완료 {viewStats.done}</span>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setHideCompleted((prev) => !prev)}
            className={`rounded-xl border px-2.5 py-1 text-[11px] font-bold transition active:scale-95 whitespace-nowrap ${
              hideCompleted
                ? 'border-sage-400 bg-sage-100 text-sage-500'
                : 'border-cream-300 bg-white text-cocoa-600 hover:bg-cream-50'
            }`}
          >
            {hideCompleted ? '완료 보기' : '완료 숨기기'}
          </button>

          <div className="inline-flex rounded-xl border border-cream-300 bg-white p-0.5 shadow-sm">
            <button
              type="button"
              onClick={() => setSortMode('incomplete')}
              className={`rounded-lg px-2 py-1 text-[10px] font-bold transition whitespace-nowrap ${
                sortMode === 'incomplete'
                  ? 'bg-cocoa-900 text-cream-50'
                  : 'text-cocoa-500 hover:text-cocoa-700'
              }`}
            >
              미완료순
            </button>
            <button
              type="button"
              onClick={() => setSortMode('priority')}
              className={`rounded-lg px-2 py-1 text-[10px] font-bold transition whitespace-nowrap ${
                sortMode === 'priority'
                  ? 'bg-cocoa-900 text-cream-50'
                  : 'text-cocoa-500 hover:text-cocoa-700'
              }`}
            >
              중요도순
            </button>
          </div>
        </div>
      </div>

      {/* === 오늘 뷰 === */}
      {viewMode === 'today' && (
        <div className="space-y-4">
          {todayVisibleQuests.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-cream-400 bg-white/70 py-8 px-4 text-center">
              <p className="text-3xl mb-1.5">{hideCompleted && todayQuestsAll.length > 0 ? '🎉' : '☀️'}</p>
              <p className="text-sm font-bold text-cocoa-700">
                {hideCompleted && todayQuestsAll.length > 0
                  ? '오늘 퀘스트를 모두 완료했어요!'
                  : '오늘 예정된 퀘스트가 없어요'}
              </p>
              <p className="text-xs text-cocoa-400 mt-1">
                {hideCompleted && todayQuestsAll.length > 0
                  ? '[완료 보기]를 눌러 완료된 항목을 확인할 수 있어요.'
                  : '위 입력창에서 오늘의 퀘스트를 추가해 보세요!'}
              </p>
            </div>
          ) : (
            <ul className="space-y-2">
              {todayVisibleQuests.map((quest) => (
                <QuestItem
                  key={quest.id}
                  quest={quest}
                  todayStr={todayStr}
                  isEditing={editingId === quest.id}
                  onStartEdit={setEditingId}
                  onCancelEdit={() => setEditingId(null)}
                  onUpdateQuest={onUpdateQuest}
                  onToggleQuest={onToggleQuest}
                  onDeleteQuest={onDeleteQuest}
                />
              ))}
            </ul>
          )}

          {/* 기존 날짜 없는 퀘스트 안전 표시 구역 */}
          {undatedQuestsAll.length > 0 && (
            <div className="space-y-2 pt-1">
              <div className="flex items-center justify-between px-1">
                <h3 className="text-xs font-extrabold text-cocoa-500 flex items-center gap-1.5">
                  <span>📌</span>
                  <span>날짜 미지정</span>
                  <span className="rounded-full bg-cream-200 px-1.5 py-0.5 text-[10px] text-cocoa-600 tabular-nums">
                    {undatedQuestsAll.length}
                  </span>
                </h3>
                <span className="text-[10px] text-cocoa-400">수정 버튼으로 날짜를 지정할 수 있어요</span>
              </div>
              {undatedVisibleQuests.length === 0 ? (
                <p className="text-center text-xs text-cocoa-400 py-3 rounded-2xl border border-dashed border-cream-300 bg-white/50">
                  완료된 날짜 미지정 퀘스트가 숨겨져 있어요.
                </p>
              ) : (
                <ul className="space-y-2">
                  {undatedVisibleQuests.map((quest) => (
                    <QuestItem
                      key={quest.id}
                      quest={quest}
                      todayStr={todayStr}
                      isEditing={editingId === quest.id}
                      onStartEdit={setEditingId}
                      onCancelEdit={() => setEditingId(null)}
                      onUpdateQuest={onUpdateQuest}
                      onToggleQuest={onToggleQuest}
                      onDeleteQuest={onDeleteQuest}
                    />
                  ))}
                </ul>
              )}
            </div>
          )}
        </div>
      )}

      {/* === 1주일 뷰 === */}
      {viewMode === 'week' && (
        <div className="space-y-3">
          {showAddForm && (
            <div ref={formWrapperRef}>
              <QuestFormCard
                key={`week-form-${formKey}-${formDefaultDate}`}
                heading="퀘스트 추가"
                submitLabel="추가"
                initialDueDate={formDefaultDate}
                initialCategory={categoryFilter === 'all' ? DEFAULT_CATEGORY : categoryFilter}
                titleInputRef={addInputRef}
                onSubmit={handleAddSubmit}
                onCancel={() => setShowAddForm(false)}
              />
            </div>
          )}

          {weekGroups.map(({ dateStr, allForDay, visible, remaining }) => {
            const isToday = dateStr === todayStr;
            return (
              <div
                key={dateStr}
                className={`rounded-3xl border p-3 space-y-2 ${
                  isToday
                    ? 'border-peach-200 bg-peach-50/40'
                    : 'border-cream-300/80 bg-white/75'
                }`}
              >
                <div className="flex items-center justify-between gap-2 px-0.5">
                  <div className="flex items-center gap-1.5 min-w-0">
                    <span
                      className={`text-xs font-extrabold truncate ${
                        isToday ? 'text-peach-600' : 'text-cocoa-900'
                      }`}
                    >
                      {formatRelativeDayLabel(dateStr, todayStr)}
                    </span>
                    {allForDay.length > 0 && (
                      <span
                        className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold tabular-nums leading-none ${
                          remaining > 0
                            ? 'bg-orange-100 text-orange-700'
                            : 'bg-sage-100 text-sage-500'
                        }`}
                      >
                        {remaining > 0 ? `${remaining}개 남음` : '완료'}
                      </span>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => openAddFormWithDate(dateStr)}
                    className="shrink-0 rounded-xl border border-cream-300 bg-white px-2 py-1 text-[10px] font-extrabold text-cocoa-600 hover:border-peach-300 hover:text-peach-600 active:scale-95 transition"
                  >
                    + 추가
                  </button>
                </div>

                {visible.length === 0 ? (
                  <p className="text-[11px] text-cocoa-400 px-1 py-1">
                    {hideCompleted && allForDay.length > 0
                      ? '모두 완료했어요! 🎉'
                      : '예정된 퀘스트가 없어요'}
                  </p>
                ) : (
                  <ul className="space-y-2">
                    {visible.map((quest) => (
                      <QuestItem
                        key={quest.id}
                        quest={quest}
                        todayStr={todayStr}
                        isEditing={editingId === quest.id}
                        onStartEdit={setEditingId}
                        onCancelEdit={() => setEditingId(null)}
                        onUpdateQuest={onUpdateQuest}
                        onToggleQuest={onToggleQuest}
                        onDeleteQuest={onDeleteQuest}
                      />
                    ))}
                  </ul>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* === 1달 뷰 === */}
      {viewMode === 'month' && (
        <div className="space-y-3">
          {/* 선택된 날짜 헤더 + '+ 퀘스트 추가' 버튼 */}
          <div className="flex items-center justify-between gap-2 px-1">
            <div className="flex items-center gap-1.5 min-w-0">
              <h3 className="text-sm font-extrabold text-cocoa-900 truncate">
                {formatMonthDayLabel(selectedDate)}
              </h3>
              {selectedDate === todayStr && (
                <span className="shrink-0 rounded-full bg-peach-100 px-2 py-0.5 text-[10px] font-bold text-peach-600">
                  오늘
                </span>
              )}
            </div>
            <button
              type="button"
              onClick={() => openAddFormWithDate(selectedDate)}
              className="shrink-0 rounded-xl bg-peach-500 px-3 py-1.5 text-[11px] font-extrabold text-white shadow-sm hover:bg-peach-600 active:scale-95 transition whitespace-nowrap"
            >
              + 퀘스트 추가
            </button>
          </div>

          {showAddForm && (
            <div ref={formWrapperRef}>
              <QuestFormCard
                key={`month-form-${formKey}-${formDefaultDate}`}
                heading={`${formatMonthDayLabel(formDefaultDate)} 퀘스트 추가`}
                submitLabel="추가"
                initialDueDate={formDefaultDate}
                initialCategory={categoryFilter === 'all' ? DEFAULT_CATEGORY : categoryFilter}
                titleInputRef={addInputRef}
                onSubmit={handleAddSubmit}
                onCancel={() => setShowAddForm(false)}
              />
            </div>
          )}

          {selectedDateVisibleQuests.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-cream-400 bg-white/70 py-7 px-4 text-center">
              <p className="text-2xl mb-1">
                {hideCompleted && selectedDateQuestsAll.length > 0 ? '🎉' : '📅'}
              </p>
              <p className="text-xs font-bold text-cocoa-700">
                {hideCompleted && selectedDateQuestsAll.length > 0
                  ? '이 날의 퀘스트를 모두 완료했어요!'
                  : '선택한 날짜에 퀘스트가 없어요'}
              </p>
              <p className="text-[11px] text-cocoa-400 mt-1">
                위 <span className="font-bold text-peach-600">+ 퀘스트 추가</span> 버튼으로 바로 등록해 보세요!
              </p>
            </div>
          ) : (
            <ul className="space-y-2">
              {selectedDateVisibleQuests.map((quest) => (
                <QuestItem
                  key={quest.id}
                  quest={quest}
                  todayStr={todayStr}
                  isEditing={editingId === quest.id}
                  onStartEdit={setEditingId}
                  onCancelEdit={() => setEditingId(null)}
                  onUpdateQuest={onUpdateQuest}
                  onToggleQuest={onToggleQuest}
                  onDeleteQuest={onDeleteQuest}
                />
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
