const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
export const DAY_NAMES = DAYS;

const parts = (d) => d.split('-').map(Number);
export const dayOfWeek = (d) => { const [y, m, dd] = parts(d); return new Date(Date.UTC(y, m - 1, dd)).getUTCDay(); };
export const addDays = (d, n) => { const [y, m, dd] = parts(d); return new Date(Date.UTC(y, m - 1, dd + n)).toISOString().slice(0, 10); };

export function formatDate(d, { long = false } = {}) {
    const [y, m, dd] = parts(d);
    const dow = dayOfWeek(d);
    return long ? `${DAYS[dow]}, ${dd} ${MONTHS[m - 1]} ${y}` : `${DAYS[dow].slice(0, 3)}, ${dd} ${MONTHS[m - 1]}`;
}

export function formatTime(t) {
    const [h, m] = t.split(':').map(Number);
    return `${h % 12 || 12}:${String(m).padStart(2, '0')} ${h < 12 ? 'AM' : 'PM'}`;
}

// 'YYYY-MM-DDTHH:MM' -> { date: 'Mon, 14 Dec 2026', time: '10:00 AM' }
export function formatLocal(dt) {
    const [d, t] = dt.split('T');
    return { date: formatDate(d, { long: true }), time: formatTime(t) };
}

const SYMBOLS = { NGN: '₦', USD: '$', GBP: '£', EUR: '€', GHS: 'GH₵', KES: 'KSh ', ZAR: 'R' };
const CUR = (import.meta.env.CURRENCY || 'NGN').toUpperCase();
export function money(n) {
    const v = Number(n);
    const body = (Number.isInteger(v) ? String(v) : v.toFixed(2)).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return `${SYMBOLS[CUR] ?? CUR + ' '}${body}`;
}

export const duration = (min) => (min % 60 === 0 ? `${min / 60} hr` : min > 60 ? `${Math.floor(min / 60)} hr ${min % 60} min` : `${min} min`);

export const CATEGORIES = ['Tutor', 'Barber', 'Photographer', 'Hair stylist', 'Makeup artist', 'Personal trainer', 'Cleaner', 'Other'];
export const SITE_NAME = import.meta.env.SITE_NAME || 'Appointment Booking';
