(function(){
'use strict';
var D=window.EGY,G=D.govs,P=D.P,NS='http://www.w3.org/2000/svg';
var byId={};G.forEach(function(g){byId[g.id]=g;g.dens=g.pop/g.area;});
var TOTAL_POP=G.reduce(function(a,g){return a+g.pop;},0);   // 106,668,704
var TOTAL_AREA=1010407;                                      // km2, CAPMAS total as listed
var URBAN_TOTAL=42.7;
var DESERT=['EG-MT','EG-WAD','EG-BA','EG-SIN','EG-JS'];
var CAPREG=['EG-C','EG-GZ','EG-KB'];
var sortedBy=function(k,dir){return G.slice().sort(function(a,b){return dir*(b[k]-a[k]);});};
var TOP5=sortedBy('pop',1).slice(0,5).map(function(g){return g.id;});
var DENS5=sortedBy('dens',1).slice(0,5).map(function(g){return g.id;});
var URB=['EG-C','EG-PTS','EG-SUZ'];
var URBLOW=sortedBy('urban',-1).slice(0,3).map(function(g){return g.id;});
var VALLEY=G.filter(function(g){return DESERT.indexOf(g.id)<0;}).map(function(g){return g.id;});

var lang=(function(){try{var s=localStorage.getItem('egy-lang');if(s)return s;}catch(e){}return 'en';})();
var T={
en:{brand:'Where Egypt Lives',skip:'Skip to explore',toggle:'العربية',
 gov:'governorates',km:'km²',per:'per km²',ppl:'people',
 pop:'Population',area:'Area',dens:'Density',urb:'Urban share',cap:'Capital',urbY:'Urban (2016)',
 m_pop:'Population',m_dens:'Density',m_urb:'Urban',
 lg_pop:'People per governorate',lg_dens:'People per km² (log scale)',lg_urb:'Urban share of population (2016)',
 steps:{
  hero:{k:'Egypt, in numbers',t:'Where Egypt lives',p:'Twenty-seven governorates, one river, and a population that is anything but evenly spread. Scroll to see where more than a hundred million people actually live.',cue:'Scroll'},
  area:{k:'The land',t:'A million square kilometres',p:'Egypt covers <b>1,010,407 km²</b> across 27 governorates. Each shape on this map is a unit of local government, from the single-city governorates of the north to the giant desert provinces of the south and west.',unit:'km²'},
  pop:{k:'The people',t:'One hundred and seven million',p:'The latest official estimate puts Egypt at <b>106.7 million people</b> (CAPMAS, November 2023). The colour of each governorate shows how many of them live there. The brightest ones are not where you might expect from the size of the map.',unit:'people'},
  valley:{k:'The river',t:'A ribbon of life',p:'The Nile runs south to north and fans out into the Delta. <b>{p}% of Egyptians</b> live in the 22 governorates along the river, the Delta and the Suez Canal. Only {a}% of Egypt\u2019s land is inhabited.',cap1:'Inhabited land',cap2:'Everything else',n:'Inhabited land is 7.8% of the total area (CAPMAS, 2014).'},
  empty:{k:'The quiet quarter',t:'Most of the map, almost nobody',p:'Five desert and frontier governorates make up <b>{d}% of Egypt\u2019s area</b>. New Valley alone is {a}% of the country, with only {p}% of its people.',cap1:'Share of area',cap2:'Share of people',l1:'Five governorates',l2:'New Valley'},
  capital:{k:'The capital region',t:'Greater Cairo',p:'Cairo, Giza and Qalyubiyya sit around the point where the Nile splits into the Delta. Together they hold <b>{p}% of Egypt\u2019s people</b> on a tiny fraction of its land.',unit:'people',n:'Sum of the three governorates\u2019 November 2023 estimates.'},
  top:{k:'The giants',t:'Five governorates, two in every five Egyptians',p:'The five most populous governorates hold <b>{p}% of all Egyptians</b>. Cairo and Giza lead, but the next three are Delta and Upper Egypt provinces most visitors never see.',n:'CAPMAS estimates, November 2023.'},
  dens:{k:'The squeeze',t:'Density, on a log scale',p:'Qalyubiyya packs <b>{a} people into every km\u00b2</b>. In New Valley it is <b>{b}</b>. That is a gap of almost eight thousand times.',n:'Estimated population divided by governorate area, November 2023.'},
  urban:{k:'City or village',t:'Egypt is still mostly rural',p:'<b>42.7%</b> of Egyptians lived in urban areas at the 2016 count. Cairo, Port Said and Suez are entirely urban. Minya, Beheira and Qena are about one-fifth.',n:'CAPMAS, Egypt in Figures 2015 (2016 population by urban and rural).'},
  cities:{k:'The places',t:'The cities that anchor it',p:'From the Mediterranean coast to the first cataract at Aswan, and from the oasis of Siwa to the Red Sea resorts. Every dot here sits where the people and the river meet the sea and the desert.'},
  explore:{k:'Your turn',t:'Explore every governorate',p:'Switch the colour metric, pick a governorate from the list, or tap the map. Hover on desktop, tap on a phone.',pick:'Choose a governorate',none:'Tap a governorate on the map to see its numbers.'}
 },
 foot:'Sources and notes',
 srcs:['Population (November 2023 estimates), area and capitals: CAPMAS, as compiled on Wikipedia, <a href="https://en.wikipedia.org/wiki/Governorates_of_Egypt" target="_blank" rel="noopener">Governorates of Egypt</a>.','Urban share and inhabited-area figures: CAPMAS, Egypt in Figures 2015 (urban/rural 2016; inhabited area 2014), via the same page.','Boundaries: geoBoundaries gbOpen Egypt ADM1 (OpenStreetMap contributors, ODbL), simplified and embedded in this page.','Nile course and city markers are schematic, drawn from approximate coordinates.','Derived figures (shares, sums, density) are computed from the numbers above.']},
ar:{brand:'أين يعيش المصريون',skip:'انتقل إلى الاستكشاف',toggle:'English',
 gov:'محافظة',km:'كم²',per:'لكل كم²',ppl:'نسمة',
 pop:'السكان',area:'المساحة',dens:'الكثافة',urb:'نسبة الحضر',cap:'العاصمة',urbY:'الحضر (٢٠١٦)',
 m_pop:'السكان',m_dens:'الكثافة',m_urb:'الحضر',
 lg_pop:'عدد السكان في كل محافظة',lg_dens:'نسمة لكل كم² (مقياس لوغاريتمي)',lg_urb:'نسبة الحضر من السكان (٢٠١٦)',
 steps:{
  hero:{k:'مصر بالأرقام',t:'أين يعيش المصريون',p:'سبع وعشرون محافظة ونهر واحد، وسكان لا يتوزعون بالتساوي أبدا. انزل لتعرف أين يعيش أكثر من مئة مليون إنسان فعلا.',cue:'مرر للأسفل'},
  area:{k:'الأرض',t:'مليون كيلومتر مربع',p:'تغطي مصر <b>١٬٠١٠٬٤٠٧ كم²</b> موزعة على ٢٧ محافظة. كل شكل على الخريطة وحدة إدارة محلية، من المحافظات المدنية الصغيرة في الشمال إلى المحافظات الصحراوية الشاسعة في الجنوب والغرب.',unit:'كم²'},
  pop:{k:'الناس',t:'مئة وسبعة ملايين',p:'أحدث تقدير رسمي يضع عدد السكان عند <b>١٠٦٫٧ مليون نسمة</b> (الجهاز المركزي للتعبئة العامة والإحصاء، نوفمبر ٢٠٢٣). لون كل محافظة يبيّن عدد من يعيشون فيها، والأكثر إشراقا ليس حيث تتوقع من حجمها على الخريطة.',unit:'نسمة'},
  valley:{k:'النهر',t:'شريط من الحياة',p:'يجري النيل من الجنوب إلى الشمال ثم يتفرع في الدلتا. يعيش <b>{p}٪ من المصريين</b> في ٢٢ محافظة على النهر والدلتا وقناة السويس، بينما المساحة المأهولة من مصر {a}٪ فقط.',cap1:'المساحة المأهولة',cap2:'باقي المساحة',n:'المساحة المأهولة ٧٫٨٪ من إجمالي المساحة (الجهاز المركزي للتعبئة العامة والإحصاء، ٢٠١٤).'},
  empty:{k:'الربع الخالي',t:'معظم الخريطة وكاد لا أحد',p:'خمس محافظات صحراوية وحدودية تشكل <b>{d}٪ من مساحة مصر</b>. الوادي الجديد وحدها {a}٪ من مساحة البلاد، وفيها {p}٪ فقط من سكانها.',cap1:'نسبة المساحة',cap2:'نسبة السكان',l1:'خمس محافظات',l2:'الوادي الجديد'},
  capital:{k:'إقليم العاصمة',t:'القاهرة الكبرى',p:'القاهرة والجيزة والقليوبية حول النقطة التي يتفرع عندها النيل إلى الدلتا. معا تضم <b>{p}٪ من سكان مصر</b> على جزء ضئيل من مساحتها.',unit:'نسمة',n:'مجموع تقديرات المحافظات الثلاث في نوفمبر ٢٠٢٣.'},
  top:{k:'العمالقة',t:'خمس محافظات وأربعة من كل عشرة مصريين',p:'أكثر خمس محافظات سكانا تضم <b>{p}٪ من المصريين</b>. القاهرة والجيزة في المقدمة، ثم ثلاث محافظات من الدلتا والصعيد.',n:'تقديرات الجهاز المركزي للتعبئة العامة والإحصاء، نوفمبر ٢٠٢٣.'},
  dens:{k:'الزحام',t:'الكثافة بمقياس لوغاريتمي',p:'في القليوبية <b>{a} نسمة في كل كم²</b>. وفي الوادي الجديد <b>{b}</b>. فرق يقارب ثمانية آلاف ضعف.',n:'عدد السكان المقدّر مقسوما على مساحة المحافظة، نوفمبر ٢٠٢٣.'},
  urban:{k:'مدينة أم قرية',t:'مصر ما زالت ريفية في معظمها',p:'<b>٤٢٫٧٪</b> من المصريين كانوا يعيشون في الحضر عند تعداد ٢٠١٦. القاهرة وبورسعيد والسويس حضرية بالكامل، بينما المنيا والبحيرة وقنا حوالي الخُمس.',n:'الجهاز المركزي للتعبئة العامة والإحصاء، مصر بالأرقام ٢٠١٥ (سكان ٢٠١٦ حضر وريف).'},
  cities:{k:'الأماكن',t:'المدن التي ترتكز عليها',p:'من ساحل المتوسط إلى الشلال الأول في أسوان، ومن واحة سيوة إلى منتجعات البحر الأحمر. كل نقطة هنا حيث يلتقي الناس والنهر بالبحر والصحراء.'},
  explore:{k:'دورك الآن',t:'استكشف كل محافظة',p:'بدّل مقياس اللون، أو اختر محافظة من القائمة، أو المس الخريطة. مرر المؤشر على الحاسوب، والمس على الهاتف.',pick:'اختر محافظة',none:'المس محافظة على الخريطة لترى أرقامها.'}
 },
 foot:'المصادر وملاحظات',
 srcs:['السكان (تقديرات نوفمبر ٢٠٢٣) والمساحة والعواصم: الجهاز المركزي للتعبئة العامة والإحصاء، كما جُمعت في <a href="https://en.wikipedia.org/wiki/Governorates_of_Egypt" target="_blank" rel="noopener">Governorates of Egypt</a> على ويكيبيديا.','نسبة الحضر والمساحة المأهولة: مصر بالأرقام ٢٠١٥ (حضر وريف ٢٠١٦، مساحة مأهولة ٢٠١٤)، عبر الصفحة نفسها.','الحدود: geoBoundaries لمحافظات مصر (مساهمو OpenStreetMap، رخصة ODbL)، بعد التبسيط وتضمينها في الصفحة.','مسار النيل ومواقع المدن تخطيطية ومرسومة بإحداثيات تقريبية.','الأرقام المشتقة (النسب والمجاميع والكثافة) محسوبة من الأرقام أعلاه.']}
};
var T0=function(){return T[lang];};
var nf=function(n,d){d=d||0;return n.toLocaleString(lang==='ar'?'ar-EG':'en-US',{maximumFractionDigits:d,minimumFractionDigits:d});};
var pc=function(n,d){return nf(n,d===undefined?1:d);};
var PS=function(){return lang==='ar'?'٪':'%';};
var gname=function(g){return lang==='ar'?g.ar:g.en;};
var cname=function(g){return lang==='ar'?g.capAr:g.capEn;};
var mil=function(n){return nf(n/1e6,2)+(lang==='ar'?' م':'M');};

// derived facts
var desertPop=DESERT.reduce(function(a,id){return a+byId[id].pop;},0);
var F={
  valleyPct:(TOTAL_POP-desertPop)/TOTAL_POP*100,
  nvArea:byId['EG-WAD'].area/TOTAL_AREA*100,
  nvPop:byId['EG-WAD'].pop/TOTAL_POP*100,
  desertArea:DESERT.reduce(function(a,id){return a+byId[id].area;},0)/TOTAL_AREA*100,
  capPop:CAPREG.reduce(function(a,id){return a+byId[id].pop;},0),
  topPop:TOP5.reduce(function(a,id){return a+byId[id].pop;},0)
};
F.capPct=F.capPop/TOTAL_POP*100;F.topPct=F.topPop/TOTAL_POP*100;

// ---- metrics
var maxPop=Math.max.apply(0,G.map(function(g){return g.pop;})),minPop=Math.min.apply(0,G.map(function(g){return g.pop;}));
var maxD=Math.max.apply(0,G.map(function(g){return g.dens;})),minD=Math.min.apply(0,G.map(function(g){return g.dens;}));
var STOPS=[[22,50,58],[31,127,134],[232,182,80],[255,125,69]];
function ramp(t){t=Math.max(0,Math.min(1,t));var n=STOPS.length-1,i=Math.min(n-1,Math.floor(t*n)),f=t*n-i,a=STOPS[i],b=STOPS[i+1];
  return 'rgb('+[0,1,2].map(function(k){return Math.round(a[k]+(b[k]-a[k])*f);}).join(',')+')';}
var METRIC={
  pop:function(g){return ramp(Math.sqrt((g.pop-minPop)/(maxPop-minPop)));},
  dens:function(g){return ramp((Math.log(g.dens)-Math.log(minD))/(Math.log(maxD)-Math.log(minD)));},
  urb:function(g){return ramp((g.urban-18)/(100-18));}
};

// ---- svg build
var svg=document.getElementById('map'),stage=document.getElementById('stage'),wrap=document.getElementById('mapwrap');
svg.setAttribute('viewBox','0 0 '+D.W+' '+D.H);
function el(n,a,p){var e=document.createElementNS(NS,n);for(var k in a)e.setAttribute(k,a[k]);if(p)p.appendChild(e);return e;}
var gGrat=el('g',{},svg),gGov=el('g',{id:'govs'},svg),gNile=el('g',{},svg),gRing=el('g',{},svg),gPin=el('g',{},svg),gLbl=el('g',{},svg);
function proj(lon,lat){return [(lon-P.lon0)*P.k*P.s,(P.lat1-lat)*P.s];}
for(var lo=26;lo<=36;lo+=2){var a=proj(lo,22),b=proj(lo,31.8);el('path',{d:'M'+a[0]+' '+a[1]+'L'+b[0]+' '+b[1],class:'grat'},gGrat);}
for(var la=22;la<=31;la+=2){var c=proj(24.6,la),d=proj(37,la);el('path',{d:'M'+c[0]+' '+c[1]+'L'+d[0]+' '+d[1],class:'grat'},gGrat);}
var paths={};
G.forEach(function(g){var p=el('path',{d:g.d,class:'gov','data-id':g.id,pathLength:1},gGov);paths[g.id]=p;});
var niles=D.nile.map(function(d){return el('path',{d:d,class:'nile',pathLength:1},gNile);});

// ---- camera
var view={x:0,y:0,w:D.W,h:D.H},target=null,anim=null;
function boxOfIds(ids){var x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;ids.forEach(function(id){var b=paths[id].getBBox();x0=Math.min(x0,b.x);y0=Math.min(y0,b.y);x1=Math.max(x1,b.x+b.width);y1=Math.max(y1,b.y+b.height);});return [x0,y0,x1-x0,y1-y0];}
function boxOfLL(a){var p=proj(a[0],a[3]),q=proj(a[2],a[1]);return [p[0],p[1],q[0]-p[0],q[1]-p[1]];}
function fitBox(b,pad){var cw=wrap.clientWidth||600,ch=wrap.clientHeight||600,asp=cw/ch,w=b[2]*(1+pad),h=b[3]*(1+pad);
  if(w/h<asp)w=h*asp;else h=w/asp;return {x:b[0]+b[2]/2-w/2,y:b[1]+b[3]/2-h/2,w:w,h:h};}
function applyView(v){svg.setAttribute('viewBox',v.x.toFixed(2)+' '+v.y.toFixed(2)+' '+v.w.toFixed(2)+' '+v.h.toFixed(2));svg.style.setProperty('--u',(v.w/(wrap.clientWidth||600)).toFixed(4));}
function flyTo(t,instant){target=t;if(anim)cancelAnimationFrame(anim);
  if(instant){view=t;applyView(view);return;}
  var s={x:view.x,y:view.y,w:view.w,h:view.h},t0=performance.now(),dur=1200;
  (function f(now){var k=Math.min(1,(now-t0)/dur),e=k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2;
    view={x:s.x+(t.x-s.x)*e,y:s.y+(t.y-s.y)*e,w:s.w+(t.w-s.w)*e,h:s.h+(t.h-s.h)*e};applyView(view);
    if(k<1)anim=requestAnimationFrame(f);})(t0);}

// ---- overlays
function clear(g){while(g.firstChild)g.removeChild(g.firstChild);}
function rings(ids,sel){ids.forEach(function(id){el('path',{d:byId[id].d,class:'ring'+(sel?' sel':'')},gRing);});}
function placeLabels(items,tv){ // items: [{x,y,text}] collision-avoiding, in units at target view
  var u=tv.w/(wrap.clientWidth||600),fs=13*u,placed=[];
  var cand=function(w,h){var m=7*u,r=[];[[1,0],[-1,0],[0,-1],[0,1],[1,-1],[1,1],[-1,-1],[-1,1]].forEach(function(o){[1,2.2,3.6].forEach(function(k){r.push([o[0],o[1],k]);});});return r;};
  items.forEach(function(it,ii){
    var w=it.text.length*(lang==='ar'?.66:.62)*fs+2*u,h=fs*1.25,m=(it.pin?12:7)*u,best=null;
    var cs=cand(w,h);
    for(var i=0;i<cs.length&&!best;i++){var o=cs[i],ax=o[0],ay=o[1],k=o[2];
      var cx=it.x+ax*m*k+(ax>0?0:ax<0?-w:-w/2),cy=it.y+ay*(h*0.9)*k+(ay>0?h*0.9:ay<0?-h*0.1:h*0.35);
      var r={x:cx,y:cy-h,w:w,h:h};
      var vm=4*u;if(r.x<tv.x+vm||r.x+r.w>tv.x+tv.w-vm||r.y<tv.y+vm||r.y+r.h>tv.y+tv.h-vm)continue;
      var pr_=7*u;var hit=items.some(function(o,oi){return oi!==ii&&r.x<o.x+pr_&&r.x+r.w>o.x-pr_&&r.y<o.y+pr_&&r.y+r.h>o.y-pr_;})||placed.some(function(q){return r.x<q.x+q.w&&r.x+r.w>q.x&&r.y<q.y+q.h&&r.y+r.h>q.y;});
      if(!hit){best={r:r,ax:ax,k:k,ay:ay,cx:cx,cy:cy};}
    }
    if(!best){var cx0=it.x+m,cy0=it.y+h*.35;best={r:{x:cx0,y:cy0-h,w:w,h:h},ax:1,k:1,ay:0,cx:cx0,cy:cy0};}
    placed.push(best.r);
    var t=el('text',{x:best.cx,y:best.cy,class:'lbl','text-anchor':best.ax<0?'end':best.ax===0?'middle':'start'},gLbl);t.textContent=it.text;
    if(best.k>1||best.ay!==0){var lx=best.r.x+(best.ax<0?best.r.w:best.ax===0?best.r.w/2:0),ly=best.r.y+best.r.h/2;el('line',{x1:it.x,y1:it.y,x2:lx,y2:ly,class:'lead'},gLbl);}
    el('circle',{cx:it.x,cy:it.y,r:3.2*u,class:'ldot'},gLbl);
  });
}
function labelGovs(ids,tv){placeLabels(ids.map(function(id){var g=byId[id];return {x:g.cx,y:g.cy,text:gname(g)};}),tv);}
function pins(tv){var u=tv.w/(wrap.clientWidth||600),MOB=['Cairo','Alexandria','Port Said','Luxor','Aswan','Siwa','Hurghada','Sharm El Sheikh'],items=D.cities.filter(function(c){return c.en!=='Mansoura'&&(window.innerWidth>900||MOB.indexOf(c.en)>=0);}).map(function(c){return {x:c.x,y:c.y,text:lang==='ar'?c.ar:c.en,c:c};});
  items.forEach(function(it,i){var g=el('g',{class:'pin',style:'animation-delay:'+(i*130)+'ms'},gPin);
    el('circle',{cx:it.x,cy:it.y,r:5*u,class:'pulse'},g);el('circle',{cx:it.x,cy:it.y,r:4.2*u,class:'core'},g);});
  placeLabels(items.map(function(i){return {x:i.x,y:i.y,text:i.text,pin:1};}),tv);
  Array.prototype.forEach.call(gLbl.querySelectorAll('.ldot'),function(d){d.setAttribute('r',0);});
}

// ---- steps
var STEPS=[
 {id:'hero',view:null,metric:null,legend:false,nile:false,first:true},
 {id:'area',view:null,metric:null,legend:false,nile:false},
 {id:'pop',view:null,metric:'pop',legend:true,nile:false},
 {id:'valley',view:null,metric:'pop',legend:true,nile:true,dim:DESERT},
 {id:'empty',view:null,metric:'pop',legend:true,nile:false,hi:DESERT,label:DESERT,dimOthers:true},
 {id:'capital',view:[29.6,29.5,33.0,31.7],metric:'pop',legend:true,nile:true,hi:CAPREG,label:CAPREG,dimOthers:true},
 {id:'top',view:null,metric:'pop',legend:true,nile:false,hi:TOP5,label:TOP5,dimOthers:true},
 {id:'dens',view:null,metric:'dens',legend:true,nile:false,hi:DENS5,label:DENS5,dimOthers:true},
 {id:'urban',view:null,metric:'urb',legend:true,nile:false,hi:URB.concat(URBLOW),label:URB.concat(URBLOW),dimOthers:true},
 {id:'cities',view:null,metric:'pop',legend:true,nile:true,pins:true,dimAll:false},
 {id:'explore',view:null,metric:'pop',legend:true,nile:false,explore:true,last:true}
];
var stepsEl=document.getElementById('steps'),cur=-1,metric='pop',selected=null;

function bar(label,val,max,txt,cls){return '<div class="bar '+(cls||'')+'"><span class="l">'+label+'</span><div class="t"><i style="--w:'+Math.max(1.5,val/max*100).toFixed(1)+'%"></i></div><b>'+txt+'</b></div>';}
function sub(s,o){return s.replace(/\{(\w+)\}/g,function(m,k){return o[k];});}
function cardHTML(s,i){
  var t=T0(),c=t.steps[s.id],h='';
  var kick='<div class="kick">'+c.k+'</div>',title=(s.id==='hero'?'<h1>':'<h2>')+c.t+(s.id==='hero'?'</h1>':'</h2>');
  var p=c.p;
  switch(s.id){
   case 'hero':
     h=kick+title+'<p>'+p+'</p><div class="big"><span class="num" data-to="27">0</span><span class="unit">'+t.gov+'</span></div><div class="cue"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M12 4v14m0 0l-6-6m6 6l6-6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>'+c.cue+'</div>';break;
   case 'area':
     h=kick+title+'<div class="big"><span class="num" data-to="'+TOTAL_AREA+'">0</span><span class="unit">'+c.unit+'</span></div><p>'+p+'</p>';break;
   case 'pop':
     h=kick+title+'<div class="big"><span class="num" data-to="'+TOTAL_POP+'">0</span><span class="unit">'+c.unit+'</span></div><p>'+p+'</p>';break;
   case 'valley':
     h=kick+title+'<p>'+sub(p,{p:pc(F.valleyPct),a:pc(7.8)})+'</p><div class="split"><div class="t"><i style="--w:7.8%"></i></div><div class="cap"><span><b>7.8%</b> '+c.cap1+'</span><span>'+c.cap2+'</span></div></div><div class="note">'+c.n+'</div>';
     h=h.replace('<b>7.8%</b>','<b>'+pc(7.8)+(lang==='ar'?'٪':'%')+'</b>');break;
   case 'empty':
     h=kick+title+'<p>'+sub(p,{a:pc(F.nvArea),p:pc(F.nvPop,2),d:pc(F.desertArea)})+'</p><div class="bars">'+
       '<div class="bar ember"><span class="l">'+c.cap1+'</span><div class="t"><i style="--w:'+F.nvArea.toFixed(1)+'%"></i></div><b>'+pc(F.nvArea)+PS()+'</b></div>'+
       '<div class="bar cool"><span class="l">'+c.cap2+'</span><div class="t"><i style="--w:1.5%"></i></div><b>'+pc(F.nvPop,2)+PS()+'</b></div></div>'+
       '<div class="note">'+(lang==='ar'?'الوادي الجديد: نسبة مساحتها من مصر، ونسبة سكانها من سكان مصر.':'New Valley: its share of Egypt\u2019s area, and its share of Egypt\u2019s people.')+'</div>';break;
   case 'capital':
     h=kick+title+'<div class="big"><span class="num" data-to="'+F.capPop+'">0</span><span class="unit">'+c.unit+'</span></div><p>'+sub(p,{p:pc(F.capPct)})+'</p><div class="note">'+c.n+'</div>';break;
   case 'top':
     h=kick+title+'<p>'+sub(p,{p:pc(F.topPct)})+'</p><div class="bars">'+TOP5.map(function(id){var g=byId[id];return bar(gname(g),g.pop,maxPop,mil(g.pop));}).join('')+'</div><div class="note">'+c.n+'</div>';break;
   case 'dens':
     h=kick+title+'<p>'+sub(p,{a:nf(byId['EG-KB'].dens),b:nf(byId['EG-WAD'].dens,1)})+'</p><div class="bars">'+DENS5.map(function(id){var g=byId[id];return bar(gname(g),g.dens,maxD,nf(g.dens),'ember');}).join('')+'</div><div class="note">'+c.n+'</div>';break;
   case 'urban':
     h=kick+title+'<p>'+p+'</p><div class="bars">'+URB.concat(URBLOW).map(function(id){var g=byId[id];return bar(gname(g),g.urban,100,pc(g.urban)+(lang==='ar'?'٪':'%'),g.urban>90?'':'cool');}).join('')+'</div><div class="note">'+c.n+'</div>';break;
   case 'cities':
     h=kick+title+'<p>'+p+'</p>';break;
   case 'explore':
     h=kick+title+'<p>'+p+'</p><div class="seg" role="tablist">'+['pop','dens','urb'].map(function(m){return '<button type="button" data-m="'+m+'" class="'+(m===metric?'on':'')+'">'+t['m_'+m]+'</button>';}).join('')+'</div>'+
       '<select class="pick" id="pick" aria-label="'+c.pick+'"><option value="">'+c.pick+'</option>'+G.slice().sort(function(a,b){return gname(a).localeCompare(gname(b),lang);}).map(function(g){return '<option value="'+g.id+'">'+gname(g)+'</option>';}).join('')+'</select>'+
       '<div class="detail" id="detail"></div>';break;
  }
  return '<div class="card">'+h+'</div>';
}
function renderSteps(){
  stepsEl.innerHTML='';
  STEPS.forEach(function(s,i){var sec=document.createElement('section');sec.className='step'+(s.first?' first':'')+(s.last?' last':'');sec.id=s.id;sec.innerHTML=cardHTML(s,i);stepsEl.appendChild(sec);});
  if(cur>=0)stepsEl.children[cur].classList.add('on');
  var seg=stepsEl.querySelector('.seg');
  if(seg)seg.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;setMetric(b.dataset.m);});
  var pk=document.getElementById('pick');
  if(pk){pk.value=selected||'';pk.addEventListener('change',function(){select(pk.value||null);});}
  renderDetail();
}
function setMetric(m){metric=m;paintMetric();Array.prototype.forEach.call(document.querySelectorAll('.seg button'),function(b){b.classList.toggle('on',b.dataset.m===m);});legend(m);}
function paintMetric(){var f=metric&&METRIC[metric];G.forEach(function(g){paths[g.id].style.fill=f?f(g):'';});}
function legend(m){var t=T0(),L=document.getElementById('legend');
  if(!m){L.classList.add('hide');return;}L.classList.remove('hide');
  document.getElementById('lgTitle').textContent=t['lg_'+m];
  var mn,mx;
  if(m==='pop'){mn=nf(minPop);mx=nf(maxPop);}else if(m==='dens'){mn=nf(minD,1);mx=nf(maxD);}else{mn=nf(18.9,1)+(lang==='ar'?'٪':'%');mx=nf(100,0)+(lang==='ar'?'٪':'%');}
  document.getElementById('lgMin').textContent=mn;document.getElementById('lgMax').textContent=mx;}
