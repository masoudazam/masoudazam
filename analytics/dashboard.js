'use strict';
const $ = id => document.getElementById(id);
const number = n => Math.round(n).toLocaleString('en-US');
const sum = list => list.reduce((a,b)=>a+b,0);
const color = name => getComputedStyle(document.documentElement).getPropertyValue('--'+name).trim();
const format = (date,year=false) => date.toLocaleDateString('en-US',{month:'short',day:'numeric',...(year?{year:'numeric'}:{})});
let rows=[], weekly=false, charts=[];

// Use an in-memory, read-only Google access token. No credentials are saved.
const config=window.portfolioGA;
let token='', expires, request, totals;
const state=document.querySelector('.sample');
function disconnect(message){
  clearTimeout(expires);clearTimeout(pendingRefresh);
  request?.abort();
  token='';totals=undefined;rows=[];render();
  state.textContent='GA4 · Signed out';state.classList.remove('connected');
  $('dates').textContent='';$('report').hidden=true;
  $('table').replaceChildren();$('cards').replaceChildren();
  $('export').disabled=true;$('range').disabled=false;
  $('logout').hidden=$('reload').hidden=true;
  $('connect').hidden=false;$('connect').disabled=false;
  $('status').hidden=false;$('status').textContent=message;
}
function initGoogle(){
  disconnect('Sign in with an account that can read this portfolio’s Google Analytics property.');
  if(!/^\d+$/.test(config?.propertyId)||!/^\d+-[\w-]+\.apps\.googleusercontent\.com$/.test(config?.clientId)){
    $('connect').hidden=true;
    $('status').textContent='Awaiting GA4 setup. The site owner needs to configure the GA4 property and Google OAuth client before reports are available.';
    if (/^\d+$/.test(config?.propertyId)) {
      $('status').textContent='Google sign-in for this dashboard is awaiting OAuth setup. ';
      const link=document.createElement('a');
      link.href='https://analytics.google.com/analytics/web/#/p'+config.propertyId+'/reports/intelligenthome';
      link.textContent='Open reports in Google Analytics';
      link.style.color='inherit';
      $('status').append(link);
    }
    return;
  }
  $('connect').onclick=()=>{
    $('connect').disabled=true;
    const failed=()=>disconnect('Google sign-in did not finish. Check your popup settings and try again.');
    function authorize(){
      try{
        google.accounts.oauth2.initTokenClient({
          client_id:config.clientId,scope:'https://www.googleapis.com/auth/analytics.readonly',
          include_granted_scopes:false,error_callback:failed,
          callback:response=>{
            if(!response.access_token)return failed();
            token=response.access_token;
            expires=setTimeout(()=>disconnect('Session expired. Sign in again.'),response.expires_in*1000);
            $('connect').hidden=true;$('logout').hidden=$('reload').hidden=false;
            state.textContent='GA4 · Signed in';state.classList.add('connected');
            refresh();
          }
        }).requestAccessToken();
      }catch{failed()}
    }
    authorize();
  };
  $('connect').disabled=true;
  const script=document.createElement('script');
  script.src='https://accounts.google.com/gsi/client';
  script.onload=()=>{$('connect').disabled=false};
  script.onerror=()=>{$('status').textContent='Google sign-in could not load. Check your connection and reload.'};
  document.head.append(script);
}
// Clear the in-memory session before a page is stored in browser history.
window.addEventListener('pagehide',()=>{if(token)disconnect('Signed out of this dashboard.')});
$('logout').onclick=()=>disconnect('Signed out of this dashboard.');
$('reload').onclick=refresh;

// Filter the shared GitHub Pages host to just the portfolio, excluding this dashboard.
async function loadData(days,signal){
  const filter=(fieldName,value)=>({filter:{fieldName,stringFilter:{matchType:'EXACT',value}}});
  const dimensionFilter={andGroup:{expressions:[filter('hostName','masoudazam.github.io'),
    {orGroup:{expressions:['/masoudazam/','/masoudazam/index.html','/masoudazam'].map(path=>filter('pagePath',path))}}]}};
  const report=(startDate,endDate,dimensions=[])=>({dateRanges:[{startDate,endDate}],dimensions,
    metrics:[{name:'totalUsers'}],dimensionFilter});
  const ago=n=>n+'daysAgo';
  // Separate aggregate reports avoid double counting returning users in the total.
  const response=await fetch('https://analyticsdata.googleapis.com/v1beta/properties/'+config.propertyId+':batchRunReports',{
    method:'POST',signal,cache:'no-store',credentials:'omit',redirect:'error',headers:{Authorization:'Bearer '+token,'Content-Type':'application/json'},
    body:JSON.stringify({requests:[report(ago(2*days-1),'today',[{name:'date'}]),
      report(ago(days-1),'today'),report(ago(2*days-1),ago(days))]})
  });
  if(response.status===401)throw Error('expired');
  if(response.status===429)throw Error('quota');
  if(response.status===403)throw Error('Check GA4 property access and enable the Google Analytics Data API in Google Cloud.');
  if(!response.ok)throw Error('GA4 report unavailable. Check the property ID and retry.');
  const [daily,current,prior]=(await response.json()).reports;
  if(!daily.rows?.length)return [];
  const count=row=>{
    const value=row.metricValues[0].value;
    if(!/^\d+$/.test(value)||!Number.isSafeInteger(Number(value)))throw Error('Invalid count');
    return Number(value);
  };
  if(signal.aborted)return [];
  totals=[current,prior].map(r=>r.rows?.length?count(r.rows[0]):0);
  const counts=new Map(daily.rows.map(row=>[row.dimensionValues[0].value,count(row)]));
  // Fill absent dates in the GA4 property's reporting timezone.
  const [y,m,d]=new Date().toLocaleDateString('sv-SE',{timeZone:daily.metadata.timeZone}).split('-').map(Number);
  return Array.from({length:2*days},(_,i)=>{
    const date=new Date(y,m-1,d+i-2*days+1,12);
    return {date,count:counts.get(date.toLocaleDateString('sv-SE').replaceAll('-',''))??0};
  });
}

