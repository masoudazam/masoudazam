const labels = Array.from(document.querySelectorAll('[data-fa]'), el => [el, el.textContent]);
const controls = document.querySelectorAll('.langs button');
const title = document.title;
function apply(lang) {
  const fa = lang === 'fa-AF';
  document.documentElement.lang = fa ? 'fa-AF' : 'en';
  document.documentElement.dir = fa ? 'rtl' : 'ltr';
  labels.forEach(([el, en]) => el.textContent = fa ? el.dataset.fa : en);
  controls.forEach(el => el.setAttribute('aria-pressed', el.lang === document.documentElement.lang));
  document.title = fa ? 'از اکسل تا ثبت موجودی دواخانه · مسعود اعظم' : title;
}
controls.forEach(el => el.onclick = () => {
  apply(el.lang);
  try { localStorage.setItem('ma-portfolio-lang', el.lang); } catch {}
});
try { apply(localStorage.getItem('ma-portfolio-lang')); } catch { apply('en'); }
