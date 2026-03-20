import type { Player } from './screens/game';

interface GameState {
  flipped: HTMLElement[];     // currently face-up cards (max 2)
  matched: number;            // number of matched pairs so far
  totalPairs: number;         // total pairs on the board
  scores: Record<Player, number>;
  currentPlayer: Player;
  locked: boolean;            // blocks clicks during flip-back animation
}

let state: GameState;
let onGameEnd: (scores: Record<Player, number>) => void;

// ── Init ───────────────────────────────────────────────────
export function initGame(
  startingPlayer: Player,
  totalPairs: number,
  endCallback: (scores: Record<Player, number>) => void
): void {
  state = {
    flipped: [],
    matched: 0,
    totalPairs,
    scores: { blue: 0, orange: 0 },
    currentPlayer: startingPlayer,
    locked: false,
  };
  onGameEnd = endCallback;

  document.querySelectorAll<HTMLElement>('.card').forEach(card => {
    card.addEventListener('click', () => handleCardClick(card));
  });
}

// ── Card click ─────────────────────────────────────────────
function handleCardClick(card: HTMLElement): void {
  if (state.locked) return;
  if (card.classList.contains('card--flipped')) return;
  if (card.classList.contains('card--matched')) return;
  if (state.flipped.length === 2) return;

  flipCard(card, true);
  state.flipped.push(card);

  if (state.flipped.length === 2) {
    checkMatch();
  }
}

// ── Match check ────────────────────────────────────────────
function checkMatch(): void {
  state.locked = true;

  const [first, second] = state.flipped;
  const isMatch = first.dataset['image'] === second.dataset['image'];

  if (isMatch) {
    first.classList.add('card--matched');
    second.classList.add('card--matched');

    state.scores[state.currentPlayer]++;
    state.matched++;
    state.flipped = [];
    state.locked = false;

    updateScoreDisplay();

    if (state.matched === state.totalPairs) {
      // Short delay so the last match animation is visible
      setTimeout(() => onGameEnd(state.scores), 600);
    }
  } else {
    // Flip cards back after a short pause
    setTimeout(() => {
      flipCard(first, false);
      flipCard(second, false);
      state.flipped = [];
      state.locked = false;
      switchPlayer();
    }, 1000);
  }
}

// ── Helpers ────────────────────────────────────────────────
function flipCard(card: HTMLElement, faceUp: boolean): void {
  card.classList.toggle('card--flipped', faceUp);
}

function switchPlayer(): void {
  state.currentPlayer = state.currentPlayer === 'blue' ? 'orange' : 'blue';
  updateActivePlayerDisplay();
}

function updateScoreDisplay(): void {
  const blueEl = document.getElementById('score-blue');
  const orangeEl = document.getElementById('score-orange');
  if (blueEl) blueEl.textContent = String(state.scores['blue']);
  if (orangeEl) orangeEl.textContent = String(state.scores['orange']);
}

function updateActivePlayerDisplay(): void {
  const indicator = document.getElementById('active-player');
  if (!indicator) return;
  indicator.classList.remove('active-player--blue', 'active-player--orange');
  indicator.classList.add(`active-player--${state.currentPlayer}`);
}
