'use strict';
const esc=s=>String(s??'').replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;').replace(/>/g,'&gt;'),
R=(x,y,w,h,r,c,b='none',alpha=1)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+c+'" stroke="'+b+'" opacity="'+alpha+'"/>',
T=(x,y,s,f,c,b=500,a='start',font='Jakarta, Segoe UI, sans-serif')=>'<text x="'+x+'" y="'+y+'" fill="'+c+'" font-size="'+f+'" font-weight="'+b+'" font-family="'+font+'" text-anchor="'+a+'">'+esc(s)+'</text>',
L=(x,y,u,v,c,w=1)=>'<line x1="'+x+'" y1="'+y+'" x2="'+u+'" y2="'+v+'" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round"/>',
O=(x,y,r,c,b='none',w=1)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'" stroke="'+b+'" stroke-width="'+w+'"/>',
I=(x,y,w,h,url,r=0)=>{let id='i'+Math.floor(x*10000+y);return '<clipPath id="'+id+'">'+R(x,y,w,h,r,'#ffffff')+'</clipPath><image x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" href="assets/'+url+'.jpg" preserveAspectRatio="xMidYMid slice" clip-path="url(#'+id+')"/>'},
svg=(s)=>'<svg xmlns="http://www.w3.org/2000/svg" width="1440" height="810" viewBox="0 0 1440 810">'+s+'</svg>',
G=(act,label,content,more='')=>act?'<g role="button" tabindex="0" data-act="'+act+'" aria-label="'+esc(label)+'" '+more+'>'+content+'</g>':content,
logo=(x,y,h,c)=>{let s='',k=h/40;for(let [a,b,d,e] of [[0,38,0,24],[0,24,8,18],[8,18,8,38],[13,38,13,11],[13,11,24,2],[24,2,24,38],[18.5,12,18.5,38],[29,38,29,12],[29,12,38,19],[38,19,38,38],[33.5,20,33.5,38],[0,38,4,38]])s+=L(x+a*k,y+b*k,x+d*k,y+e*k,c,1.8*k);return s},
wordmark=(x,y)=>logo(x,y,37,'#ebcc94')+T(x+49,y+21,'C O L L E C T I Q',15,'#fff9ed',700)+T(x+50,y+36,'A L   M U R S H I D I',9,'#afbfd1',600),
icon=(key,x,y,c,k=1)=>{
 const paths={arrow:[[4,3,11,10],[11,10,4,17]],back:[[13,3,6,10],[6,10,13,17]],bank:[[1,7,10,2],[10,2,19,7],[2,8,18,8],[5,10,5,16],[10,10,10,16],[15,10,15,16],[1,18,19,18]],chart:[[2,18,2,8],[8,18,8,3],[14,18,14,11],[20,18,20,6]],trend:[[1,16,8,8],[8,8,12,12],[12,12,19,4],[12,4,19,4],[19,4,19,11]],file:[[3,3,17,3],[3,3,3,18],[17,3,17,18],[3,18,17,18],[6,8,14,8],[6,12,11,12]],filter:[[2,4,18,4],[5,10,15,10],[8,16,12,16]],export:[[10,1,10,13],[5,8,10,13],[10,13,15,8],[2,14,2,18],[18,14,18,18],[2,18,18,18]],home:[[1,9,10,1],[10,1,19,9],[3,9,3,18],[17,9,17,18],[3,18,17,18],[9,18,9,12],[9,12,12,12],[12,12,12,18]],full:[[2,7,2,2],[2,2,7,2],[13,2,18,2],[18,2,18,7],[2,13,2,18],[2,18,7,18],[13,18,18,18],[18,18,18,13]]};
 if(key==='grid')return [[1,1],[12,1],[1,12],[12,12]].map(([i,j])=>R(x+i*k,y+j*k,7*k,7*k,1,c)).join('');
 if(key==='rate')return O(x+4*k,y+5*k,3*k,'none',c,1.5)+O(x+16*k,y+15*k,3*k,'none',c,1.5)+L(x+3*k,y+18*k,x+17*k,y+2*k,c,1.7);
 if(key==='theme')return O(x+10*k,y+10*k,5*k,'none',c,1.7)+Array.from({length:8},(_,i)=>{let a=i*Math.PI/4;return L(x+(10+8*Math.cos(a))*k,y+(10+8*Math.sin(a))*k,x+(10+10*Math.cos(a))*k,y+(10+10*Math.sin(a))*k,c,1.7)}).join('');
 return (paths[key]||paths.chart).map(([a,b,u,v])=>L(x+a*k,y+b*k,x+u*k,y+v*k,c,1.75*k)).join('')
};
const boxes=[[28,279,810,228],[852,279,560,228],[28,521,538,241],[580,521,832,241]];
function scene(m,light=false,bi=false,context=0,nfilters=0){
 const {page,pi,tab}=m,hot=[],spec=[],F=m.selection||defaults(),one=pi<0&&F.proj.length===1?F.proj[0]:pi;
 const bg=light?'#eeeae2':'#071317',panel=light?'#fffefb':'#102128',soft=light?'#f0eee9':'#20343b',edge=light?'#dedbd2':'#23383e',fg=light?'#172c2f':'#fcf8ee',mid=light?'#567073':'#a5b9bb',gold=light?'#93561d':'#f4ca8b',mint=light?'#067264':'#80d5c1',ink='#081619',brass='#ffdc9f',white='#fffaf0',stone='#c9d5d4',sh=light?'#ebd7b6':'#3d3930';
 const paint=(id,vertical,stops)=>'<linearGradient id="'+id+'" x1="0" x2="'+(vertical?0:1)+'" y1="0" y2="'+(vertical?1:0)+'">'+stops.map(([v,c,a=1])=>'<stop offset="'+v+'" stop-color="'+c+'" stop-opacity="'+a+'"/>').join('')+'</linearGradient>';
 const grad=id=>'url(#'+id+')';
 let s='<defs>'+paint('veil',0,[[0,ink,1],[.23,ink,.97],[.44,ink,.72],[.69,ink,.03],[1,ink,.12]])+paint('sky',1,[[0,'#020e12',.94],[.23,'#071218',.66],[.46,'#07191d',.02],[.65,'#08171b',.51],[1,bg,1]])+paint('glass',0,[[0,light?'#fffefa':'#193039',.99],[.52,light?'#fffefa':'#11252b',.96],[1,light?'#fdfaf5':'#112328',.91]])+
 paint('metal',1,[[0,light?'#d09951':'#f6d599'],[1,light?'#995524':'#a86c38']])+paint('sea',0,[[0,light?'#08615b':'#2b766d'],[1,light?'#3ca393':'#88d7bf']])+paint('peak',1,[[0,light?'#259080':'#9be8d4'],[1,light?'#095752':'#39867c']])+paint('shade',1,[[0,light?'#d9dbd4':'#415055'],[1,light?'#c9ccc5':'#26393e']])+paint('warm',0,[[0,light?'#ae6d30':'#a66e38'],[1,light?'#dfb267':'#ffda94']])+'</defs>';
 s+=R(0,0,1440,810,0,bg)+I(226,0,1214,273,one<0?'hero':'p'+one)+R(0,0,1440,273,0,grad('veil'))+R(0,0,1440,273,0,grad('sky'))+R(0,272,1440,3,0,bg);
 const link=(act,x,y,w,h,label,body)=>{
 if(bi&&act.startsWith('go:'))hot.push([x,y,w,h,+act.split(':')[1],label]);
 return G(act,label,body+R(x,y,w,h,7,'#ffffff','none',0))};
 const nav=(dest,x,w,label)=>{
 let active=dest===page;
 return link('go:'+dest,x,8,w,52,label,T(x+w/2,39,label,13.5,active?brass:white,active?740:580,'middle')+(active?L(x+15,60,x+w-15,60,brass,2.4):''))};
 s+=link('go:0',30,6,198,51,'Project gallery',wordmark(36,12))+R(29,60,1382,1,0,'#ffffff','none',.2);
 if(pi<0)s+=nav(1,269,109,'Overview')+nav(2,393,113,'Timeline')+nav(3,520,94,'Banks')+nav(0,629,108,'Projects');
 else s+=nav(1,239,99,'Portfolio')+R(350,23,1,20,0,white,'none',.27)+nav(4+pi*4,362,108,'Overview')+nav(5+pi*4,481,77,'Bank')+nav(6+pi*4,569,74,'Cash')+nav(7+pi*4,657,123,'Bank detail')+nav(0,789,109,'Projects');
 const tool=(x,act,title,key)=>link(act,x,12,38,39,title,O(x+19,31,18,'#0c2025','#526165',1)+icon(key,x+10,22,white,.9));
 if(!bi){
 s+=tool(956,'theme','Switch theme','theme')+tool(1003,'full','Full screen','full')+tool(1050,'csv','Download CSV','export');
 s+=link('filters',1100,13,113,36,'Filters',R(1100,13,113,36,18,nfilters?brass:'#0c2025',nfilters?brass:'#747873')+icon('filter',1117,22,nfilters?ink:brass,.9)+T(1144,36,nfilters?'Filters  '+nfilters:'Filters',13,nfilters?ink:white,690))}
 s+=tool(1243,'go:'+(page-1),'Previous page','back')+T(1327,36,pad(page)+'  /  35',13,white,650,'middle')+tool(1374,'go:'+(page===35?0:page+1),'Next page','arrow');
 const title=pi<0?m.title:names[pi];
 s+=T(36,117,title,44,white,400,'start','Georgia');
 const subtitle=bi?(pi<0?['Collections across eight projects','Compare reported dates with the opening balance','Bank-financed sales across all projects'][page-1]:(m.special?'Cash only  /  No bank records':m.section))+'   /   EGP':(pi>=0&&!m.special?m.section+'    /    ':'')+m.sub;
 s+=T(39,146,subtitle,13.2,stone,540);
 const jump=(x,w,label,act,filled=false)=>link(act,x,97,w,42,label,R(x,97,w,42,21,filled?brass:ink,filled?brass:'#90958a',filled?1:.9)+T(x+w/2-10,123,label,13,filled?ink:white,700,'middle')+icon('arrow',x+w-29,111,filled?ink:brass,.72));
 if(!bi){
 if(page===1)s+=jump(1218,185,'Review priorities','brief',true);
 if(page===2)s+=jump(1218,185,m.choice.monthly?'Daily breakdown':'Monthly series','toggle:monthly',true);
 if(one>=0&&pi<0)s+=jump(page===3?1157:958,242,'Open '+names[one],'open:'+(4+4*one));
 else if(page===3)s+=jump(1211,192,'Explore projects','go:0');
 if(pi>=0)s+=jump(1191,210,m.special?'Open cash report':'Switch project',m.special?'go:10':'go:0',true);
 }else if(m.special)s+=jump(727,192,'Open cash report','go:10');
 s+=R(28,170,1384,95,15,grad('glass'),light?'#f9f2e4':'#3c4a49');
 m.kpis.forEach((q,i)=>{
 const x=28+i*346,main=i===0?gold:fg;
 if(i)s+=R(x,186,1,63,0,edge);
 s+='<g class="metric"'+(bi?'':' data-tip="'+esc(q.label+' · '+(q.fmt===M?'EGP '+N(q.value):q.fmt(q.value)))+'"')+'>';
 if(bi){s+=T(x+173,196,q.label,13.8,mid,650,'middle');spec.push([x+6,197,334,62])}
 else {
 s+=T(x+26,199,q.label,13.8,mid,600)+T(x+24,243,q.fmt(q.value),q.fmt(q.value).length>6?33.5:36,main,720);
 if(q.fmt===P&&q.value!=null){
 const cx=x+285,cy=217,r=26,cc=2*Math.PI*r;
 s+=O(cx,cy,r,'none',soft,5)+'<circle cx="'+cx+'" cy="'+cy+'" r="26" stroke="'+mint+'" stroke-width="5" fill="none" stroke-linecap="round" stroke-dasharray="'+(q.value*cc)+' '+cc+'" stroke-dashoffset="0" transform="rotate(-90 '+cx+' '+cy+')"/>'+icon('rate',cx-8,cy-8,mint,.8);
 }else{
 s+=icon(['trend','file','bank','grid'][i],x+301,186,i===0?gold:mid,.87);
 const caption=q.caption.replace('Includes opening group','Incl. opening').replace('of ','').replace('   ·   ',' · ');
 s+=T(x+320,239,caption,caption.length>19?11:11.8,mid,540,'end');
 }
 }
 s+='</g>'});
 const fmt=k=>['n','rec','open'].includes(k)?N:['yield','rate'].includes(k)?P:M;
 const chosen=(a,r)=>!F[a.dim]?.length||String(r.id).split(',').some(v=>F[a.dim].some(j=>String(j)===v));
 // Keep physical bounds on a child group. The entrance animation transforms its parent.
 const cut=m.panels.some(p=>p.kind==='schedule')?24:0;
 const layout=m.layout||(cut?[[28,279,810,204],[852,279,560,204],[28,497,1384,265]]:boxes);
 const shell=(x,y,w,h,title,content,kind)=>
  '<g class="panel '+kind+'" aria-label="'+esc(title)+'"><g transform="translate('+x+' '+y+')">'+
  R(0,0,w,h,15,panel,edge)+content+'</g></g>';
 const paymentTip=r=>r.name+' · '+(!r.n?'No invoices issued':
  N(r.rec)+' of '+N(r.n)+' invoices paid ('+pct2(r.yield)+') · '+N(r.open)+' open ('+pct2(r.openRate)+') · EGP '+N(r.paid)+' collected of '+N(r.total)+' billed ('+pct2(r.rate)+') · EGP '+N(r.due)+' outstanding');
 const control=(x,y,items,index,part=62)=>R(x,y,part*items.length+6,29,14.5,soft)+
  R(x+3+part*index,y+3,part,23,11.5,light?'#fffefb':'#425553')+items.map(([label,action],i)=>
  G(action,label,T(x+3+(i+.5)*part,y+19,label,11.9,i===index?fg:mid,675,'middle')+
  R(x+3+part*i,y,part,29,12,white,'none',0),'aria-pressed="'+(index===i)+'"')).join('');
 function paymentTable(a,j,x,y,w,h){
  const rows=a.context,filtered=F.inst.length>0;
  const pos=[233,341,463,582,683,852,1018,1184,1358];
  const dividers=[153,706],head=59,foot=33,rowH=(h-head-foot-8)/7;
  const grid=light?'#d9dfd9':'#2a4046',band=light?'#edf3ee':'#1b343a',stripe=light?'#f6f7f3':'#142830';
  const colLabels=['Issued','Collected','Outstanding','Paid %','Open %','Billed','Collected','Outstanding','Collected %'];
  let z=T(23,25,'Installments',16.7,fg,710)+T(24,47,a.scope,12.4,mid,600);
  const groupTitle=(l,r,txt,color,half)=>{
   const c=(l+r)/2;
   return T(c,23,txt,13.5,color,710,'middle')+'<g opacity=".33">'+L(l+23,18,c-half,18,color)+L(c+half,18,r-23,18,color)+'</g>'
  };
  z+=groupTitle(153,706,'Invoice count',mint,63)+groupTitle(706,w,'Amounts in EGP',gold,73);
  colLabels.forEach((label,i)=>{
   z+='<g data-tip="'+esc(a.cols[i][0]+(i===3?' · Collected ÷ issued invoices':i===4?' · Open ÷ issued invoices':i===8?' · Collected ÷ billed amount':''))+'">'+
     T(pos[i],47,label,12.4,mid,650,'end')+'</g>';
  });
  z+=L(18,head-3,w-18,head-3,grid);
  const drawRow=(r,i,isTotal)=>{
   const on=isTotal||(r.n&&(!filtered||F.inst.includes(r.id))),selected=!!(on&&filtered&&!isTotal);
   const ht=isTotal?foot:rowH,top=isTotal?h-foot-8:head+i*rowH,cy=top+ht/2;
   const weight=isTotal?740:selected?710:590,size=isTotal?14:13.1,base=on?fg:mid;
   let c='';
   if(isTotal||selected||i%2)c+=R(9,top,w-18,ht,isTotal?8:selected?6:3,isTotal?band:selected?soft:stripe);
   if(selected)c+=R(10,top+3,3.5,ht-6,1.7,mint);
   c+=T(24,cy+size*.34,isTotal?(filtered?'Selected':'Total'):r.name,size,selected?mint:base,710);
   a.cols.forEach(([,key,format],index)=>{
    let color=base;
    if(format===pct2&&r.n&&key!=='openRate'){
     color=on?(r[key]>=.9?mint:gold):mid;
     if(index===8){
      const barX=pos[index]-129;
      c+=R(barX,cy-2.5,57,5,2.5,light?'#dce3df':'#344b50')+R(barX,cy-2.5,57*r[key],5,2.5,color);
     }
    }
    c+=T(pos[index],cy+size*.34,format(r[key]),size,color,format===pct2?680:weight,'end');
   });
   const desc=paymentTip(isTotal&&filtered?{...r,name:'Selected total'}:r);
   c+=R(9,top,w-18,ht,5,white,'none',0);
   if(!isTotal&&r.n)return G('pick:inst:'+r.id+':'+j,desc,c,'class="payment" data-tip="'+esc(desc+' · Click to filter')+'" aria-pressed="'+selected+'"');
   return '<g class="'+(isTotal?'payment-total':'payment')+'" data-tip="'+esc(desc)+'">'+c+'</g>'
  };
  rows.forEach((r,i)=>{z+=drawRow(r,i,false)});
  z+=drawRow(a.summary,rows.length,true);
  for(let xx of dividers)z+=L(xx,11,xx,h-13,grid);
  return shell(x,y,w,h,a.title,z,'schedule')
 }
 // Interactive charts share one set of filter actions and exact, unrounded source values.
 function projectVisual(a,j,x,y,w,h){
  const {kind,title,rows,key,summary:t}=a,n=rows.length;
  const active=!!F[a.dim]?.length,ok=r=>chosen(a,r),pressed=r=>active&&ok(r);
  const muted=light?'#dadfdb':'#374d53',ocean=light?'#33718a':'#8dc0d4';
  const line=(pts,color,width,more='')=>'<polyline points="'+pts.map(p=>p.join(',')).join(' ')+'" fill="none" stroke="'+color+'" stroke-width="'+width+'" stroke-linecap="round" stroke-linejoin="round" '+more+'/>';
  const dotLabel=(xx,yy,color,label)=>O(xx,yy-4,4.2,color)+T(xx+12,yy,label,12.3,mid,610);
  const arc=(xx,yy,rad,pct,color,weight=8)=>{
   const length=2*Math.PI*rad;
   return '<circle cx="'+xx+'" cy="'+yy+'" r="'+rad+'" transform="rotate(-90 '+xx+' '+yy+')" fill="none" stroke="'+color+'" stroke-width="'+weight+'" stroke-dasharray="'+length*pct+' '+length+'"/>'
  };
  const labeled=(text,body)=>'<g data-tip="'+esc(text)+'">'+body+'</g>';
  const mask=(left,top,b,h)=>R(left,top,b,h,6,white,'none',0);
  const action=(r,body,hint=paymentTip(r))=>(r.n||a.dim==='bank')?
    G('pick:'+a.dim+':'+r.id+':'+j,hint,body,'data-tip="'+esc(hint+' · Click to filter')+'" aria-pressed="'+pressed(r)+'"'):labeled(hint,body);
  const finish=()=>shell(x,y,w,h,title,z,kind);
  let z=T(23,32,title,16.7,fg,710);
  if(a.toggle){
   const part=kind==='trajectory'?96:68;
   z+=control(w-28-2*part,11,a.toggle.map((l,i)=>[l,'mode:'+a.keyName+':'+i]),m.choice[a.keyName]?1:0,part)
  }
  if(!n&&kind!=='emptyBank'){
   z+=T(w/2,h/2+12,'No invoices in this selection',15,mid,620,'middle');return finish();
  }
  if(kind==='funded'){
   // A shared x-axis aligns volume with paid-invoice rates without a second scale on the bars.
   const units=key==='n',format=units?N:M,max=Math.max(1,...rows.map(r=>r[key]));
   const left=74,right=w-23,step=(right-left)/n,bw=Math.min(83,step*.54),base=249,H=162;
   const cx=i=>left+step*(i+.5),rateY=r=>433-r.yield*80;
   z+=dotLabel(366,31,mint,units?'Paid':'Collected')+dotLabel(490,31,gold,'Outstanding');
   z+=T(24,55,units?'Total issued invoices by installment':'Total billed by installment in EGP',12.4,mid,540);
   const marks=units?Math.min(4,max):4;
   for(let i=0;i<=marks;i++){
    const val=units?Math.round(max*i/marks):max*i/marks,yy=base-H*val/max;
    z+=L(left,yy,right,yy,edge)+T(left-12,yy+4,format(val),11.4,mid,560,'end');
   }
   z+=L(23,282,w-23,282,edge)+T(23,313,'Invoice collection rate',15,fg,685)+T(w-23,313,'Paid invoices ÷ issued invoices',12.1,mid,550,'end');
   [0,.5,1].forEach(v=>{const yy=433-80*v;z+=L(left,yy,right,yy,edge)+T(left-12,yy+4,Math.round(v*100)+'%',11.3,mid,570,'end')});
   const pts=rows.map((r,i)=>[cx(i),rateY(r)]);
   if(n>1){
    z+='<defs>'+paint('rateWash',1,[[0,mint,.19],[1,mint,.005]])+'</defs>'+
     '<path d="M'+cx(0)+' 433 L'+pts.map(p=>p.join(' ')).join(' L')+' L'+cx(n-1)+' 433 Z" fill="url(#rateWash)"/>'+line(pts,active?mid:mint,2.5);
   }
   rows.forEach((r,i)=>{
    const xx=cx(i),hh=H*r[key]/max,paid=H*r[units?'rec':'paid']/max,open=hh-paid,py=rateY(r);
    let b=pressed(r)?R(xx-bw/2-9,63,bw+18,208,7,soft,'none',.65):'';
    if(paid)b+=R(xx-bw/2,base-paid,bw,paid,Math.min(4,paid/2),grad(ok(r)?'peak':'shade'));
    if(open>0){
     if(paid>4)b+=R(xx-bw/2,base-paid,bw,4,0,ok(r)?(light?'#259080':'#9be8d4'):muted);
     b+=R(xx-bw/2,base-hh,bw,open,Math.min(3,open/2),ok(r)?gold:muted);
    }
    b+=T(xx,base+20,r.name,12.7,pressed(r)?mint:mid,630,"middle")+T(xx,base-hh-9,format(r[key]),13.5,ok(r)?fg:mid,710,'middle');
    b+=O(xx,py,5,ok(r)?mint:muted,panel,2)+T(xx,py-12,pct2(r.yield),12.6,ok(r)?mint:mid,700,'middle');
    b+=T(xx,461,r.name,13.5,pressed(r)?mint:ok(r)?fg:mid,690,'middle');
    if(pressed(r))b+=L(xx-13,468,xx+13,468,mint,2.5);
    z+=action(r,b+mask(xx-step/2+2,61,step-4,209)+mask(xx-step/2+2,321,step-4,151));
   })
  }else if(kind==='status'){
   const cx=111,cy=116,r=61;
   z+=O(cx,cy,r+13,'none',edge)+O(cx,cy,r,'none',gold,15)+arc(cx,cy,r,t.yield,mint,15);
   z+=T(cx,cy+1,N(t.n),24,fg,740,'middle')+T(cx,cy+22,'Issued',12.2,mid,610,'middle');
   [[mint,'Paid',t.rec,t.yield],[gold,'Open',t.open,t.openRate]].forEach(([color,label,count,pct],i)=>{
    const yy=90+i*66;
    z+=labeled(N(count)+' of '+N(t.n)+' invoices · '+pct2(pct),
     dotLabel(222,yy,color,label)+T(408,yy,N(count),18,fg,690,'end')+T(w-26,yy,pct2(pct),14,color,680,'end')+
     R(222,yy+13,w-248,5,2.5,soft)+R(222,yy+13,(w-248)*pct,5,2.5,color)+mask(210,yy-25,w-227,51));
   });
  }else if(kind==='rank'){
   const max=Math.max(1,...rows.map(r=>r[key])),step=Math.min(51,(h-65)/n),bar=Math.min(14,step*.42),space=w-180;
   rows.forEach((r,i)=>{
    const yy=51+(h-61-step*n)/2+(i+.5)*step;
    const z1=T(24,yy+4,r.name,13.3,pressed(r)?mint:ok(r)?fg:mid,650)+R(70,yy-bar/2,space,bar,bar/2,soft)+
     R(70,yy-bar/2,space*r[key]/max,bar,bar/2,grad(!ok(r)?'shade':pressed(r)?'sea':'warm'))+
     T(w-24,yy+4,(key==='due'?M:N)(r[key]),13.2,ok(r)?fg:mid,680,'end');
    z+=action(r,z1+mask(14,yy-step/2,w-28,step));
   });
  }else if(kind==='trajectory'){
   const running=!m.choice.single;
   z+=dotLabel(387,32,gold,'Billed')+dotLabel(488,32,mint,'Collected');
   z+=T(24,55,n===1?'Payment breakdown in EGP':running?'Cumulative EGP in installment order':'EGP for each installment',12.3,mid,570);
   // Never draw a line between a single observation and a fictitious point.
   if(n===1){
    const r=rows[0];
    let b=T(25,91,r.name+'  /  '+pct2(r.rate)+' collected',15,fg,680);
    [['Billed',r.total,gold,'warm'],['Collected',r.paid,mint,'sea'],['Open',r.due,ocean,'shade']].forEach(([label,v,color,k],i)=>{
     const yy=125+54*i;
     b+=T(25,yy+5,label,13.3,mid,615)+R(135,yy-7,476,14,7,soft)+R(135,yy-7,476*v/(r.total||1),14,7,grad(k))+T(w-24,yy+5,N(v),15.3,color,680,'end')
    });
    z+=action(r,b+mask(14,70,w-28,195));
   }else{
    const left=99,step=(w-left-56)/(n-1),floor=241,H=153;
    let charged=0,received=0;
    const data=rows.map((r,i)=>{
      charged+=r.total;received+=r.paid;
      return {x:left+i*step,billed:running?charged:r.total,paid:running?received:r.paid}
    });
    const peak=Math.max(1,...data.map(q=>q.billed)),py=v=>floor-v*H/peak;
    for(let i=0;i<=3;i++){
     const yy=floor-H*i/3;
     z+=L(75,yy,w-24,yy,edge)+T(64,yy+4,M(peak*i/3),11,mid,540,'end')
    }
    const pts=data.map(d=>[d.x,py(d.paid)]),bound=data.map(d=>[d.x,py(d.billed)]);
    z+='<defs>'+paint('cashWash',1,[[0,mint,.32],[1,mint,.02]])+'</defs>'+
     '<path d="M'+left+' '+floor+' L'+pts.map(p=>p.join(' ')).join(' L')+' L'+data[n-1].x+' '+floor+' Z" fill="url(#cashWash)"/>'+
     '<path d="M'+bound.concat(pts.slice().reverse()).map(p=>p.join(' ')).join(' L')+' Z" fill="'+gold+'" opacity=".13"/>'+
     line(bound,gold,2.4,'stroke-dasharray="5 5"')+line(pts,mint,3);
    rows.forEach((r,i)=>{
     const d=data[i],x=d.x,y=py(d.paid),billed=py(d.billed),color=ok(r)?mint:mid;
     let b=pressed(r)?L(x,70,x,floor,mid,1.5):'';
     b+=O(x,billed,5.5,panel,ok(r)?gold:muted,2.6)+O(x,y,4.2,color,panel,1.4);
     const note=running?'Cumulative through '+r.name+' · EGP '+N(d.paid)+' of '+N(d.billed)+' · ':'';
     b+=T(x,y-billed>13&&y<floor-20?y+19:billed-13,M(d.paid),12.8,ok(r)?mint:mid,720,'middle')+T(x,267,r.name,13,pressed(r)?mint:ok(r)?fg:mid,680,'middle');
     if(pressed(r))b+=L(x-13,274,x+13,274,mint,2.5);
     const lo=i===0?74:x-step/2,hi=i===n-1?w-15:x+step/2;
     z+=action(r,b+mask(lo,60,hi-lo,215),note+paymentTip(r));
    })
   }
  }else if(kind==='tiles'){
   // Binary treemap. Every area is proportional to the actual EGP balance.
   const data=rows.filter(r=>r[key]>0),all=sum(data,key);
   const fills=light?['#196f67','#935f29','#406984','#576e51','#805569','#3e5d75','#77483e']:
     ['#286a61','#805931','#385a71','#4b6656','#6e4b62','#3f5765','#754d43'];
   const block=(list,left,top,width,height)=>{
    if(!list.length)return;
    if(list.length===1){
     const r=list[0],bw=Math.max(.1,width-3),bh=Math.max(.1,height-3);
     const color=ok(r)?fills[data.indexOf(r)]:light?'#697b80':muted,small=Math.min(bw,bh);
     const cx=left+bw/2,cy=top+bh/2;
     let b=R(left,top,bw,bh,Math.min(9,small/4),color,pressed(r)?fg:panel);
     if(bw>118&&bh>80){
      b+=T(left+15,top+25,r.name,14,white,710);
      b+=T(left+15,top+bh-32,M(r[key]),bw>160&&bh>114?23:17,white,720)+T(left+15,top+bh-12,P(r[key]/all),12,white,560);
     }else if(bw>70&&bh>41){
      b+=T(cx,cy-3,r.name,12.7,white,720,'middle')+T(cx,cy+14,P(r[key]/all),11.8,white,550,'middle')
     }else if(bw>23&&bh>17)b+=T(cx,cy+4,r.name,11.7,white,695,'middle');
     z+=action(r,b,r.name+' · '+P(r[key]/all)+' of '+(key==='due'?'open cash':'cash collections')+' · '+paymentTip(r));return;
    }
    const tot=sum(list,key);
    let cut=1,v=list[0][key];
    while(cut<list.length-1&&Math.abs(tot/2-v-list[cut][key])<Math.abs(tot/2-v))v+=list[cut++][key];
    const wide=width>=height,u=wide?width*v/tot:width,vv=wide?height:height*v/tot;
    block(list.slice(0,cut),left,top,u,vv);
    block(list.slice(cut),left+(wide?u:0),top+(wide?0:vv),wide?width-u:width,wide?height:height-vv)
   };
   z+=T(w-24,32,(active&&a!==m.panels[j]?'Selected · ':'')+'EGP '+M(active&&a!==m.panels[j]?sum(rows.filter(ok),key):all),14,key==='due'?gold:mint,680,'end');
   block(data,21,51,w-39,h-92);
   const cell=(w-42)/Math.max(1,data.length);
   data.forEach((r,i)=>{
    const xx=21+i*cell,yy=h-20;
    z+=action(r,O(xx+6,yy-4,5,ok(r)?fills[i]:muted)+T(xx+17,yy,r.name,12.1,ok(r)?fg:mid,655)+
     (cell>87?T(xx+cell-10,yy,P(r[key]/all),11.8,mid,585,'end'):'')+mask(xx,yy-17,cell,25))
   });
  }else if(kind==='progress'){
   const open=key==='open',color=open?gold:mint;
   const step=(w-40)/n;
   z+=T(354,32,'Share of issued invoices',12.3,mid,540);
   rows.forEach((r,i)=>{
    const cx=20+step*(i+.5),cy=100,pct=open?r.openRate:r.yield;
    const shade=ok(r)?color:muted;
    let b=pressed(r)?R(cx-step/2+4,49,step-8,124,9,soft):'';
    if(i)b+=L(20+i*step,64,20+i*step,151,edge);
    b+=O(cx,cy,35,'none',pressed(r)?muted:soft,7);
    if(pct)b+='<g>'+arc(cx,cy,35,pct,shade,7)+'</g>';
    b+=T(cx,cy-4,r.name,12.5,r.n&&ok(r)?fg:mid,700,'middle')+
       T(cx,cy+14,r.n?P(pct):'—',12.8,r.n&&ok(r)?color:mid,695,'middle')+
       T(cx,162,r.n?N(r[key])+' of '+N(r.n):'Not issued',12.4,mid,585,'middle');
    z+=action(r,b+mask(cx-step/2+4,49,step-8,124))
   })
  }else if(kind==='lenders'){
   const fields=[['Sales','sold'],['Billed','total'],['Collected','paid'],['Open','due'],['Rows','n']];
   z+=control(w-389,11,fields.map(([l,k])=>[l,'sortBank:'+k]),fields.findIndex(b=>b[1]===key),72);
   const split=key==='total',money=key!=='n',scale=Math.max(1,...rows.map(r=>r[key]));
   z+=T(23,67,({sold:'Total unit price by bank',total:'Invoiced amount by bank',paid:'Amount collected by bank',due:'Outstanding balance by bank',n:'Customer rows by bank'})[key]+(money?'  ·  EGP':''),13,mid,570);
   if(split)z+=dotLabel(544,67,mint,'Collected')+dotLabel(664,67,gold,'Outstanding');
   z+=L(22,82,w-22,82,edge);
   const step=Math.min(59,345/n),start=88+(345-step*n)/2;
   const left=247,ww=w-left-114;
   rows.forEach((r,i)=>{
    const yy=start+step*(i+.5),bh=Math.min(16,step*.395),bar=ww*r[key]/scale;
    const tip=r.label+' · '+N(r.n)+' customer rows · Unit price EGP '+N(r.sold)+' · Billed '+N(r.total)+' · Collected '+N(r.paid)+' · Outstanding '+N(r.due)+' · '+pct2(r.rate)+' collected';
    let b=pressed(r)?R(11,yy-step/2+2,w-22,step-4,7,soft):'';
    b+=T(24,yy+4.5,r.label,13,pressed(r)?mint:ok(r)?fg:mid,630)+R(left,yy-bh/2,ww,bh,bh/2,pressed(r)?muted:soft);
    const paid=split?ww*r.paid/scale:bar;
    if(!ok(r))b+=R(left,yy-bh/2,bar,bh,Math.min(bar/2,bh/2),grad('shade'));
    else if(paid)b+=R(left,yy-bh/2,paid,bh,Math.min(paid/2,bh/2),grad(!ok(r)?'shade':key==='due'||key==='sold'?'warm':'sea'));
    if(split&&r.due&&ok(r)){
     if(paid>bh)b+=R(left+paid-bh/2,yy-bh/2,bh/2,bh,0,ok(r)?mint:muted);
     b+=R(left+paid,yy-bh/2,bar-paid,bh,Math.min((bar-paid)/2,bh/2),ok(r)?gold:muted);
    }
    b+=T(w-23,yy+4,(money?M:N)(r[key]),13.2,ok(r)?fg:mid,680,'end');
    z+=action(r,b+mask(12,yy-step/2,w-24,step),tip);
   });
   z+=L(22,437,w-22,437,edge)+icon('bank',24,451,gold,.8)+T(52,465,'Select a bank to see its exact figures. Use Ctrl + click to combine banks.',12.1,mid,555);
  }else if(kind==='bankFocus'){
   z+=T(w-23,32,N(t.n)+' customer '+(t.n===1?'row':'rows'),12.6,mid,620,'end')+L(22,49,w-22,49,edge);
   [['Unit price',t.sold,fg],['Invoiced',t.total,fg],['Collected',t.paid,mint],['Outstanding',t.due,gold]].forEach(([label,value,color],i)=>{
    const xx=24+(i%2)*271,yy=75+Math.floor(i/2)*69;
    z+=labeled(label+' · EGP '+N(value),T(xx,yy,label+'  ·  EGP',12.2,mid,600)+T(xx,yy+28,N(value),21,color,705)+mask(xx-4,yy-17,245,52));
   });
   z+=L(278,64,278,175,edge)+T(24,210,'Share of sales billed',12.7,mid,600)+T(w-24,210,pct2(ratio(t.total,t.sold)),13,fg,675,'end');
   z+=R(24,219,w-48,5,2.5,soft)+R(24,219,(w-48)*Math.min(1,ratio(t.total,t.sold)||0),5,2.5,grad('sea'));
  }else if(kind==='emptyBank'){
   const isBank=tab===1;
   // No bank observations exist. Keep bank totals at zero and the comparison explicitly about sales methods.
   z=I(16,16,552,h-32,'p'+pi,11)+R(16,16,552,h-32,11,grad('sky'),'none',.75);
   z+=T(47,395,'P A Y M E N T   M E T H O D',11.4,brass,700)+T(44,438,'Cash only',35,white,450,'start','Georgia');
   z+=O(646,82,31,soft)+icon('bank',631,67,gold,1.5)+T(616,170,title,30,fg,705);
   z+=T(616,210,'All '+N(m.project.sold_rows)+' sales at '+m.title+' are cash transactions.',15.1,mid,560);
   z+=T(616,235,isBank?'There are no financed invoices for P1 through P7.':'No bank holds a receivable for this project.',15.1,mid,560);
   z+=L(616,270,w-54,270,edge);
   const data=isBank?[['Bank sales',0],['Issued invoices',0],['Open invoices',0]]:[['Lenders',0],['Bank customers',0],['Financed value',0]];
   data.forEach(([label,num],i)=>{
    const xx=616+i*233;
    z+=T(xx,313,label,13,mid,610)+T(xx,352,(i===2&&!isBank?'EGP ':'')+N(num),25,i===2?gold:fg,700);
   });
   z+=T(616,420,'Use “Open cash report” above for the payment breakdown.',13.5,mint,620);
  }
  return finish()
 }
 (m.preview||m.panels).forEach((a,j)=>{
 const [x,y,w,h]=layout[j];
 if(a.kind==='schedule'){s+=paymentTable(m.panels[j],j,x,y,w,h);return}
 if(!['cols','bars','donut','table'].includes(a.kind)){s+=projectVisual(a,j,x,y,w,h);return}
 const rows=a.rows,k=a.key,n=rows.length,form=fmt(k),value=r=>form(r[k]),peak=Math.max(1,...rows.map(r=>r[a.ref||k]||0)),tip=r=>r.label+'  ·  '+(form===M?'EGP '+N(r[k]):value(r)),rgb=[gold,mint,light?'#9b5f57':'#e28c70',light?'#557593':'#779fb3'];
 const hit=(r,content,tooltip)=>G(a.dim&&r.id!=null?'pick:'+a.dim+':'+r.id+':'+j:'',r.label||r.name,content,'data-tip="'+esc(tooltip+'   ·   Click to filter')+'" aria-pressed="'+!!(F[a.dim]?.length&&chosen(a,r))+'"');
 const active=F[a.dim]?.length>0;
 s+='<g class="panel">'+R(x,y,w,h,15,panel,edge)+T(x+23,y+32,bi&&page===2&&j===0?'Collections by reported date':a.title,16.7,fg,710);
 if(bi){spec.push([x+12,y+41,w-24,h-48]);s+='</g>';return}
 if(tab===0&&a.dim==='seg'&&m.channels.length>1)
  s+=control(x+w-190,y+11,[['All','channel:all'],['Bank','channel:B'],['Cash','channel:C']],F.seg.length===1?(F.seg[0]==='B'?1:2):0,54);
 if(a.toggle){
 const on=a.on??m.choice[a.keyName],xx=x+w-152;
 s+=R(xx,y+10,131,29,14.5,soft)+R(xx+3+(on?62:0),y+13,63,23,12,light?'#fffefb':'#425553')+a.toggle.map((l,i)=>G('mode:'+a.keyName+':'+i,l,T(xx+34+62*i,y+29,l,11.8,!!i===!!on?fg:mid,670,'middle')+R(xx+3+i*62,y+10,62,29,13,white,'none',0),'aria-pressed="'+(!!i===!!on)+'"')).join('')}
 if(tab===0&&a.kind==='donut'&&!sum(rows,'v')){
 const t=m.exportData.summary;
 s+=O(x+86,y+120,39,'none',soft,7)+O(x+86,y+120,39,'none',t.n?mint:mid,4)+icon(t.n?'grid':'file',x+73,y+107,t.n?mint:mid,1.3)+
 T(x+158,y+116,t.n?'Fully collected':'No invoices issued',22,fg,715)+T(x+158,y+142,t.n?'EGP '+N(t.paid)+' received · No open balance':'Try another installment or payment channel.',13.2,mid,570)+'</g>';return}
 if(tab===3&&a.kind==='donut'&&n&&!sum(rows,'v')){
 s+=O(x+84,y+130,35,'none',mint,4)+icon('bank',x+71,y+117,mint,1.3)+
 T(x+144,y+123,'No open balance',21,fg,700)+T(x+144,y+152,'All billed amounts have been collected.',13.2,mid,575)+'</g>';return}
 if(!n||(a.kind==='donut'&&!sum(rows,'v'))){
 s+=T(x+w/2,y+134,n?'No balance in this selection':'No records in this selection',15,mid,600,'middle')+'</g>';return}
 if(a.kind==='cols'){
 const ww=w-99,step=ww/n,bw=Math.min(72,step*.52),bottom=y+189-cut,H=119-cut;
 const gridSteps=form===N&&peak%3?(peak%2?1:2):3;
 for(let z=0;z<=gridSteps;z++) {
 let yy=bottom-z*H/gridSteps;
 s+=L(x+72,yy,x+w-21,yy,edge)+T(x+61,yy+4,z?form(peak*z/gridSteps):'0',10.6,mid,520,'end')}
 if(a.ref)s+=R(x+338,y+22,11,11,2,soft,mid)+T(x+358,y+32,a.ref==='n'?'Issued':'Billed',12.3,mid,600)+R(x+445,y+22,11,11,2,gold)+T(x+465,y+32,a.ref==='n'?'Paid':'Collected',12.3,mid,600);
 rows.forEach((r,i)=>{
 const cx=x+74+step*(i+.5),v=H*(r[k]||0)/peak,u=a.ref?H*r[a.ref]/peak:v,ok=chosen(a,r),clr=!ok?'shade':active||r[k]===peak&&!a.ref?'peak':'metal';
 let z=(a.ref?R(cx-bw/2,bottom-u,bw,u,5,soft,edge):'')+R(cx-bw/2,bottom-v,bw,v,Math.min(4,v/2),grad(clr));
 if(v>4)z+=R(cx-bw/2,bottom-4,bw,4,0,ok?clr==='metal'?light?'#995524':'#a86c38':light?'#095752':'#39867c':soft);
 if(n<=10)z+=T(cx,bottom-u-8,value(r),n>8?11.1:12.3,ok?(clr==='peak'?mint:fg):mid,680,'middle');
 if(n<=10||i%Math.ceil(n/9)===0)z+=T(cx,bottom+23,r.name,n>8?11.2:12.3,active&&ok?mint:mid,570,'middle');
 if(active&&ok)z+=R(cx-Math.min(21,step*.4),bottom+29,Math.min(42,step*.8),2,1,mint);
 z+=R(cx-step/2,y+51,step,172-cut,0,white,'none',0);
 s+=hit(r,z,tab===0?paymentTip(r):tip(r)+(a.ref?'  /  '+form(r[a.ref]):''))});
 }else if(a.kind==='donut'){
 let cx=x+123,cy=y+131-cut/2,rad=Math.min(81,68-Math.round(cut*.42)),ttl=sum(rows,'v'),start=0;
 s+=O(cx,cy,rad+16,'none',edge,1)+O(cx,cy,rad,'none',soft,19);
 const focus=active&&a!==m.panels[j],subset=sum(m.panels[j].rows,'v');
 rows.forEach((r,i)=>{
 let fraction=r.v/ttl,cc=2*Math.PI*rad,ok=chosen(a,r),col=ok?(tab===0&&r.id==='C'?mint:rgb[i]):light?'#d4d8d6':'#344950',tip=(r.label||r.name)+'  ·  EGP '+N(r.v)+'  ·  '+P(fraction);
 if(fraction)s+=hit(r,'<circle cx="'+cx+'" cy="'+cy+'" r="'+rad+'" fill="none" stroke="'+col+'" stroke-width="'+(active&&ok?23:19)+'" stroke-dasharray="'+Math.max(0.22,fraction*cc-(fraction>.02&&fraction<1?4:0))+' '+cc+'" stroke-dashoffset="'+(-start*cc)+'" transform="rotate(-90 '+cx+' '+cy+')"/>',tip);
 start+=fraction;
 const yy=cy+(i-(n-1)/2)*(cut>15?36:40),xx=x+237;
 let z=O(xx,yy-8,4.3,col)+T(xx+15,yy-3,r.name,13.2,ok?fg:mid,640)+T(x+w-99,yy-3,M(r.v),13.5,ok?fg:mid,660,'end')+T(x+w-26,yy-3,P(fraction),12.6,ok?col:mid,650,'end');
 z+=R(xx+15,yy+7,w-278,4,2,soft)+R(xx+15,yy+7,(w-278)*fraction,4,2,col);
 s+=hit(r,z+R(xx-9,yy-22,w-242,cut>15?35:37,6,white,'none',0),tip)});
 s+=T(cx,cy+3,focus?M(subset):a.display,cut>15?18:22,fg,730,'middle')+T(cx,cy+22,focus?'Selected':a.caption,11.8,mid,540,'middle');
 }else if(a.kind==='bars'){
 let bh=Math.min(53,182/n),scale=['yield','rate'].includes(k)?1:peak;
 const compare=n<=3&&F[a.dim]?.length&&a===m.panels[j]&&scale!==1;
 if(compare){
 let all=model(page,{...F,[a.dim]:[]},m.choice).panels[j].rows;
 scale=Math.max(1,...all.map(q=>q[k]));let hi=all.slice().sort(by(k))[0];
 if(hi)s+=T(x+22,y+58,'Highest in scope   /   '+hi.name+'    '+form(hi[k]),12,mid,550)
 }
 rows.forEach((r,i)=>{
 let yy=y+47+bh*(i+.5)+(182-bh*n)*.46+(compare?12:0),ww=w-216,b=Math.min(17,bh*.42),ok=chosen(a,r);
 s+=hit(r,T(x+22,yy+4,r.name,12.5,ok?fg:mid,560)+R(x+117,yy-b/2,ww,b,b/2,soft)+R(x+117,yy-b/2,ww*(r[k]||0)/scale,b,b/2,grad(ok?(active?'warm':'sea'):'shade'))+T(x+w-22,yy+4,value(r),12.5,ok?fg:mid,640,'end')+R(x+15,yy-bh/2,w-30,bh,2,white,'none',0),tip(r))});
 }else{
 const colX=i=>x+w-26-(a.cols.length-1-i)*130,th=Math.min(29,164/n);
 s+=T(x+24,y+57,a.dim==='bank'?'Bank':a.dim==='proj'?'Project':a.dim==='year'?'Year':'Installment',11.8,mid,650)+L(x+22,y+64,x+w-24,y+64,edge);
 a.cols.forEach(([l],i)=>s+=T(colX(i),y+57,l,11.8,mid,650,'end'));
 if(n<=3&&active&&page!==2&&a===m.panels[j]){
 const base=model(page,{...F,[a.dim]:[]},m.choice).panels[j],baseTotal=total(base.rows),part=total(rows);
 const py=y+165,pw=w-46,track=(pw-64)/3;
 s+=L(x+23,py-7,x+w-23,py-7,edge);
 [['Share of billing','total'],['Share of collections','paid'],['Share of open balance','due']].forEach(([title,k],l)=>{
  const pct=ratio(part[k],baseTotal[k]),left=x+23+(track+32)*l;
  s+=T(left,py+22,title,12.1,mid,560)+T(left+track,py+22,P(pct),13,fg,700,'end')+R(left,py+37,track,6,3,soft)+R(left,py+37,track*(pct||0),6,3,grad(l===2?'warm':'sea'))
 })
 }
 rows.forEach((r,i)=>{
 const yy=y+67+th*(i+.5),ok=chosen(a,r),thumb=a.dim==='proj',size=n>8?11.7:12.6;
 let z=active&&ok?R(x+15,yy-th/2,w-33,th,5,soft):'';
 if(thumb)z+=I(x+24,yy-8,28,16,'p'+r.id,3);
 z+=T(x+(thumb?62:24),yy+4,r.label,size,ok?fg:mid,600);
 a.cols.forEach(([l,k,f],j)=>{
 if(f===P&&r[k]!=null)z+=R(colX(j)-103,yy-2,47,4,2,soft)+R(colX(j)-103,yy-2,47*r[k],4,2,r[k]>=.9?mint:gold);
 z+=T(colX(j),yy+4,f(r[k]),size,f===P&&ok?r[k]>=.9?mint:gold:ok?fg:mid,570,'end')});
 s+=hit(r,z+R(x+14,yy-th/2,w-28,th,3,white,'none',0),r.label+'  ·  EGP '+N(r.paid)+' collected · '+N(r.due)+' open')});
 }
 s+='</g>';
 });
 if(!bi&&nfilters){
 let left=32;
 for(let dim of ['proj','bank','seg','inst','day','year','month','date']){
 if(dim==='date'?F.start===defaults().start&&F.end===defaults().end:!F[dim].length)continue;
 let label=dim==='date'?F.start+' – '+F.end:F[dim].map(k=>dim==='proj'?short[k]:dim==='bank'?banks[k]:dim==='seg'?k==='C'?'Cash':'Bank':dim==='inst'?'P'+k:dim==='day'?keyDate(k):dim==='month'?monthLabel(k):k).join(', ');
 if(label.length>27)label=F[dim].length+' '+({proj:'projects',bank:'banks',inst:'installments',day:'days',month:'months',year:'years'})[dim];
 const width=label.length*8.2+49;
 s+=link('drop:'+dim,left,771,width,30,'Clear '+label,R(left,771,width,30,15,sh)+T(left+14,791,label,12.5,gold,680)+T(left+width-19,791,'×',16,gold,700,'middle'));left+=width+9;
 }
 s+=link('reset',1227,771,179,30,'Clear selection',T(1396,791,'Clear all    ×',13.6,gold,700,'end'));
 }else{
 s+=O(37,786,3.5,gold)+T(51,791,bi?(m.special?'This project has cash sales only.':'Select a bar, slice or table row to filter this page.    /    Currency in EGP'):m.note,12.8,mid,540);
 s+=link('go:-1',1287,769,122,36,'Intro',O(1300,786,8,'none',gold,1.2)+L(1298,783,1303,786,gold,1.3)+L(1298,789,1303,786,gold,1.3)+T(1321,791,bi?'View cover':'Replay film',13,gold,660))}
 if(!bi)s+=link('multi',1043,771,206,31,'Toggle multi-select',R(1043,771,206,31,15,m.multi?mint:soft)+T(1146,791,m.multi?'Multi-select   •   On':'Multi-select    /    Ctrl + click',12.3,m.multi?ink:mid,620,'middle'));
 return {art:svg(s),hot,spec}
}
