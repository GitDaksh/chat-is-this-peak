import { byId, categories, findTitles } from './catalogue.js';
import { newLineup, readyToRoast, restoreLineup, togglePick } from './lineup.js';
import { makeRoast } from './roast.js';
import { setupRoastSharing } from './share-roast.js';

const $ = id => document.getElementById(id);
const { clearShareCard, prepareShareCard } = setupRoastSharing($('share-roast'), $('share-status'));
const storageKey = 'peak.screening-pass.v2';
const small = matchMedia('(max-width: 850px)');
const pageSize = 24;
const sizeWords = ['zero', 'one', 'two', 'three', 'four', 'five'];
let state = newLineup();
let activeCategory = '';
let shown = pageSize;
let screen;

try {
  const draft = localStorage.getItem(storageKey) ?? localStorage.getItem('peak.screening-pass.v1');
  if (draft) state = restoreLineup(JSON.parse(draft));
} catch { /* The picker works in memory when storage is unavailable. */ }

function persist() {
  try { localStorage.setItem(storageKey, JSON.stringify(state)); }
  catch { /* Continue playing in this tab. */ }
}

function resetSearch() {
  $('search').value = '';
  $('format').value = '';
  activeCategory = '';
  shown = pageSize;
}

function placePass() {
  const inDrawer = screen === 'pick' && small.matches;
  if (!inDrawer && $('pass-dialog').open) $('pass-dialog').close();
  const dock = inDrawer ? $('drawer-dock') : $('pass-dock');
  if ($('pass').parentElement !== dock) dock.append($('pass'));
  $('mobile-controls').hidden = !inDrawer;
}

function navigate(step) {
  const url = new URL(location.href);
  url.hash = step === 'count' ? '' : step;
  history.pushState(null, '', url);
  showScreen(true);
}

function showScreen(moveFocus) {
  const hash = location.hash;
  screen = 'count';
  if (state.size && (hash === '#pick' || hash === '#verdict')) {
    screen = hash === '#verdict' && readyToRoast(state) ? 'verdict' : 'pick';
  }
  const canonical = screen === 'count' ? '' : '#' + screen;
  if (hash !== canonical) history.replaceState(null, '', location.pathname + location.search + canonical);
  $('count-screen').hidden = screen !== 'count';
  $('workspace').hidden = screen !== 'pick';
  $('critic-sheet').hidden = screen !== 'verdict';
  $('feedback').textContent = '';
  clearShareCard();
  placePass();

  let heading = $('count-title');
  if (screen === 'count') {
    $('draft-note').hidden = !state.picks.length;
    $('draft-note').textContent = state.picks.length + (state.picks.length === 1 ? ' pick' : ' picks') + ' on your pass.';
  } else if (screen === 'pick') {
    heading = $('stage-title');
    heading.textContent = state.size === 1 ? 'Pick your favourite.' : 'Pick your ' + sizeWords[state.size] + '.';
    renderSelection();
  } else {
    heading = $('award-title');
    const roast = makeRoast(state.picks);
    heading.textContent = roast.headline;
    $('lead-reading').textContent = roast.punchline;
    $('verdict-picks').open = false;
    const films = state.picks.map(id => byId.get(id));
    prepareShareCard(roast, films);
    $('verdict-label').textContent = films.length === 1 ? 'Miso on ' + films[0].title : 'Miso’s verdict';
    $('verdict-picks').hidden = films.length === 1;
    $('picks-label').textContent = 'Your ' + sizeWords[films.length] + ' picks';
    $('picked-titles').replaceChildren(...films.map(film => {
      const item = document.createElement('li');
      item.textContent = film.title + ' · ' + film.year;
      return item;
    }));
  }
  if (moveFocus) {
    heading.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: 'instant' });
  }
}

