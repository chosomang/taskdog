import React, { useEffect, useRef, useState } from 'react';
import { ACCESSORIES, DOG_BREEDS } from '../../data/catalog';
import { getTodayDateStr } from '../../utils/date';
import { exportStateAsJson, getActiveStreakDays } from '../../utils/storage';
import DogAvatar from '../dog/DogAvatar';

async function copyTextSafely(text) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(text);
    return;
  }
  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.setAttribute('readonly', '');
  textarea.style.position = 'fixed';
  textarea.style.opacity = '0';
  document.body.appendChild(textarea);
  textarea.select();
  const ok = document.execCommand('copy');
  document.body.removeChild(textarea);
  if (!ok) {
    throw new Error('copy-failed');
  }
}

export default function SettingsTab({
  state,
  dog,
  stats,
  streak,
  todayStr,
  ownedCount,
  totalCompletedCount,
  onChangeBreed,
  onChangeName,
  onRestoreBackup,
  onNotify,
  onResetAll,
}) {
  const [nameInput, setNameInput] = useState(dog.name);
  const [backupText, setBackupText] = useState('');
  const [showRestoreBox, setShowRestoreBox] = useState(false);
  const [showResetConfirm, setShowResetConfirm] = useState(false);
  const fileInputRef = useRef(null);

  useEffect(() => {
    setNameInput(dog.name);
  }, [dog.name]);

  const handleSaveName = (e) => {
    e.preventDefault();
    const trimmed = nameInput.trim();
    if (!trimmed) return;
    onChangeName(trimmed);
  };

  const handleCopyBackup = async () => {
    try {
      const json = exportStateAsJson(state);
      await copyTextSafely(json);
      onNotify?.('백업 JSON이 클립보드에 복사됐어요!', 'success', '📋', 2400);
    } catch {
      onNotify?.('복사에 실패했어요. 파일 다운로드를 이용해 주세요.', 'warning', '⚠️', 2600);
    }
  };

  const handleDownloadBackup = () => {
    try {
      const json = exportStateAsJson(state);
      const blob = new Blob([json], { type: 'application/json;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const dateStr = getTodayDateStr();
      const link = document.createElement('a');
      link.href = url;
      link.download = `taskdog-backup-${dateStr}.json`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      onNotify?.('백업 파일(.json)을 다운로드했어요!', 'success', '💾', 2400);
    } catch {
      onNotify?.('파일 다운로드 중 문제가 발생했어요.', 'warning', '⚠️', 2600);
    }
  };

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      const content = typeof reader.result === 'string' ? reader.result : '';
      const ok = onRestoreBackup?.(content);
      if (ok) {
        setBackupText('');
        setShowRestoreBox(false);
      }
    };
    reader.onerror = () => {
      onNotify?.('파일을 읽지 못했어요. 다시 시도해 주세요.', 'warning', '⚠️', 2600);
    };
    reader.readAsText(file, 'utf-8');
  };

  const handleTextRestore = () => {
    const ok = onRestoreBackup?.(backupText);
    if (ok) {
      setBackupText('');
      setShowRestoreBox(false);
    }
  };

  return (
    <div className="space-y-3 animate-fade-up">
      {/* 활동 요약 카드 */}
      <section className="rounded-3xl border border-cream-300/90 bg-white p-4 shadow-soft">
        <h2 className="text-sm font-bold text-cocoa-900 mb-3">📊 성장 기록</h2>
        <div className="grid grid-cols-2 gap-2 text-center">
          <div className="rounded-2xl bg-honey-100/70 py-2.5 px-2">
            <p className="font-display text-xl text-amber-700">Lv.{stats.level}</p>
            <p className="text-[10px] font-semibold text-cocoa-500 mt-0.5">현재 레벨</p>
          </div>
          <div className="rounded-2xl bg-sage-100/70 py-2.5 px-2">
            <p className="font-display text-xl text-sage-500">{totalCompletedCount}</p>
            <p className="text-[10px] font-semibold text-cocoa-500 mt-0.5">누적 완료</p>
          </div>
          <div className="rounded-2xl bg-orange-50 py-2.5 px-2">
            <p className="font-display text-xl text-orange-600">
              🔥 {getActiveStreakDays(streak, todayStr)}일
            </p>
            <p className="text-[10px] font-semibold text-cocoa-500 mt-0.5">
              연속 달성 (최장 {streak?.best || 0}일)
            </p>
          </div>
          <div className="rounded-2xl bg-peach-50 py-2.5 px-2">
            <p className="font-display text-xl text-peach-600">
              {ownedCount}/{ACCESSORIES.length}
            </p>
            <p className="text-[10px] font-semibold text-cocoa-500 mt-0.5">수집 옷장</p>
          </div>
        </div>
      </section>

      {/* 이름 변경 */}
      <form
        onSubmit={handleSaveName}
        className="rounded-3xl border border-cream-300/90 bg-white p-4 shadow-soft"
      >
        <label htmlFor="settings-dog-name" className="block text-sm font-bold text-cocoa-900 mb-2">
          🏷️ 강아지 이름 변경
        </label>
        <div className="flex gap-2">
          <input
            id="settings-dog-name"
            type="text"
            maxLength={12}
            value={nameInput}
            onChange={(e) => setNameInput(e.target.value)}
            className="flex-1 min-w-0 rounded-2xl border border-cream-300 bg-cream-50 px-3.5 py-2 text-sm font-bold text-cocoa-900 focus:border-peach-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-peach-100"
          />
          <button
            type="submit"
            disabled={!nameInput.trim() || nameInput.trim() === dog.name}
            className="shrink-0 rounded-2xl bg-cocoa-900 px-4 py-2 text-xs font-extrabold text-cream-50 hover:bg-cocoa-700 active:scale-95 transition disabled:opacity-40"
          >
            저장
          </button>
        </div>
      </form>

      {/* 강아지 변경 */}
      <section className="rounded-3xl border border-cream-300/90 bg-white p-4 shadow-soft">
        <h2 className="text-sm font-bold text-cocoa-900 mb-1">🐶 강아지 변경</h2>
        <p className="text-[11px] text-cocoa-500 mb-3">
          변경해도 레벨, 코인, 퀘스트, 옷장 기록은 그대로 유지돼요.
        </p>

        <div className="grid grid-cols-3 gap-2">
          {DOG_BREEDS.map((breed) => {
            const isActive = dog.breed === breed.id;
            return (
              <button
                key={breed.id}
                type="button"
                onClick={() => onChangeBreed(breed.id)}
                className={`relative flex flex-col items-center rounded-2xl border-2 p-2 transition active:scale-95 ${
                  isActive
                    ? 'border-peach-400 bg-peach-50/70 shadow-sm'
                    : 'border-cream-200 bg-cream-50 hover:bg-white'
                }`}
              >
                {isActive && (
                  <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-peach-500" />
                )}
                <DogAvatar breed={breed.id} showAccessories={false} sizeClass="w-14 h-14" />
                <span className={`mt-1 text-[11px] font-bold ${isActive ? 'text-peach-600' : 'text-cocoa-700'}`}>
                  {breed.name}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* JSON 백업 / 복원 */}
      <section className="rounded-3xl border border-cream-300/90 bg-white p-4 shadow-soft space-y-3">
        <div>
          <h2 className="text-sm font-bold text-cocoa-900">💾 데이터 백업 / 복원 (JSON)</h2>
          <p className="text-[11px] text-cocoa-500 mt-0.5">
            퀘스트(날짜/카테고리), 루틴, 스트릭, 옷장 기록이 모두 JSON에 안전하게 포함됩니다.
          </p>
        </div>

        {/* 내보내기(백업) */}
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={handleCopyBackup}
            className="rounded-2xl border border-cream-300 bg-cream-50 py-2.5 px-2 text-xs font-extrabold text-cocoa-700 hover:bg-cream-100 active:scale-[0.98] transition"
          >
            📋 클립보드 복사
          </button>
          <button
            type="button"
            onClick={handleDownloadBackup}
            className="rounded-2xl bg-peach-500 py-2.5 px-2 text-xs font-extrabold text-white shadow-sm hover:bg-peach-600 active:scale-[0.98] transition"
          >
            ⬇️ .json 다운로드
          </button>
        </div>

        {/* 불러오기(복원) */}
        <div className="pt-2 border-t border-cream-200 space-y-2">
          <div className="grid grid-cols-2 gap-2">
            <input
              ref={fileInputRef}
              type="file"
              accept=".json,application/json"
              onChange={handleFileUpload}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="rounded-2xl border border-sage-400/50 bg-sage-100/70 py-2 px-2 text-xs font-extrabold text-sage-500 hover:bg-sage-100 active:scale-[0.98] transition"
            >
              📂 파일로 복원
            </button>
            <button
              type="button"
              onClick={() => setShowRestoreBox((prev) => !prev)}
              className={`rounded-2xl border py-2 px-2 text-xs font-extrabold active:scale-[0.98] transition ${
                showRestoreBox
                  ? 'border-cocoa-900 bg-cocoa-900 text-cream-50'
                  : 'border-cream-300 bg-white text-cocoa-700 hover:bg-cream-50'
              }`}
            >
              {showRestoreBox ? '입력창 닫기' : '📝 텍스트 붙여넣기'}
            </button>
          </div>

          {showRestoreBox && (
            <div className="space-y-2 pt-1">
              <textarea
                rows={4}
                value={backupText}
                onChange={(e) => setBackupText(e.target.value)}
                placeholder='{"version":2,"dog":{...},"stats":{...},"quests":[...],"routines":[...],"streak":{...}}'
                className="w-full rounded-2xl border border-cream-300 bg-cream-50 p-3 text-xs font-mono text-cocoa-900 placeholder:text-cocoa-400 focus:border-peach-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-peach-100"
              />
              <button
                type="button"
                onClick={handleTextRestore}
                className="w-full rounded-2xl bg-cocoa-900 py-2.5 text-xs font-extrabold text-cream-50 hover:bg-cocoa-700 active:scale-[0.98] transition"
              >
                백업 데이터 복원하기
              </button>
            </div>
          )}
        </div>
      </section>

      {/* 데이터 초기화 */}
      <section className="rounded-3xl border border-rose-200/80 bg-rose-50/60 p-4 shadow-soft">
        <h2 className="text-sm font-bold text-rose-700 mb-1">🗑️ 데이터 초기화</h2>
        <p className="text-[11px] text-cocoa-500 mb-3">
          localStorage에 저장된 모든 기록을 삭제하고 처음 강아지 선택 화면으로 돌아갑니다.
        </p>

        {!showResetConfirm ? (
          <button
            type="button"
            onClick={() => setShowResetConfirm(true)}
            className="w-full rounded-2xl border border-rose-300 bg-white py-2.5 text-xs font-extrabold text-rose-600 hover:bg-rose-50 active:scale-[0.98] transition"
          >
            전체 데이터 초기화하기
          </button>
        ) : (
          <div className="rounded-2xl border border-rose-300 bg-white p-3 space-y-2.5">
            <p className="text-xs font-bold text-rose-700 text-center">
              정말로 모든 기록을 지울까요? 되돌릴 수 없어요!
            </p>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setShowResetConfirm(false)}
                className="rounded-xl bg-cream-200 py-2 text-xs font-bold text-cocoa-700 hover:bg-cream-300 transition"
              >
                취소
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowResetConfirm(false);
                  onResetAll();
                }}
                className="rounded-xl bg-rose-500 py-2 text-xs font-extrabold text-white hover:bg-rose-600 active:scale-95 transition"
              >
                네, 초기화할래요
              </button>
            </div>
          </div>
        )}
      </section>

      <p className="text-center text-[11px] text-cocoa-400 pt-1">
        태스크독 MVP · 브라우저 localStorage 자동 저장 활성
      </p>
    </div>
  );
}
