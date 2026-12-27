# 태스크독 (TaskDog) 🐾

React + Tailwind CSS 기반의 **퀘스트형 강아지 키우기 To-Do 리스트** 모바일 퍼스트 웹 앱 MVP입니다.  
백엔드 없이 브라우저의 `localStorage`에 모든 데이터가 자동 저장됩니다.

## 주요 기능
- **온보딩**: 폼피츠 / 시바견 / 골든 리트리버 중 선택 및 이름 입력 (기본 예시: `폼피츠`)
- **중앙 강아지 스테이지**:
  - CSS `@keyframes` 대기 애니메이션 (숨 쉬기 / 살짝 통통 튀기)
  - 퀘스트 완료 시 점프 + 반짝이/하트 이펙트
  - 간식 주기 시 좌우 흔들며 먹기 모션 + `+포만감/친밀도` 플로팅 텍스트
  - `position: absolute` 기반 부위별(머리/눈/목) 악세서리 겹쳐 입히기
- **퀘스트 탭**: S/A/B 우선순위 뱃지 & 보상, 정렬 필터(미완료 먼저 / 우선순위 순), 100 XP마다 레벨업 + 보너스 코인(+30), 완료 되돌리기 및 삭제
- **상점 탭**: 소모품 간식 3종 (즉시 먹이기, 한우 스테이크 특별 하트 이펙트) + 영구 해금 악세서리 6종
- **옷장 탭**: 해금된 악세서리를 부위별로 자유롭게 조합 및 착용/해제 토글
- **설정 탭**: 강아지 품종 변경, 이름 변경, 전체 데이터 초기화

## 실행 방법

> Node.js (LTS) 설치가 필요합니다.

```bash
npm install
npm run dev
```

프로덕션 빌드:

```bash
npm run build
npm run preview
```

## 강아지 이미지 에셋 교체 가이드
현재 강아지 캐릭터는 `src/components/dog/DogSprites.jsx`의 커스텀 SVG로 구현되어 있으며, 추후 PNG/SVG 이미지로 손쉽게 교체할 수 있습니다.

1. `src/data/catalog.js`의 `DOG_BREEDS` 각 항목에 `imageSrc` 경로를 추가합니다.
2. `src/components/dog/DogAvatar.jsx`에서 `imageSrc`가 있을 때 자동으로 `<img>`를 렌더링하도록 이미 연결되어 있습니다.
3. 악세서리 좌표는 `src/data/catalog.js`의 `ACCESSORIES[].placement` 및 `breedOverrides`에서 `%` 단위로 미세 조정할 수 있습니다.