function choose(id, fromPass = false) {
  const next = togglePick(state, id);
  if (next === state) return;
  state = next;
  persist();
  renderSelection(fromPass ? null : id);
  $('feedback').textContent = byId.get(id).title + (state.picks.includes(id) ? ' added.' : ' removed.') +
    ' ' + state.picks.length + ' of ' + state.size + ' selected.';
  if (fromPass) $('pass-title').focus({ preventScroll: true });
}
function renderResults(restoreFocusId, appendFrom = 0) {
  for (const chip of $('filters').children) chip.setAttribute('aria-pressed', String(chip.dataset.category === activeCategory));
  const matches = findTitles($('search').value, activeCategory, $('format').value);
  const films = matches.filter(film => film.kind === 'film').length;
  const shows = matches.length - films;
  $('match-count').textContent = [
    films && (films.toLocaleString('en') + (films === 1 ? ' film' : ' films')),
    shows && (shows.toLocaleString('en') + (shows === 1 ? ' show' : ' shows')),
  ].filter(Boolean).join(' · ') || '0 titles';
  $('empty').hidden = matches.length !== 0;
  $('more').hidden = matches.length <= shown;
  const fragment = document.createDocumentFragment();
  for (const film of matches.slice(appendFrom, shown)) {
    const card = $('film-card').content.firstElementChild.cloneNode(true);
    const selected = state.picks.includes(film.id);
    card.dataset.id = film.id;
    card.dataset.category = film.category;
    card.setAttribute('aria-pressed', String(selected));
    card.disabled = !selected && state.picks.length >= state.size;
    card.querySelector('.category').textContent = film.category;
    card.querySelector('strong').textContent = film.title;
    card.querySelector('.year').textContent = film.year + (film.kind === 'show' ? ' · Show' : ' · Film');
    card.querySelector('.pick-mark').textContent = selected ? '✓' : '+';
    const cover = card.querySelector('.cover');
    const image = cover.querySelector('img');
    const sleeve = '/art/sleeves/' + film.sleeve + '.webp';
    const useSleeve = () => {
      cover.dataset.cover = 'sleeve';
      cover.querySelector('.sleeve-title').textContent = film.title;
      image.src = sleeve;
    };
    if (film.art || film.cover) {
      cover.dataset.cover = film.art ? 'illustration' : film.cover;
      image.addEventListener('error', useSleeve, { once: true });
      image.src = film.art ? '/art/' + film.art + '.webp' : '/art/library/' + (film.wikidata || film.id) + '.webp';
    } else useSleeve();
    fragment.append(card);
  }
  if (appendFrom) $('results').append(fragment);
  else $('results').replaceChildren(fragment);
  if (restoreFocusId) $('results').querySelector('[data-id="' + restoreFocusId + '"]')?.focus({ preventScroll: true });
}


function renderSelection(restoreFocusId) {
  const count = state.picks.length;
  const excess = count - state.size;
  $('pass-count').textContent = count + ' of ' + state.size + ' selected';
  $('open-pass').textContent = 'Your picks · ' + count + '/' + state.size;
  $('stage-hint').textContent = excess > 0
    ? 'Remove ' + excess + (excess === 1 ? ' pick' : ' picks') + ' from your pass to fit this lineup.'
    : 'Tap a title to add it. Tap again to take it off your pass.';
  const rows = [];
  for (let i = 0; i < Math.max(count, state.size); i++) {
    const id = state.picks[i];
    const film = byId.get(id);
    const row = document.createElement('li');
    const number = document.createElement('span');
    number.className = 'slot-number';
    number.setAttribute('aria-hidden', 'true');
    number.textContent = String(i + 1).padStart(2, '0');
    const name = document.createElement('span');
    name.className = 'slot-info ' + (film ? 'chosen-title' : 'open-slot');
    name.textContent = film ? film.title : 'Open slot';
    row.append(number, name);
    if (film) {
      const remove = document.createElement('button');
      remove.type = 'button';
      remove.className = 'remove';
      remove.textContent = '×';
      remove.setAttribute('aria-label', 'Remove ' + film.title);
      remove.addEventListener('click', () => choose(id, true));
      row.append(remove);
    }
    rows.push(row);
  }
  $('slots').replaceChildren(...rows);
  for (const btn of [$('get-roast'), $('mobile-roast')]) btn.disabled = !readyToRoast(state);
  renderResults(restoreFocusId);
}

for (const category of ['', ...categories]) {
  const chip = document.createElement('button');
  chip.type = 'button';
  chip.dataset.category = category;
  chip.textContent = category || 'All';
  chip.addEventListener('click', () => {
    activeCategory = category;
    shown = pageSize;
    renderResults();
  });
  $('filters').append(chip);
}
$('results').addEventListener('click', event => {
  const card = event.target.closest('.film-card');
  if (card && !card.disabled) choose(card.dataset.id);
});
$('format').addEventListener('change', () => { shown = pageSize; renderResults(); });
$('search').addEventListener('input', () => { shown = pageSize; renderResults(); });
$('clear-search').addEventListener('click', () => { resetSearch(); renderResults(); $('search').focus(); });
$('more').addEventListener('click', () => {
  const firstNew = shown;
  shown += pageSize;
  renderResults(null, firstNew);
  const newButtons = [...$('results').children].slice(firstNew);
  const focusTarget = newButtons.find(card => !card.disabled) ?? $('search');
  focusTarget.focus();
});

$('sizes').addEventListener('click', event => {
  const button = event.target.closest('button[data-size]');
  if (!button) return;
  state.size = Number(button.dataset.size);
  persist();
  resetSearch();
  navigate('pick');
});
$('change-count').addEventListener('click', () => navigate('count'));
$('open-pass').addEventListener('click', () => $('pass-dialog').showModal());
for (const btn of [$('get-roast'), $('mobile-roast')]) {
  btn.addEventListener('click', () => {
    if (readyToRoast(state)) navigate('verdict');
  });
}
$('edit-lineup').addEventListener('click', () => navigate('pick'));
$('new-roast').addEventListener('click', () => {
  state = newLineup();
  persist();
  resetSearch();
  navigate('count');
});
document.querySelector('.skip-link').addEventListener('click', event => {
  event.preventDefault();
  $('main').focus();
});
window.addEventListener('popstate', () => showScreen(true));
small.addEventListener('change', placePass);
showScreen(false);
