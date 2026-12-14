(() => {
  const id = window.portfolioGA?.measurementId;
  if (!/^G-[A-Z0-9]+$/.test(id) || location.hostname !== 'masoudazam.github.io') return;
  const key = 'portfolio-ga-choice-v1';
  const panel = document.querySelector('#privacy');
  const options = document.querySelector('#privacyOptions');
  options.hidden = false;
  panel.querySelector('.dismiss').onclick = () => panel.close('');
  panel.addEventListener('keydown', event => { if(event.key==='Escape') panel.close(''); });
  options.onclick = () => {
    if (panel.open) panel.close('');
    panel.showModal();
  };
  let choice;
  try { choice = localStorage.getItem(key); } catch {}
  function start() {
    if (window.gtag) return;
    window.dataLayer = [];
    window.gtag = function(){window.dataLayer.push(arguments)};
    gtag('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
    gtag('js',new Date());
    gtag('config',id,{cookie_domain:'none',cookie_path:'/masoudazam/',allow_google_signals:false,
      allow_ad_personalization_signals:false,page_location:location.origin+location.pathname});
    const tag = document.createElement('script');
    tag.src='https://www.googletagmanager.com/gtag/js?id='+id;
    document.head.append(tag);
  }
  panel.onclose = () => {
    const value = panel.returnValue;
    panel.returnValue='';
    if (!value) return;
    try { localStorage.setItem(key,value); } catch {}
    if (value==='allow') return start();
    window['ga-disable-'+id]=true;
    for(const cookie of ['_ga','_ga_'+id.slice(2)]) document.cookie=cookie+'=; Max-Age=0; Path=/masoudazam/; Secure';
    if(window.gtag) location.reload();
    else window['ga-disable-'+id]=false;
  };
  if(choice==='allow') start();
  else if(choice!=='deny') panel.open=true;
})();
