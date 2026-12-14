const q=s=>document.querySelector(s),dialog=q('dialog');
let current=0,fa=false;
const switches=q('.switches');
let shotLang='en',theme='light';
function photo(name){
 const prefix=switches && (shotLang!=='en'||theme!=='light') ? shotLang+'-'+theme+'-' : '';
 return prefix+name+'.webp';
}
function updateVariants(){
 if(!switches)return;
 for(const btn of switches.querySelectorAll('button')){
  btn.setAttribute('aria-pressed',btn.dataset.shot===shotLang || btn.dataset.theme===theme);
 }
 thumbnails.forEach((btn,i)=>btn.firstChild.src=photo(slides[i][0]));
}
if(switches) switches.addEventListener('click',event=>{
 const btn=event.target.closest('button');
 if(!btn)return;
 shotLang=btn.dataset.shot||shotLang;
 theme=btn.dataset.theme||theme;
 updateVariants();
 show(current);
});
const thumbnails=slides.map(([name],i)=>{
 const btn=document.createElement('button'),img=new Image();
 img.alt='';btn.append(img);q('.picker').append(btn);
 btn.onclick=()=>show(i);return btn;
});
function show(index){
 current=(index+slides.length)%slides.length;
 const s=slides[current],title=s[fa?2:1];
 thumbnails.forEach((btn,i)=>{
  btn.setAttribute('aria-label',slides[i][fa?2:1]);
  btn.setAttribute('aria-pressed',i===current);
 });
 for(const img of [q('.preview img'),q('dialog img')]){img.src=photo(s[0]);img.alt=title+(switches?' · '+shotLang+' · '+theme:'')}
 q('.caption b').textContent='0'+(current+1)+' / '+String(slides.length).padStart(2,'0');
 q('dialog b').textContent=q('.caption h2').textContent=title;
 q('.caption p').textContent=s[fa?4:3];
 q('.large').scrollLeft=0;
}
const labels=[...document.querySelectorAll('[data-fa]')].map(el=>[el,el.textContent]);
const langs=document.querySelectorAll('.langs button');
function apply(lang){
 fa=lang==='fa-AF';
 shotLang=fa?'fa':'en';
 if(switches)updateVariants();
 else thumbnails.forEach((btn,i)=>btn.firstChild.src=photo(slides[i][0]));
 document.documentElement.lang=lang;document.documentElement.dir=fa?'rtl':'ltr';
 labels.forEach(([el,en])=>el.textContent=fa?el.dataset.fa:en);
 langs.forEach(el=>el.setAttribute('aria-pressed',el.lang===lang));
 document.title=projectName+(fa?" · مسعود اعظم":" · Masoud Azam");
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
