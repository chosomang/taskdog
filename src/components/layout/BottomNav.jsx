import React from 'react';

const NAV_ITEMS = [
  { id: 'quests', label: '퀘스트', icon: '📋' },
  { id: 'routines', label: '루틴', icon: '🔁' },
  { id: 'shop', label: '상점', icon: '🛍️' },
  { id: 'closet', label: '옷장', icon: '👗' },
  { id: 'settings', label: '설정', icon: '⚙️' },
];

export default function BottomNav({
  activeTab,
  onChangeTab,
  incompleteCount = 0,
  incompleteRoutineCount = 0,
}) {
  return (
    <nav
      className="sticky bottom-0 z-30 border-t border-cream-300/90 bg-white/95 px-1.5 pt-2 pb-[max(0.6rem,env(safe-area-inset-bottom))] backdrop-blur-md"
      aria-label="하단 탭 메뉴"
    >
      <div className="grid grid-cols-5 gap-0.5">
        {NAV_ITEMS.map((item) => {
          const isActive = activeTab === item.id;
          const badgeCount =
            item.id === 'quests'
              ? incompleteCount
              : item.id === 'routines'
                ? incompleteRoutineCount
                : 0;

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onChangeTab(item.id)}
              className={`relative flex flex-col items-center justify-center rounded-2xl py-1.5 px-0.5 transition-all duration-200 active:scale-95 ${
                isActive
                  ? 'bg-peach-50 text-peach-600 font-bold shadow-sm'
                  : 'text-cocoa-400 hover:bg-cream-100 hover:text-cocoa-700'
              }`}
              aria-current={isActive ? 'page' : undefined}
            >
              <span className={`text-[17px] leading-none transition-transform ${isActive ? 'scale-110 -translate-y-0.5' : ''}`}>
                {item.icon}
              </span>
              <span className="mt-1 text-[10px] leading-none whitespace-nowrap">{item.label}</span>

              {badgeCount > 0 && item.id === 'quests' && (
                <span className="absolute top-0.5 right-[14%] min-w-[15px] h-[15px] px-1 rounded-full bg-rose-500 text-[9px] font-bold text-white flex items-center justify-center shadow-sm tabular-nums">
                  {badgeCount > 99 ? '99+' : badgeCount}
                </span>
              )}

              {badgeCount > 0 && item.id === 'routines' && (
                <span className="absolute top-0.5 right-[14%] min-w-[15px] h-[15px] px-1 rounded-full bg-sage-500 text-[9px] font-bold text-white flex items-center justify-center shadow-sm tabular-nums">
                  {badgeCount > 99 ? '99+' : badgeCount}
                </span>
              )}

              {isActive && (
                <span className="absolute bottom-0.5 h-0.5 w-4 rounded-full bg-peach-400" aria-hidden="true" />
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
