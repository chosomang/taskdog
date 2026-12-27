import React from 'react';

/**
 * 공통 좌표계: viewBox="0 0 240 240"
 * - 머리 꼭대기: y ≈ 48~52
 * - 왼쪽 눈 중심: (98, 108) / 오른쪽 눈 중심: (142, 108)
 * - 코 중심: (120, 126)
 * - 목 라인: y ≈ 160~170 (폭 x ≈ 82~158)
 * - 앞발 바닥선: y ≈ 214
 *
 * 세 품종이 동일한 기준 좌표를 공유하므로 모든 악세서리가 정확하게 겹쳐집니다.
 */

function DogEyes({ isExcited, isEating, color = '#332219' }) {
  if (isExcited) {
    // 퀘스트 완료/쓰다듬기 시 활짝 웃는 눈 (^ ^)
    return (
      <g>
        <path
          d="M 88 110 Q 98 98 108 110"
          fill="none"
          stroke={color}
          strokeWidth="4.6"
          strokeLinecap="round"
        />
        <path
          d="M 132 110 Q 142 98 152 110"
          fill="none"
          stroke={color}
          strokeWidth="4.6"
          strokeLinecap="round"
        />
      </g>
    );
  }

  if (isEating) {
    // 간식 먹을 때 행복한 눈 (> < 느낌의 곡선)
    return (
      <g>
        <path
          d="M 89 104 Q 98 114 107 104"
          fill="none"
          stroke={color}
          strokeWidth="4.2"
          strokeLinecap="round"
        />
        <path
          d="M 133 104 Q 142 114 151 104"
          fill="none"
          stroke={color}
          strokeWidth="4.2"
          strokeLinecap="round"
        />
      </g>
    );
  }

  // 기본 반짝이는 눈 (깜빡임 애니메이션 포함)
  return (
    <g>
      <g className="dog-eye">
        <ellipse cx="98" cy="108" rx="8.2" ry="9" fill={color} />
        <circle cx="95" cy="104.5" r="3" fill="#FFFFFF" />
        <circle cx="101.2" cy="110.5" r="1.4" fill="#FFFFFF" opacity="0.85" />
      </g>
      <g className="dog-eye" style={{ animationDelay: '0.08s' }}>
        <ellipse cx="142" cy="108" rx="8.2" ry="9" fill={color} />
        <circle cx="139" cy="104.5" r="3" fill="#FFFFFF" />
        <circle cx="145.2" cy="110.5" r="1.4" fill="#FFFFFF" opacity="0.85" />
      </g>
    </g>
  );
}

function DogMouth({ isExcited, isEating, stroke = '#5A3E2E' }) {
  if (isEating) {
    return (
      <g>
        <ellipse cx="120" cy="138" rx="9" ry="7.5" fill="#F08A95" stroke={stroke} strokeWidth="2.4" />
        <path d="M 114 136 Q 120 142 126 136" fill="none" stroke="#C95969" strokeWidth="2" strokeLinecap="round" />
      </g>
    );
  }
  if (isExcited) {
    return (
      <g>
        <path
          d="M 106 131 Q 113 139 120 132 Q 127 139 134 131"
          fill="none"
          stroke={stroke}
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          d="M 113 134 Q 120 150 127 134 Z"
          fill="#F48A96"
          stroke={stroke}
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <line x1="120" y1="135" x2="120" y2="142" stroke="#D96272" strokeWidth="1.6" strokeLinecap="round" />
      </g>
    );
  }
  return (
    <g>
      <path
        d="M 108 131 Q 114 138 120 131.5 Q 126 138 132 131"
        fill="none"
        stroke={stroke}
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      <path
        d="M 115.5 134.5 Q 120 144 124.5 134.5 Z"
        fill="#F49AA4"
        stroke={stroke}
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </g>
  );
}