function detailHTML(g){var t=T0();
  return '<h3>'+gname(g)+'</h3><div class="sub">'+t.cap+': '+cname(g)+'</div><dl><dt>'+t.pop+'</dt><dd>'+nf(g.pop)+'</dd><dt>'+t.area+'</dt><dd>'+nf(g.area)+' '+t.km+'</dd><dt>'+t.dens+'</dt><dd>'+nf(g.dens,g.dens<10?1:0)+' '+t.per+'</dd><dt>'+t.urbY+'</dt><dd>'+pc(g.urban)+(lang==='ar'?'٪':'%')+'</dd></dl>';}
function renderDetail(){var d=document.getElementById('detail');if(!d)return;d.innerHTML=selected?detailHTML(byId[selected]):'<div class="empty-d">'+T0().steps.explore.none+'</div>';}
function select(id){selected=id;var pk=document.getElementById('pick');if(pk)pk.value=id||'';renderDetail();
  if(STEPS[cur]&&STEPS[cur].explore){clear(gRing);if(id)rings([id],true);}}

function countUp(card){Array.prototype.forEach.call(card.querySelectorAll('.num[data-to]'),function(n){
  var to=+n.dataset.to,t0=performance.now(),dur=1700;
  (function f(now){var k=Math.min(1,(now-t0)/dur),e=1-Math.pow(1-k,3);n.textContent=nf(Math.round(to*e));if(k<1)requestAnimationFrame(f);})(t0);});}

