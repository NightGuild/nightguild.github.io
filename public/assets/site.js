(() => {
  const toggle = document.querySelector('[data-menu-toggle]');
  const nav = document.querySelector('[data-site-nav]');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    });
    nav.addEventListener('click', (event) => {
      if (event.target.closest('a')) {
        nav.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.setAttribute('aria-label', 'Open navigation');
      }
    });
  }
  document.querySelectorAll('[data-year]').forEach((node) => {
    node.textContent = String(new Date().getFullYear());
  });
  const article = document.querySelector('.doc-content');
  const toc = document.querySelector('[data-doc-toc]');
  if (article && toc) {
    article.querySelectorAll('h2').forEach((heading) => {
      if (!heading.id) return;
      const link = document.createElement('a');
      link.href = '#' + heading.id;
      link.textContent = heading.textContent || '';
      toc.appendChild(link);
    });
  }
})();