function PompitzSvg({ reaction }) {
  const isExcited = reaction === 'jump' || reaction === 'pet';
  const isEating = reaction === 'eat';
  const outline = '#8C6B54';

  return (
    <svg viewBox="0 0 240 240" className="w-full h-full select-none" aria-label="폼피츠 캐릭터">
      <defs>
        <radialGradient id="pomFur" cx="48%" cy="32%" r="72%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="70%" stopColor="#FFF7EC" />
          <stop offset="100%" stopColor="#F5E2CB" />
        </radialGradient>
        <linearGradient id="pomEarInner" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F7B7B2" />
          <stop offset="100%" stopColor="#FADBD6" />
        </linearGradient>
      </defs>

      {/* 폭신한 말린 꼬리 */}
      <g className={isExcited || isEating ? 'dog-tail-fast' : 'dog-tail'}>
        <path
          d="M 164 176 C 194 166, 206 140, 192 125 C 181 114, 166 124, 166 137 C 166 146, 174 150, 168 162"
          fill="url(#pomFur)"
          stroke={outline}
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="187" cy="134" r="9" fill="#FFFFFF" opacity="0.7" />
      </g>

      {/* 뾰족한 귀 */}
      <g>
        <path
          d="M 65 86 L 61 36 Q 62 28 71 33 L 103 60 Z"
          fill="url(#pomFur)"
          stroke={outline}
          strokeWidth="3.2"
          strokeLinejoin="round"
        />
        <path d="M 70 76 L 68 44 L 93 62 Z" fill="url(#pomEarInner)" />
      </g>
      <g>
        <path
          d="M 175 86 L 179 36 Q 178 28 169 33 L 137 60 Z"
          fill="url(#pomFur)"
          stroke={outline}
          strokeWidth="3.2"
          strokeLinejoin="round"
        />
        <path d="M 170 76 L 172 44 L 147 62 Z" fill="url(#pomEarInner)" />
      </g>

      {/* 몸통 & 풍성한 가슴 털 */}
      <ellipse cx="120" cy="186" rx="46" ry="30" fill="url(#pomFur)" stroke={outline} strokeWidth="3.2" />
      {/* 뒷발 */}
      <ellipse cx="83" cy="205" rx="15" ry="9" fill="#FFF8EF" stroke={outline} strokeWidth="2.8" />
      <ellipse cx="157" cy="205" rx="15" ry="9" fill="#FFF8EF" stroke={outline} strokeWidth="2.8" />

      {/* 폭신한 구름 목털 (러프) */}
      <path
        d="M 76 164 Q 70 178 86 184 Q 95 196 111 190 Q 120 198 129 190 Q 145 196 154 184 Q 170 178 164 164 Q 154 156 120 158 Q 86 156 76 164 Z"
        fill="#FFFFFF"
        stroke={outline}
        strokeWidth="2.6"
        strokeLinejoin="round"
      />

      {/* 앞발 */}
      <ellipse cx="101" cy="208" rx="12" ry="11" fill="#FFFFFF" stroke={outline} strokeWidth="2.8" />
      <ellipse cx="139" cy="208" rx="12" ry="11" fill="#FFFFFF" stroke={outline} strokeWidth="2.8" />
      <path d="M 97 212 V 216 M 105 212 V 216 M 135 212 V 216 M 143 212 V 216" stroke="#CFAF96" strokeWidth="1.8" strokeLinecap="round" />

      {/* 동글 폭신 머리 */}
      <path
        d="M 55 112 C 53 76, 82 49, 120 49 C 158 49, 187 76, 185 112 C 186 135, 173 156, 148 162 C 138 164, 102 164, 92 162 C 67 156, 54 135, 55 112 Z"
        fill="url(#pomFur)"
        stroke={outline}
        strokeWidth="3.2"
        strokeLinejoin="round"
      />
      {/* 정수리 솜털 포인트 */}
      <path d="M 109 53 Q 116 44 123 52 Q 128 45 133 54" fill="none" stroke={outline} strokeWidth="2.4" strokeLinecap="round" />
      {/* 볼 터치 털 */}
      <ellipse cx="64" cy="126" rx="11" ry="9" fill="#FFFDF9" opacity="0.9" />
      <ellipse cx="176" cy="126" rx="11" ry="9" fill="#FFFDF9" opacity="0.9" />

      {/* 주둥이 밝은 영역 */}
      <ellipse cx="120" cy="129" rx="25" ry="17" fill="#FFFFFF" opacity="0.95" />

      {/* 발그레한 볼 */}
      <ellipse cx="81" cy="122" rx="11" ry="6.5" fill="#F9B5BC" opacity="0.65" />
      <ellipse cx="159" cy="122" rx="11" ry="6.5" fill="#F9B5BC" opacity="0.65" />

      {/* 눈 */}
      <DogEyes isExcited={isExcited} isEating={isEating} color="#342318" />

      {/* 코 */}
      <path d="M 113 122.5 Q 120 119 127 122.5 Q 125 130.5 120 130.5 Q 115 130.5 113 122.5 Z" fill="#3B2920" />
      <ellipse cx="118" cy="122.5" rx="2.4" ry="1.3" fill="#FFFFFF" opacity="0.7" />

      {/* 입 */}
      <DogMouth isExcited={isExcited} isEating={isEating} stroke="#5B3F2E" />
    </svg>
  );
}

