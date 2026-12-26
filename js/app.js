'use strict';
const $=q=>document.querySelector(q),all=q=>[...document.querySelectorAll(q)],film=$('video'),screenEl=$('#screen');
let multi=false,source={},page=-1,current=0,light=false,F=defaults(),choice={},draft,m,scale=1,swipe=null,swiped=-500;
function fit(){scale=Math.min(innerWidth/1440,innerHeight/810);screenEl.style.transform='scale('+scale+') translate(-50%,-50%)'}
function gallery(){
 $('#landing').innerHTML='<div class="back"></div><div class="shade"></div><header><button class="identity" aria-label="Intro" data-act="go:-1"><svg width="195" height="47">'+wordmark(0,1)+'</svg></button><div class="sp"></div><button class="quiet" data-act="go:-1">Replay film</button><button class="quiet" data-act="go:2">By date</button><button class="quiet" data-act="go:3">Banks</button><button class="glass" data-act="full">Full screen</button><button class="primary" data-act="go:1">Global dashboard &nbsp; ↗</button></header><div class="headline"><div class="eyebrow">Al Murshidi &nbsp; / &nbsp; Real estate collections</div><h1>Explore the <em>portfolio</em></h1></div><div class="deck">'+projects.map((p,i)=>'<button class="tile" data-act="project:'+i+'"><img alt="" src="assets/p'+i+'.jpg"><span class="num">'+pad(i+1)+' &nbsp; / &nbsp; 08</span><span class="txt"><b>'+names[i]+'</b><small>EGP '+M(p.collected)+' collected</small><span class="comp">'+P(p.completion)+' reported completion</span><span class="launch">Open project <span>↗</span></span></span></button>').join('')+'</div><div class="galleryFoot"><div class="summary"><div><b>08</b><span>Projects</span></div><div><b>35</b><span>Report pages</span></div><div><b>'+M(sum(projects,"collected"))+'</b><span>EGP collected</span></div></div><div class="carousel"><button class="arrow" aria-label="Previous" data-act="step:-1">←</button><div class="dots">'+projects.map((p,i)=>'<button data-act="focus:'+i+'" aria-label="'+names[i]+'"><i></i></button>').join('')+'</div><button class="arrow" aria-label="Next" data-act="step:1">→</button></div><div class="help">Use ← → to browse &nbsp; · &nbsp; Enter to open<br>Illustrative architecture &nbsp; / &nbsp; EGP</div></div>';
 focusProject(current)
}
function focusProject(i){
 current=(i+8)%8;
 $('.back').style.backgroundImage='url("assets/p'+current+'.jpg")';
 all('.tile').forEach((el,k)=>{
 let n=(k-current+12)%8-4,j=Math.abs(n),dir=Math.sign(n);
 el.className='tile '+(!n?'front':n<0?'left':'right');
 el.style.transform='translateX('+(dir*[0,251,450,535,568][j])+'px) translateZ('+[0,-102,-210,-370,-420][j]+'px) rotateY('+(-dir*[0,24,32,36,36][j])+'deg)';
 el.style.zIndex=10-j;el.style.opacity=j>2?0:1;el.style.pointerEvents=j>2?'none':'auto';el.tabIndex=j>2?-1:0;
 all('.dots button')[k].className=j?'':'on'
 })
}
function fCount(){return Object.values(F).reduce((n,r)=>n+(Array.isArray(r)?r.length:0),0)+(F.start!==defaults().start||F.end!==defaults().end?1:0)}
function draw(animate=false){
 m=model(page,F,choice);
 m.selection=F;m.multi=multi;
 m.preview=m.panels.map((panel,j)=>{
 const k=panel.dim;
 if(!k||!F[k].length||source[k]!==j)return panel;
 return model(page,{...F,[k]:[]},m.choice).panels[j]
 });
 if(m.pi>=0)current=m.pi;else if(F.proj.length===1)current=F.proj[0];
 $('#report').className=animate?'in':'adjust';
 $('#report').innerHTML=scene(m,light,false,current,fCount()).art;
 $('#tip').hidden=true;
 document.body.classList.toggle('light',light)
}
function go(i,hist=true){
 if(i<-1||i>35)i=0;
 page=i;multi=false;choice={};source={};F=defaults();$('#overlay').hidden=true;$('#tip').hidden=true;
 document.body.classList.remove('light');$('#film').hidden=i!==-1;$('#landing').hidden=i!==0;$('#report').hidden=i<1;
 if(i!==-1)film.pause();
 if(i===-1){$('#film .elapsed').style.transform='scaleX(0)';film.currentTime=0;film.play().catch(()=>$('#play').textContent='Play')}
 else if(!i)gallery();else draw(true);
 if(document.activeElement?.blur)document.activeElement.blur();const hash=i<0?'intro':!i?'portfolio':String(i);
 if(hist&&location.hash!=='#'+hash)try{history.pushState(null,'','#'+hash)}catch(e){location.hash=hash}
 document.title='Collectiq · '+(i<0?'Film':!i?'Portfolio':m.title+' / '+m.section)
}
const sets={proj:['Projects',names.map((n,i)=>[i,n])],seg:['Channel',[['B','Bank'],['C','Cash']]],inst:['Installment',Array.from({length:7},(_,i)=>[i+1,'P'+(i+1)])],bank:['Banks',D.banks.map(r=>[r.bank_id,r.bank_en])],year:['Year',[...new Set(D.monthly.map(x=>x.month.slice(0,4)))].map(x=>[x,x])]};
function showFilters(){
 if(m.special){
  const o=$('#overlay');o.hidden=false;
  o.innerHTML='<div class="drawer" role="dialog" aria-label="Bank filters"><h2>Bank filters<button data-act="close" aria-label="Close">×</button></h2><p>There are no banks or financed installments to filter for this project.</p><button data-act="go:10" class="primary">Open cash report</button></div>';
  return
 }
 const o=$('#overlay');o.hidden=false;
 o.innerHTML='<div class="drawer" role="dialog" aria-label="Filters"><h2>Filters <button data-act="close" aria-label="Close">×</button></h2><p>Leave a group empty to include all values.</p>'+m.filters.map(key=>{
 if(key==='date')return '<h3>Inclusive period</h3><div class="choices">'+['start','end'].map(k=>'<input type="date" min="2026-07-01" max="2026-08-12" id="'+k+'" value="'+draft[k]+'" aria-label="'+k+'">').join('')+'</div><p class="error"></p>';
 let [title,items]=sets[key];
 if(key==='seg'&&m.pi>=0)items=items.filter(([k])=>D.installments.some(x=>x.project_id===m.pi&&x.segment===k));
 if(key==='inst')items=items.filter(([i])=>D.installments.some(x=>x.project_id===m.pi&&x.installment===i&&(m.special||m.tab===0||x.segment===(m.tab===1?'B':'C'))));
 if(key==='bank'&&m.pi>=0)items=items.filter(([i])=>D.bank_wise.some(x=>x.project_id===m.pi&&x.bank_id===i));
 return '<h3>'+title+'</h3><div class="choices">'+items.map(([v,label])=>'<button data-act="chip:'+key+':'+v+'" class="chips '+(draft[key].includes(v)?'on':'')+'">'+label+'</button>').join('')+'</div>'
 }).join('')+'<footer><button class="glass" data-act="clearDraft">Reset</button><button class="primary" data-act="apply">Apply filters</button></footer></div>'
}
function showEmpty(){let o=$('#overlay');o.hidden=false;o.innerHTML='<div class="drawer"><h2>No records<button data-act="close">×</button></h2><p>Choose another channel or project.</p><button data-act="reset" class="primary">Clear filters</button></div>'}
function brief(){
 let a=portfolioRows(F).map(r=>({project_id:r.id,collected:r.paid,outstanding:r.due,rate:r.rate}));
 if(!a.length){showEmpty();return}
 let 
 high=a.slice().sort(by('outstanding'))[0],low=a.slice().sort(by('rate',true))[0],
 deep=a.map(p=>{let best=group(D.installments.filter(x=>x.project_id===p.project_id&&selected(F,'seg',x.segment)),x=>x.installment).map(([k,r])=>({id:p.project_id,k,v:sum(r,'outstanding_amount'),f:ratio(sum(r,'outstanding_amount'),p.outstanding)})).sort(by('v'))[0];return best}).sort(by('v'))[0],
 insights=[['Largest balance',names[high.project_id],M(high.outstanding)+' EGP open, or '+P(ratio(high.outstanding,sum(a,'outstanding')))+' of the selected balance.',high.project_id],['Lowest collection rate',names[low.project_id],P(low.rate)+' collected against '+M(low.collected+low.outstanding)+' EGP billed.',low.project_id],['Largest open installment',names[deep.id]+' · No. '+deep.k,(deep.f==null?'No outstanding balance.':P(deep.f))+' of the project balance sits in one installment ('+M(deep.v)+' EGP).',deep.id,deep.k]];
 let o=$('#overlay');o.hidden=false;
 o.innerHTML='<div class="drawer insights" role="dialog" aria-label="Collection priorities"><h2>Review priorities<button data-act="close" aria-label="Close">×</button></h2><p>'+a.length+' selected project'+(a.length===1?'':'s')+' · Amounts in EGP</p>'+insights.map(([key,title,detail,id,k])=>'<button class="take" data-act="deep:'+(4+4*id)+(k?':'+k:'')+'"><h3>'+key+'</h3><b>'+title+' ↗</b><p>'+detail+'</p></button>').join('')+'<p>Open balances may include amounts that are not due yet. Check due dates before prioritizing follow-up.</p></div>'
}
function download(){
 let rows=[[m.title,m.section,m.sub],...Object.keys(F).filter(key=>Array.isArray(F[key])&&F[key].length).map(key=>['Selection',key,F[key].map(k=>key==='proj'?names[k]:key==='bank'?banks[k]:key==='seg'?k==='C'?'Cash':'Bank':key==='day'?keyDate(k):k).join(' | ')]),...m.kpis.map(q=>[q.label,m.exportData&&q.fmt===P?pct2(q.value):q.value,q.caption]),[]];
 // Preserve the project's full KPI definitions even when a chart shows a subset of them.
 if(m.exportData){
  const a=m.exportData;
  const cells=r=>a.cols.map(([,key,fmt])=>fmt===pct2?pct2(r[key]):r[key]);
  rows.push([a.scope],...(a.info||[]),[a.group,...a.cols.map(c=>c[0])],
    ...a.rows.map(r=>[m.tab===3?r.label:r.name,...cells(r)]),
    [F.inst.length||F.bank.length?'Selected total':'Total',...cells(a.summary)]);
 }else for(let a of m.panels){
 rows.push([a.title]);if(a.kind==='donut'){rows.push(['Category','Value'],...a.rows.map(r=>[r.name,r.v]))}
 else if(a.kind==='table'){rows.push(['Group',...a.cols.map(c=>c[0])],...a.rows.map(r=>[r.label,...a.cols.map(c=>r[c[1]])]))}
 else {rows.push(['Group',a.key,...(a.ref?[a.ref]:[])],...a.rows.map(r=>[r.label,r[a.key],...(a.ref?[r[a.ref]]:[])]))}
 rows.push([])
 }
 let csv=rows.map(r=>r.map(v=>'"'+String(v??'').replace(/"/g,'""')+'"').join(',')).join('\r\n'),a=document.createElement('a');
 a.href=URL.createObjectURL(new Blob(['\ufeff',csv],{type:'text/csv;charset=utf-8'}));a.download='Collectiq-'+pad(page)+'.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)
}
function act(a,e){
 const [k,s,v,index]=a.split(':'),convert=x=>['seg','year','month'].includes(s)?x:+x;
 if(k==='go')go(+s);
 if(k==='open'){const seg=F.seg;go(+s);if(seg.length){F.seg=seg;source.seg=1;draw()}}if(k==='brief')brief();if(k==='deep'){let seg=F.seg;go(+s);F.seg=seg;source.seg=1;if(v)act('pick:inst:'+v+':0',{});else draw()}
 if(k==='play')film.paused?film.play():film.pause();
 if(k==='sound'){film.muted=!film.muted;$('#sound').textContent=film.muted?'Sound off':'Sound on'}
 if(k==='step')focusProject(current+(+s));
 if(k==='project')+s===current?go(4+current*4):focusProject(+s);
 if(k==='focus')focusProject(+s);
 if(k==='theme'){light=!light;draw()}
 if(k==='full')(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()).catch(()=>{});
 if(k==='toggle'){const panel=m.panels.find(q=>q.keyName===s);choice[s]=!(panel?.on??choice[s]);if(s==='monthly'){F=defaults();source={}}draw()}
 if(k==='mode'){choice[s]=v==='1';draw()}
 if(k==='sortBank'){choice.lender=s;draw()}
 if(k==='channel'){
  F.seg=s==='all'?[]:[s];
  if(F.seg.length)source.seg=1;else delete source.seg;
  if(F.inst.length){
   F.inst=F.inst.filter(p=>D.installments.some(r=>r.project_id===m.pi&&r.installment===p&&selected(F,'seg',r.segment)));
   if(!F.inst.length)delete source.inst
  }
  draw()
 }
 if(k==='csv')download();
 if(k==='filters'){draft=JSON.parse(JSON.stringify(F));showFilters()}
 if(k==='clearDraft'){draft=defaults();showFilters()}
 if(k==='close')$('#overlay').hidden=true;
 if(k==='apply'){
 if($('#start')){draft.start=$('#start').value;draft.end=$('#end').value;if(!draft.start||!draft.end||draft.start>draft.end||draft.start<'2026-07-01'||draft.end>'2026-08-12'){$('.error').textContent='Choose a valid range from 1 Jul to 12 Aug 2026.';return}}
 if(draft.start!==F.start||draft.end!==F.end)draft.day=[];
 if(draft.year.length)draft.month=draft.month.filter(x=>draft.year.includes(x.slice(0,4)));
 for(let key of Object.keys(source))if(!draft[key].length)delete source[key];
 F=draft;$('#overlay').hidden=true;draw()
 }
 if(k==='multi'){multi=!multi;draw()}
 if(k==='reset'){multi=false;F=defaults();source={};$('#overlay').hidden=true;draw()}
 if(k==='drop'){if(s==='date'){F.start=defaults().start;F.end=defaults().end}else{F[s]=[];delete source[s]}draw()}
 if(k==='pick'||k==='chip'){
 let state=k==='pick'?F:draft,sel=state[s],ids=v.split(',').map(convert),has=ids.every(i=>sel.includes(i));
 state[s]=k==='pick'&&!(multi||e.ctrlKey||e.shiftKey||e.metaKey)?(sel.length===ids.length&&has?[]:ids):has?sel.filter(i=>!ids.includes(i)):[...new Set([...sel,...ids])];
 if(k==='pick'){
 if(state[s].length)source[s]=index==null?m.panels.findIndex(q=>q.dim===s):+index;else delete source[s];
 draw()
 }else e.target.classList.toggle('on',!has)
  }
}
document.addEventListener('click',e=>{if(performance.now()-swiped<250)return;const g=e.target.closest('[data-act]');if(g)act(g.dataset.act,e);else if(e.target===$('#overlay'))$('#overlay').hidden=true;else if(page>0&&e.target.closest('#report')&&!e.target.closest('[data-tip]')&&fCount())act('reset',e)});
document.addEventListener('pointerdown',e=>{if(page===0&&e.target.closest('.deck'))swipe=e.clientX});
document.addEventListener('pointerup',e=>{if(page===0&&swipe!=null&&Math.abs(e.clientX-swipe)>35){focusProject(current+(e.clientX<swipe?1:-1));swiped=performance.now()}swipe=null});
document.addEventListener('pointermove',e=>{let r=e.target.closest('[data-tip]'),t=$('#tip');if(!r){t.hidden=true;return}
 t.hidden=false;t.textContent=r.dataset.tip;let b=screenEl.getBoundingClientRect();t.style.left=Math.min(1429-t.offsetWidth,(e.clientX-b.x)/scale+13)+'px';t.style.top=Math.max(8,(e.clientY-b.y)/scale-t.offsetHeight-9)+'px'});
document.addEventListener('keydown',e=>{
 let k=e.key;
 if(!$('#overlay').hidden){if(k==='Escape')$('#overlay').hidden=true;return}
 if(k==='Enter'||k===' '){if(e.target.closest('button'))return;let g=e.target.closest('[data-act]');if(g){e.preventDefault();const id=g.dataset.act;act(id,e);let after=all('#report [data-act]').find(node=>node.dataset?.act===id);if(after)after.focus({preventScroll:true});return}if(page===0)go(4+current*4);else if(page===-1)go(0)}
 if(k==='Escape'){if(page>0&&(multi||fCount()))act('reset',e);else go(0)}
 if(k.toLowerCase()==='f')act('full',e);
 if(k==='ArrowLeft'||k==='ArrowRight'){let n=k==='ArrowLeft'?-1:1;if(page===0)focusProject(current+n);else go(page+n)}
});
let curtain=0;
function showCinemaControls(){
 clearTimeout(curtain);
 $('#film').classList.remove('quiet-film');
 if(page===-1&&!film.paused)curtain=setTimeout(()=>{if(page===-1&&!film.paused)$('#film').classList.toggle('quiet-film',true)},2500);
}
$('#film').onpointermove=showCinemaControls;
$('#film').onpointerdown=showCinemaControls;
$('#film').onfocusin=showCinemaControls;
film.onplay=()=>{$('#play').textContent='Pause';showCinemaControls()};
film.onpause=()=>{$('#play').textContent='Play';showCinemaControls()};
film.ontimeupdate=()=>{if(page===-1&&film.duration)$('#film .elapsed').style.transform='scaleX('+Math.min(1,film.currentTime/film.duration)+')'};
film.onended=()=>{if(page===-1)go(0)};
film.onerror=()=>{if(page===-1)showCinemaControls()};
function route(){let h=location.hash.slice(1);go(h==='portfolio'?0:/^\d+$/.test(h)?+h:-1,false)}
addEventListener('hashchange',route);addEventListener('resize',fit);fit();route();

