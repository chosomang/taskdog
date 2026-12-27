import React from 'react';
import { CATEGORY_LIST, CATEGORY_MAP, DEFAULT_CATEGORY } from '../../data/catalog';

/**
 * 카테고리 파스텔 뱃지
 */
export function CategoryBadge({ categoryId }) {
  const cat = CATEGORY_MAP[categoryId] || CATEGORY_MAP[DEFAULT_CATEGORY];
  return (
    <span
      className={`inline-flex items-center gap-0.5 rounded-full border px-2 py-0.5 text-[10px] font-bold leading-none ${cat.badgeClass}`}
    >
      <span>{cat.emoji}</span>
      <span>{cat.label}</span>
    </span>
  );
}

/**
 * 가로 스크롤 가능한 카테고리 필터 칩 ('전체' 포함)
 */
export function CategoryFilterChips({ value, onChange, counts = null }) {
  const chips = [
    { id: 'all', label: '전체', emoji: '✨', activeBtnClass: 'bg-cocoa-900 text-cream-50 border-cocoa-900 shadow-sm' },
    ...CATEGORY_LIST,
  ];

  return (
    <div
      className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-0.5 -mx-0.5 px-0.5"
      role="tablist"
      aria-label="카테고리 필터"
    >
      {chips.map((chip) => {
        const isActive = value === chip.id;
        const count = counts ? counts[chip.id] ?? 0 : null;
        return (
          <button
            key={chip.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(chip.id)}
            className={`shrink-0 inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-bold transition active:scale-95 whitespace-nowrap ${
              isActive
                ? chip.activeBtnClass
                : 'border-cream-300 bg-white text-cocoa-600 hover:bg-cream-50'
            }`}
          >
            <span className="leading-none">{chip.emoji}</span>
            <span>{chip.label}</span>
            {count !== null && count > 0 && (
              <span
                className={`ml-0.5 rounded-full px-1.5 py-0.2 text-[10px] tabular-nums leading-tight ${
                  isActive ? 'bg-white/25 text-white' : 'bg-cream-200 text-cocoa-600'
                }`}
              >
                {count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}

/**
 * 생성/수정 폼용 카테고리 선택 버튼 그룹
 */
export function CategoryPicker({ value, onChange, compact = false }) {
  const selectedId = CATEGORY_MAP[value] ? value : DEFAULT_CATEGORY;

  return (
    <div className="grid grid-cols-2 gap-1.5">
      {CATEGORY_LIST.map((cat) => {
        const isSelected = selectedId === cat.id;
        return (
          <button
            key={cat.id}
            type="button"
            onClick={() => onChange(cat.id)}
            className={`inline-flex items-center justify-center gap-1 rounded-xl border transition active:scale-95 ${
              compact ? 'px-2 py-1 text-[11px] font-bold' : 'px-2.5 py-1.5 text-xs font-bold'
            } ${
              isSelected
                ? cat.activeBtnClass
                : 'border-cream-300 bg-cream-50 text-cocoa-700 hover:bg-cream-100'
            }`}
          >
            <span className="leading-none">{cat.emoji}</span>
            <span className="truncate">{cat.label}</span>
          </button>
        );
      })}
    </div>
  );
}