function ShibaSvg({ reaction }) {
  const isExcited = reaction === 'jump' || reaction === 'pet';
  const isEating = reaction === 'eat';
  const outline = '#7A4624';

  return (
    <svg viewBox="0 0 240 240" className="w-full h-full select-none" aria-label="시바견 캐릭터">
      <defs>
        <radialGradient id="shibaFur" cx="48%" cy="30%" r="72%">
          <stop offset="0%" stopColor="#F5B56E" />
          <stop offset="68%" stopColor="#E19248" />
          <stop offset="100%" stopColor="#CB7A33" />
        </radialGradient>
        <linearGradient id="shibaCream" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFDF8" />
          <stop offset="100%" stopColor="#F9EAD3" />
        </linearGradient>
      </defs>

      {/* 시바 특유의 돌돌 말린 꼬리 */}
      <g className={isExcited || isEating ? 'dog-tail-fast' : 'dog-tail'}>
        <path
          d="M 162 180 C 194 176, 206 149, 194 132 C 183 118, 165 127, 167 141 C 169 150, 179 149, 177 159"
          fill="url(#shibaFur)"
          stroke={outline}
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <path
          d="M 173 144 C 178 134, 189 132, 192 140 C 195 148, 188 159, 176 164"
          fill="url(#shibaCream)"
          opacity="0.85"
        />
      </g>

      {/* 쫑긋한 삼각 귀 */}
      <g>
        <path
          d="M 67 88 L 62 38 Q 64 28 74 34 L 104 60 Z"
          fill="url(#shibaFur)"
          stroke={outline}
          strokeWidth="3.2"
          strokeLinejoin="round"
        />
        <path d="M 73 77 L 70 46 L 94 62 Z" fill="#F9E5CB" />
      </g>
      <g>
        <path
          d="M 173 88 L 178 38 Q 176 28 166 34 L 136 60 Z"
          fill="url(#shibaFur)"
          stroke={outline}
          strokeWidth="3.2"
          strokeLinejoin="round"
        />
        <path d="M 167 77 L 170 46 L 146 62 Z" fill="#F9E5CB" />
      </g>

      {/* 몸통 */}
      <ellipse cx="120" cy="186" rx="44" ry="30" fill="url(#shibaFur)" stroke={outline} strokeWidth="3.2" />
      {/* 흰색 배 털 */}
      <ellipse cx="120" cy="188" rx="28" ry="23" fill="url(#shibaCream)" />
      {/* 뒷발 */}
      <ellipse cx="83" cy="205" rx="14" ry="9" fill="#FFF7EB" stroke={outline} strokeWidth="2.8" />
      <ellipse cx="157" cy="205" rx="14" ry="9" fill="#FFF7EB" stroke={outline} strokeWidth="2.8" />

      {/* 앞발 */}
      <ellipse cx="101" cy="208" rx="12" ry="11" fill="#FFF8EE" stroke={outline} strokeWidth="2.8" />
      <ellipse cx="139" cy="208" rx="12" ry="11" fill="#FFF8EE" stroke={outline} strokeWidth="2.8" />
      <path d="M 97 212 V 216 M 105 212 V 216 M 135 212 V 216 M 143 212 V 216" stroke="#BA885F" strokeWidth="1.8" strokeLinecap="round" />

      {/* 얼굴 */}
      <path
        d="M 59 112 C 57 76, 84 50, 120 50 C 156 50, 183 76, 181 112 C 181 142, 159 162, 120 163 C 81 162, 59 142, 59 112 Z"
        fill="url(#shibaFur)"
        stroke={outline}
        strokeWidth="3.2"
        strokeLinejoin="round"
      />

      {/* 시바 볼 & 주둥이 흰 무늬 (우라지로) */}
      <path
        d="M 63 118 C 72 108, 93 113, 102 121 C 109 112, 131 112, 138 121 C 147 113, 168 108, 177 118 C 175 144, 154 160, 120 161 C 86 160, 65 144, 63 118 Z"
        fill="url(#shibaCream)"
      />

      {/* 매력 포인트 마로 눈썹! */}
      <ellipse cx="97" cy="89" rx="7" ry="4.5" fill="#FFF6E6" transform="rotate(-12 97 89)" />
      <ellipse cx="143" cy="89" rx="7" ry="4.5" fill="#FFF6E6" transform="rotate(12 143 89)" />

      {/* 발그레 볼 */}
      <ellipse cx="80" cy="126" rx="10" ry="6" fill="#F69E99" opacity="0.58" />
      <ellipse cx="160" cy="126" rx="10" ry="6" fill="#F69E99" opacity="0.58" />

      {/* 눈 */}
      <DogEyes isExcited={isExcited} isEating={isEating} color="#2F1E14" />

      {/* 코 */}
      <path d="M 112.5 122.5 Q 120 118.5 127.5 122.5 Q 125 131 120 131 Q 115 131 112.5 122.5 Z" fill="#2E1E16" />
      <ellipse cx="117.5" cy="122.5" rx="2.6" ry="1.3" fill="#FFFFFF" opacity="0.7" />

      {/* 입 */}
      <DogMouth isExcited={isExcited} isEating={isEating} stroke="#583721" />
    </svg>
  );
}

