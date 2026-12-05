import { byId } from './catalogue.js';

export const validSize = size => Number.isInteger(size) && size >= 1 && size <= 5;
export const newLineup = () => ({ size: null, picks: [] });
export const readyToRoast = state => validSize(state.size) && state.picks.length === state.size;

export function restoreLineup(saved) {
  // The original pass stored four favourites and a rewatch in five numbered slots.
  const legacy = Array.isArray(saved?.slots);
  const ids = legacy ? saved.slots : saved?.picks;
  if (!Array.isArray(ids)) return newLineup();
  const picks = [...new Set(ids.filter(id => byId.has(id)))].slice(0, 5);
  const size = legacy ? 5 : saved.size;
  return { size: validSize(size) ? size : null, picks };
}

export function togglePick(state, id) {
  if (!validSize(state.size) || !byId.has(id)) return state;
  if (state.picks.includes(id)) return { ...state, picks: state.picks.filter(pick => pick !== id) };
  if (state.picks.length >= state.size) return state;
  return { ...state, picks: [...state.picks, id] };
}
