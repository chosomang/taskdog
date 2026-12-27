/**
 * 로컬 시간 기준 YYYY-MM-DD 날짜 유틸리티
 * 타임존(UTC 변환 등)으로 인한 날짜 어긋남을 방지하기 위해 항상 로컬 Date 필드를 사용합니다.
 */

const DATE_RE = /^(\d{4})-(\d{2})-(\d{2})$/;
const KOREAN_WEEKDAYS = ['일', '월', '화', '수', '목', '금', '토'];

export function formatDateStr(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function getTodayDateStr(now = new Date()) {
  return formatDateStr(now);
}

export function isValidDateStr(value) {
  if (typeof value !== 'string') return false;
  const match = DATE_RE.exec(value);
  if (!match) return false;

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  if (month < 1 || month > 12 || day < 1 || day > 31) return false;

  const date = new Date(year, month - 1, day);
  return (
    date.getFullYear() === year &&
    date.getMonth() === month - 1 &&
    date.getDate() === day
  );
}

export function parseDateStr(dateStr) {
  if (!isValidDateStr(dateStr)) return null;
  const [, y, m, d] = DATE_RE.exec(dateStr);
  return new Date(Number(y), Number(m) - 1, Number(d));
}

export function addDays(dateStr, days) {
  const base = parseDateStr(dateStr) || new Date();
  const next = new Date(base.getFullYear(), base.getMonth(), base.getDate() + days);
  return formatDateStr(next);
}

export function diffDays(fromDateStr, toDateStr) {
  const from = parseDateStr(fromDateStr);
  const to = parseDateStr(toDateStr);
  if (!from || !to) return null;
  const utcFrom = Date.UTC(from.getFullYear(), from.getMonth(), from.getDate());
  const utcTo = Date.UTC(to.getFullYear(), to.getMonth(), to.getDate());
  return Math.round((utcTo - utcFrom) / 86400000);
}

export function getKoreanWeekday(dateStr) {
  const date = parseDateStr(dateStr);
  if (!date) return '';
  return KOREAN_WEEKDAYS[date.getDay()];
}

export function formatMonthDayLabel(dateStr) {
  const date = parseDateStr(dateStr);
  if (!date) return '날짜 미지정';
  return `${date.getMonth() + 1}월 ${date.getDate()}일 (${KOREAN_WEEKDAYS[date.getDay()]})`;
}

export function formatRelativeDayLabel(dateStr, todayStr = getTodayDateStr()) {
  if (!isValidDateStr(dateStr)) return '날짜 미지정';
  const diff = diffDays(todayStr, dateStr);
  const md = formatMonthDayLabel(dateStr);
  if (diff === 0) return `오늘 · ${md}`;
  if (diff === 1) return `내일 · ${md}`;
  if (diff === -1) return `어제 · ${md}`;
  return md;
}

export function getUpcomingDates(startDateStr = getTodayDateStr(), count = 7) {
  return Array.from({ length: count }, (_, idx) => addDays(startDateStr, idx));
}

/**
 * 특정 연/월(monthIndex: 0~11)의 달력 주간 배열(일~토)을 생성합니다.
 */
export function getMonthCalendarWeeks(year, monthIndex) {
  const firstDay = new Date(year, monthIndex, 1);
  const lastDay = new Date(year, monthIndex + 1, 0);
  const startWeekday = firstDay.getDay(); // 0(일) ~ 6(토)
  const totalDays = lastDay.getDate();

  const cells = [];

  // 이전 달 채움
  for (let i = startWeekday - 1; i >= 0; i -= 1) {
    const d = new Date(year, monthIndex, -i);
    cells.push({
      dateStr: formatDateStr(d),
      day: d.getDate(),
      weekday: d.getDay(),
      inCurrentMonth: false,
    });
  }

  // 이번 달
  for (let day = 1; day <= totalDays; day += 1) {
    const d = new Date(year, monthIndex, day);
    cells.push({
      dateStr: formatDateStr(d),
      day,
      weekday: d.getDay(),
      inCurrentMonth: true,
    });
  }

  // 다음 달 채움 (7의 배수로 맞춤)
  const remainder = cells.length % 7;
  if (remainder !== 0) {
    const fillCount = 7 - remainder;
    for (let day = 1; day <= fillCount; day += 1) {
      const d = new Date(year, monthIndex + 1, day);
      cells.push({
        dateStr: formatDateStr(d),
        day,
        weekday: d.getDay(),
        inCurrentMonth: false,
      });
    }
  }

  const weeks = [];
  for (let i = 0; i < cells.length; i += 7) {
    weeks.push(cells.slice(i, i + 7));
  }
  return weeks;
}

export { KOREAN_WEEKDAYS };
