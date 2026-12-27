import React, { useState } from 'react';
import { DOG_BREEDS } from '../../data/catalog';
import DogAvatar from '../dog/DogAvatar';

export default function OnboardingView({ onComplete }) {
  const [selectedBreed, setSelectedBreed] = useState('pompitz');
  const [dogName, setDogName] = useState('폼피츠');

  const currentBreed = DOG_BREEDS.find((b) => b.id === selectedBreed) || DOG_BREEDS[0];

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = dogName.trim() || '폼피츠';
    onComplete({ breed: selectedBreed, name: trimmed });
  };

  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-[#FFF5E7] via-[#FFF9F0] to-[#F7E7D3] flex justify-center">
      <main className="w-full max-w-[440px] min-h-screen flex flex-col justify-between px-5 py-7">
        {/* 상단 타이틀 */}
        <header className="text-center">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3.5 py-1 text-xs font-bold text-peach-600 border border-peach-100 shadow-sm mb-3">
            <span>🐾</span>
            <span>태스크독 · TaskDog</span>
          </div>
          <h1 className="font-display text-3xl text-cocoa-900 tracking-tight">
            함께 성장할 강아지를
            <br />
            선택해 주세요!
          </h1>
          <p className="mt-2 text-sm text-cocoa-500">
            오늘의 퀘스트를 완료하고 코인으로 간식과 예쁜 옷을 선물해봐요
          </p>
        </header>

        {/* 선택한 강아지 크게 미리보기 */}
        <section className="my-5 flex flex-col items-center">
          <div
            className="relative w-full rounded-[2rem] border border-cream-300/90 bg-white/90 pt-5 pb-4 px-4 shadow-card flex flex-col items-center overflow-hidden"
            style={{
              background: `linear-gradient(180deg, #FFFFFF 0%, ${currentBreed.themeColor} 100%)`,
            }}
          >
            <span className="absolute top-3.5 left-3.5 rounded-full bg-white/90 px-2.5 py-0.5 text-[11px] font-bold text-cocoa-500 border border-cream-300/80">
              {currentBreed.badge}
            </span>

            <div className="animate-dog-idle mt-2">
              <DogAvatar
                breed={selectedBreed}
                reaction="idle"
                showAccessories={false}
                sizeClass="w-48 h-48"
              />
            </div>

            <div className="mt-1 text-center">
              <p className="font-display text-xl text-cocoa-900">{currentBreed.name}</p>
              <p className="text-xs text-cocoa-500 mt-0.5">{currentBreed.personality}</p>
            </div>
          </div>
        </section>

        {/* 3종 강아지 선택 카드 & 이름 입력 폼 */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <p className="text-xs font-bold text-cocoa-500 mb-2 ml-1">강아지 종류 선택</p>
            <div className="grid grid-cols-3 gap-2.5">
              {DOG_BREEDS.map((breed) => {
                const isSelected = breed.id === selectedBreed;
                return (
                  <button
                    key={breed.id}
                    type="button"
                    onClick={() => setSelectedBreed(breed.id)}
                    className={`relative flex flex-col items-center rounded-2xl border-2 p-2 transition-all duration-200 active:scale-95 ${isSelected
                        ? 'border-peach-400 bg-white shadow-soft -translate-y-0.5'
                        : 'border-cream-300/80 bg-white/75 hover:bg-white'
                      }`}
                  >
                    {isSelected && (
                      <span className="absolute -top-2 -right-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-peach-500 text-[10px] font-bold text-white shadow">
                        ✓
                      </span>
                    )}
                    <DogAvatar
                      breed={breed.id}
                      showAccessories={false}
                      sizeClass="w-16 h-16"
                    />
                    <span className={`mt-1 text-xs font-bold ${isSelected ? 'text-peach-600' : 'text-cocoa-700'}`}>
                      {breed.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label htmlFor="dog-name-input" className="block text-xs font-bold text-cocoa-500 mb-1.5 ml-1">
              강아지 이름 (최대 12자)
            </label>
            <input
              id="dog-name-input"
              type="text"
              maxLength={12}
              value={dogName}
              onChange={(e) => setDogName(e.target.value)}
              placeholder="폼피츠"
              className="w-full rounded-2xl border-2 border-cream-300 bg-white px-4 py-3 text-base font-bold text-cocoa-900 placeholder:text-cocoa-400/70 focus:border-peach-400 focus:outline-none focus:ring-4 focus:ring-peach-100 transition"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-2xl bg-gradient-to-r from-peach-400 to-peach-500 py-3.5 text-base font-bold text-white shadow-soft hover:from-peach-500 hover:to-peach-600 active:scale-[0.98] transition-all"
          >
            {(dogName.trim() || '폼피츠')}와 함께 시작하기 🐾
          </button>
          <p className="text-center text-[11px] text-cocoa-400">
            모든 기록은 브라우저(localStorage)에 자동 저장돼요
          </p>
        </form>
      </main>
    </div>
  );
}
