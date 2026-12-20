// Days are local calendar days keyed 'YYYY-MM-DD'. Arithmetic goes through UTC
// so daylight-saving changes can never turn "yesterday" into 0 or 2 days ago.

const pad = (n) => String(n).padStart(2, '0');

export const dayKey = (date = new Date()) =>
    `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;

export const isDayKey = (value) =>
    typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value) && !Number.isNaN(Date.parse(value));

export const dayNumber = (key) => Math.round(Date.parse(`${key}T00:00:00Z`) / 86400000);

export const keyFromNumber = (number) => new Date(number * 86400000).toISOString().slice(0, 10);

export const daysBetween = (from, to) => dayNumber(to) - dayNumber(from);

// Day 0 (1970-01-01) was a Thursday, so +3 aligns weeks to Monday.
export const weekStart = (key) => {
    const n = dayNumber(key);
    return keyFromNumber(n - ((n + 3) % 7));
};

export const weekdayLabel = (key) =>
    new Date(`${key}T00:00:00Z`).toLocaleDateString(undefined, { weekday: 'short', timeZone: 'UTC' });
