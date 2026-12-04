import { picks } from './picks.js';

const lineup = document.querySelector('#lineup');
const picker = document.querySelector('#picks');
const verdict = document.querySelector('#verdict');
const note = document.querySelector('#note-content');
const headline = document.querySelector('#verdict-title');
const review = document.querySelector('#verdict-text');
const announcement = document.querySelector('#announcement');
const compactLayout = window.matchMedia('(max-width: 850px)');
const singleColumn = window.matchMedia('(max-width: 640px)');
const instructions = document.querySelector('#instructions');
let selectedButton;

function placeVerdict() {
  if (compactLayout.matches && selectedButton) {
    const cards = Array.from(picker.querySelectorAll('.pick'));
    const index = cards.indexOf(selectedButton);
    const columns = singleColumn.matches ? 1 : 2;
    const rowEnd = Math.ceil((index + 1) / columns) * columns - 1;
    cards[Math.min(rowEnd, cards.length - 1)].after(verdict);
  } else {
    lineup.append(verdict);
  }
}

function showVerdict(pick, button) {
  if (button === selectedButton) return;
  selectedButton?.setAttribute('aria-pressed', 'false');
  selectedButton = button;
  button.setAttribute('aria-pressed', 'true');
  headline.textContent = '“' + pick.headline + '”';
  review.textContent = pick.roast;
  verdict.classList.add('revealed');
  placeVerdict();
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    note.animate([
      { opacity: 0, transform: 'translateY(5px)' },
      { opacity: 1, transform: 'translateY(0)' },
    ], { duration: 220, easing: 'ease-out' });
  }
  announcement.textContent = pick.title + '. ' + pick.headline + ' ' + pick.roast;
}

for (const pick of picks) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'pick';
  button.setAttribute('aria-pressed', 'false');
  button.setAttribute('aria-controls', 'verdict');
  // All film metadata is curated locally. The artwork supplements the visible title.
  button.innerHTML = `
    <span class="poster"><img src="/art/${pick.art}.webp" width="384" height="384" alt=""><span class="check" aria-hidden="true"></span></span>
    <span class="pick-info"><span class="category">${pick.category}</span>
      <span class="pick-title">${pick.title}</span><span class="year">${pick.year}</span></span>`;
  button.addEventListener('click', () => showVerdict(pick, button));
  picker.append(button);
}
compactLayout.addEventListener('change', placeVerdict);
singleColumn.addEventListener('change', placeVerdict);

document.querySelector('#open-help').addEventListener('click', () => instructions.showModal());
instructions.addEventListener('click', (event) => {
  if (event.target !== instructions) return;
  const bounds = instructions.getBoundingClientRect();
  if (event.clientX < bounds.left || event.clientX > bounds.right ||
      event.clientY < bounds.top || event.clientY > bounds.bottom) instructions.close();
});
document.querySelector('#start-picking').addEventListener('click', () => {
  instructions.close();
  lineup.scrollIntoView({ block: 'start' });
  (selectedButton ?? picker.querySelector('.pick')).focus({ preventScroll: true });
});
