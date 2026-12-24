const root = document.documentElement;
document.querySelector('.theme').addEventListener('click', () => {
  const next = root.dataset.theme === 'light' ? 'dark' : 'light';
  root.dataset.theme = next;
  try { localStorage.setItem('theme', next); } catch (e) { /* 저장할 수 없으면 이번 화면에만 적용한다 */ }
});
