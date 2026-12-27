import React from 'react';
import { KOREAN_WEEKDAYS, getMonthCalendarWeeks } from '../../utils/date';

/**
 * 월간 캘린더 컴포넌트
 * - 미완료 퀘스트가 있는 날: 주황 점
 * - 해당 날짜 퀘스트를 모두 완료한 날: 초록 점
 * - 오늘로 바로 돌아오는 버튼 포함
 */
export default function QuestCalendar({
  viewYear,
  viewMonth,
  selectedDate,
  todayStr,
  statusByDate,
  onPrevMonth,
  onNextMonth,
  onSelectDate,
  onGoToday,
}) {
  const weeks = getMonthCalendarWeeks(viewYear, viewMonth);

  return (
    <div className="rounded-3xl border border-cream-300/90 bg-white p-3.5 shadow-soft">
      {/* 상단 월 이동 헤더 */}
      <div className="flex items-center justify-between gap-2 mb-3">
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={onPrevMonth}
            aria-label="이전 달"
            className="flex h-8 w-8 items-center justify-center rounded-xl border border-cream-300 bg-cream-50 text-cocoa-700 hover:bg-cream-100 active:scale-90 transition"
          >
            <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.4">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12.5 5l-5 5 5 5" />
            </svg>
          </button>
          <span className="min-w-[92px] text-center text-sm font-extrabold text-cocoa-900 tabular-nums">
            {viewYear}년 {viewMonth + 1}월
          </span>
          <button
            type="button"
            onClick={onNextMonth}
            aria-label="다음 달"
            className="flex h-8 w-8 items-center justify-center rounded-xl border border-cream-300 bg-cream-50 text-cocoa-700 hover:bg-cream-100 active:scale-90 transition"
          >
            <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.4">
              <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 5l5 5-5 5" />
            </svg>
          </button>
        </div>

        <button
          type="button"
          onClick={onGoToday}
          className="rounded-xl border border-peach-200 bg-peach-50 px-2.5 py-1.5 text-[11px] font-extrabold text-peach-600 hover:bg-peach-100 active:scale-95 transition"
        >
          오늘
        </button>
      </div>

      {/* 요일 헤더 */}
      <div className="grid grid-cols-7 gap-1 mb-1">
        {KOREAN_WEEKDAYS.map((dayName, idx) => (
          <div
            key={dayName}
            className={`text-center text-[11px] font-bold py-0.5 ${
              idx === 0 ? 'text-rose-500' : idx === 6 ? 'text-sky-600' : 'text-cocoa-400'
            }`}
          >
            {dayName}
          </div>
        ))}
      </div>

      {/* 날짜 그리드 */}
      <div className="space-y-1">
        {weeks.map((week, wIdx) => (
          <div key={wIdx} className="grid grid-cols-7 gap-1">
            {week.map((cell) => {
              const isToday = cell.dateStr === todayStr;
              const isSelected = cell.dateStr === selectedDate;
              const status = statusByDate[cell.dateStr]; // 'pending' | 'done' | undefined

              let textColorClass = 'text-cocoa-900';
              if (!cell.inCurrentMonth) {
                textColorClass = 'text-cocoa-400/50';
              } else if (cell.weekday === 0) {
                textColorClass = 'text-rose-500';
              } else if (cell.weekday === 6) {
                textColorClass = 'text-sky-600';
              }

              return (
                <button
                  key={cell.dateStr}
                  type="button"
                  onClick={() => onSelectDate(cell.dateStr)}
                  aria-label={`${cell.dateStr}${isToday ? ' (오늘)' : ''}`}
                  aria-pressed={isSelected}
                  className={`relative flex h-10 flex-col items-center justify-center rounded-xl transition active:scale-90 ${
                    isSelected
                      ? 'bg-peach-500 text-white shadow-sm font-extrabold'
                      : isToday
                        ? 'bg-peach-50 ring-1 ring-peach-300 font-extrabold'
                        : 'hover:bg-cream-100 font-semibold'
                  }`}
                >
                  <span
                    className={`text-xs leading-none tabular-nums ${
                      isSelected ? 'text-white' : textColorClass
                    }`}
                  >
                    {cell.day}
                  </span>

                  {/* 상태 점: 미완료(주황) / 전체 완료(초록) */}
                  <span className="mt-1 flex h-1.5 items-center justify-center">
                    {status === 'pending' && (
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          isSelected ? 'bg-amber-200 ring-1 ring-white/80' : 'bg-orange-400'
                        }`}
                      />
                    )}
                    {status === 'done' && (
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          isSelected ? 'bg-emerald-200 ring-1 ring-white/80' : 'bg-emerald-500'
                        }`}
                      />
                    )}
                  </span>
                </button>
              );
            })}
          </div>
        ))}
      </div>

      {/* 범례 */}
      <div className="mt-3 pt-2 border-t border-cream-200 flex items-center justify-end gap-3 text-[10px] font-semibold text-cocoa-500">
        <span className="inline-flex items-center gap-1">
          <span className="h-2 w-2 rounded-full bg-orange-400" />
          미완료 있음
        </span>
        <span className="inline-flex items-center gap-1">
          <span className="h-2 w-2 rounded-full bg-emerald-500" />
          모두 완료
        </span>
      </div>
    </div>
  );
}
