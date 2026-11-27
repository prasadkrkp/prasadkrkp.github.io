const themeButton = document.querySelector('#theme');
const root = document.documentElement;
const systemTheme = matchMedia('(prefers-color-scheme: dark)');

try {
  const saved = localStorage.getItem('portfolio-theme');
  if (saved === 'dark' || saved === 'light') root.dataset.theme = saved;
} catch {}

function updateThemeButton() {
  themeButton.setAttribute('aria-pressed', String(
    (root.dataset.theme ?? (systemTheme.matches ? 'dark' : 'light')) === 'dark'
  ));
}

themeButton.addEventListener('click', () => {
  root.dataset.theme = themeButton.getAttribute('aria-pressed') === 'true' ? 'light' : 'dark';
  try { localStorage.setItem('portfolio-theme', root.dataset.theme); } catch {}
  updateThemeButton();
});
systemTheme.addEventListener('change', updateThemeButton);
updateThemeButton();
themeButton.hidden = false;
