import React, { useState } from 'react';
import { ACCESSORIES, SLOT_MAP, SNACKS } from '../../data/catalog';
import { AccessoryGraphic } from '../dog/AccessoryLayer';

export default function ShopTab({
  coins,
  ownedAccessories,
  equipped,
  onBuySnack,
  onBuyAccessory,
  onGoCloset,
}) {
  const [category, setCategory] = useState('snacks'); // 'snacks' | 'accessories'

  return (
    <div className="space-y-3 animate-fade-up">
      {/* 상점 카테고리 전환 */}
      <div className="grid grid-cols-2 gap-1.5 rounded-2xl border border-cream-300 bg-white p-1 shadow-sm">
        <button
          type="button"
          onClick={() => setCategory('snacks')}
          className={`rounded-xl py-2 text-xs font-extrabold transition ${
            category === 'snacks'
              ? 'bg-gradient-to-r from-amber-400 to-peach-400 text-white shadow-sm'
              : 'text-cocoa-500 hover:bg-cream-50'
          }`}
        >
          🍖 간식 (소모품)
        </button>
        <button
          type="button"
          onClick={() => setCategory('accessories')}
          className={`rounded-xl py-2 text-xs font-extrabold transition ${
            category === 'accessories'
              ? 'bg-gradient-to-r from-amber-400 to-peach-400 text-white shadow-sm'
              : 'text-cocoa-500 hover:bg-cream-50'
          }`}
        >
          🎀 옷·악세서리 (영구)
        </button>
      </div>

      {/* 간식 카테고리 */}
      {category === 'snacks' ? (
        <div className="space-y-2.5">
          {SNACKS.map((snack) => {
            const canAfford = coins >= snack.price;
            return (
              <div
                key={snack.id}
                className={`flex items-center gap-3 rounded-3xl border p-3.5 shadow-soft transition ${snack.bgClass}`}
              >
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white text-3xl shadow-sm border border-white">
                  {snack.emoji}
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <h3 className="text-sm font-extrabold text-cocoa-900">{snack.name}</h3>
                    {snack.special && (
                      <span className="rounded-full bg-rose-500 px-2 py-0.5 text-[10px] font-bold text-white">
                        {snack.tag}
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] text-cocoa-500 mt-0.5">{snack.description}</p>
                  <div className="mt-1.5 flex items-center gap-2 text-[11px] font-bold">
                    <span className="rounded-full bg-white/90 px-2 py-0.5 text-orange-600 border border-orange-200/60">
                      🍖 배고픔 +{snack.hunger}
                    </span>
                    <span className="rounded-full bg-white/90 px-2 py-0.5 text-rose-600 border border-rose-200/60">
                      ❤️ 친밀도 +{snack.mood}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onBuySnack(snack)}
                  className={`shrink-0 flex flex-col items-center justify-center rounded-2xl px-3 py-2 text-xs font-extrabold transition active:scale-95 ${
                    canAfford
                      ? 'bg-peach-500 text-white shadow-sm hover:bg-peach-600'
                      : 'bg-white/90 text-cocoa-500 border border-cream-300'
                  }`}
                >
                  <span className="leading-tight">💰 {snack.price}</span>
                  <span className="text-[10px] font-semibold opacity-95 mt-0.5">바로 먹이기</span>
                </button>
              </div>
            );
          })}
        </div>
      ) : (
        /* 옷 / 악세서리 카테고리 */
        <div className="space-y-3">
          <div className="flex items-center justify-between px-1">
            <p className="text-[11px] font-semibold text-cocoa-500">
              한 번 구매하면 영구 해금되어 옷장에서 자유롭게 조합할 수 있어요!
            </p>
            {ownedAccessories.length > 0 && (
              <button
                type="button"
                onClick={onGoCloset}
                className="shrink-0 ml-2 rounded-full bg-cream-200 px-2.5 py-1 text-[11px] font-bold text-cocoa-700 hover:bg-cream-300"
              >
                옷장 가기 →
              </button>
            )}
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            {ACCESSORIES.map((item) => {
              const isOwned = ownedAccessories.includes(item.id);
              const isEquipped = equipped[item.slot] === item.id;
              const canAfford = coins >= item.price;
              const slotInfo = SLOT_MAP[item.slot];

              return (
                <div
                  key={item.id}
                  className={`relative flex flex-col rounded-3xl border p-3 shadow-soft transition ${
                    isOwned ? 'bg-white border-sage-400/50' : item.bgClass
                  }`}
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="rounded-full bg-white/90 px-2 py-0.5 text-[10px] font-bold text-cocoa-500 border border-cream-300/70">
                      {slotInfo?.emoji} {slotInfo?.label}
                    </span>
                    {isOwned && (
                      <span className="rounded-full bg-sage-100 px-2 py-0.5 text-[10px] font-extrabold text-sage-500">
                        {isEquipped ? '착용 중' : '보유 중'}
                      </span>
                    )}
                  </div>

                  {/* 아이템 SVG 프리뷰 */}
                  <div className="mx-auto my-1.5 flex h-16 w-full items-center justify-center rounded-2xl bg-white/85 border border-white p-2">
                    <AccessoryGraphic id={item.id} className="max-h-12 w-auto" />
                  </div>

                  <h3 className="text-sm font-extrabold text-cocoa-900 text-center mt-1">
                    {item.name}
                  </h3>
                  <p className="text-[10px] text-cocoa-500 text-center mt-0.5 leading-snug min-h-[28px]">
                    {item.description}
                  </p>

                  <button
                    type="button"
                    disabled={isOwned}
                    onClick={() => onBuyAccessory(item)}
                    className={`mt-2.5 w-full rounded-xl py-2 text-xs font-extrabold transition ${
                      isOwned
                        ? 'bg-cream-100 text-cocoa-400 cursor-not-allowed'
                        : canAfford
                          ? 'bg-peach-500 text-white shadow-sm hover:bg-peach-600 active:scale-95'
                          : 'bg-white text-cocoa-500 border border-cream-300 active:scale-95'
                    }`}
                  >
                    {isOwned ? '보유 중 ✓' : `💰 ${item.price} 구매`}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