function activate(i,force){
  if(i===cur&&!force)return;
  var prev=cur;cur=i;var s=STEPS[i],t=T0();
  Array.prototype.forEach.call(stepsEl.children,function(c,k){c.classList.toggle('on',k===i);});
  svg.classList.remove('draw');
  if(i===0&&prev<0){svg.classList.add('draw');}
  metric=s.explore?metric:s.metric;
  if(s.explore&&!metric)metric='pop';
  paintMetric();legend(s.metric||s.explore?metric:null);
  var dimIds=s.hi&&s.dimOthers?G.map(function(g){return g.id;}).filter(function(id){return s.hi.indexOf(id)<0;}):(s.dim||[]);
  G.forEach(function(g){paths[g.id].classList.toggle('dim',dimIds.indexOf(g.id)>=0);});
  niles.forEach(function(n,k){n.classList.remove('on');if(s.nile){void n.getBoundingClientRect();n.classList.add('on');}});
  var v=s.view?fitBox(boxOfLL(s.view),0.04):fitBox([0,0,D.W,D.H],0.02);
  flyTo(v,prev<0);
  clear(gRing);clear(gLbl);clear(gPin);
  if(s.hi)rings(s.hi);
  if(s.label)labelGovs(s.label,v);
  if(s.pins)pins(v);
  if(s.explore&&selected)rings([selected],true);
  var card=stepsEl.children[i].querySelector('.card');if(card&&(['hero','area','pop','capital'].indexOf(s.id)>=0))countUp(card);
}

