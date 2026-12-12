const pad = (n) => String(n).padStart(2, '0');
export const toISO = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
export const today = () => toISO(new Date());
export const monthStart = () => { const d = new Date(); return toISO(new Date(d.getFullYear(), d.getMonth(), 1)); };
export const monthEnd = () => { const d = new Date(); return toISO(new Date(d.getFullYear(), d.getMonth() + 1, 0)); };
