const slides=[
 ['overview','Stock overview','نمای کلی موجودی','The dashboard flags low stock and upcoming expiries before checkout.','داشبورد پیش از فروش، کمبود موجودی و نزدیک شدن تاریخ انقضا را نشان می‌دهد.'],
 ['medicines','Medicine catalog','فهرست دواها','Find an active medicine by name or barcode before receiving a new batch.','پیش از دریافت بچ جدید، دوا را با نام یا بارکد پیدا کنید.'],
 ['batches','Batch tracking','پیگیری بچ‌ها','Each lot has its own expiry date, purchase cost, sale price and balance.','هر بچ تاریخ انقضا، قیمت خرید، قیمت فروش و موجودی جداگانه دارد.'],
 ['invoice','Sales invoice','فاکتور فروش','Each line links the sold item to its batch for returns and refunds.','شمارهٔ بچ هر قلم در فاکتور ثبت می‌شود تا پیگیری برگشت کالا و بازپرداخت آسان باشد.'],
 ['finance','Profit and loss','سود و زیان','Managers can check net sales, cost of goods and expenses for a date range.','مدیر می‌تواند فروش خالص، بهای کالا و مصارف را در یک بازهٔ زمانی بررسی کند.']
];
const q=s=>document.querySelector(s),dialog=q('dialog');
let current=0,fa=false;
const thumbnails=slides.map(([name],i)=>{
 const btn=document.createElement('button'),img=new Image();
 img.src=name+'.webp';img.alt='';btn.append(img);q('.picker').append(btn);
 btn.onclick=()=>show(i);return btn;
});
function show(index){
 current=(index+slides.length)%slides.length;
 const s=slides[current],title=s[fa?2:1];
 thumbnails.forEach((btn,i)=>{
  btn.setAttribute('aria-label',slides[i][fa?2:1]);
  btn.setAttribute('aria-pressed',i===current);
 });
 for(const img of [q('.preview img'),q('dialog img')]){img.src=s[0]+'.webp';img.alt=title}
 q('.caption b').textContent='0'+(current+1)+' / 05';
 q('dialog b').textContent=q('.caption h2').textContent=title;
 q('.caption p').textContent=s[fa?4:3];
 q('.large').scrollLeft=0;
}
const labels=[...document.querySelectorAll('[data-fa]')].map(el=>[el,el.textContent]);
const langs=document.querySelectorAll('.langs button');
function apply(lang){
 fa=lang==='fa-AF';
 document.documentElement.lang=lang;document.documentElement.dir=fa?'rtl':'ltr';
 labels.forEach(([el,en])=>el.textContent=fa?el.dataset.fa:en);
 langs.forEach(el=>el.setAttribute('aria-pressed',el.lang===lang));
 document.title=fa?'Pharmacy PRO · مسعود اعظم':'Pharmacy PRO · Masoud Azam';
 show(current);
}
langs.forEach(el=>el.onclick=()=>{apply(el.lang);try{localStorage.setItem('ma-portfolio-lang',el.lang)}catch{}});
let lang;try{lang=localStorage.getItem('ma-portfolio-lang')}catch{}
apply(lang==='fa-AF'?lang:'en');
function expand(){dialog.showModal()}
q('.preview').onclick=q('.zoom').onclick=expand;
q('#close').onclick=()=>dialog.close();
q('#prev').onclick=()=>show(current-1);
q('#next').onclick=()=>show(current+1);
dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
document.querySelectorAll('[data-index]').forEach(btn=>btn.onclick=()=>{show(+btn.dataset.index);expand()});
document.addEventListener('keydown',e=>{
 if(!['ArrowLeft','ArrowRight'].includes(e.key)||(!dialog.open&&!e.target.closest('.gallery')))return;
 e.preventDefault();show(current+((e.key==='ArrowRight')!==fa?1:-1));
 if(!dialog.open)thumbnails[current].focus();
});
