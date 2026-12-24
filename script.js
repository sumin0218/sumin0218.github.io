const root = document.documentElement;
document.querySelector('.theme').addEventListener('click', () => {
  const next = root.dataset.theme === 'light' ? 'dark' : 'light';
  root.dataset.theme = next;
  try { localStorage.setItem('theme', next); } catch (e) { /* 저장할 수 없으면 이번 화면에만 적용한다 */ }
});

for (const gallery of document.querySelectorAll('.project-gallery')) {
  const main = gallery.querySelector('.gallery-main');
  const modal = gallery.querySelector('dialog');
  const photos = [...gallery.querySelectorAll('.gallery-thumbs a')];
  const original = document.createElement('a');
  original.textContent = '원본';
  original.target = '_blank';
  original.rel = 'noopener';
  original.setAttribute('aria-label', '원본 새 탭에서 보기');
  modal.querySelector('.gallery-close').before(original);
  const enlarge = document.createElement('a');
  enlarge.textContent = '크게 보기';
  enlarge.addEventListener('click', e => {
    if (!modal.showModal || e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    modal.showModal();
  });
  const captionEl = gallery.querySelector('figcaption');
  const title = document.createElement('span');
  captionEl.replaceChildren(title, enlarge);
  let current = 0;
  function select(index) {
    current = (index + photos.length) % photos.length;
    const photo = photos[current];
    photos.forEach((el, i) => el.setAttribute('aria-current', String(i === current)));
    main.href = original.href = enlarge.href = photo.href;
    main.setAttribute('aria-label', photo.dataset.label + ' 크게 보기');
    for (const img of gallery.querySelectorAll('.gallery-main img, dialog img')) {
      if (img.src !== photo.href) img.src = photo.href;
      img.alt = photo.dataset.alt;
    }
    const caption = photos.length > 1 ? (current + 1) + ' / ' + photos.length + ' · ' + photo.dataset.label : photo.dataset.label;
    title.textContent = caption;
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
  modal.querySelector('.gallery-close').addEventListener('click', () => modal.close());
  modal.querySelectorAll('[data-step]').forEach(button =>
    button.addEventListener('click', () => select(current + Number(button.dataset.step))));
  gallery.addEventListener('keydown', e => {
    if (!['ArrowLeft','ArrowRight'].includes(e.key)) return;
    e.preventDefault();
    select(current + (e.key === 'ArrowLeft' ? -1 : 1));
    if (e.target.closest('.gallery-thumbs')) photos[current].focus();
  });
  select(0);
}
