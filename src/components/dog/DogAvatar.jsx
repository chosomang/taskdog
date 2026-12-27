import React from 'react';
import { BREED_MAP } from '../../data/catalog';
import DogSprites from './DogSprites';
import AccessoryLayer from './AccessoryLayer';

/**
 * 재사용 가능한 강아지 아바타 컴포넌트
 *
 * [에셋 교체 가이드]
 * 추후 디자이너가 제작한 PNG/SVG 이미지로 교체하려면:
 * 1) src/data/catalog.js 의 DOG_BREEDS 각 항목에 imageSrc 경로를 추가하고
 * 2) 아래 renderBaseCharacter에서 imageSrc가 존재할 때 <img>를 렌더링하면 됩니다.
 * AccessoryLayer는 position: absolute(%) 기반으로 동일하게 겹쳐 표시됩니다.
 */
export default function DogAvatar({
  breed = 'pompitz',
  equipped = {},
  reaction = 'idle',
  sizeClass = 'w-56 h-56',
  showAccessories = true,
  className = '',
}) {
  const breedInfo = BREED_MAP[breed];

  return (
    <div className={`relative aspect-square select-none ${sizeClass} ${className}`}>
      {/* 기본 강아지 캐릭터 레이어 */}
      <div className="relative w-full h-full z-10">
        {breedInfo?.imageSrc ? (
          <img
            src={breedInfo.imageSrc}
            alt={breedInfo.name}
            className="w-full h-full object-contain pointer-events-none"
            draggable={false}
          />
        ) : (
          <DogSprites breed={breed} reaction={reaction} />
        )}
      </div>

      {/* 악세서리 착용 레이어 (position: absolute) */}
      {showAccessories && <AccessoryLayer breed={breed} equipped={equipped} />}
    </div>
  );
}
