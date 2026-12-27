import React from 'react';
import { XP_PER_LEVEL } from '../../data/catalog';
import ProgressBar from '../ui/ProgressBar';

/**
 * 상단 상태 바:
 * 강아지 이름, 현재 레벨(Lv), 경험치(XP) 게이지, 보유 코인(💰), 친밀도/기분 게이지(❤️), 배고픔 게이지(🍖)
 */
export default function StatusHeader({ dog, stats }) {
  return (
    <header className="rounded-3xl border border-cream-300/90 bg-white/95 px-4 py-3 shadow-soft backdrop-blur-sm">
      {/* 첫 줄: 이름 + 레벨 + 보유 코인 */}
      <div className="flex items-center justify-between gap-2 mb-2.5">
        <div className="flex items-center gap-2 min-w-0">
          <span className="inline-flex shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-honey-400 to-peach-400 px-2.5 py-0.5 text-xs font-extrabold text-white shadow-sm">
            Lv.{stats.level}
          </span>
          <h1 className="font-display text-xl leading-none text-cocoa-900 truncate pt-0.5">
            {dog.name}
          </h1>
        </div>

        <div
          className="inline-flex shrink-0 items-center gap-1 rounded-full border border-amber-200 bg-honey-100/90 px-3 py-1 text-sm font-extrabold text-amber-800 shadow-inner"
          aria-label={`보유 코인 ${stats.coins}개`}
        >
          <span>💰</span>
          <span className="tabular-nums">{stats.coins.toLocaleString()}</span>
        </div>
      </div>

      {/* 경험치(XP) 게이지 */}
      <div className="mb-2.5">
        <div className="flex items-center justify-between text-[11px] font-semibold text-cocoa-500 mb-1">
          <span className="inline-flex items-center gap-1">
            <span>✨</span>
            <span>경험치 (XP)</span>
          </span>
          <span className="tabular-nums text-cocoa-700">
            {stats.xp} / {XP_PER_LEVEL}
          </span>
        </div>
        <ProgressBar
          value={stats.xp}
          max={XP_PER_LEVEL}
          trackClass="bg-amber-100/80"
          fillClass="bg-gradient-to-r from-amber-400 to-peach-400"
          heightClass="h-2.5"
        />
      </div>

      {/* 친밀도/기분(❤️) & 배고픔/포만감(🍖) 게이지 */}
      <div className="grid grid-cols-2 gap-3">
        <div>
          <div className="flex items-center justify-between text-[11px] font-semibold text-cocoa-500 mb-1">
            <span>❤️ 친밀도</span>
            <span className="tabular-nums text-rose-600">{stats.mood}%</span>
          </div>
          <ProgressBar
            value={stats.mood}
            max={100}
            trackClass="bg-rose-100/80"
            fillClass="bg-gradient-to-r from-rose-300 to-berry-500"
            heightClass="h-2"
          />
        </div>
        <div>
          <div className="flex items-center justify-between text-[11px] font-semibold text-cocoa-500 mb-1">
            <span>🍖 배고픔</span>
            <span className="tabular-nums text-orange-600">{stats.hunger}%</span>
          </div>
          <ProgressBar
            value={stats.hunger}
            max={100}
            trackClass="bg-orange-100/80"
            fillClass="bg-gradient-to-r from-amber-300 to-orange-500"
            heightClass="h-2"
          />
        </div>
      </div>
    </header>
  );
}
