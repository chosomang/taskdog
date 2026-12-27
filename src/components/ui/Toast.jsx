import React from 'react';

const TOAST_STYLES = {
  success: 'bg-emerald-600/95 text-white border-emerald-400/50',
  celebrate: 'bg-gradient-to-r from-amber-500 to-peach-500 text-white border-amber-200/70',
  warning: 'bg-rose-500/95 text-white border-rose-300/60',
  info: 'bg-cocoa-900/95 text-cream-50 border-cocoa-700/60',
};

export default function Toast({ toast }) {
  if (!toast) return null;

  const toneClass = TOAST_STYLES[toast.tone] || TOAST_STYLES.info;

  return (
    <div
      key={toast.id}
      role="status"
      aria-live="polite"
      className={`fixed top-4 left-1/2 z-50 w-[calc(100%-2rem)] max-w-[404px] animate-toast-in rounded-2xl border px-4 py-3.5 text-center text-[15px] leading-snug font-extrabold shadow-float backdrop-blur-sm ${toneClass}`}
    >
      <span className="mr-1.5">{toast.emoji}</span>
      <span>{toast.message}</span>
    </div>
  );
}
