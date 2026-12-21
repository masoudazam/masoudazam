const pageDescription = document.querySelector('meta[name="description"]');
const originalDescription = pageDescription.content;
const originalTitle = document.title;
const labels = Array.from(document.querySelectorAll('[data-fa]'), el => [el, el.textContent]);
const controls = document.querySelectorAll('.langs button');
function apply(lang) {
  const fa = lang === 'fa-AF';
  document.documentElement.lang = fa ? 'fa-AF' : 'en';
  document.documentElement.dir = fa ? 'rtl' : 'ltr';
  labels.forEach(([el, en]) => el.textContent = fa ? el.dataset.fa : en);
  controls.forEach(el => el.setAttribute('aria-pressed', el.lang === document.documentElement.lang));
  pageDescription.content = fa ? pageDescription.dataset.descriptionFa : originalDescription;
  document.title = fa ? 'از اکسل تا ثبت موجودی دواخانه · مسعود اعظم' : originalTitle;
}
controls.forEach(el => el.onclick = () => {
  apply(el.lang);
  try { localStorage.setItem('ma-portfolio-lang', el.lang); } catch {}
});
try { apply(localStorage.getItem('ma-portfolio-lang')); } catch { apply('en'); }
