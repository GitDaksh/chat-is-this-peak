import { createVerdictCard } from './verdict-card.js';

const filename = 'miso-verdict.png';

function download(blob) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.append(link);
  link.click();
  link.remove();
  // Give the browser time to take ownership of the object URL.
  setTimeout(() => URL.revokeObjectURL(url), 60000);
}

export function setupRoastSharing(button, message, renderCard = createVerdictCard) {
  let current;

  function clearShareCard() {
    current = null;
    button.disabled = true;
    button.textContent = 'Share my roast';
    message.textContent = '';
  }

  // Render before the tap. Some mobile browsers require navigator.share to run
  // directly in the click handler, even if generating the PNG only takes a moment.
  async function prepareShareCard(roast, films) {
    const card = { roast, films };
    current = card;
    message.textContent = '';
    button.disabled = true;
    button.textContent = 'Preparing card…';
    try {
      card.blob = await renderCard(roast, films);
      if (current !== card) return;
      button.textContent = 'Share my roast';
    } catch {
      if (current !== card) return;
      button.textContent = 'Retry share card';
      message.textContent = 'The image couldn’t be created. Try again.';
    }
    button.disabled = false;
  }

  button.addEventListener('click', async () => {
    const card = current;
    if (!card || button.disabled) return;
    if (!card.blob) {
      return prepareShareCard(card.roast, card.films);
    }
    button.disabled = true;
    message.textContent = '';
    let sharing = false;
    try {
      if (!card.downloadOnly && typeof File === 'function' && navigator.share && navigator.canShare) {
        const data = { files: [new File([card.blob], filename, { type: 'image/png' })] };
        if (navigator.canShare(data)) {
          sharing = true;
          await navigator.share(data);
          return;
        }
      }
      download(card.blob);
      message.textContent = 'PNG download started.';
    } catch (error) {
      if (current !== card || (sharing && error.name === 'AbortError')) return;
      card.downloadOnly = true;
      button.textContent = 'Download PNG';
      message.textContent = sharing ? 'The share sheet couldn’t open. You can save the card instead.' :
        'Tap Download PNG to save your card.';
    } finally {
      if (current === card) button.disabled = false;
    }
  });

  return { clearShareCard, prepareShareCard };
}
