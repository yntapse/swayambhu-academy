// Mobile navigation for the Stitch pages: clones the desktop nav links into a toggleable panel.
(function () {
  var header = document.querySelector('header');
  var nav = header && header.querySelector('nav');
  if (!nav) return;

  // Use the official Swayambhu Academy logo supplied by the academy on every page.
  var brand = header.querySelector('a[data-path="home"]');
  if (brand) {
    var mark = brand.querySelector('svg') || brand.querySelector(':scope > div');
    if (mark) {
      var logo = document.createElement('img');
      logo.src = '/assets/swayambhu-logo.png';
      logo.alt = 'Swayambhu Academy logo';
      logo.className = 'sa-official-logo';
      mark.replaceWith(logo);
    }
  }
  var footerBrand = document.querySelector('footer svg') || document.querySelector('footer .material-symbols-outlined');
  if (footerBrand) {
    var footerMark = footerBrand.tagName.toLowerCase() === 'svg'
      ? footerBrand
      : (footerBrand.parentElement || footerBrand);
    var footerLogo = document.createElement('img');
    footerLogo.src = '/assets/swayambhu-logo.png';
    footerLogo.alt = 'Swayambhu Academy logo';
    footerLogo.className = 'sa-official-logo sa-official-logo-footer';
    footerMark.replaceWith(footerLogo);
  }

  var style = document.createElement('style');
  style.textContent =
    '.sa-official-logo{width:48px;height:48px;object-fit:contain;display:block;flex:0 0 auto;background:#fff;border-radius:4px}' +
    '.sa-official-logo-footer{width:56px;height:56px}' +
    '.sa-menu-btn{display:inline-flex;align-items:center;justify-content:center;width:40px;height:40px;border-radius:8px;border:1px solid rgba(18,60,50,.2);background:transparent;color:#123c32;cursor:pointer}' +
    '.sa-menu-btn:focus-visible{outline:2px solid #123c32;outline-offset:2px}' +
    '.sa-menu-panel{position:fixed;left:0;right:0;background:#f6fbf3;border-bottom:1px solid rgba(18,60,50,.15);box-shadow:0 12px 24px rgba(18,60,50,.08);padding:8px 16px 16px;z-index:49;display:none}' +
    '.sa-menu-panel.open{display:block}' +
    '.sa-menu-panel a{display:block;padding:12px 8px;font:600 16px/1.4 Manrope,sans-serif;color:#123c32;text-decoration:none;border-bottom:1px solid rgba(18,60,50,.08)}' +
    '.sa-menu-panel a:last-child{border-bottom:0}' +
    '.sa-menu-panel a[aria-current=page]{color:#c89533}' +
    '@media (min-width:1280px){.sa-menu-btn,.sa-menu-panel{display:none!important}}' +
    '@media (max-width:1279px){header nav{display:none!important}}' +
    '@media (max-width:639px){header [data-path^="book"],header [data-path="sign-in"],header .w-8.h-8.rounded-full{display:none!important}}';
  document.head.appendChild(style);

  var btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'sa-menu-btn';
  btn.setAttribute('aria-label', 'Open menu');
  btn.setAttribute('aria-expanded', 'false');
  btn.setAttribute('aria-controls', 'sa-menu-panel');
  btn.innerHTML = '<span class="material-symbols-outlined" aria-hidden="true">menu</span>';

  var panel = document.createElement('div');
  panel.id = 'sa-menu-panel';
  panel.className = 'sa-menu-panel';
  nav.querySelectorAll('a').forEach(function (a) {
    var link = document.createElement('a');
    link.href = a.getAttribute('href');
    link.target = '_top';
    link.textContent = a.textContent.trim();
    if (a.getAttribute('aria-current')) link.setAttribute('aria-current', 'page');
    panel.appendChild(link);
  });
  var cta = document.createElement('a');
  cta.href = '/book-a-call'; cta.target = '_top'; cta.textContent = 'Book a Free Career Call';
  panel.appendChild(cta);

  var row = nav.parentElement;
  var actions = row.lastElementChild;
  actions.appendChild(btn);
  document.body.appendChild(panel);

  function setOpen(open) {
    panel.style.top = header.getBoundingClientRect().bottom + 'px';
    panel.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', String(open));
    btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    btn.firstChild.textContent = open ? 'close' : 'menu';
  }
  btn.addEventListener('click', function () { setOpen(!panel.classList.contains('open')); });
  panel.addEventListener('click', function (e) { if (e.target.tagName === 'A') setOpen(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setOpen(false); });
})();
