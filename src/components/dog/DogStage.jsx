import React from 'react';
import DogAvatar from './DogAvatar';
import { BREED_MAP } from '../../data/catalog';

function getMoodMessage(dogName, stats, reaction, praiseMessage) {
  if (praiseMessage) return praiseMessage;
  if (reaction === 'eat') return '냠냠! 너무 맛있어요~ 💕';
  if (reaction === 'pet') return '쓰담쓰담 기분 좋아~ 🐾';
  if (stats.hunger <= 25) return '꼬르륵... 맛있는 간식 먹고 싶어요! 🍖';
  if (stats.mood <= 30) return '같이 퀘스트 하고 놀아요~ 🥺';
  if (stats.mood >= 85 && stats.hunger >= 75) return '오늘 컨디션 최고! 뭐든 할 수 있어요 ✨';
  return `${dogName}가 오늘의 퀘스트를 응원해요!`;
}

/**
 * 메인 화면 중앙 강아지 스테이지
 * - CSS @keyframes 대기/점프/먹기/쓰다듬기 애니메이션
 * - 반짝이/하트 파티클 및 플로팅 텍스트 (+포만감/+친밀도/+보상)
 */
export default function DogStage({
  dog,
  stats,
  equipped,
  reaction,
  praise,
  effects,
  onPetDog,
}) {
  const breedInfo = BREED_MAP[dog.breed];
  const animationClass =
    reaction.type === 'jump'
      ? 'animate-dog-jump'
      : reaction.type === 'eat'
        ? 'animate-dog-eat'
        : reaction.type === 'pet'
          ? 'animate-dog-pet'
          : 'animate-dog-idle';

  const shadowClass = reaction.type === 'jump' ? 'animate-shadow-jump' : 'animate-shadow-idle';

  const speechMessage = getMoodMessage(dog.name, stats, reaction.type, praise?.text);
  const isPraiseActive = Boolean(praise?.text);

  return (
    <section
      className="relative overflow-hidden rounded-3xl border border-cream-300/90 bg-gradient-to-b from-[#FFFDF7] via-[#FFF6E7] to-[#FAE9D2] px-4 pt-3 pb-4 shadow-card"
      aria-label="강아지 스테이지"
    >
      {/* 배경 장식: 창문 햇살 */}
      <div
        className="pointer-events-none absolute -top-10 -right-10 h-36 w-36 rounded-full bg-amber-200/35 blur-2xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-4 left-4 text-amber-300/80 animate-twinkle text-sm"
        aria-hidden="true"
      >
        ✦
      </div>
      <div
        className="pointer-events-none absolute top-14 right-6 text-peach-400/60 animate-twinkle text-xs"
        style={{ animationDelay: '1.1s' }}
        aria-hidden="true"
      >
        ✦
      </div>
      <div
        className="pointer-events-none absolute bottom-16 left-7 text-rose-300/70 animate-twinkle text-xs"
        style={{ animationDelay: '1.8s' }}
        aria-hidden="true"
      >
        ♥
      </div>

      {/* 상단 말풍선 (퀘스트 완료 시 더 크고 선명한 칭찬 말풍선으로 강조) */}
      <div className="relative z-20 flex flex-col items-center gap-1.5 mb-1">
        <div className="w-full flex items-center justify-between gap-2">
          <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-white/85 px-2.5 py-0.5 text-[11px] font-medium text-cocoa-500 border border-cream-300/70 backdrop-blur-sm">
            <span>🐾</span>
            <span>{breedInfo?.name}</span>
          </span>

          {!isPraiseActive && (
            <div className="relative max-w-[75%] rounded-2xl rounded-bl-sm bg-white/95 px-3 py-1.5 text-xs font-medium text-cocoa-700 shadow-sm border border-cream-300/80">
              {speechMessage}
            </div>
          )}
        </div>

        {isPraiseActive && (
          <div
            key={praise.id}
            className={`relative w-full animate-praise-pop rounded-2xl border-2 px-4 py-2.5 text-center text-[15px] leading-snug font-extrabold shadow-soft ${
              praise.isSpecial
                ? 'bg-gradient-to-r from-amber-50 via-white to-rose-50 border-amber-300 text-cocoa-900'
                : 'bg-white border-peach-300 text-cocoa-900'
            }`}
          >
            {speechMessage}
          </div>
        )}
      </div>

      {/* 강아지 캐릭터 & 이펙트 무대 */}
      <div className="relative flex flex-col items-center justify-end h-[212px]">
        {/* 아늑한 파스텔 러그 */}
        <div
          className="pointer-events-none absolute bottom-2 w-48 h-10 rounded-[100%] bg-[#F3DFC6] border-2 border-[#EAD0B0]/80 shadow-inner"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute bottom-3.5 w-40 h-7 rounded-[100%] bg-[#FAECDA]"
          aria-hidden="true"
        />

        {/* 바닥 그림자 */}
        <div
          className={`pointer-events-none absolute bottom-4 w-28 h-4 rounded-[100%] bg-cocoa-900/20 blur-[2px] ${shadowClass}`}
          aria-hidden="true"
        />

        {/* 클릭(쓰다듬기) 가능한 강아지 영역 */}
        <button
          type="button"
          onClick={onPetDog}
          className="group relative z-10 focus:outline-none active:scale-95 transition-transform cursor-pointer"
          title={`${dog.name} 쓰다듬기`}
          aria-label={`${dog.name} 쓰다듬기`}
        >
          <div key={reaction.seq} className={animationClass}>
            <DogAvatar
              breed={dog.breed}
              equipped={equipped}
              reaction={reaction.type}
              sizeClass="w-[196px] h-[196px]"
            />
          </div>
        </button>

        {/* 파티클 이펙트 (반짝이/하트) */}
        <div className="pointer-events-none absolute inset-0 z-30 overflow-visible" aria-hidden="true">
          {effects.particles.map((p) => (
            <span
              key={p.id}
              className="absolute animate-float-particle select-none drop-shadow-sm"
              style={{
                left: `${p.x}%`,
                top: `${p.y}%`,
                fontSize: `${p.size}px`,
                animationDelay: `${p.delay}s`,
                '--drift-x': `${p.driftX}px`,
                '--rot': `${p.rot}deg`,
                '--dur': `${p.duration}s`,
              }}
            >
              {p.symbol}
            </span>
          ))}

          {/* 플로팅 텍스트 (+포만감, +친밀도, +코인 등) */}
          {effects.labels.map((label) => (
            <div
              key={label.id}
              className={`absolute animate-float-label whitespace-nowrap rounded-full px-3.5 py-1.5 text-sm font-extrabold shadow-md border ${label.colorClass}`}
              style={{
                left: `${label.x}%`,
                top: `${label.y}%`,
                animationDelay: `${label.delay || 0}s`,
              }}
            >
              {label.text}
            </div>
          ))}
        </div>
      </div>

      {/* 하단 힌트 */}
      <p className="relative z-10 mt-0.5 text-center text-[11px] text-cocoa-400">
        {dog.name}를 톡톡 눌러 쓰다듬어 보세요
      </p>
    </section>
  );
}
