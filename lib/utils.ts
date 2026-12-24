const DAY_MS = 24 * 60 * 60 * 1000;

// Uge-indeks 1 = ISO-uge 1 i 2026 (mandag 29. december 2025).
// Indekset tæller bare videre: 53 = uge 53 2026, 54 = uge 1 2027 osv.
const BASE_YEAR = 2025;
const BASE_MONTH = 11;
const BASE_DAY = 29;

export function getCurrentWeek(): number {
  const now = new Date();
  const dayNr = (now.getDay() + 6) % 7;
  const monday = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate() - dayNr);
  const base = Date.UTC(BASE_YEAR, BASE_MONTH, BASE_DAY);
  return Math.round((monday - base) / (7 * DAY_MS)) + 1;
}

export function getWeekDates(weekIndex: number): Date[] {
  const dates: Date[] = [];
  for (let i = 0; i < 7; i++) {
    dates.push(new Date(BASE_YEAR, BASE_MONTH, BASE_DAY + (weekIndex - 1) * 7 + i));
  }
  return dates;
}

export function getWeekLabel(weekIndex: number): { week: number; year: number } {
  const monday = getWeekDates(weekIndex)[0];
  const thursday = new Date(monday.getFullYear(), monday.getMonth(), monday.getDate() + 3);
  const year = thursday.getFullYear();
  const dayOfYear = Math.round(
    (Date.UTC(year, thursday.getMonth(), thursday.getDate()) - Date.UTC(year, 0, 1)) / DAY_MS
  );
  return { week: Math.floor(dayOfYear / 7) + 1, year };
}

export function formatWeek(weekIndex: number): string {
  const label = getWeekLabel(weekIndex);
  const thisYear = getWeekLabel(getCurrentWeek()).year;
  return label.year === thisYear ? `Uge ${label.week}` : `Uge ${label.week} (${label.year})`;
}

export function isDateInPast(date: Date): boolean {
  const now = new Date();
  now.setHours(0, 0, 0, 0);
  const checkDate = new Date(date);
  checkDate.setHours(0, 0, 0, 0);
  return checkDate < now;
}

export function getDefaultPassword(apartment: string): string {
  return `${apartment.replace(/\./g, '').replace(/ /g, '')}-vask`;
}
