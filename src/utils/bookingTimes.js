// "YYYY-MM-DD" must be read as a local date. new Date(string) treats it as UTC,
// which shows the previous day's times west of Greenwich.
export function parseDate(value) {
  const [year, month, day] = value.split("-").map(Number);
  return new Date(year, month - 1, day);
}

export function todayValue() {
  const now = new Date();
  const local = new Date(now.getTime() - now.getTimezoneOffset() * 60000);
  return local.toISOString().slice(0, 10);
}

export const initializeTimes = () => window.fetchAPI(new Date());
export const updateTimes = (state, date) => (date ? window.fetchAPI(parseDate(date)) : state);

// The restaurant is closed on Mondays.
export const isClosedDay = (value) => parseDate(value).getDay() === 1;
