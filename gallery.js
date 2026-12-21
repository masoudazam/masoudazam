const pageDescription = document.querySelector('meta[name="description"]');
const originalDescription = pageDescription.content;
const originalTitle = document.title;
const q = selector => document.querySelector(selector);
const dialog = q('dialog'), switches = q('.switches'), gallery = q('.gallery');
const labels = [...document.querySelectorAll('[data-fa]')].map(el => [el, el.textContent]);
const langs = document.querySelectorAll('.langs button');
const scale = q('#scale'), pane = q('.large');
let current = 0, fa = false, shotLang = 'en', theme = 'light';

// The Windows sign-in screen and printed invoice each have a single appearance.
function fixed(name) {
  return projectName === 'Inventory PRO' && ['login','invoice'].includes(name);
}
function photo(name) {
  if (fixed(name)) return (name === 'invoice' && shotLang === 'en' ? '' : shotLang+'-')+name+'.webp';
  return (shotLang === 'en' && theme === 'light' ? '' : shotLang+'-'+theme+'-')+name+'.webp';
}
const thumbs = slides.map(([name],i) => {
  const button = document.createElement('button'), img = new Image();
  img.alt = '';
  button.append(img);
  button.onclick = () => show(i);
  q('.picker').append(button);
  return button;
});

function zoom(enabled) {
  pane.classList.toggle('magnified', enabled);
  scale.setAttribute('aria-pressed', enabled);
  scale.textContent = enabled ? (fa?'نمای کامل':'Fit') : (fa?'بزرگ‌نمایی':'Zoom in');
  pane.scrollTo(0,0);
}

function show(index) {
  current = (index + slides.length) % slides.length;
  const slide = slides[current], name = slide[0], title = slide[fa?2:1];
  const appearance = fixed(name) ? (name === 'login' ? 'dark' : 'light') : theme;
  for (const btn of switches.querySelectorAll('button')) {
    btn.disabled = !!btn.dataset.theme && fixed(name);
    btn.setAttribute('aria-pressed', btn.dataset.shot === shotLang || btn.dataset.theme === appearance);
  }
  thumbs.forEach((btn,i) => {
    const src = 'thumb/'+photo(slides[i][0]);
    if (btn.firstChild.getAttribute('src') !== src) btn.firstChild.src = src;
    btn.setAttribute('aria-label',slides[i][fa?2:1]);
    btn.setAttribute('aria-pressed',i === current);
  });
  const mode = fa ? (appearance === 'dark'?'تاریک':'روشن') : appearance;
  for (const img of [q('.preview img'),q('dialog img')]) {
    if (img.getAttribute('src') !== photo(name)) img.src = photo(name);
    img.alt = [title, shotLang === 'fa' ? (fa?'فارسی':'Persian') : (fa?'انگلیسی':'English'), mode].join(' · ');
  }
  q('.position').textContent = q('.caption b').textContent = (current+1)+' / '+slides.length;
  q('#slide-title').textContent = q('.caption h2').textContent = title;
  q('.caption p').textContent = slide[fa?4:3];
  q('.viewer-note').textContent = slide[fa?4:3];
  zoom(false);
}

switches.onclick = event => {
  const btn = event.target.closest('button');
  if (!btn || btn.disabled) return;
  shotLang = btn.dataset.shot || shotLang;
  theme = btn.dataset.theme || theme;
  show(current);
};
function apply(lang) {
  fa = lang === 'fa-AF';
  const guide = document.querySelector('.guide-link');
  if (guide) guide.href = fa ? '../stock-guide/fa/' : '../stock-guide/';
  shotLang = fa ? 'fa' : 'en';
  document.documentElement.lang = lang;
  document.documentElement.dir = fa ? 'rtl' : 'ltr';
  labels.forEach(([el,en]) => el.textContent = fa ? el.dataset.fa : en);
  langs.forEach(el => el.setAttribute('aria-pressed',el.lang === lang));
  pageDescription.content = fa ? pageDescription.dataset.descriptionFa : originalDescription;
  document.title = fa ? projectName + ' · مسعود اعظم' : originalTitle;
  show(current);
}
langs.forEach(el => el.onclick = () => {
  apply(el.lang);
  try {localStorage.setItem('ma-portfolio-lang',el.lang)} catch {}
});
let lang;
try {lang = localStorage.getItem('ma-portfolio-lang')} catch {}
apply(lang === 'fa-AF' ? lang : 'en');

// Move the same controls into the viewer so selections stay in sync.
function expand() {
  q('.viewer-tools').prepend(switches);
  if (matchMedia('(max-width:700px) and (min-height:600px)').matches) dialog.append(q('.picker'));
  zoom(false);
  dialog.showModal();
}
dialog.onclose = () => {
  gallery.prepend(switches);
  q('.caption').before(q('.picker'));
};
q('.preview').onclick = q('.zoom').onclick = expand;
scale.onclick = () => zoom(!pane.classList.contains('magnified'));
q('#close').onclick = () => dialog.close();
q('#prev').onclick = () => show(current-1);
q('#next').onclick = () => show(current+1);
dialog.onclick = e => {if (e.target === dialog) dialog.close()};
document.querySelectorAll('[data-index]').forEach(btn => btn.onclick = () => {show(+btn.dataset.index);expand()});
document.addEventListener('keydown',e => {
  if (!['ArrowLeft','ArrowRight'].includes(e.key) || (!dialog.open && !gallery.contains(e.target))) return;
  if (dialog.open && pane.classList.contains('magnified') && e.target === pane) return;
  e.preventDefault();
  show(current+((e.key === 'ArrowRight') !== fa ? 1 : -1));
  if (!dialog.open || e.target.closest('.picker')) thumbs[current].focus();
});
for (const img of document.querySelectorAll('.preview img,dialog img')) {
  img.onload = () => {
    if (img.offsetWidth && !matchMedia('(prefers-reduced-motion: reduce)').matches)
      img.animate([{opacity:.55},{opacity:1}],{duration:190,easing:'ease-out'});
  };
}
