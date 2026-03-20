import './styles/style.scss';

import { renderHome } from './screens/home';
import { renderSettings } from './screens/settings';
import type { Theme } from './screens/settings';
import { renderGame, renderCard } from './screens/game';
import { renderGameOver, renderWinner, renderGameLost } from './screens/gameover';
import { getCardsForSize, getCardBack } from './cards';
import { initGame } from './game-logic';

const app = document.getElementById('app');

function render(html: string): void {
  if (app) app.innerHTML = html;
}

// ── Screen: Home ───────────────────────────────────────────
function showHome(): void {
  render(renderHome());
  document.getElementById('btn-start')?.addEventListener('click', showSettings);
}

// ── Screen: Settings ───────────────────────────────────────
function showSettings(): void {
  render(renderSettings());

  // Single-select: theme — updates preview image + data-theme on card
  document.querySelectorAll<HTMLButtonElement>('#options-theme .settings-section__option').forEach(btn => {
    btn.addEventListener('click', () => {
      selectOption('#options-theme', btn, 'settings-section__option--active');

      const theme   = btn.dataset['theme'];
      const card    = document.getElementById('settings-card');
      const preview = document.getElementById('theme-preview');
      const img     = document.getElementById('theme-preview-img') as HTMLImageElement | null;

      // data-theme on the card → SCSS attribute selectors pick up the new accent color
      if (card && theme)    card.setAttribute('data-theme', theme);
      if (preview && theme) preview.className = `theme-preview theme-preview--${theme}`;
      if (img && btn.dataset['visual']) {
        img.src = btn.dataset['visual'];
        img.alt = `${theme} theme preview`;
      }

      // Update nav theme label
      const navTheme = document.getElementById('nav-theme');
      if (navTheme) navTheme.textContent = btn.textContent?.trim() ?? theme ?? '';
    });
  });

  // Single-select: player — update nav + check if Start can be enabled
  document.querySelectorAll<HTMLButtonElement>('#options-player .settings-section__option').forEach(btn => {
    btn.addEventListener('click', () => {
      selectOption('#options-player', btn, 'settings-section__option--active');
      const label = btn.dataset['player'] === 'blue' ? 'Blue' : 'Orange';
      const navPlayer = document.getElementById('nav-player');
      if (navPlayer) navPlayer.textContent = label;
      updateStartButton();
    });
  });

  // Single-select: board size — update nav + check if Start can be enabled
  document.querySelectorAll<HTMLButtonElement>('#options-size .settings-section__option').forEach(btn => {
    btn.addEventListener('click', () => {
      selectOption('#options-size', btn, 'settings-section__option--active');
      const navSize = document.getElementById('nav-size');
      if (navSize) navSize.textContent = btn.textContent?.trim() ?? '';
      updateStartButton();
    });
  });

  document.getElementById('btn-play')?.addEventListener('click', () => {
    const size   = (document.querySelector('#options-size .settings-section__option--active') as HTMLButtonElement)?.dataset['size'];
    const player = (document.querySelector('#options-player .settings-section__option--active') as HTMLButtonElement)?.dataset['player'];
    const theme  = (document.querySelector('#options-theme .settings-section__option--active') as HTMLButtonElement)?.dataset['theme'] ?? 'code';
    if (!size || !player) return;
    showGame(size as '4x4' | '4x6' | '6x6', player as 'blue' | 'orange', theme as Theme);
  });
}

function updateStartButton(): void {
  const btn    = document.getElementById('btn-play') as HTMLButtonElement | null;
  const player = document.querySelector('#options-player .settings-section__option--active');
  const size   = document.querySelector('#options-size .settings-section__option--active');
  if (btn) btn.disabled = !player || !size;
}

function selectOption(groupSelector: string, selected: HTMLButtonElement, activeClass: string): void {
  document.querySelectorAll<HTMLButtonElement>(`${groupSelector} .settings-section__option`).forEach(btn => {
    btn.classList.remove(activeClass);
  });
  selected.classList.add(activeClass);
}

// ── Screen: Game ───────────────────────────────────────────
function showGame(size: '4x4' | '4x6' | '6x6', player: 'blue' | 'orange', theme: Theme): void {
  render(renderGame(size, player, theme));

  // Load card images and back for the selected theme
  const images  = getCardsForSize(size, theme);
  const backSrc = getCardBack(theme);
  const board   = document.getElementById('board');

  if (board) {
    board.innerHTML = images
      .map((src, index) => renderCard(index, src, backSrc))
      .join('');
  }

  setupExitModal(theme);

  initGame(player, images.length / 2, (scores) => {
    showGameOver(scores['blue'], scores['orange'], player, theme);
  });
}

function setupExitModal(theme: Theme): void {
  const modal = document.getElementById('exit-modal') as HTMLDivElement | null;
  const openBtn = document.getElementById('btn-exit') as HTMLButtonElement | null;
  const cancelBtn = document.getElementById('btn-exit-cancel') as HTMLButtonElement | null;
  const confirmBtn = document.getElementById('btn-exit-confirm') as HTMLButtonElement | null;
  const backdrop = document.getElementById('exit-modal-backdrop') as HTMLDivElement | null;

  if (!modal || !openBtn || !cancelBtn || !confirmBtn || !backdrop) return;

  if (theme === 'foods') {
    cancelBtn.textContent = 'No, back to game';
  }

  const closeModal = (): void => {
    modal.hidden = true;
  };

  openBtn.addEventListener('click', () => {
    modal.hidden = false;
  });

  cancelBtn.addEventListener('click', closeModal);
  backdrop.addEventListener('click', closeModal);

  confirmBtn.addEventListener('click', () => {
    showHome();
  });

  document.addEventListener('keydown', (event: KeyboardEvent) => {
    if (event.key === 'Escape' && !modal.hidden) {
      closeModal();
    }
  });
}

// ── Screen: Game Over ──────────────────────────────────────
function showGameOver(scoreBlue: number, scoreOrange: number, startingPlayer: 'blue' | 'orange', theme: Theme): void {
  if (scoreBlue === scoreOrange) {
    render(renderGameOver(scoreBlue, scoreOrange));
  } else {
    const winner = scoreBlue > scoreOrange ? 'blue' : 'orange';
    if (winner === startingPlayer) {
      render(renderWinner(winner, theme));
    } else {
      render(renderGameLost(scoreBlue, scoreOrange, theme));
    }
  }
  document.getElementById('btn-home')?.addEventListener('click', showHome);
}

// ── Bootstrap ──────────────────────────────────────────────
showHome();

export { showGameOver, showHome, showSettings };