// ---- scroll
var ticking=false;
function line(){var mobile=window.innerWidth<=900;if(!mobile)return window.innerHeight*.5;var sb=stage.getBoundingClientRect().bottom;return sb+(window.innerHeight-sb)*.3;}
function onScroll(){if(ticking)return;ticking=true;requestAnimationFrame(function(){ticking=false;
  var y=line(),best=0,bd=1e9;
  Array.prototype.forEach.call(stepsEl.children,function(c,k){var r=c.getBoundingClientRect();
    var card=c.querySelector('.card').getBoundingClientRect(),mid=(card.top+card.bottom)/2;
    var d=(y>=card.top&&y<=card.bottom)?0:Math.min(Math.abs(y-card.top),Math.abs(y-card.bottom));
    if(window.innerWidth>900)d=Math.abs(y-mid);
    if(d<bd){bd=d;best=k;}});
  activate(best);});}
window.addEventListener('scroll',onScroll,{passive:true});
window.addEventListener('resize',function(){var s=STEPS[Math.max(cur,0)];var v=s.view?fitBox(boxOfLL(s.view),0.04):fitBox([0,0,D.W,D.H],0.02);flyTo(v,true);if(cur>=0)activate(cur,true);});

// ---- tooltip
var tip=document.getElementById('tip'),pinned=false;
function tipHTML(g){var t=T0();return '<h4>'+gname(g)+'</h4><div class="r"><span>'+t.pop+'</span><b>'+nf(g.pop)+'</b></div><div class="r"><span>'+t.area+'</span><b>'+nf(g.area)+' '+t.km+'</b></div><div class="r"><span>'+t.dens+'</span><b>'+nf(g.dens,g.dens<10?1:0)+'</b></div><div class="r"><span>'+t.urbY+'</span><b>'+pc(g.urban)+(lang==='ar'?'٪':'%')+'</b></div>';}
function showTip(g,e){tip.innerHTML=tipHTML(g);tip.classList.add('show');
  var r=wrap.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top,w=tip.offsetWidth,h=tip.offsetHeight;
  var px=x+16;if(px+w>r.width-4)px=x-w-16;if(px<4)px=4;
  var py=y+16;if(py+h>r.height-4)py=y-h-16;if(py<4)py=4;
  tip.style.left=px+'px';tip.style.top=py+'px';}
