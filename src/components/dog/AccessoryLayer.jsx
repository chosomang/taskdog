import React from 'react';
import { ACCESSORY_MAP } from '../../data/catalog';

/**
 * 개별 악세서리 SVG 렌더러
 * 추후 PNG 이미지로 교체할 때는 각 case 대신 <img src="..." />를 반환하면 됩니다.
 */
export function AccessoryGraphic({ id, className = 'w-full h-auto' }) {
  switch (id) {
    case 'red_ribbon':
      return (
        <svg viewBox="0 0 100 72" className={className} aria-label="빨간 리본">
          {/* 리본 꼬리 */}
          <path d="M 42 40 L 28 66 L 40 58 L 48 67 L 48 40 Z" fill="#CF384B" stroke="#7A1D2B" strokeWidth="2.8" strokeLinejoin="round" />
          <path d="M 58 40 L 72 66 L 60 58 L 52 67 L 52 40 Z" fill="#CF384B" stroke="#7A1D2B" strokeWidth="2.8" strokeLinejoin="round" />
          {/* 왼쪽 날개 */}
          <path
            d="M 46 31 C 32 10, 8 10, 8 31 C 8 50, 32 50, 46 35 Z"
            fill="#F04D61"
            stroke="#7A1D2B"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <path d="M 20 26 Q 30 28 38 32" fill="none" stroke="#FF9EA9" strokeWidth="2.8" strokeLinecap="round" opacity="0.85" />
          {/* 오른쪽 날개 */}
          <path
            d="M 54 31 C 68 10, 92 10, 92 31 C 92 50, 68 50, 54 35 Z"
            fill="#F04D61"
            stroke="#7A1D2B"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <path d="M 80 26 Q 70 28 62 32" fill="none" stroke="#FF9EA9" strokeWidth="2.8" strokeLinecap="round" opacity="0.85" />
          {/* 가운데 매듭 */}
          <rect x="41" y="22" width="18" height="20" rx="7" fill="#E33C50" stroke="#7A1D2B" strokeWidth="3" />
          <circle cx="47" cy="28" r="2.6" fill="#FFB8C0" opacity="0.85" />
        </svg>
      );

    case 'crown':
      return (
        <svg viewBox="0 0 110 74" className={className} aria-label="황금 왕관">
          <defs>
            <linearGradient id="crownGold" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FFE88A" />
              <stop offset="55%" stopColor="#F8C23B" />
              <stop offset="100%" stopColor="#D99018" />
            </linearGradient>
          </defs>
          <path
            d="M 14 58 L 8 22 L 32 39 L 55 12 L 78 39 L 102 22 L 96 58 Q 55 68 14 58 Z"
            fill="url(#crownGold)"
            stroke="#8B5A0A"
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          {/* 하단 밴드 */}
          <path d="M 15 51 Q 55 59 95 51" fill="none" stroke="#B7750D" strokeWidth="3" />
          {/* 꼭지 진주 */}
          <circle cx="8" cy="20" r="5" fill="#FFF8DC" stroke="#8B5A0A" strokeWidth="2.5" />
          <circle cx="55" cy="10" r="6" fill="#FFF8DC" stroke="#8B5A0A" strokeWidth="2.5" />
          <circle cx="102" cy="20" r="5" fill="#FFF8DC" stroke="#8B5A0A" strokeWidth="2.5" />
          {/* 보석 */}
          <ellipse cx="55" cy="43" rx="6" ry="7.5" fill="#F04D61" stroke="#8B5A0A" strokeWidth="2" />
          <circle cx="53.5" cy="40.5" r="1.8" fill="#FFFFFF" opacity="0.85" />
          <circle cx="31" cy="47" r="4.2" fill="#59B3F0" stroke="#8B5A0A" strokeWidth="1.8" />
          <circle cx="79" cy="47" r="4.2" fill="#59B3F0" stroke="#8B5A0A" strokeWidth="1.8" />
        </svg>
      );

    case 'sunglasses':
      return (
        <svg viewBox="0 0 140 52" className={className} aria-label="힙한 선글라스">
          {/* 왼쪽/오른쪽 안경다리 암시 */}
          <line x1="2" y1="16" x2="14" y2="18" stroke="#221E26" strokeWidth="4.5" strokeLinecap="round" />
          <line x1="138" y1="16" x2="126" y2="18" stroke="#221E26" strokeWidth="4.5" strokeLinecap="round" />
          {/* 브리지 */}
          <path d="M 60 20 Q 70 12 80 20" fill="none" stroke="#EAB844" strokeWidth="4" strokeLinecap="round" />
          {/* 왼쪽 렌즈 */}
          <path
            d="M 10 14 Q 10 9 18 9 L 54 9 Q 64 9 63 19 L 60 33 Q 58 45 40 45 L 28 45 Q 14 45 12 31 Z"
            fill="#2B2733"
            stroke="#15121B"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          <path d="M 22 14 L 18 28 M 31 14 L 22 38" stroke="#FFFFFF" strokeWidth="3.2" strokeLinecap="round" opacity="0.35" />
          {/* 오른쪽 렌즈 */}
          <path
            d="M 130 14 Q 130 9 122 9 L 86 9 Q 76 9 77 19 L 80 33 Q 82 45 100 45 L 112 45 Q 126 45 128 31 Z"
            fill="#2B2733"
            stroke="#15121B"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          <path d="M 92 14 L 88 28 M 101 14 L 92 38" stroke="#FFFFFF" strokeWidth="3.2" strokeLinecap="round" opacity="0.35" />
        </svg>
      );

    case 'round_glasses':
      return (
        <svg viewBox="0 0 140 56" className={className} aria-label="동글 안경">
          {/* 테두리 브리지 */}
          <path d="M 59 27 Q 70 19 81 27" fill="none" stroke="#B77A28" strokeWidth="4" strokeLinecap="round" />
          <line x1="2" y1="24" x2="14" y2="26" stroke="#B77A28" strokeWidth="3.8" strokeLinecap="round" />
          <line x1="138" y1="24" x2="126" y2="26" stroke="#B77A28" strokeWidth="3.8" strokeLinecap="round" />
          {/* 왼쪽 렌즈 */}
          <circle cx="37" cy="28" r="22" fill="#DDF4FF" fillOpacity="0.34" stroke="#B77A28" strokeWidth="4.2" />
          <path d="M 24 19 A 15 15 0 0 1 36 13" fill="none" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" opacity="0.75" />
          {/* 오른쪽 렌즈 */}
          <circle cx="103" cy="28" r="22" fill="#DDF4FF" fillOpacity="0.34" stroke="#B77A28" strokeWidth="4.2" />
          <path d="M 90 19 A 15 15 0 0 1 102 13" fill="none" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" opacity="0.75" />
        </svg>
      );

    case 'check_scarf':
      return (
        <svg viewBox="0 0 160 88" className={className} aria-label="체크 목도리">
          {/* 늘어지는 끝단 */}
          <g>
            <path
              d="M 96 34 L 122 36 L 128 74 L 100 76 Z"
              fill="#D94B43"
              stroke="#6E1E1A"
              strokeWidth="3"
              strokeLinejoin="round"
            />
            {/* 체크 패턴 */}
            <line x1="108" y1="36" x2="112" y2="75" stroke="#F8D678" strokeWidth="3.2" opacity="0.9" />
            <line x1="117" y1="36" x2="121" y2="75" stroke="#2D4C42" strokeWidth="2.6" opacity="0.65" />
            <line x1="98" y1="51" x2="125" y2="49" stroke="#F8D678" strokeWidth="3" opacity="0.9" />
            <line x1="99" y1="63" x2="127" y2="61" stroke="#2D4C42" strokeWidth="2.4" opacity="0.65" />
            {/* 술(프린지) */}
            <path d="M 103 76 V 84 M 110 76 V 84 M 118 75 V 83 M 125 74 V 82" stroke="#6E1E1A" strokeWidth="2.6" strokeLinecap="round" />
          </g>
          {/* 목을 감싸는 메인 띠 */}
          <path
            d="M 14 14 Q 80 42 146 14 Q 152 28 143 38 Q 80 62 17 38 Q 8 28 14 14 Z"
            fill="#E3564D"
            stroke="#6E1E1A"
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          {/* 가로 체크 라인 */}
          <path d="M 18 27 Q 80 51 142 27" fill="none" stroke="#F8D678" strokeWidth="3.8" opacity="0.92" />
          <path d="M 20 33 Q 80 56 140 33" fill="none" stroke="#2D4C42" strokeWidth="2.6" opacity="0.65" />
          {/* 세로 체크 라인 */}
          <path d="M 42 22 L 40 43 M 66 29 L 66 50 M 94 29 L 94 50 M 118 22 L 120 43" stroke="#F8D678" strokeWidth="3" opacity="0.85" />
          <path d="M 54 26 L 53 47 M 80 31 L 80 52 M 106 26 L 107 47" stroke="#2D4C42" strokeWidth="2.4" opacity="0.55" />
        </svg>
      );

    case 'bell_collar':
      return (
        <svg viewBox="0 0 140 62" className={className} aria-label="방울 목걸이">
          {/* 가죽 목줄 */}
          <path
            d="M 14 12 Q 70 36 126 12 Q 130 22 122 28 Q 70 50 18 28 Q 10 22 14 12 Z"
            fill="#3FA17B"
            stroke="#1F5943"
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          {/* 스티치 라인 */}
          <path d="M 21 21 Q 70 41 119 21" fill="none" stroke="#A6E4C9" strokeWidth="2" strokeDasharray="5 4" />
          {/* 고리 */}
          <circle cx="70" cy="36" r="4.5" fill="none" stroke="#D9941A" strokeWidth="2.6" />
          {/* 황금 방울 */}
          <circle cx="70" cy="46" r="12" fill="#FCD359" stroke="#8C5B0B" strokeWidth="3" />
          <path d="M 60 47 Q 70 51 80 47" fill="none" stroke="#C58513" strokeWidth="2" />
          <circle cx="70" cy="49" r="2.6" fill="#634008" />
          <line x1="70" y1="51" x2="70" y2="56" stroke="#634008" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="65.5" cy="41.5" r="2.4" fill="#FFFFFF" opacity="0.85" />
        </svg>
      );

    default:
      return null;
  }
}

/**
 * 착용된 악세서리를 강아지 캐릭터 위 정확한 좌표에 position: absolute로 겹쳐 렌더링
 */
export default function AccessoryLayer({ breed, equipped }) {
  const activeIds = [equipped?.neck, equipped?.eyes, equipped?.head].filter(Boolean);

  if (activeIds.length === 0) return null;

  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden="true">
      {activeIds.map((id) => {
        const item = ACCESSORY_MAP[id];
        if (!item) return null;

        const override = item.breedOverrides?.[breed] || {};
        const style = {
          position: 'absolute',
          top: override.top ?? item.placement.top,
          left: override.left ?? item.placement.left,
          width: override.width ?? item.placement.width,
          transform: override.transform ?? item.placement.transform,
          zIndex: item.placement.zIndex,
        };

        return (
          <div key={id} style={style} className="drop-shadow-sm transition-all duration-300">
            <AccessoryGraphic id={id} />
          </div>
        );
      })}
    </div>
  );
}
