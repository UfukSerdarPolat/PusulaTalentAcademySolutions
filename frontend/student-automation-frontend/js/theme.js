export function loadTheme(){
  const saved = localStorage.getItem('theme') || 'dark';
  if (saved==='light') document.documentElement.classList.add('light');
}
export function toggleTheme(){
  document.documentElement.classList.toggle('light');
  const isLight = document.documentElement.classList.contains('light');
  localStorage.setItem('theme', isLight ? 'light':'dark');
}
