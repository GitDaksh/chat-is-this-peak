import { byId, categories, findTitles } from './catalogue.js';
import { canPlace, comfortSlot, newLineup, restoreLineup } from './lineup.js';
import { makeRoast } from './roast.js';

const $ = id => document.getElementById(id);
const storageKey = 'peak.screening-pass.v1';
const small = matchMedia('(max-width: 850px)');
const pageSize = 24;
let state = newLineup();
let activeCategory = '';
let shown = pageSize;
let swap = null;
let saved = false;

try {
  const draft = localStorage.getItem(storageKey);
  if (draft) { state = restoreLineup(JSON.parse(draft)); saved = true; }
} catch { /* The picker also works in memory. */ }

function persist() {
  try { localStorage.setItem(storageKey, JSON.stringify(state)); saved = true; }
  catch { saved = false; }
}
const filled = () => state.slots.filter(Boolean).length;
const fullFour = () => state.slots.slice(0, comfortSlot).every(Boolean);
const isReview = () => state.stage === 'review' && swap === null;
const isVerdict = () => state.stage === 'verdict';
const rewatching = () => swap === comfortSlot || (swap === null && state.stage === 'rewatch');
const announce = text => { $('feedback').textContent = text; };

function resetSearch() {
  $('search').value = '';
  activeCategory = '';
  $('format').value = '';
  shown = pageSize;
}
function focusStage() {
  const heading = isVerdict() ? $('award-title') : isReview() ? $('pass-title') : $('stage-title');
  heading.focus({ preventScroll: true });
  heading.scrollIntoView({ block: 'start' });
}
function placePass() {
  const inDrawer = small.matches && !isReview() && !isVerdict();
  if (!inDrawer && $('pass-dialog').open) $('pass-dialog').close();
  const dock = inDrawer ? $('drawer-dock') : $('pass-dock');
  if ($('pass').parentElement !== dock) dock.append($('pass'));
  $('mobile-controls').hidden = !inDrawer;
}
function advance() {
  if (swap !== null || !fullFour()) return;
  if ($('pass-dialog').open) $('pass-dialog').close();
  if (state.stage === 'favourites') state.stage = 'rewatch';
  else if (state.stage === 'rewatch' && state.slots[comfortSlot]) state.stage = 'review';
  resetSearch();
  persist();
  render();
  focusStage();
}

function startSwap(index) {
  if ($('pass-dialog').open) $('pass-dialog').close();
  swap = index;
  resetSearch();
  render();
  focusStage();
}
function choose(id) {
  const film = byId.get(id);
  if (swap !== null) {
    if (!canPlace(state.slots, id, swap)) return;
    state.slots[swap] = id;
    swap = null;
    resetSearch();
    persist();
    render();
    announce(film.title + ' is on your pass.');
    focusStage();
    return;
  }
  if (rewatching()) {
    if (!canPlace(state.slots, id, comfortSlot)) return;
    state.slots[comfortSlot] = id;
  } else {
    const existing = state.slots.indexOf(id);
    if (existing >= 0 && existing < comfortSlot) {
      removeSlot(existing, id);
      return;
    }
    const index = state.slots.indexOf(null);
    if (index >= comfortSlot || !canPlace(state.slots, id, index)) return;
    state.slots[index] = id;
  }
  persist();
  render(id);
  announce(film.title + ' added. ' + filled() + ' of 5 picked.');
}
function removeSlot(index, restoreFocusId) {
  const title = byId.get(state.slots[index]).title;
  state.slots[index] = null;
  state.stage = index === comfortSlot && fullFour() ? 'rewatch' : 'favourites';
  swap = null;
  persist();
  render(restoreFocusId);
  announce(title + ' removed. Your other picks are still on your pass.');
}

