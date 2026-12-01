type Theme = 'blueprint' | 'collage';

const preferenceKey = 'arklogs-theme';
let currentTheme: Theme = document.documentElement.dataset.theme === 'collage' ? 'collage' : 'blueprint';

function updateControls() {
  const toggle = document.querySelector<HTMLButtonElement>('[data-theme-toggle]');
  if (!toggle) return;
  const isCollage = currentTheme === 'collage';
  toggle.setAttribute('aria-pressed', String(isCollage));
  toggle.title = isCollage ? 'Switch to Blueprint' : 'Switch to Cobalt Collage';
  toggle.querySelector('[data-theme-label]')!.textContent = isCollage ? 'Collage' : 'Blueprint';
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', isCollage ? '#171728' : '#e6e9eb');
}

document.addEventListener('click', event => {
  if (!(event.target instanceof Element) || !event.target.closest('[data-theme-toggle]')) return;
  currentTheme = currentTheme === 'collage' ? 'blueprint' : 'collage';
  document.documentElement.dataset.theme = currentTheme;
  try { localStorage.setItem(preferenceKey, currentTheme); } catch { /* Apply for this visit if storage is disabled. */ }
  updateControls();
});

document.addEventListener('astro:before-swap', event => {
  event.newDocument.documentElement.dataset.theme = currentTheme;
});
document.addEventListener('astro:page-load', updateControls);
updateControls();