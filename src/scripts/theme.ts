type Theme = 'collage' | 'dark' | 'blueprint';

const preferenceKey = 'arklogs-theme';
const root = document.documentElement;
let currentTheme: Theme = root.dataset.theme === 'blueprint' ? 'blueprint'
  : root.dataset.colorMode === 'dark' ? 'dark' : 'collage';

function applyTheme(page: Document) {
  const { dataset } = page.documentElement;
  dataset.theme = currentTheme === 'blueprint' ? 'blueprint' : 'collage';
  if (currentTheme === 'dark') dataset.colorMode = 'dark';
  else delete dataset.colorMode;

  const themeColor = currentTheme === 'dark' ? '#282a35' : currentTheme === 'blueprint' ? '#e6e9eb' : '#f4f4f5';
  page.querySelector('meta[name="theme-color"]')?.setAttribute('content', themeColor);
  updateControl(page, '[data-theme-toggle]', currentTheme === 'dark', 'Dark-Blue Collage');
  updateControl(page, '[data-blueprint-toggle]', currentTheme === 'blueprint', 'Blueprint');
}

function updateControl(page: Document, selector: string, pressed: boolean, themeName: string) {
  const control = page.querySelector<HTMLButtonElement>(selector);
  if (!control) return;
  control.setAttribute('aria-pressed', String(pressed));
  control.title = pressed ? 'Switch to Light Collage' : `Switch to ${themeName}`;
}

document.addEventListener('click', event => {
  if (!(event.target instanceof Element)) return;
  const darkControl = event.target.closest('[data-theme-toggle]');
  const blueprintControl = event.target.closest('[data-blueprint-toggle]');
  if (!darkControl && !blueprintControl) return;

  const selected = darkControl ? 'dark' : 'blueprint';
  currentTheme = currentTheme === selected ? 'collage' : selected;
  try { localStorage.setItem(preferenceKey, currentTheme); } catch { /* Apply for this visit if storage is disabled. */ }
  applyTheme(document);
});

document.addEventListener('astro:before-swap', event => {
  applyTheme(event.newDocument);
});
applyTheme(document);
