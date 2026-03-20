export type BoardSize = '4x4' | '4x6' | '6x6';
export type Player = 'blue' | 'orange';
export type Theme = 'code' | 'gaming' | 'da' | 'foods';

export function renderGame(size: BoardSize, activePlayer: Player, theme: Theme): string {
  return `
    <section class="game-screen" data-theme="${theme}">

      <!-- Header: score / active player / exit -->
      <header class="game-screen__header">
        <!-- Score board -->
        <div class="score-board">
          <div class="score-item score-item--orange">
            <span class="score-item__icon"></span>
            <span class="score-item__name">Orange</span>
            <span class="score-item__points" id="score-orange">0</span>
          </div>
          <div class="score-item score-item--blue">
            <span class="score-item__icon"></span>
            <span class="score-item__name">Blue</span>
            <span class="score-item__points" id="score-blue">0</span>
          </div>
        </div>

        <!-- Active player indicator — centered -->
        <div class="active-player active-player--${activePlayer}" id="active-player">
          <span class="active-player__label">Current player:</span>
          <span class="active-player__box">
            <span class="active-player__icon"></span>
          </span>
        </div>

        <!-- Exit button -->
        <button class="game-screen__exit-btn" id="btn-exit">
          Exit game
        </button>
      </header>

      <!-- Card grid -->
      <div class="game-screen__board game-screen__board--${size}" id="board">
        <!-- Cards are rendered dynamically by game logic -->
      </div>

      <!-- Exit confirmation modal -->
      <div class="exit-modal" id="exit-modal" hidden>
        <div class="exit-modal__backdrop" id="exit-modal-backdrop"></div>
        <div class="exit-modal__dialog" role="dialog" aria-modal="true" aria-labelledby="exit-modal-title">
          <div class="exit-modal__content">
            <p class="exit-modal__title" id="exit-modal-title">Are you sure you want to quit the game?</p>
            <div class="exit-modal__actions">
              <button class="exit-modal__btn exit-modal__btn--cancel" id="btn-exit-cancel" type="button">Back to game</button>
              <button class="exit-modal__btn exit-modal__btn--confirm" id="btn-exit-confirm" type="button">Exit game</button>
            </div>
          </div>
        </div>
      </div>

    </section>
  `;
}

export function renderCard(id: number, imageSrc: string, backSrc: string): string {
  return `
    <div class="card" data-id="${id}" data-image="${imageSrc}">
      <div class="card__inner">
        <div class="card__back">
          <img src="${backSrc}" alt="card back" />
        </div>
        <div class="card__front">
          <img src="${imageSrc}" alt="card ${id}" />
        </div>
      </div>
    </div>
  `;
}
