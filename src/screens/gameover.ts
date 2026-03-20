export type Player = 'blue' | 'orange';
const BASE_URL = import.meta.env.BASE_URL;

export function renderGameOver(scoreBlue: number, scoreOrange: number): string {
  return `
    <section class="gameover-screen">

      <!-- "GAME OVER" lettering with teal offset layer -->
      <div class="gameover-screen__title">
        <span class="gameover-screen__title--white">Game over</span>
        <span class="gameover-screen__title--teal">Game over</span>
      </div>

      <!-- Final score -->
      <div class="gameover-screen__score">
        <p class="gameover-screen__score-label">Final score</p>
        <div class="gameover-screen__score-box">
          <div class="score-item score-item--blue">
            <span class="score-item__label"></span>
            <span class="score-item__name">Blue</span>
            <span class="score-item__points">${scoreBlue}</span>
          </div>
          <div class="score-item score-item--orange">
            <span class="score-item__label"></span>
            <span class="score-item__name">Orange</span>
            <span class="score-item__points">${scoreOrange}</span>
          </div>
        </div>
      </div>

      <!-- Back to home -->
      <button class="gameover-screen__home-btn" id="btn-home">
        Back to start
      </button>

    </section>
  `;
}

type Theme = 'code' | 'gaming' | 'da' | 'foods';

const WINNER_IMAGES: Record<Theme, Record<Player, string>> = {
  code:   { blue: `${BASE_URL}code%20vibes/Player_blue.svg`,      orange: `${BASE_URL}code%20vibes/Player.svg` },
  gaming: { blue: `${BASE_URL}gaming/pockal%201.svg`,             orange: `${BASE_URL}gaming/pockal%201.svg` },
  da:     { blue: `${BASE_URL}DA%20projects/chess_pawn_blue.svg`, orange: `${BASE_URL}DA%20projects/chess_pawn.svg` },
  foods:  { blue: `${BASE_URL}foods/winner_blue.svg`,             orange: `${BASE_URL}foods/winner_orange.png` },
};

export function renderGameLost(scoreBlue: number, scoreOrange: number, theme: Theme): string {
  const titleText = theme === 'gaming' ? 'GAME OVER' : 'Game over';
  const showName  = theme === 'code';

  return `
    <section class="gamelost-screen" data-theme="${theme}">

      <h1 class="gamelost-screen__title">${titleText}</h1>

      <div class="gamelost-screen__score">
        <p class="gamelost-screen__score-label">Final score</p>
        <div class="gamelost-screen__score-box">
          <div class="gamelost-score-item gamelost-score-item--orange">
            <span class="gamelost-score-item__icon"></span>
            ${showName ? '<span class="gamelost-score-item__name">Orange</span>' : ''}
            <span class="gamelost-score-item__points">${scoreOrange}</span>
          </div>
          <div class="gamelost-score-item gamelost-score-item--blue">
            <span class="gamelost-score-item__icon"></span>
            ${showName ? '<span class="gamelost-score-item__name">Blue</span>' : ''}
            <span class="gamelost-score-item__points">${scoreBlue}</span>
          </div>
        </div>
      </div>

      <button class="gamelost-screen__home-btn" id="btn-home">Back to start</button>

    </section>
  `;
}

export function renderWinner(winner: Player, theme: Theme): string {
  const winnerLabel = winner === 'blue' ? 'BLUE PLAYER' : 'ORANGE PLAYER';
  const playerSrc   = WINNER_IMAGES[theme][winner];
  const confetti    = theme === 'code'
    ? `<img class="winner-screen__confetti-top" src="${BASE_URL}code%20vibes/confetti.svg" alt="" aria-hidden="true" />`
    : '';

  return `
    <section class="winner-screen">

      ${confetti}

      <!-- Winner text -->
      <div class="winner-screen__text">
        <p class="winner-screen__headline">The winner is</p>
        <p class="winner-screen__winner-name winner-screen__winner-name--${winner}">
          ${winnerLabel}
        </p>
      </div>

      <!-- Player figure -->
      <img class="winner-screen__player-img" src="${playerSrc}" alt="winner player" />

      <!-- Back to home -->
      <button class="winner-screen__home-btn" id="btn-home">
        Back to start
      </button>

    </section>
  `;
}
