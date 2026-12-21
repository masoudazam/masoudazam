(() => {
  const id = window.portfolioGA?.measurementId;
  if (!/^G-[A-Z0-9]+$/.test(id) || location.hostname !== 'masoudazam.github.io') return;
  if (typeof analyticsConsent === 'undefined' || !analyticsConsent) return;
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
  analyticsConsent.notify = value => {
    if (value === 'allow') return start();
    window['ga-disable-'+id]=true;
    for(const cookie of ['_ga','_ga_'+id.slice(2)]) document.cookie=cookie+'=; Max-Age=0; Path=/masoudazam/; Secure';
    if(window.gtag) location.reload();
    else window['ga-disable-'+id]=false;
  };
  if (analyticsConsent.choice === 'allow') start();
})();