svg.addEventListener('pointermove',function(e){var p=e.target.closest&&e.target.closest('.gov');if(p&&e.pointerType!=='touch')showTip(byId[p.dataset.id],e);else if(e.pointerType!=='touch')tip.classList.remove('show');});
svg.addEventListener('pointerleave',function(e){if(e.pointerType!=='touch')tip.classList.remove('show');});
svg.addEventListener('click',function(e){var p=e.target.closest&&e.target.closest('.gov');
  if(!p){tip.classList.remove('show');return;}
  var g=byId[p.dataset.id];showTip(g,e);if(e.pointerType==='touch'||('ontouchstart' in window)){clearTimeout(pinned);pinned=setTimeout(function(){tip.classList.remove('show');},3800);}
  if(STEPS[cur]&&STEPS[cur].explore)select(g.id);});

// ---- language
function applyLang(){var h=document.documentElement;h.lang=lang;h.dir=lang==='ar'?'rtl':'ltr';
  document.querySelectorAll('[data-i]').forEach(function(n){n.textContent=T0()[n.dataset.i];});
  document.getElementById('langLabel').textContent=T0().toggle;document.title=T0().brand;
  svg.setAttribute('aria-label',lang==='ar'?'خريطة مصر':'Map of Egypt');
  var f=document.getElementById('foot');f.innerHTML='<h3>'+T0().foot+'</h3><ul>'+T0().srcs.map(function(s){return '<li>'+s+'</li>';}).join('')+'</ul>';}
document.getElementById('lang').addEventListener('click',function(){lang=lang==='ar'?'en':'ar';try{localStorage.setItem('egy-lang',lang);}catch(e){}
  applyLang();renderSteps();tip.classList.remove('show');activate(cur<0?0:cur,true);});

// init
applyLang();renderSteps();
document.fonts&&document.fonts.ready.then(function(){});
var v0=fitBox([0,0,D.W,D.H],0.02);flyTo(v0,true);
activate(0,true);
requestAnimationFrame(onScroll);
window.__egy={activate:activate,steps:STEPS};
})();
