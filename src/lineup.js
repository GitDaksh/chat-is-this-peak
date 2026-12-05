import { byId } from './catalogue.js';

export const comfortSlot = 4;
export const newLineup = () => ({ slots: Array(5).fill(null), stage: 'favourites' });

export function restoreLineup(saved) {
  const state = newLineup();
  if (!Array.isArray(saved?.slots)) return state;
  const seen = new Set();
  saved.slots.slice(0, 5).forEach((id, index) => {
    if (byId.has(id) && !seen.has(id)) {
      state.slots[index] = id;
      seen.add(id);
    }
  });
  if (state.slots.slice(0, comfortSlot).every(Boolean)) {
    if (['review', 'verdict'].includes(saved.stage) && state.slots[comfortSlot]) state.stage = saved.stage;
    else if (['rewatch', 'review', 'verdict'].includes(saved.stage)) state.stage = 'rewatch';
  }
  return state;
}

export function canPlace(slots, id, index) {
  return byId.has(id) && Number.isInteger(index) && index >= 0 && index < 5 &&
    slots.every((other, slot) => slot === index || other !== id);
}
