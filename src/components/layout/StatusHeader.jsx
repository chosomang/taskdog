import React from 'react';
import { XP_PER_LEVEL } from '../../data/catalog';
import { getActiveStreakDays } from '../../utils/storage';
import ProgressBar from '../ui/ProgressBar';

/**
 * 상단 상태 바:
 * 강아지 이름, 현재 레벨(Lv), 연속 달성일(🔥 N일째), 경험치(XP) 게이지, 보유 코인(💰), 친밀도/기분 게이지(❤️), 배고픔 게이지(🍖)
 */
export default function StatusHeader({ dog, stats, streak, todayStr }) {
  const streakDays = getActiveStreakDays(streak, todayStr);
  const completedToday = streak?.lastCompletedDate === todayStr;

  return (
    <header className="rounded-3xl border border-cream-300/90 bg-white/95 px-4 py-3 shadow-soft backdrop-blur-sm">
      {/* 첫 줄: 이름 + 레벨 + 스트릭 + 보유 코인 */}
      <div className="flex items-center justify-between gap-2 mb-2.5">
        <div className="flex items-center gap-1.5 min-w-0">
          <span className="inline-flex shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-honey-400 to-peach-400 px-2.5 py-0.5 text-xs font-extrabold text-white shadow-sm">
            Lv.{stats.level}
          </span>
          <h1 className="font-display text-xl leading-none text-cocoa-900 truncate pt-0.5">
            {dog.name}
          </h1>
          <span
            className={`inline-flex shrink-0 items-center gap-0.5 rounded-full border px-2 py-0.5 text-[11px] font-extrabold leading-none tabular-nums ${
              streakDays > 0
                ? completedToday
                  ? 'border-orange-300 bg-gradient-to-r from-orange-100 to-amber-100 text-orange-700'
                  : 'border-orange-200 bg-orange-50 text-orange-600'
                : 'border-cream-300 bg-cream-100 text-cocoa-500'
            }`}
            title={
              streak?.best
                ? `최장 연속 달성: ${streak.best}일`
                : '매일 퀘스트 또는 루틴을 1개 이상 완료하면 스트릭이 올라가요!'
            }
            aria-label={`연속 달성 ${streakDays}일째`}
          >
            <span className={streakDays > 0 ? '' : 'grayscale opacity-70'}>🔥</span>
            <span>{streakDays}일째</span>
          </span>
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
