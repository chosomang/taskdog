import React from 'react';
import { ACCESSORIES, ACCESSORY_MAP, ACCESSORY_SLOTS } from '../../data/catalog';
import { AccessoryGraphic } from '../dog/AccessoryLayer';

export default function ClosetTab({
  ownedAccessories,
  equipped,
  onToggleEquip,
  onClearAll,
  onGoShop,
}) {
  const hasAnyEquipped = Boolean(equipped.head || equipped.eyes || equipped.neck);

  return (
    <div className="space-y-3 animate-fade-up">
      {/* 현재 착용 조합 요약 */}
      <div className="rounded-3xl border border-cream-300/90 bg-white p-3.5 shadow-soft">
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-sm font-bold text-cocoa-900">
            ✨ 현재 코디 조합
          </h2>
          {hasAnyEquipped && (
            <button
              type="button"
              onClick={onClearAll}
              className="rounded-full bg-cream-100 px-2.5 py-0.5 text-[11px] font-bold text-cocoa-500 hover:bg-cream-200 transition"
            >
              모두 해제
            </button>
          )}
        </div>

        <div className="grid grid-cols-3 gap-2">
          {ACCESSORY_SLOTS.map((slot) => {
            const itemId = equipped[slot.id];
            const item = itemId ? ACCESSORY_MAP[itemId] : null;
            return (
              <button
                key={slot.id}
                type="button"
                disabled={!item}
                onClick={() => item && onToggleEquip(item.id)}
                className={`rounded-2xl border p-2 text-center transition ${
                  item
                    ? 'border-peach-300 bg-peach-50 hover:bg-peach-100/70 active:scale-95'
                    : 'border-dashed border-cream-300 bg-cream-50/60 cursor-default'
                }`}
              >
                <div className="text-[10px] font-bold text-cocoa-500 mb-1">
                  {slot.emoji} {slot.label}
                </div>
                <div className="h-9 flex items-center justify-center">
                  {item ? (
                    <AccessoryGraphic id={item.id} className="max-h-8 w-auto" />
                  ) : (
                    <span className="text-[11px] text-cocoa-400">비어있음</span>
                  )}
                </div>
                {item && (
                  <p className="mt-1 truncate text-[10px] font-bold text-peach-600">{item.name}</p>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* 보유 아이템이 없는 경우 */}
      {ownedAccessories.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-cream-400 bg-white/80 py-10 px-5 text-center shadow-soft">
          <p className="text-4xl mb-2">🛍️</p>
          <h3 className="text-sm font-extrabold text-cocoa-900">아직 보유한 악세서리가 없어요</h3>
          <p className="text-xs text-cocoa-500 mt-1">
            퀘스트로 코인을 모아 상점에서 리본, 선글라스, 왕관, 목도리를 해금해 보세요!
          </p>
          <button
            type="button"
            onClick={onGoShop}
            className="mt-4 rounded-2xl bg-peach-500 px-5 py-2.5 text-xs font-extrabold text-white shadow-sm hover:bg-peach-600 active:scale-95 transition"
          >
            상점 구경하러 가기 →
          </button>
        </div>
      ) : (
        /* 부위별 해금된 아이템 목록 */
        <div className="space-y-3">
          {ACCESSORY_SLOTS.map((slot) => {
            const slotItems = ACCESSORIES.filter(
              (a) => a.slot === slot.id && ownedAccessories.includes(a.id)
            );
            if (slotItems.length === 0) return null;

            return (
              <section key={slot.id} className="space-y-2">
                <h3 className="text-xs font-extrabold text-cocoa-600 px-1 flex items-center gap-1">
                  <span>{slot.emoji}</span>
                  <span>{slot.label}</span>
                  <span className="text-cocoa-400 font-semibold">({slotItems.length})</span>
                </h3>

                <div className="grid grid-cols-2 gap-2.5">
                  {slotItems.map((item) => {
                    const isEquipped = equipped[item.slot] === item.id;
                    return (
                      <div
                        key={item.id}
                        className={`flex flex-col rounded-3xl border p-3 shadow-soft transition ${
                          isEquipped
                            ? 'border-peach-400 bg-gradient-to-b from-white to-peach-50/70 ring-2 ring-peach-200/60'
                            : 'border-cream-300/90 bg-white'
                        }`}
                      >
                        <div className="mx-auto flex h-14 w-full items-center justify-center rounded-2xl bg-cream-50 border border-cream-200 p-2">
                          <AccessoryGraphic id={item.id} className="max-h-11 w-auto" />
                        </div>
                        <p className="mt-2 text-center text-sm font-extrabold text-cocoa-900">
                          {item.name}
                        </p>
                        <button
                          type="button"
                          onClick={() => onToggleEquip(item.id)}
                          className={`mt-2 w-full rounded-xl py-2 text-xs font-extrabold transition active:scale-95 ${
                            isEquipped
                              ? 'bg-cream-200 text-cocoa-700 hover:bg-cream-300'
                              : 'bg-peach-500 text-white shadow-sm hover:bg-peach-600'
                          }`}
                        >
                          {isEquipped ? '해제하기' : '착용하기'}
                        </button>
                      </div>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
}
