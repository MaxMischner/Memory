export function renderHome(): string {
  const baseUrl = import.meta.env.BASE_URL;

  return `
    <section class="home-screen">
      <img class="home-screen__bg-icon" src="${baseUrl}stadia_controller_background.svg" alt="" />

      <div class="home-screen__text">
        <p class="home-screen__subtitle">It's play time.</p>
        <h1 class="home-screen__title">Ready to play?</h1>
      </div>

      <button class="home-screen__button" id="btn-start">
        <span class="home-screen__button-icon">
          <img src="${baseUrl}palette/stadia_controller.svg" alt="" />
        </span>
        <span class="home-screen__button-label">Play</span>
        <span class="home-screen__button-arrow">
          <img class="home-screen__button-arrow--default" src="${baseUrl}palette/Arrow 1.svg" alt="" />
          <img class="home-screen__button-arrow--hover"   src="${baseUrl}palette/Arrow 1-1.svg" alt="" />
        </span>
      </button>
    </section>
  `;
}