function GoldenSvg({ reaction }) {
  const isExcited = reaction === 'jump' || reaction === 'pet';
  const isEating = reaction === 'eat';
  const outline = '#8A602B';

  return (
    <svg viewBox="0 0 240 240" className="w-full h-full select-none" aria-label="골든 리트리버 캐릭터">
      <defs>
        <radialGradient id="goldenFur" cx="48%" cy="30%" r="72%">
          <stop offset="0%" stopColor="#FCE19A" />
          <stop offset="66%" stopColor="#EDC063" />
          <stop offset="100%" stopColor="#D79F3D" />
        </radialGradient>
        <linearGradient id="goldenEar" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#E6B352" />
          <stop offset="100%" stopColor="#C88B2E" />
        </linearGradient>
        <linearGradient id="goldenChest" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFF7DE" />
          <stop offset="100%" stopColor="#F9E0A4" />
        </linearGradient>
      </defs>

      {/* 풍성하고 따뜻한 황금 꼬리 */}
      <g className={isExcited || isEating ? 'dog-tail-fast' : 'dog-tail'}>
        <path
          d="M 162 184 C 194 178, 208 156, 202 137 C 198 128, 186 131, 184 142 C 180 156, 174 166, 160 172"
          fill="url(#goldenFur)"
          stroke={outline}
          strokeWidth="3.2"
          strokeLinecap="round"
        />
      </g>

      {/* 몸통 */}
      <ellipse cx="120" cy="186" rx="46" ry="30" fill="url(#goldenFur)" stroke={outline} strokeWidth="3.2" />
      {/* 부드러운 가슴 털 */}
      <path
        d="M 92 166 Q 120 158 148 166 Q 152 192 120 202 Q 88 192 92 166 Z"
        fill="url(#goldenChest)"
      />
      {/* 뒷발 */}
      <ellipse cx="83" cy="205" rx="15" ry="9" fill="#F6D585" stroke={outline} strokeWidth="2.8" />
      <ellipse cx="157" cy="205" rx="15" ry="9" fill="#F6D585" stroke={outline} strokeWidth="2.8" />

      {/* 앞발 */}
      <ellipse cx="101" cy="208" rx="12.5" ry="11" fill="#FBE1A0" stroke={outline} strokeWidth="2.8" />
      <ellipse cx="139" cy="208" rx="12.5" ry="11" fill="#FBE1A0" stroke={outline} strokeWidth="2.8" />
      <path d="M 97 212 V 216 M 105 212 V 216 M 135 212 V 216 M 143 212 V 216" stroke="#B68740" strokeWidth="1.8" strokeLinecap="round" />

      {/* 축 처진 부드러운 귀 (머리 뒤~옆) */}
      <path
        d="M 74 74 C 52 80, 42 114, 48 141 C 51 154, 67 153, 74 139 C 78 128, 78 96, 82 78 Z"
        fill="url(#goldenEar)"
        stroke={outline}
        strokeWidth="3.2"
        strokeLinejoin="round"
      />
      <path
        d="M 166 74 C 188 80, 198 114, 192 141 C 189 154, 173 153, 166 139 C 162 128, 162 96, 158 78 Z"
        fill="url(#goldenEar)"
        stroke={outline}
        strokeWidth="3.2"
        strokeLinejoin="round"
      />

      {/* 둥글고 온화한 머리 */}
      <path
        d="M 63 108 C 63 73, 88 51, 120 51 C 152 51, 177 73, 177 108 C 178 140, 156 163, 120 163 C 84 163, 62 140, 63 108 Z"
        fill="url(#goldenFur)"
        stroke={outline}
        strokeWidth="3.2"
        strokeLinejoin="round"
      />
      {/* 정수리 귀여운 털 한 가닥 */}
      <path d="M 113 52 Q 120 42 127 52" fill="url(#goldenFur)" stroke={outline} strokeWidth="2.6" strokeLinecap="round" />

      {/* 밝은 주둥이 */}
      <ellipse cx="120" cy="131" rx="28" ry="19" fill="#FFF3CF" opacity="0.92" />

      {/* 온화한 눈썹 */}
      <path d="M 88 92 Q 96 87 104 91" fill="none" stroke="#9A6C2F" strokeWidth="2.4" strokeLinecap="round" opacity="0.65" />
      <path d="M 136 91 Q 144 87 152 92" fill="none" stroke="#9A6C2F" strokeWidth="2.4" strokeLinecap="round" opacity="0.65" />

      {/* 발그레 볼 */}
      <ellipse cx="81" cy="124" rx="10" ry="6" fill="#F79E98" opacity="0.52" />
      <ellipse cx="159" cy="124" rx="10" ry="6" fill="#F79E98" opacity="0.52" />

      {/* 눈 */}
      <DogEyes isExcited={isExcited} isEating={isEating} color="#3A2616" />

      {/* 동글 큰 코 */}
      <path d="M 111.5 122.5 Q 120 118 128.5 122.5 Q 126 132 120 132 Q 114 132 111.5 122.5 Z" fill="#3C291F" />
      <ellipse cx="117" cy="122.8" rx="2.8" ry="1.4" fill="#FFFFFF" opacity="0.72" />

      {/* 입 */}
      <DogMouth isExcited={isExcited} isEating={isEating} stroke="#63401F" />
    </svg>
  );
}

const SPRITE_COMPONENTS = {
  pompitz: PompitzSvg,
  shiba: ShibaSvg,
  golden: GoldenSvg,
};

export default function DogSprites({ breed, reaction = 'idle' }) {
  const SpriteComponent = SPRITE_COMPONENTS[breed] || PompitzSvg;
  return <SpriteComponent reaction={reaction} />;
}
