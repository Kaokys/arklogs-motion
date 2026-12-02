class HomeProjectPreviews extends HTMLElement {
  private listeners?: AbortController;
  private themeObserver?: MutationObserver;
  private timer?: number;

  connectedCallback() {
    const slides = [...this.querySelectorAll<HTMLImageElement>('img')];
    const card = this.closest('.route-node-projects');
    const next = card?.querySelector<HTMLButtonElement>('[data-next-project]');
    if (slides.length < 2 || !card || !next) return;

    this.listeners = new AbortController();
    const { signal } = this.listeners;
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    let current = slides.findIndex(slide => !slide.hidden);
    let manual = false;

    const advance = () => {
      slides[current].hidden = true;
      current = (current + 1) % slides.length;
      slides[current].hidden = false;
    };
    const schedule = () => {
      clearInterval(this.timer);
      if (signal.aborted || document.documentElement.dataset.theme !== 'collage' || document.hidden) return;
      for (const slide of slides) slide.loading = 'eager';
      if (motion.matches || manual || card.matches(':hover, :focus-within')) return;
      this.timer = window.setInterval(advance, 4000);
    };

    next.addEventListener('click', () => {
      manual = true;
      advance();
      schedule();
    }, { signal });
    for (const event of ['pointerenter', 'pointerleave', 'focusin', 'focusout']) {
      card.addEventListener(event, () => queueMicrotask(schedule), { signal });
    }
    document.addEventListener('visibilitychange', schedule, { signal });
    motion.addEventListener('change', schedule, { signal });
    this.themeObserver = new MutationObserver(schedule);
    this.themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    schedule();
  }

  disconnectedCallback() {
    this.listeners?.abort();
    this.themeObserver?.disconnect();
    clearInterval(this.timer);
  }
}

customElements.define('home-project-previews', HomeProjectPreviews);
