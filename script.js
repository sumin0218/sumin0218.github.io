const root = document.documentElement;
document.querySelector('.theme').addEventListener('click', () => {
  const next = root.dataset.theme === 'light' ? 'dark' : 'light';
  root.dataset.theme = next;
  try { localStorage.setItem('theme', next); } catch (e) { /* 저장할 수 없으면 이번 화면에만 적용한다 */ }
});

const gallery = document.querySelector('.rap-gallery');
if (gallery) {
  const main = gallery.querySelector('.rap-main');
  const modal = gallery.querySelector('dialog');
  const photos = [...gallery.querySelectorAll('.rap-thumbs a')];
  let current = 0;
  function select(index) {
    current = (index + photos.length) % photos.length;
    const photo = photos[current];
    photos.forEach((el, i) => el.setAttribute('aria-current', String(i === current)));
    main.href = photo.href;
    main.setAttribute('aria-label', photo.dataset.label + ' 크게 보기');
    for (const img of gallery.querySelectorAll('.rap-main img, dialog img')) {
      img.src = photo.href;
      img.alt = photo.dataset.alt;
    }
    const caption = (current + 1) + ' / ' + photos.length + ' · ' + photo.dataset.label;
    gallery.querySelector('figcaption').textContent = caption;
    modal.querySelector('span').textContent = caption;
  }
  photos.forEach((photo, i) => photo.addEventListener('click', e => {
    if (e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    select(i);
  }));
  main.addEventListener('click', e => {
    if (!modal.showModal || e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    modal.showModal();
  });
  modal.querySelector('.rap-close').addEventListener('click', () => modal.close());
  modal.querySelectorAll('[data-step]').forEach(button =>
    button.addEventListener('click', () => select(current + Number(button.dataset.step))));
  gallery.addEventListener('keydown', e => {
    if (!['ArrowLeft','ArrowRight'].includes(e.key)) return;
    e.preventDefault();
    select(current + (e.key === 'ArrowLeft' ? -1 : 1));
    if (e.target.closest('.rap-thumbs')) photos[current].focus();
  });
  select(0);
}