function renderStage() {
  const editing = swap !== null;
  $('workspace').classList.toggle('finished', isReview());
  $('catalogue').hidden = isReview();
  $('cancel-edit').hidden = !editing;
  $('step-label').textContent = editing ? 'Edit your pass' : rewatching() ? 'Step 2 of 2' : 'Step 1 of 2';
  $('stage-title').textContent = editing ? 'Swap a pick.' : rewatching() ? 'The comfort rewatch.' : 'The favourites.';
  $('stage-hint').textContent = editing ? 'Choose a replacement for ' + byId.get(state.slots[swap]).title + '.' :
    rewatching() ? 'Pick a fifth title. Which one have you actually watched six times?' :
    fullFour() ? 'Your four are in. Choose your rewatch, or swap a title on your pass.' :
    'Pick four films or shows you’d happily defend.';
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
    const slot = state.slots.indexOf(film.id);
    const selected = slot >= 0;
    const available = swap !== null ? canPlace(state.slots, film.id, swap) :
      rewatching() ? canPlace(state.slots, film.id, comfortSlot) :
      selected ? slot < comfortSlot : !fullFour();
    card.dataset.id = film.id;
    card.dataset.category = film.category;
    card.setAttribute('aria-pressed', String(selected));
    card.disabled = !available;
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

function renderPass() {
  const count = filled();
  $('pass-title').innerHTML = isReview() ? 'Your <em>five.</em>' : 'Your screening <em>pass.</em>';
  $('pass-count').textContent = isReview() ? 'Four favourites and a comfort rewatch.' : count + ' of 5 picked';
  $('pass-message').textContent = isReview() ? (saved ? 'Your lineup is saved in this browser.' : 'Your lineup is ready for this visit.') :
    rewatching() ? 'The fifth slot is for your comfort rewatch.' : 'Four favourites first. Your rewatch gets its own slot.';
  const rows = state.slots.map((id, i) => {
    const row = document.createElement('li');
    const comfort = i === comfortSlot;
    row.className = comfort ? 'comfort-slot' : '';
    const number = document.createElement('span');
    number.className = 'slot-number';
    number.setAttribute('aria-hidden', 'true');
    number.textContent = comfort ? '★' : String(i + 1).padStart(2, '0');
    const info = document.createElement('div');
    info.className = 'slot-info';
    if (comfort) {
      const label = document.createElement('span');
      label.className = 'comfort-label';
      label.textContent = 'Comfort rewatch';
      info.append(label);
    }
    const title = document.createElement('span');
    title.textContent = id ? byId.get(id).title : comfort ? 'One more time…' : 'Open slot';
    title.className = id ? 'chosen-title' : 'open-slot';
    info.append(title);
    row.append(number, info);
    if (id) {
      const change = document.createElement('button');
      change.type = 'button';
      change.className = 'swap';
      change.textContent = 'Swap';
      change.setAttribute('aria-label', 'Swap ' + byId.get(id).title);
      change.addEventListener('click', () => startSwap(i));
      row.append(change);
      if (!isReview() && swap === null) {
        const remove = document.createElement('button');
        remove.type = 'button';
        remove.className = 'remove';
        remove.textContent = '×';
        remove.setAttribute('aria-label', 'Remove ' + byId.get(id).title);
        remove.addEventListener('click', () => {
          removeSlot(i);
          ($('pass-dialog').open ? $('pass-dialog').querySelector('.close-help') : $('pass-title')).focus({ preventScroll: true });
        });
        row.append(remove);
      }
    }
    return row;
  });
  $('slots').replaceChildren(...rows);
  const enabled = swap === null && fullFour() && (state.stage === 'favourites' || Boolean(state.slots[comfortSlot]));
  const nextLabel = state.stage === 'favourites' ? 'Choose my rewatch' : 'Review my five';
  for (const btn of [$('next'), $('mobile-next')]) {
    btn.textContent = nextLabel;
    btn.disabled = !enabled;
    btn.hidden = isReview() || swap !== null;
  }
  $('get-roast').hidden = !isReview();
  $('open-pass').textContent = 'Your picks · ' + count + '/5';
}
function render(restoreFocusId) {
  placePass();
  const showRoast = isVerdict();
  $('workspace').hidden = showRoast;
  document.querySelector('.rental').hidden = showRoast;
  $('critic-sheet').hidden = !showRoast;
  document.querySelector('.skip-link').href = showRoast ? '#award-title' : '#workspace';
  document.querySelector('.skip-link').textContent = showRoast ? 'Skip to the verdict' : 'Skip to the picker';
  if (showRoast) {
    const roast = makeRoast(state.slots);
    $('award-title').textContent = roast.headline;
    $('lead-titles').textContent = roast.lead.titles.join(' × ');
    $('lead-reading').textContent = roast.lead.text;
    $('bill-titles').textContent = roast.doubleBill.titles.join(' × ');
    $('bill-reading').textContent = roast.doubleBill.text;
    $('comfort-title').textContent = roast.comfort.title;
    $('comfort-reading').textContent = roast.comfort.text;
    return;
  }
  renderStage();
  renderPass();
  if (!isReview()) renderResults(restoreFocusId);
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
$('next').addEventListener('click', advance);
$('mobile-next').addEventListener('click', advance);
$('cancel-edit').addEventListener('click', () => { swap = null; resetSearch(); render(); focusStage(); });
$('open-pass').addEventListener('click', () => $('pass-dialog').showModal());
function openStage(stage) {
  state.stage = stage;
  persist();
  render();
  focusStage();
}
$('get-roast').addEventListener('click', () => openStage('verdict'));
$('edit-lineup').addEventListener('click', () => openStage('review'));
small.addEventListener('change', placePass);
render();
