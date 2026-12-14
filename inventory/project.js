const slides=[
 ['overview','Stock overview','نمای کلی موجودی','Seven products, 78 units and two alerts. One item is running low and another is out of stock.','از میان هفت نوع کالا با مجموع ۷۸ واحد، موجودی یک کالا کم شده و یک کالا تمام شده است.'],
 ['persian','Persian dark mode','حالت تیرهٔ فارسی','Select a product to see its price, remaining quantity and reorder threshold in the Persian interface.','با انتخاب یک محصول، قیمت، تعداد باقی‌مانده و حد هشدار آن را در رابط فارسی می‌بینید.'],
 ['sale','A two-item sale','فروش دو نوع کالا','The cashier checks quantities and unit prices before posting the invoice.','صندوق‌دار پیش از ثبت فاکتور، تعداد و قیمت هر واحد را بررسی می‌کند.'],
 ['invoice','Printable invoice','فاکتور قابل چاپ','The invoice lists both products, line totals and the issuing user. It can be printed or saved as a PDF.','فاکتور نام کالاها، مبلغ هر ردیف و نام صادرکننده را نشان می‌دهد و قابل چاپ یا ذخیره به شکل PDF است.'],
 ['finance','Financial dashboard','داشبورد مالی','Sales, cost of goods and operating expenses appear together for the selected dates.','فروش، بهای کالاهای فروخته‌شده و مصارف عملیاتی در بازهٔ زمانی انتخاب‌شده کنار هم نمایش داده می‌شوند.']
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
 document.title=fa?'Inventory PRO · مسعود اعظم':'Inventory PRO · Masoud Azam';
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
