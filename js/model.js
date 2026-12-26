'use strict';
const D=window.DATA, projects=D.projects, names=['One Kattameya','Zahra North Coast','Degla Landmark','Skyline Katamya','Degla Palms','Lake Front 6','Crystal Plaza','Rihana'],short=['Kattameya','Zahra','Landmark','Skyline','Palms','Lake Front','Crystal','Rihana'],
banks=['AAIB','AlexBank','Misr','Caire','CIB','Agricole','EGBANK','HDB','NBE','QNB'],tabs=['Overview','Bank collections','Cash collections','By bank'],globs=['Executive overview','Collection by date','Bank exposure'],
N=x=>x==null?'—':Math.round(x).toLocaleString('en-US'), M=x=>x==null?'—':Math.abs(x)>=1e9?(x/1e9).toFixed(2)+'B':Math.abs(x)>=1e6?(x/1e6).toFixed(2)+'M':Math.abs(x)>=1e3?(x/1e3).toFixed(1)+'K':N(x),P=x=>x==null?'—':(100*x).toFixed(1)+'%',ratio=(a,b)=>b?a/b:null,
sum=(a,key)=>a.reduce((s,r)=>s+(typeof key==='function'?key(r):r[key])||0,0),pad=n=>String(n).padStart(2,'0'),by=(key,asc=false)=>(a,b)=>(asc?1:-1)*((a[key]??-1)-(b[key]??-1)),group=(r,f)=>[...new Set(r.map(f))].sort((a,b)=>a-b).map(k=>[k,r.filter(o=>f(o)===k)]),
defaults=()=>({proj:[],bank:[],inst:[],seg:[],day:[],month:[],start:'2026-07-01',end:'2026-08-12',year:[]}),
selected=(f,k,v)=>!f[k].length||f[k].includes(v),
mk=(id,name,label,paid,due,n,rec=0)=>({id,name,label,paid,due,n,rec,total:paid+due,rate:ratio(paid,paid+due),yield:ratio(rec,n),open:n-rec}),
total=r=>mk(-1,'Total','Total',sum(r,'paid'),sum(r,'due'),sum(r,'n'),sum(r,'rec')),
amt=(r,id,label,full)=>mk(id,label,full||label,sum(r,'collected_amount'),sum(r,'outstanding_balance'),sum(r,x=>x.customer_rows??x.sold_rows??x.rows)),
keyDate=k=>'2026-'+pad(Math.floor(k/100))+'-'+pad(k%100),monthLabel=s=>['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][+s.slice(-2)-1]+' ’'+s.slice(2,4);
function portfolioRows(F){
 return projects.filter(p=>selected(F,'proj',p.project_id)).map(p=>{
 const test=x=>x.project_id===p.project_id&&selected(F,'seg',x.segment),r=D.installments.filter(test),id=p.project_id;
 return mk(id,short[id],names[id],sum(r,'collected_amount'),sum(r,'outstanding_amount'),sum(D.segments.filter(test),'rows'))
 }).filter(r=>r.n>0)
}
// Installments are aggregated by project, channel and payment number.
function paymentRows(records) {
 return group(records,r=>r.installment).map(([id,rows])=>
  mk(id,'P'+id,'Installment '+id,sum(rows,'collected_amount'),sum(rows,'outstanding_amount'),
     sum(rows,'issued_invoices'),sum(rows,'collected_invoices')));
}
const pct2=x=>(100*(x??0)).toFixed(2)+'%';
const invoiceCols=[
 ['Issued invoices','n',N],['Collected invoices','rec',N],['Outstanding invoices','open',N],
 ['Collection rate by count','yield',pct2],['Outstanding % by count','openRate',pct2],
 ['Total invoice amount (EGP)','total',N],['Collected amount (EGP)','paid',N],
 ['Outstanding amount (EGP)','due',N],['Amount collected %','rate',pct2]
];
const invoiceMetrics=r=>({...r,yield:r.yield??0,rate:r.rate??0,openRate:ratio(r.open,r.n)??0});
function sevenPayments(records){
 const active=new Map(paymentRows(records).map(r=>[r.id,r]));
 return Array.from({length:7},(_,i)=>{
  const id=i+1;
  return invoiceMetrics(active.get(id)||mk(id,'P'+id,'Installment '+id,0,0,0,0))
 });
}
function model(page,F=defaults(),choice={}){
 const pi=page<4?-1:Math.floor((page-4)/4),tab=pi<0?-1:(page-4)%4,project=projects[pi],picks=projects.filter(p=>selected(F,'proj',p.project_id)),B=D.bank_wise.filter(x=>(pi===-1?selected(F,'proj',x.project_id):x.project_id===pi)&&selected(F,'bank',x.bank_id)),st={page,pi,tab,title:pi<0?globs[page-1]:names[pi],section:pi<0?'Portfolio':tabs[tab],project,filters:[],panels:[],choice};
 const K=(label,value,caption,fmt=M)=>({label,value,caption,fmt}),chart=(kind,title,rows,key,dim,opts={})=>st.panels.push({kind,title,rows,key,dim,...opts}),donut=(title,arr,caption,display,dim)=>chart('donut',title,arr,'v',dim,{caption,display}),
 table=(title,rows,dim,cols)=>chart('table',title,rows,'',dim,{cols}),
 mixRing=(title,rs,dim,k='total')=>{
 const all=rs.slice().sort(by(k)),ttl=sum(all,k),top=all.slice(0,all.length>4?3:4).map(r=>({id:r.id,name:r.name,label:r.label,v:r[k]}));
 if(all.length>4)top.push({id:all.slice(3).map(r=>r.id).join(','),name:'Other ('+(all.length-3)+')',label:all.slice(3).map(r=>r.name).join(' · '),v:sum(all.slice(3),k)});
 donut(title,top,'Largest share',P(ratio(top[0]?.v,ttl)),dim)
 },rateK=t=>K('Collection rate',t.rate,'Collected ÷ billed',P),paidK=t=>K('Collected',t.paid,'EGP received'),dueK=t=>K('Outstanding',t.due,'EGP still open'),
 matrix=[['Collected','paid',M],['Open','due',M],['Rate','rate',P]],amounts=[['Billed','total',M],...matrix],
 highlight=(rs,n)=>{const a=rs.slice().sort(by('due'))[0];return !a?'No records match these filters.':rs.length===1&&a.due?a.label+'   /   '+M(a.due)+' EGP open on '+M(a.total)+' billed.  '+P(a.rate)+' collected.':a.due===0?'All billed amounts in this selection have been collected.':a.label+' represents '+P(a.due/sum(rs,'due'))+' of '+n+' outstanding balance ('+M(a.due)+' EGP).'},
 prRows=(p)=>mk(p.project_id,short[p.project_id],names[p.project_id],p.collected,p.outstanding,p.sold_rows);
 if(page===1){
 let r=portfolioRows(F),t=total(r),active=D.installments.filter(x=>selected(F,'proj',x.project_id)&&selected(F,'seg',x.segment));
 st.filters=['proj','seg'];st.kpis=[paidK(t),dueK(t),rateK(t),K('Sales records',t.n,F.seg.length===1?(F.seg[0]==='B'?'Bank':'Cash')+' sales':N(sum(picks,'adopted_units'))+' adopted units',N)];
 chart('cols',choice.left?'Sales records by project':'Collections by project',r,choice.left?'n':'paid','proj',{toggle:['EGP','Rows'],keyName:'left'});
 donut('Outstanding by channel',group(active,x=>x.segment).map(([id,a])=>({id,name:id==='B'?'Bank':'Cash',v:sum(a,'outstanding_amount')})),'Total open',M(t.due),'seg');
 chart('bars',choice.low?'Collection rate by project':'Outstanding by project',r.slice().sort(by(choice.low?'rate':'due')),choice.low?'rate':'due','proj',{toggle:['EGP','Rate'],keyName:'low'});
 table('Project performance',r.slice().sort(by('paid')),'proj',amounts);
 st.note=highlight(r,'the portfolio’s');st.sub='Amounts in EGP   /   '+r.length+' of 8 projects   /   '+M(t.total)+' billed';
 }else if(page===2){
 if(choice.monthly){
 st.title='Monthly collections';st.section='Monthly series';st.filters=['year'];
 let rs=D.monthly.filter(x=>selected(F,'month',x.month)&&selected(F,'year',x.month.slice(0,4))).map(x=>amt([x],x.month,monthLabel(x.month),x.month)),t=total(rs),yrs=group(rs,x=>x.id.slice(0,4)).map(([k,r])=>({...total(r),name:k,label:k,id:k}));
 st.kpis=[paidK(t),dueK(t),rateK(t),K('Reported months',rs.length,'Gaps are excluded',N)];
 chart('cols','Collected by reported month',rs,'paid','month',{dense:true});
 mixRing('Billing by year',yrs,'year');
 chart('bars','Open balance by year',yrs,'due','year');
 table('Yearly performance',yrs,'year',[['Rows','n',N],...matrix]);st.note='Monthly totals cover all projects. Only reported months are shown. No values were interpolated.';st.sub='Portfolio totals   /   Jul 2021 – Aug 2026   /   EGP';
 }else{
 const src=D.collection_by_date.filter(x=>selected(F,'proj',x.project_id)),cur=src.filter(x=>selected(F,'day',x.date_key)&&x.date_key&&keyDate(x.date_key)>=F.start&&keyDate(x.date_key)<=F.end),old=src.filter(x=>!x.date_key||keyDate(x.date_key)<(F.day.length?keyDate(Math.min(...F.day)):F.start)),
 rs=picks.map(p=>{let i=p.project_id,r=amt(cur.filter(x=>x.project_id===i),i,short[i],names[i]),o=amt(old.filter(x=>x.project_id===i),i,short[i]);return {...r,before:o.paid,oldDue:o.due}}),t=total(rs),o=amt(old),
 days=group(cur,x=>x.date_key).map(([i,r])=>amt(r,i,pad(i%100)+'/'+pad(Math.floor(i/100)),keyDate(i)));
 st.filters=['proj','date'];st.kpis=[K('Collected in period',t.paid,N(t.n)+' sales records'),K('Open in period',t.due,'EGP by date key'),K('Earlier collected',o.paid,'Includes opening group'),K('Earlier open',o.due,'Includes opening group')];
 chart('cols',choice.left?'Outstanding by day':'Collected by day',days,choice.left?'due':'paid','day',{dense:true,toggle:['Paid','Open'],keyName:'left'});
 mixRing('Period billing by project',rs,'proj');
 chart('bars','New outstanding by project',rs.slice().sort(by('due')),'due','proj');table('Earlier vs. selected period',rs,'proj',[['Prior paid','before',M],['Prior open','oldDue',M],['New paid','paid',M],['New open','due',M]]);
 st.sub=F.day.length?F.day.length+' selected day'+(F.day.length===1?'':'s')+'    /    EGP':F.start+'   —   '+F.end+'    /    Inclusive   /   EGP';st.note='Key 0 is included in the earlier group. '+(cur.length?highlight(rs,'the period’s'):'No dated rows in this selection.');
 }
 }else if(page===3){
 st.filters=['proj','bank'];const rs=group(B,x=>x.bank_id).map(([id,r])=>amt(r,id,banks[id],D.banks[id].bank_en)),t=total(rs),all=rs.slice().sort(by('due'));
 st.kpis=[paidK(t),dueK(t),rateK(t),K('Bank sales records',t.n,rs.length+' active banks',N)];
 chart('cols',choice.left?'Bank sales records':'Collections by bank',rs.slice().sort(by('paid')),choice.left?'n':'paid','bank',{toggle:['EGP','Rows'],keyName:'left'});
 mixRing('Outstanding concentration',rs,'bank','due');
 chart('bars',choice.low?'Bank collection rates':'Open balance by bank',all,choice.low?'rate':'due','bank',{toggle:['EGP','Rate'],keyName:'low'});table('Bank performance',rs.slice().sort(by('paid')),'bank',[['Rows','n',N],...matrix]);
 st.note=highlight(rs,'bank');st.sub='Bank-financed sales   /   '+M(t.total)+' billed   /   EGP';
 }else if(tab===3){
  // No installment dimension exists at individual bank grain.
  const rs=group(B.filter(v=>v.bank_id!=null&&D.banks[v.bank_id]?.bank_en&&v.customer_rows>0),x=>x.bank_id)
   .map(([id,g])=>({...amt(g,id,banks[id],D.banks[id].bank_en),sold:sum(g,'unit_price'),total:sum(g,'invoiced_amount')}));
  const t={...total(rs),sold:sum(rs,'sold'),total:sum(rs,'total')};
  st.filters=rs.length?['bank']:[];
  st.kpis=[paidK(t),dueK(t),rateK(t),K('Bank sales records',t.n,rs.length+(rs.length===1?' active bank':' active banks'),N)];
  st.sub='EGP '+M(t.sold)+' sold value   /   '+M(t.total)+' billed   /   '+N(project.adopted_units)+' adopted units';
  st.note=highlight(rs,'bank');
  st.exportData={rows:rs.slice().sort(by('id',true)),summary:t,scope:'Bank-financed sales',group:'Bank name',
   cols:[['Customer rows','n',N],['Unit price (EGP)','sold',N],['Invoiced amount (EGP)','total',N],['Amount collected (EGP)','paid',N],['Outstanding balance (EGP)','due',N],['Amount collected %','rate',pct2]]};
  st.layout=[[28,279,810,483],[852,279,560,228],[852,521,560,241]];
  const rank=choice.lender||'total';
  chart('lenders','Bank comparison',rs.slice().sort(by(rank)),rank,'bank');
  mixRing('Share of outstanding balance',rs,'bank','due');
  if(rs.length)st.panels[1].caption=st.panels[1].rows[0].name+' share';
  chart('bankFocus',rs.length===1?rs[0].label:F.bank.length?'Selected banks':'All banks',rs,'total',null,{summary:t});
 }else{
  const channel=tab===1?'B':tab===2?'C':F.seg.length===1?F.seg[0]:null;
  const matches=x=>x.project_id===pi&&(!channel||x.segment===channel);
  const records=D.installments.filter(matches),active=records.filter(r=>selected(F,'inst',r.installment));
  const seg=D.segments.filter(matches),countSales=sum(seg,'rows'),poc=channel?(seg[0]?.completion??0):project.completion;
  const channels=D.segments.filter(x=>x.project_id===pi&&x.rows>0).map(x=>x.segment);
  const scope=channel==='B'?'Bank only':channel==='C'||!channels.includes('B')?'Cash only':'Bank + Cash';
  const context=sevenPayments(records),rows=context.filter(r=>selected(F,'inst',r.id)),rs=rows.filter(r=>r.n);
  const t=invoiceMetrics(total(rows));
  st.filters=tab===0?['seg','inst']:['inst'];
  st.kpis=[paidK(t),dueK(t),K('Collection rate · EGP',t.rate,'Collected ÷ billed',P),K('Paid invoices',t.rec,N(t.n)+' issued · '+pct2(t.yield),N)];
  st.sub='EGP '+M(t.total)+' billed   /   '+N(t.open)+' open '+(t.open===1?'invoice':'invoices')+'   /   '+N(countSales)+(channel?' of '+N(project.sold_rows):'')+' sales records'+'   /   '+N(project.adopted_units)+' adopted units   /   '+(channel?'Segment':'Project')+' completion '+pct2(poc);
  st.note=rs.length?highlight(rs,'the '+(channel==='B'?'bank':channel==='C'?'cash':'project’s')):'No invoices were issued for the selected installments.';
  // The same measures drive the Overview matrix, tooltips and exports for each channel.
  st.exportData={scope,rows,summary:t,group:'Installment',cols:invoiceCols,info:[
   ['Sales records in segment',countSales],['Project sold rows',project.sold_rows],['Adopted units',project.adopted_units],['Completion for segment',pct2(poc)]]};
  if(tab===0){
   const count=!!choice.left;
   chart('cols',count?'Paid vs. issued invoices':'Collected vs. billed',rs,count?'rec':'paid','inst',{ref:count?'n':'total',toggle:['EGP','Count'],keyName:'left',on:count});
   const mix=group(active,r=>r.segment).map(([k,r])=>({name:k==='C'?'Cash':'Bank',v:sum(r,'outstanding_amount'),id:k}));
   donut('Outstanding by channel',mix,'Total open',M(t.due),'seg');
   st.channels=channels;
   chart('schedule','Installments · '+scope,rows,'','inst',{...st.exportData,context});
  }else if(tab===1){
   st.layout=[[28,279,810,483],[852,279,560,208],[852,501,560,261]];
   chart('funded','Bank installments',rs,choice.funded?'total':'n','inst',{toggle:['Count','EGP'],keyName:'funded'});
   chart('status','Invoice status',rs,'yield',null,{summary:t});
   chart('rank','Outstanding by installment',rs.slice().sort(by(choice.rank?'open':'due')),choice.rank?'open':'due','inst',{toggle:['EGP','Count'],keyName:'rank'});
  }else{
   st.layout=[[28,279,810,285],[852,279,560,285],[28,578,1384,184]];
   chart('trajectory','Cash collections',rs,'paid','inst',{toggle:rs.length>1?['Cumulative','By payment']:null,keyName:'single'});
   chart('tiles',t.due?'Share of outstanding cash':'Share of cash collected',rs.slice().sort(by(t.due?'due':'paid')),t.due?'due':'paid','inst');
   chart('progress',choice.unpaid?'Open invoices by installment':'Paid invoices by installment',context,choice.unpaid?'open':'rec','inst',{toggle:['Paid','Open'],keyName:'unpaid'});
  }
 }
 if(pi>=0&&(tab===1||tab===3)&&!D.segments.some(r=>r.project_id===pi&&r.segment==='B'&&r.rows>0)){
  st.special=true;st.filters=[];
  st.sub=st.section+'   /   Cash-only project   /   '+N(project.adopted_units)+' adopted units   /   '+N(project.sold_rows)+' sales records';
  st.note='All '+N(project.sold_rows)+' sales records use cash. Open the cash report to review installment performance.';
  st.kpis=[K('Bank sales records',0,'Cash only',N),K('Bank billing',0,'EGP invoiced'),K('Bank collections',0,'EGP received'),K('Bank outstanding',0,'EGP still open')];
  st.layout=[[28,279,1384,483]];
  st.panels=[{kind:'emptyBank',title:tab===1?'No bank-financed installments':'No banks to compare',rows:[]}];
 }
 return st
}
