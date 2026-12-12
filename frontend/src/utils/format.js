export const money = (v) =>
  'Rs. ' + Number(v || 0).toLocaleString('en-LK', { minimumFractionDigits: 0, maximumFractionDigits: 2 });

export const prettyDate = (s) =>
  s ? new Date(s + 'T00:00:00').toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }) : '';
