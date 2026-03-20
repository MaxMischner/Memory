export type Theme = 'code' | 'gaming' | 'da' | 'foods';

const BASE_URL = import.meta.env.BASE_URL;

const THEMES: { id: Theme; label: string; visual: string }[] = [
  { id: 'code',   label: 'Code vibes theme',  visual: `${BASE_URL}code%20vibes/Theme%20Visual_code_vibes.svg` },
  { id: 'gaming', label: 'Gaming theme',       visual: `${BASE_URL}gaming/Theme%20Visual_gaming.svg` },
  { id: 'da',     label: 'DA Projects theme',  visual: `${BASE_URL}DA%20projects/Theme%20Visual_da_prject.png` },
  { id: 'foods',  label: 'Foods theme',        visual: `${BASE_URL}foods/Theme%20Visual_foods.svg` },
];

const SIZE_LABELS: Record<string, string> = {
  '4x4': '16 cards',
  '4x6': '24 cards',
  '6x6': '36 cards',
};

export function renderSettings(
  activeTheme: Theme = 'code',
  activePlayer: 'blue' | 'orange' | null = null,
  activeSize: '4x4' | '4x6' | '6x6' | null = null
): string {
  const activeVisual = THEMES.find(t => t.id === activeTheme)?.visual ?? '';
  const canStart = activePlayer !== null && activeSize !== null;

  const themeOptions = THEMES.map(t => `
    <button
      class="settings-section__option${activeTheme === t.id ? ' settings-section__option--active' : ''}"
      data-theme="${t.id}"
      data-visual="${t.visual}"
    >${t.label}<span class="settings-section__option-line"></span></button>
  `).join('');

  return `
    <section class="settings-screen">

      <!-- Main card — data-theme drives active-option colors via SCSS attribute selectors -->
      <div class="settings-card" id="settings-card" data-theme="${activeTheme}">

        <h2 class="settings-card__title">Settings<span class="settings-card__title-line"></span></h2>

        <div class="settings-card__body">

          <!-- Left: options -->
          <div class="settings-card__left">

            <!-- Game themes -->
            <div class="settings-section" id="section-theme">
              <div class="settings-section__heading">
                <img class="settings-section__heading-icon" src="${BASE_URL}palette/game_themes.svg" alt="game themes icon" />
                Game themes
              </div>
              <div class="settings-section__options" id="options-theme">
                ${themeOptions}
              </div>
            </div>

            <!-- Choose player -->
            <div class="settings-section" id="section-player">
              <div class="settings-section__heading">
                <img class="settings-section__heading-icon" src="${BASE_URL}palette/choose_player.svg" alt="choose player icon" />
                Choose player
              </div>
              <div class="settings-section__options" id="options-player">
                <button
                  class="settings-section__option${activePlayer === 'blue' ? ' settings-section__option--active' : ''}"
                  data-player="blue"
                >Blue<span class="settings-section__option-line"></span></button>
                <button
                  class="settings-section__option${activePlayer === 'orange' ? ' settings-section__option--active' : ''}"
                  data-player="orange"
                >Orange<span class="settings-section__option-line"></span></button>
              </div>
            </div>

            <!-- Board size -->
            <div class="settings-section" id="section-size">
              <div class="settings-section__heading">
                <img class="settings-section__heading-icon" src="${BASE_URL}palette/board_size.svg" alt="board size icon" />
                Board size
              </div>
              <div class="settings-section__options" id="options-size">
                <button
                  class="settings-section__option${activeSize === '4x4' ? ' settings-section__option--active' : ''}"
                  data-size="4x4"
                >16 cards<span class="settings-section__option-line"></span></button>
                <button
                  class="settings-section__option${activeSize === '4x6' ? ' settings-section__option--active' : ''}"
                  data-size="4x6"
                >24 cards<span class="settings-section__option-line"></span></button>
                <button
                  class="settings-section__option${activeSize === '6x6' ? ' settings-section__option--active' : ''}"
                  data-size="6x6"
                >36 cards<span class="settings-section__option-line"></span></button>
              </div>
            </div>

          </div>

          <!-- Right: theme visual preview + nav below -->
          <div class="settings-card__right">
            <div class="theme-preview theme-preview--${activeTheme}" id="theme-preview">
              <img
                class="theme-preview__image"
                src="${activeVisual}"
                alt="${activeTheme} theme preview"
                id="theme-preview-img"
              />
            </div>

            <nav class="settings-nav">
              <span class="settings-nav__item" id="nav-theme">${THEMES.find(t => t.id === activeTheme)?.label ?? 'Theme'}</span>
              <div class="settings-nav__sep"></div>
              <span class="settings-nav__item" id="nav-player">${activePlayer ? activePlayer.charAt(0).toUpperCase() + activePlayer.slice(1) : 'Player'}</span>
              <div class="settings-nav__sep"></div>
              <span class="settings-nav__item" id="nav-size">${activeSize ? SIZE_LABELS[activeSize] : 'Boardsize'}</span>
              <button class="settings-nav__item settings-nav__item--active" id="btn-play" ${canStart ? '' : 'disabled'}>
                <img src="${BASE_URL}palette/smart_display.svg" alt="" />
                Start
              </button>
            </nav>
          </div>

        </div>

      </div>
    </section>
  `;
}
