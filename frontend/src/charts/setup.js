import { Chart, ArcElement, BarElement, CategoryScale, LinearScale, Tooltip, Legend } from 'chart.js';

Chart.register(ArcElement, BarElement, CategoryScale, LinearScale, Tooltip, Legend);
Chart.defaults.font.family = 'Figtree, system-ui, sans-serif';

export const PALETTE = ['#12a594', '#f2a33a', '#5b7fe8', '#e0627a', '#8e6cd8', '#3cb878', '#e8814a', '#4aa8d8', '#9aa5b1'];