// A zero baseline cannot support a percentage change.
function change(value,previous){
  if(previous===0) return value?'New':'0%';
  const rate=100*(value-previous)/previous;
  return (rate>0?'+':rate<0?'-':'')+Math.abs(rate).toFixed(1)+'%';
}
function line(canvas,values,ink,mini=false){
  return {data:values,borderColor:ink,borderWidth:mini?2:3,pointRadius:0,
    pointHoverRadius:5,pointHoverBackgroundColor:ink,pointHoverBorderColor:'#fff',
    cubicInterpolationMode:'monotone',fill:true,backgroundColor:({chart})=>{
      const area=chart.chartArea;
      if(!area) return 'transparent';
      const gradient=canvas.getContext('2d').createLinearGradient(0,area.top,0,area.bottom);
      gradient.addColorStop(0,ink+'38');gradient.addColorStop(1,ink+'02');
      return gradient;
    }};
}
const common={responsive:true,maintainAspectRatio:false,animation:false,
  plugins:{legend:{display:false},tooltip:{enabled:false}}};
function drawCards(current,prior){
  $('cards').replaceChildren();
  const n=current.length, total=sum(current), old=sum(prior);
  const metrics=[
    ['Total visitors',...totals],['Avg. per day',total/n,old/n],
    ['Avg. per week',total*7/n,old*7/n],['Avg. per month',total*30/n,old*30/n],
    ['Today’s visitors',current.at(-1),current.at(-2)]
  ];
  metrics.forEach(([title,value,previous],i)=>{
    const card=document.createElement('article');
    card.className='card'+(i===1?' featured':'');
    card.innerHTML='<h2></h2><strong></strong><div class="change"><b></b><span></span></div><div class="spark"><canvas aria-hidden="true"></canvas></div>';
    card.querySelector('h2').textContent=title;
    if(i===4) card.querySelector('h2').className='live';
    card.querySelector('strong').textContent=number(value);
    const badge=card.querySelector('b');
    badge.textContent=change(value,previous);
    if(value<previous) badge.className='negative';
    card.querySelector('span').textContent=i===4?'vs yesterday':'vs prior '+n+' days';
    $('cards').append(card);
    // Sparklines show daily traffic, smoothed for longer averages.
    const windowSize=[1,1,7,30,1][i], history=prior.concat(current);
    let points=current.map((_,j)=>{
      const slice=history.slice(Math.max(0,n+j+1-windowSize),n+j+1);
      return sum(slice)/slice.length;
    });
    if(i===4) points=points.slice(-7);
    const canvas=card.querySelector('canvas');
    const ink=i===1?'#ffffff':i===4&&value<previous?'#ed6479':color('blue');
    charts.push(new Chart(canvas,{type:'line',data:{labels:points.map((_,j)=>j),datasets:[line(canvas,points,ink,true)]},
      options:{...common,events:[],layout:{padding:3},scales:{x:{display:false},y:{display:false}}}}));
  });
}
// Align weekly buckets from the end so the most recent week is always complete.
function buckets(list){
  const result=[];
  for(let end=list.length;end>0;end-=weekly?7:1){
    const part=list.slice(Math.max(0,end-(weekly?7:1)),end);
    const start=format(part[0].date);
    result.unshift({label:start,period:start+(part.length>1?' – '+format(part.at(-1).date):''),count:sum(part.map(r=>r.count))});
  }
  return result;
}
function render(){
  charts.forEach(chart=>chart.destroy()); charts=[];
  if(!rows.length)return;
  const n=rows.length/2, current=rows.slice(n), prior=rows.slice(0,n);
  const interval=list=>format(list[0].date)+' – '+format(list.at(-1).date,true);
  $('dates').textContent=interval(current)+($('compare').checked?'  ·  vs '+interval(prior):'');
  drawCards(current.map(r=>r.count),prior.map(r=>r.count));
  const now=buckets(current), before=buckets(prior), canvas=$('trend');
  const data=[{...line(canvas,now.map(x=>x.count),color('blue')),label:'Current'}];
  if($('compare').checked)data.push({label:'Previous',data:before.map(x=>x.count),borderColor:color('prev'),borderDash:[6,5],borderWidth:2,pointRadius:0,pointHoverRadius:4,cubicInterpolationMode:'monotone'});
  charts.push(new Chart(canvas,{type:'line',data:{labels:now.map(x=>x.label),datasets:data},
    options:{...common,interaction:{intersect:false,mode:'index'},
      plugins:{legend:{display:false},tooltip:{padding:12,callbacks:{
        title:()=>weekly?'Weekly visitors':'Daily visitors',
        label:ctx=>' '+(ctx.datasetIndex?before:now)[ctx.dataIndex].period+'  '+number(ctx.raw)
      }}},
      scales:{x:{grid:{display:false},border:{display:false},ticks:{maxRotation:0,autoSkip:true,maxTicksLimit:innerWidth<680?4:11,color:color('muted'),padding:10}},
        y:{beginAtZero:true,grid:{color:color('grid')},border:{display:false},ticks:{maxTicksLimit:6,color:color('muted'),callback:number,padding:10}}}}}));
  const compare=$('compare').checked;
  const table=document.createElement('table');
  const header=table.createTHead().insertRow();
  for(const label of compare?['Current','Visitors','Previous','Visitors']:['Current','Visitors']){
    const cell=document.createElement('th');
    cell.textContent=label;
    header.append(cell);
  }
  const body=table.createTBody();
  now.forEach((item,i)=>{
    const row=body.insertRow();
    for(const entry of compare?[item,before[i]]:[item]){
      row.insertCell().textContent=entry.period;
      row.insertCell().textContent=number(entry.count);
    }
  });
  $('table').replaceChildren(table);
}
// Client-side pacing only. Google enforces API permissions and quotas.
let nextRequest=0, pendingRefresh;
async function refresh(){
  clearTimeout(pendingRefresh);
  if(!token)return;
  const delay=nextRequest-Date.now();
  if(delay>0){
    pendingRefresh=setTimeout(refresh,delay);
    return;
  }
  nextRequest=Date.now()+2000;
  request?.abort();
  const controller=request=new AbortController();
  $('dates').textContent='';
  $('status').hidden=false;$('status').textContent='Loading visitor data…';
  $('report').hidden=true;$('dates').textContent='';$('range').disabled=$('export').disabled=true;
  rows=[];render();
  try{
    const days=Number($('range').value);
    if(![7,30,90].includes(days))throw Error('Invalid range');
    const result=await loadData(days,controller.signal);
    if(controller.signal.aborted)return;
    rows=result;
    if(!rows.length){$('status').textContent='No visitor data for this period. Try another date range.';return;}
    if(rows.length!==days*2||rows.some(r=>!Number.isSafeInteger(r.count)||r.count<0))throw Error('Incomplete data');
    $('report').hidden=false;render();$('status').hidden=true;$('export').disabled=false;
  }catch(error){
    if(controller.signal.aborted)return;
    if(error.message==='quota'){nextRequest=Date.now()+60000;$('status').textContent='Google request limit reached. Try again in a minute.';return;}
    if(error.message==='expired')return disconnect('Session expired. Sign in again.');
    rows=[];$('report').hidden=true;
    $('status').innerHTML='Could not display visitor data.<button>Retry</button>';
    $('status').querySelector('button').onclick=refresh;
    if(error.message.startsWith('Check GA4'))$('status').firstChild.textContent=error.message;
  }finally{if(request===controller)$('range').disabled=false;}
}
function theme(dark){
  document.documentElement.classList.toggle('dark',dark);
  $('theme').querySelector('use').setAttribute('href',dark?'#sun':'#moon');
  $('theme').setAttribute('aria-pressed',dark);
}
let saved;
try{saved=localStorage.getItem('pulse-theme')}catch{}
theme(saved?saved==='dark':matchMedia('(prefers-color-scheme:dark)').matches);
$('theme').onclick=()=>{
  const dark=!document.documentElement.classList.contains('dark');
  theme(dark);try{localStorage.setItem('pulse-theme',dark?'dark':'light')}catch{}
  render();
};
$('range').onchange=refresh;$('compare').onchange=render;
for(const id of ['daily','weekly'])$(id).onclick=()=>{
  weekly=id==='weekly';
  $('daily').setAttribute('aria-pressed',!weekly);$('weekly').setAttribute('aria-pressed',weekly);render();
};
// Export raw daily values so averages can be independently checked.
$('export').onclick=()=>{
  const csv=['Date,Visitors,Period',...rows.map(({date,count},i)=>[date.toLocaleDateString('sv-SE'),count,i<rows.length/2?'Previous':'Current'].join(','))].join('\r\n');
  const link=document.createElement('a');
  link.href=URL.createObjectURL(new Blob([csv],{type:'text/csv'}));
  link.download='portfolio-ga4-visitors.csv';link.click();setTimeout(()=>URL.revokeObjectURL(link.href),1000);
};
initGoogle();
