/* Progressive enhancement: existing full-image links work without JavaScript. */
(() => {
  const dialog = document.querySelector('.image-lightbox');
  if (!dialog || typeof dialog.showModal !== 'function') return;
  const items = [];
  document.querySelectorAll('.project-body figure img').forEach(img => {
    const existing = img.closest('a');
    if (existing && !/\.(png|jpe?g|webp|gif|svg|avif)(?:[?#].*)?$/i.test(existing.href)) return;
    const link = existing || document.createElement('a');
    if (!existing) {
      link.href = img.currentSrc || img.src;
      img.before(link);
      link.appendChild(img);
      link.setAttribute('aria-label', 'View full-size image: ' + (img.alt || 'Engineering figure'));
    }
    const fig = img.closest('figure');
    const caption = fig && fig.querySelector('figcaption');
    items.push({link, src: link.href, alt: img.alt, caption: caption ? caption.innerText.trim() : img.alt});
  });
  if (!items.length) return;
  const picture = dialog.querySelector('.lightbox-image');
  const caption = dialog.querySelector('.lightbox-caption');
  const count = dialog.querySelector('.lightbox-count');
  const original = dialog.querySelector('.lightbox-original');
  const prev = dialog.querySelector('.lightbox-prev'), next = dialog.querySelector('.lightbox-next');
  const close = dialog.querySelector('.lightbox-close');
  let index = 0, opener = null;
  function render(i) {
    index = (i + items.length) % items.length;
    const item = items[index];
    picture.src = item.src; picture.alt = item.alt || 'Engineering figure';
    caption.textContent = item.caption || '';
    original.href = item.src; count.textContent = (index + 1) + ' / ' + items.length;
    prev.disabled = next.disabled = items.length < 2;
    if (typeof window.portfolioAnalytics === 'function') window.portfolioAnalytics('figure_view', {figure_path: new URL(item.src).pathname});
  }
  items.forEach((item,i) => {
    item.link.classList.add('lightbox-trigger');
    item.link.addEventListener('click', e => {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault(); opener = item.link; render(i); dialog.showModal(); close.focus();
    });
  });
  close.addEventListener('click', () => dialog.close());
  prev.addEventListener('click', () => render(index - 1));
  next.addEventListener('click', () => render(index + 1));
  dialog.addEventListener('keydown', e => {
    if (items.length < 2) return;
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {e.preventDefault(); render(index + (e.key === 'ArrowLeft' ? -1 : 1));}
  });
  dialog.addEventListener('click', e => {
    if (e.target !== dialog) return;
    const r = dialog.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dialog.close();
  });
  dialog.addEventListener('close', () => { picture.removeAttribute('src'); if (opener) opener.focus(); });
})();
