import library from './library.json' with { type: 'json' };

export const categories = ['Hollywood', 'Bollywood', 'K-drama', 'Anime'];

// Fold Latin accents while preserving vowel signs in Hindi and voiced kana in Japanese.
export function normalise(text) {
  return text.normalize('NFKD').replace(/(\p{Script=Latin})\p{M}+/gu, '$1')
    .normalize('NFC').toLowerCase().replaceAll('×', 'x')
    .replace(/['‘’.]/g, '').replace(/[^\p{L}\p{M}\p{N}]+/gu, ' ').trim();
}

const sleeves = {
  'time travel': 'scifi', 'sci-fi': 'scifi', fantasy: 'scifi',
  mystery: 'noir', crime: 'noir', thriller: 'noir', horror: 'horror',
  romance: 'romance', family: 'romance', drama: 'romance',
  sports: 'adventure', war: 'adventure', adventure: 'adventure', action: 'adventure',
  history: 'stage', comedy: 'stage', music: 'stage', cinema: 'stage',
};

export const catalogue = library.map(row => {
  const names = [row.title, ...(row.aliases || [])].map(normalise);
  const search = [...names, row.year, normalise(row.director || '')].join(' ');
  return { ...row, names, search, sleeve: sleeves[row.genre] };
});

export const byId = new Map(catalogue.map(film => [film.id, film]));

export function findTitles(query, category = '', kind = '') {
  const key = normalise(query);
  const terms = key.split(' ').filter(Boolean);
  const exact = [], prefixes = [], rest = [];
  for (const film of catalogue) {
    if ((category && film.category !== category) || (kind && film.kind !== kind)) continue;
    if (!terms.every(term => film.search.includes(term))) continue;
    if (key && film.names.includes(key)) exact.push(film);
    else if (key && film.names.some(name => name.startsWith(key))) prefixes.push(film);
    else rest.push(film);
  }
  return [...exact, ...prefixes, ...rest];
}
