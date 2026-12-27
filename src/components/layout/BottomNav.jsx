import React from 'react';

const NAV_ITEMS = [
  { id: 'quests', label: '퀘스트', icon: '📋' },
  { id: 'shop', label: '상점', icon: '🛍️' },
  { id: 'closet', label: '옷장', icon: '👗' },
  { id: 'settings', label: '설정', icon: '⚙️' },
];

export default function BottomNav({ activeTab, onChangeTab, incompleteCount = 0, ownedCount = 0 }) {
  return (
    <nav
      className="sticky bottom-0 z-30 border-t border-cream-300/90 bg-white/95 px-2 pt-2 pb-[max(0.6rem,env(safe-area-inset-bottom))] backdrop-blur-md"
      aria-label="하단 탭 메뉴"
    >
      <div className="grid grid-cols-4 gap-1">
        {NAV_ITEMS.map((item) => {
          const isActive = activeTab === item.id;
          const badgeCount = item.id === 'quests' ? incompleteCount : item.id === 'closet' ? ownedCount : 0;

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onChangeTab(item.id)}
              className={`relative flex flex-col items-center justify-center rounded-2xl py-1.5 transition-all duration-200 active:scale-95 ${
                isActive
                  ? 'bg-peach-50 text-peach-600 font-bold shadow-sm'
                  : 'text-cocoa-400 hover:bg-cream-100 hover:text-cocoa-700'
              }`}
              aria-current={isActive ? 'page' : undefined}
            >
              <span className={`text-lg leading-none transition-transform ${isActive ? 'scale-110 -translate-y-0.5' : ''}`}>
                {item.icon}
              </span>
              <span className="mt-1 text-[11px] leading-none">{item.label}</span>

              {badgeCount > 0 && item.id === 'quests' && (
                <span className="absolute top-1 right-[22%] min-w-[16px] h-4 px-1 rounded-full bg-rose-500 text-[10px] font-bold text-white flex items-center justify-center shadow-sm">
                  {badgeCount > 99 ? '99+' : badgeCount}
                </span>
              )}

              {isActive && (
                <span className="absolute bottom-0.5 h-1 w-5 rounded-full bg-peach-400" aria-hidden="true" />
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
