(function(){
'use strict';
if (window.__NEXT_UI) return;

var clamp=function(v,a,b){return Math.min(b,Math.max(a,v));};
var lerp=function(a,b,t){return a+(b-a)*t;};
var smooth=function(a,b,x){var t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t);};
var easeInOut=function(t){return t<0.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;};
var reduceMotion=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var SECTIONS=6;

/* ---------------- copy ---------------- */
var I18N={
  ar:{
    title:'NEXT — استوديو هندسة إبداعية',
    navCta:'ابدأ مشروعًا', eyebrow:'استوديو هندسة إبداعية',
    h1:'نبني الخطوة التالية',
    sub:'مواقع شركات وتطبيقات تفاعلية وتجارب مدعومة بالذكاء الاصطناعي. نصمّمها ونبرمجها بأيدينا، من الفكرة حتى الإطلاق.',
    cta1:'ابدأ الرحلة', cta2:'تواصل معنا', hint:'مرّر للأسفل',
    workLabel:'المدار الأول · سجل الإطلاقات', workTitle:'أعمال مختارة',
    previewNote:'المشاريع تُدار من لوحة التحكم /admin. اضغط على أي قمر حول الكوكب لتبديل المشروع.',
    projects:[
      {type:'موقع شركة',name:'موقع [اسم العميل]',desc:'موقع تعريفي سريع التحميل، تنقّله واضح ويبرز خدمات الشركة وأعمالها.'},
      {type:'تطبيق تفاعلي',name:'تطبيق [اسم المشروع]',desc:'تطبيق ويب بواجهة سلسة، وكل شاشة فيه لها حالات وانتقالات مدروسة.'},
      {type:'تجربة ثلاثية الأبعاد',name:'تجربة [اسم المشروع]',desc:'تجربة غامرة داخل المتصفح تنقل الزائر بين مشاهد تتفاعل مع حركته.'},
      {type:'أداة بالذكاء الاصطناعي',name:'أداة [اسم المشروع]',desc:'واجهة تحاور المستخدم وتحلّل بياناته وتعيد له نتائج جاهزة للاستخدام.'}
    ],
    buildLabel:'المدار الثاني · ما نبنيه', buildTitle:'أربعة مسارات، فريق واحد',
    services:[
      {t:'مواقع الشركات',d:'هوية بصرية تتحول إلى موقع سريع ومتجاوب مع كل الشاشات.'},
      {t:'تطبيقات تفاعلية',d:'واجهات وحالات وانتقالات مبنية بعناية، من النموذج الأولي إلى النسخة النهائية.'},
      {t:'تجارب بالذكاء الاصطناعي',d:'نربط النماذج الذكية بمنتجك فتصبح جزءًا طبيعيًا من تجربة المستخدم.'},
      {t:'برمجة شاملة',d:'واجهات أمامية وخلفية وقواعد بيانات ونشر، كل ما يحتاجه المشروع ليعمل.'}
    ],
    duoLabel:'المدار الثالث · الفريق', duoTitle:'مطوّران اثنان',
    duoDesc:'الفكرة تصل مباشرة إلى من يبنيها، ولا شيء يضيع في الطريق. اضغط على أحد الكوكبين.',
    members:[
      {n:'[الاسم الأول]',r:'مطوّر برمجيات. واجهات ومشاريع شاملة.'},
      {n:'[الاسم الثاني]',r:'[التخصص]'}
    ],
    pathLabel:'المدار الرابع · المسار', pathTitle:'من الفكرة إلى الإطلاق',
    steps:[
      {t:'فهم الفكرة',d:'نحدد الهدف والجمهور وما يجب أن يحققه المشروع.'},
      {t:'نموذج أولي',d:'تشاهد شكل التجربة وحركتها قبل كتابة الكود النهائي.'},
      {t:'البناء',d:'نبرمج ونختبر على أجهزة وشاشات مختلفة.'},
      {t:'الإطلاق',d:'ننشر المشروع ونتابعه معك بعد الإطلاق.'}
    ],
    contactLabel:'البوابة · تواصل', contactTitle:'مشروعك التالي يبدأ من هنا.',
    contactSub:'أخبرنا عن فكرتك وسنرد عليك.',
    k1:'البريد', k2:'واتساب', k3:'GitHub',
    v1:'[name@domain.com]', v2:'[+000 000 000 000]', v3:'[github.com/username]',
    top:'العودة للبداية', langLabel:'EN', langAria:'Switch to English',
    nav0:'الانطلاق', nav1:'أعمالنا', nav2:'ما نبنيه', nav3:'الفريق', nav4:'المسار', nav5:'تواصل',
    navAria:'الأقسام', brandAria:'NEXT — العودة للبداية',
    moonAria:'القمر {n}: {name}', teamAria:'كوكب {n}: {name}',
    nojs:'هذه التجربة تحتاج إلى JavaScript.'
  },
  en:{
    title:'NEXT — Creative engineering studio',
    navCta:'Start a project', eyebrow:'Creative engineering studio',
    h1:"We build what's next.",
    sub:'Company websites, interactive apps and AI-powered experiences. Designed and coded by hand, from first idea to launch.',
    cta1:'Begin the journey', cta2:'Contact us', hint:'Scroll',
    workLabel:'Orbit 01 · Launch log', workTitle:'Selected work',
    previewNote:'Projects are managed from the dashboard at /admin. Click any moon around the planet to switch project.',
    projects:[
      {type:'Company website',name:'[Client] website',desc:'A fast company site with clear navigation that puts services and work up front.'},
      {type:'Interactive app',name:'[Project] app',desc:'A web app with a smooth interface, where every screen has considered states and transitions.'},
      {type:'3D experience',name:'[Project] experience',desc:'An immersive in-browser experience that moves the visitor through scenes reacting to their motion.'},
      {type:'AI-powered tool',name:'[Project] tool',desc:'An interface that talks with the user, analyses their data and returns results ready to use.'}
    ],
    buildLabel:'Orbit 02 · What we build', buildTitle:'Four paths, one team',
    services:[
      {t:'Company websites',d:'A brand identity turned into a fast site that adapts to every screen.'},
      {t:'Interactive apps',d:'Interfaces, states and transitions built with care, from prototype to final release.'},
      {t:'AI experiences',d:'We connect AI models to your product so they feel like a natural part of the user experience.'},
      {t:'Full-stack development',d:'Front end, back end, databases and deployment: everything a project needs to run.'}
    ],
    duoLabel:'Orbit 03 · The team', duoTitle:'Two builders',
    duoDesc:'Your idea goes straight to the people who build it. Click either planet.',
    members:[
      {n:'[First name]',r:'Software developer. Interfaces and full-stack projects.'},
      {n:'[Second name]',r:'[Specialty]'}
    ],
    pathLabel:'Orbit 04 · Process', pathTitle:'From idea to launch',
    steps:[
      {t:'Understand',d:'We define the goal, the audience and what the project has to achieve.'},
      {t:'Prototype',d:'You see the look and motion of the experience before the final code is written.'},
      {t:'Build',d:'We code and test on different devices and screen sizes.'},
      {t:'Launch',d:'We publish the project and stay with you after launch.'}
    ],
    contactLabel:'The gate · Contact', contactTitle:'Your next project starts here.',
    contactSub:'Tell us about your idea and we will get back to you.',
    k1:'Email', k2:'WhatsApp', k3:'GitHub',
    v1:'[name@domain.com]', v2:'[+000 000 000 000]', v3:'[github.com/username]',
    top:'Back to start', langLabel:'عربي', langAria:'التبديل إلى العربية',
    nav0:'Start', nav1:'Work', nav2:'Services', nav3:'Team', nav4:'Process', nav5:'Contact',
    navAria:'Sections', brandAria:'NEXT — back to start',
    moonAria:'Moon {n}: {name}', teamAria:'Planet {n}: {name}',
    nojs:'This experience needs JavaScript.'
  }
};

var lang = window.__SOLAR_LANG === 'en' ? 'en' : 'ar';
var dict=I18N[lang];
var state={sel:0, who:0, current:0};

function t(k){return dict[k];}
function fmt(s,n,name){return String(s).replace('{n}',n).replace('{name}',name);}

var ICONS=[
  '<svg viewBox="0 0 32 32" fill="none" stroke="#B4BBC7" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="26" height="22" rx="2"/><path d="M3 11h26"/><path d="M8 17h9M8 21h6"/></svg>',
  '<svg viewBox="0 0 32 32" fill="none" stroke="#B4BBC7" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="3" width="14" height="26" rx="3"/><path d="M14 25h4"/></svg>',
  '<svg viewBox="0 0 32 32" fill="none" stroke="#B4BBC7" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="8" cy="9" r="3"/><circle cx="24" cy="9" r="3"/><circle cx="16" cy="24" r="3"/><path d="M11 9h10M9.5 11.5l5 10M22.5 11.5l-5 10"/></svg>',
  '<svg viewBox="0 0 32 32" fill="none" stroke="#B4BBC7" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 9L4 16l7 7M21 9l7 7-7 7M18 6l-4 20"/></svg>'
];

function previewMarkup(k){
  if(k===0) return '<div class="mock browser"><div class="mbar"><i></i><i></i><i></i><span class="url"></span></div><div class="mbody"><div class="mlines"><i></i><i></i><i></i><i></i><i></i></div><div class="morb"></div></div></div>';
  if(k===1) return '<div class="mock phones"><div class="phone"><i class="t"></i><i class="hero"></i><i class="l"></i><i class="l s"></i><i class="b"></i><i class="pill"></i></div><div class="phone"><i class="t"></i><i class="b"></i><i class="b"></i><i class="b"></i><i class="pill"></i></div></div>';
  if(k===2) return '<div class="mock orbitsvg"><svg viewBox="0 0 500 266" aria-hidden="true"><defs><radialGradient id="psph" cx="38%" cy="32%" r="75%"><stop offset="0" stop-color="#ffffff"/><stop offset=".45" stop-color="#8f98a6"/><stop offset="1" stop-color="#12151b"/></radialGradient></defs><g transform="rotate(-20 250 133)"><ellipse cx="250" cy="133" rx="200" ry="52" fill="none" stroke="#B4BBC7" stroke-opacity=".5"/><ellipse cx="250" cy="133" rx="150" ry="38" fill="none" stroke="#B4BBC7" stroke-opacity=".3" stroke-dasharray="2 6"/></g><circle cx="250" cy="133" r="50" fill="url(#psph)"/><circle cx="250" cy="133" r="4" fill="#fff"><animateMotion dur="14s" repeatCount="indefinite" path="M 50 133 A 200 52 0 1 1 450 133 A 200 52 0 1 1 50 133"/></circle></svg></div>';
  return '<div class="mock chat"><div class="bubble"><i style="width:90%"></i><i style="width:55%"></i></div><div class="bubble me"><i style="width:84%"></i><div class="bars"><b></b><b></b><b></b><b></b><b></b><b></b></div></div><div class="chat-input"><i></i><b></b></div></div>';
}

/* ---------------- UI ---------------- */
var els={};
function $(s,r){return (r||document).querySelector(s);}

function buildRows(){
  var wrap=els.rows; if(!wrap) return;
  wrap.innerHTML='';
  dict.projects.forEach(function(p,k){
    var b=document.createElement('button');
    b.type='button'; b.className='row'; b.setAttribute('data-pick',String(k));
    b.setAttribute('aria-pressed', String(state.sel===k));
    b.innerHTML='<span class="num" aria-hidden="true">0'+(k+1)+'</span><span class="nm">'+p.name+'</span><span class="ty">'+p.type+'</span><span class="arr" aria-hidden="true"><svg width="15" height="15" viewBox="0 0 18 18" fill="none" stroke="#B4BBC7" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 14L14 4"/><path d="M6 4h8v8"/></svg></span>';
    wrap.appendChild(b);
  });
}

function buildServices(){
  var wrap=els.services; if(!wrap) return;
  wrap.innerHTML=dict.services.map(function(s,k){
    return '<article>'+ICONS[k]+'<div><h3>'+s.t+'</h3><p>'+s.d+'</p></div></article>';
  }).join('');
}

function buildMembers(){
  var wrap=els.members; if(!wrap) return;
  wrap.innerHTML=dict.members.map(function(m,k){
    return '<button type="button" data-member="'+k+'" aria-pressed="'+(state.who===k)+'"><span class="av" aria-hidden="true">'+(k===0?'A':'B')+'</span><span class="who"><b>'+m.n+'</b><span>'+m.r+'</span></span></button>';
  }).join('');
}

function buildSteps(){
  var wrap=els.steps; if(!wrap) return;
  wrap.innerHTML=dict.steps.map(function(s,k){
    return '<article><span class="n" aria-hidden="true">0'+(k+1)+'</span><div><h3>'+s.t+'</h3><p>'+s.d+'</p></div></article>';
  }).join('');
}

function renderPreview(){
  if(!els.preview) return;
  var p=dict.projects[state.sel];
  els.preview.innerHTML=(p&&p.img)
    ? '<img class="mockimg" src="'+p.img+'" alt="" loading="lazy" decoding="async">'
    : previewMarkup(state.sel);
  els.curType.textContent=p.type;
  els.curIdx.textContent='0'+(state.sel+1)+' / 04';
  els.curDesc.textContent=p.desc;
}

function syncSel(){
  if(els.rows){
    Array.prototype.forEach.call(els.rows.children,function(b,k){
      b.setAttribute('aria-pressed', String(state.sel===k));
    });
  }
  if(els.members){
    Array.prototype.forEach.call(els.members.children,function(b,k){
      b.setAttribute('aria-pressed', String(state.who===k));
    });
  }
  var spots=els.spots;
  if(spots){
    Array.prototype.forEach.call(spots.children,function(b){
      var kind=b.getAttribute('data-kind'), idx=Number(b.getAttribute('data-idx'));
      var on=(kind==='moon'&&idx===state.sel)||(kind==='team'&&idx===state.who);
      b.classList.toggle('is-sel',on);
    });
  }
  renderPreview();
  if(window.__NEXT_SYNC) window.__NEXT_SYNC();
}

function selectProject(k){
  k=clamp(k|0,0,3);
  if(state.sel===k) return;
  state.sel=k;
  syncSel();
}
function selectMember(k){
  k=clamp(k|0,0,1);
  if(state.who===k) return;
  state.who=k;
  syncSel();
}

/* ---------------- live content from the CMS ---------------- */
var REMOTE=null;

function applyRemote(){
  if(!REMOTE) return;
  var data=REMOTE.projects||[];
  if(data.length && !REMOTE.applied){
    var base=I18N.ar.projects.slice(0,4);
    var list=data.slice(0,4).map(function(x,i){
      var fb=base[i]||{type:'',name:'',desc:''};
      return {
        type:x.category||fb.type||'',
        name:x.title||fb.name,
        desc:x.shortDescription||x.fullDescription||fb.desc||'',
        img:x.coverImage||''
      };
    });
    for(var i=list.length;i<4;i++){
      var s=base[i]; list.push({type:s.type,name:s.name,desc:s.desc,img:''});
    }
    I18N.ar.projects=list; I18N.en.projects=list;
    REMOTE.applied=true;
  }
  var st=REMOTE.settings||{}
  if(st.contactEmail){ I18N.ar.v1=st.contactEmail; I18N.en.v1=st.contactEmail; }
  var socials=st.socials||[];
  var gh=socials.filter(function(s){return /github/i.test(s.label||'')||/github\./i.test(s.url||'');})[0];
  if(gh){ var u=String(gh.url).replace(/^https?:\/\//,'').replace(/\/+$/,''); I18N.ar.v3=u; I18N.en.v3=u; }
  var wa=socials.filter(function(s){return /whats/i.test(s.label||'')||/wa\.me/i.test(s.url||'');})[0];
  if(wa){ I18N.ar.v2=wa.url; I18N.en.v2=wa.url; }
}

function loadContent(){
  if(!window.fetch) return;
  fetch('/api/content',{cache:'no-store',headers:{accept:'application/json'}})
    .then(function(r){ if(!r.ok) throw new Error('unavailable'); return r.json(); })
    .then(function(d){ REMOTE=d; applyRemote(); renderLang(); })
    .catch(function(){});
}

function renderLang(){
  dict=I18N[lang];
  document.documentElement.lang=lang;
  document.documentElement.dir=(lang==='ar'?'rtl':'ltr');
  document.body.dir=(lang==='ar'?'rtl':'ltr');
  document.body.className=lang;
  document.title=dict.title;
  Array.prototype.forEach.call(document.querySelectorAll('[data-t]'),function(n){
    var k=n.getAttribute('data-t');
    if(dict[k]!=null) n.textContent=dict[k];
  });
  els.langBtn.textContent=dict.langLabel;
  els.langBtn.setAttribute('aria-label',dict.langAria);
  els.brand.setAttribute('aria-label',dict.brandAria);
  els.nav.setAttribute('aria-label',dict.navAria);
  buildRows(); buildServices(); buildMembers(); buildSteps(); renderPreview(); syncSel();
  if(els.spots){
    Array.prototype.forEach.call(els.spots.children,function(b){ refreshSpotLabel(b); });
  }
}

function refreshSpotLabel(b){
  var kind=b.getAttribute('data-kind'), idx=Number(b.getAttribute('data-idx'));
  if(kind==='moon'){
    b.setAttribute('aria-label',fmt(dict.moonAria,idx+1,dict.projects[idx].name));
    b.textContent='0'+(idx+1);
  }else{
    b.setAttribute('aria-label',fmt(dict.teamAria,idx+1,dict.members[idx].n));
    b.textContent=(idx===0?'A':'B');
  }
}

/* ---------------- scrolling ---------------- */
var tween=null;
function maxScroll(){return Math.max(1, document.documentElement.scrollHeight - window.innerHeight);}
function progress(){
  var p=window.scrollY/maxScroll();
  return clamp(p,0,1);
}
function goToSection(i){
  i=clamp(i|0,0,SECTIONS-1);
  var to=(i/(SECTIONS-1))*maxScroll();
  if(reduceMotion){ window.scrollTo(0,to); tween=null; return; }
  tween={from:window.scrollY,to:to,start:(window.performance?performance.now():Date.now()),dur:1150};
}
function cancelTween(){tween=null;}
['wheel','touchstart','keydown'].forEach(function(ev){
  window.addEventListener(ev,function(e){
    if(ev==='keydown'&&!['ArrowDown','ArrowUp','PageDown','PageUp','Home','End',' '].includes(e.key)) return;
    cancelTween();
  },{passive:true});
});

/* ---------------- boot (UI) ---------------- */
function bootUI(){
  els.rows=$('#rows'); els.services=$('#services'); els.members=$('#members'); els.steps=$('#steps');
  els.preview=$('#preview'); els.curType=$('#curType'); els.curIdx=$('#curIdx'); els.curDesc=$('#curDesc');
  els.spots=$('#spots'); els.nav=$('#nav'); els.navFill=$('#navFill'); els.langBtn=$('#langBtn'); els.brand=$('#brand');
  renderLang();
  els.langBtn.addEventListener('click',function(){
    lang=(lang==='ar'?'en':'ar');
    window.__SOLAR_LANG=lang;
    try{ history.replaceState(null,'','/'+lang); }catch(e){}
    try{ document.cookie='locale='+lang+';path=/;max-age=31536000;samesite=lax'; }catch(e){}
    renderLang();
  });
  document.addEventListener('click',function(e){
    var go=e.target.closest?e.target.closest('[data-go]'):null;
    if(go){ goToSection(Number(go.getAttribute('data-go'))); return; }
    var pick=e.target.closest?e.target.closest('[data-pick]'):null;
    if(pick){ selectProject(Number(pick.getAttribute('data-pick'))); return; }
    var mem=e.target.closest?e.target.closest('[data-member]'):null;
    if(mem){ selectMember(Number(mem.getAttribute('data-member'))); return; }
    var spot=e.target.closest?e.target.closest('.spot'):null;
    if(spot){
      var idx=Number(spot.getAttribute('data-idx'));
      if(spot.getAttribute('data-kind')==='moon') selectProject(idx); else selectMember(idx);
    }
  });
  els.rows.addEventListener('pointerover',function(e){
    var r=e.target.closest?e.target.closest('[data-pick]'):null;
    if(r) selectProject(Number(r.getAttribute('data-pick')));
  });
  loadContent();
}
if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',bootUI); else bootUI();

window.__NEXT_UI={state:state, progress:progress, goToSection:goToSection, reduceMotion:reduceMotion,
  get lang(){return lang;}, dict:function(){return dict;}, fmt:fmt, syncSel:syncSel, els:els,
  tickTween:function(now){
    if(!tween) return;
    var k=clamp((now-tween.start)/tween.dur,0,1);
    var y=tween.from+(tween.to-tween.from)*easeInOut(k);
    window.scrollTo(0,y);
    if(k>=1) tween=null;
  }
};
/* ---------------- WebGL scene ---------------- */
if(!window.THREE){
  var n=document.createElement('div');
  n.style.cssText='position:fixed;inset:auto 12px 84px 12px;z-index:9;background:#11141c;border:1px solid rgba(190,202,222,.16);padding:10px 14px;border-radius:8px;font-size:12.5px;color:#cfd6e2';
  n.textContent='Three.js could not be loaded from the CDN — the 3D scene is unavailable.';
  document.body.appendChild(n);
} else {

var SUN=new THREE.Vector3(0,0,0);
var uTime={value:0};
var time=0;
var DPR=Math.min(window.devicePixelRatio||1,2);
var isMobile=window.innerWidth<760;
var RTL=function(){return document.documentElement.dir==='rtl';};

var canvas=document.getElementById('scene');
var renderer=new THREE.WebGLRenderer({canvas:canvas,antialias:true,alpha:false,powerPreference:'high-performance'});
renderer.setPixelRatio(DPR);
renderer.setSize(window.innerWidth,window.innerHeight,false);
renderer.outputEncoding=THREE.sRGBEncoding;
renderer.setClearColor(0x04050A,1);

var scene=new THREE.Scene();
var camera=new THREE.PerspectiveCamera(42,window.innerWidth/window.innerHeight,0.1,4000);
scene.add(camera);
scene.add(new THREE.PointLight(0xdfeaff,5.0,1600,1.0));
scene.add(new THREE.AmbientLight(0x2a3550,1.05));

/* ---- textures ---- */
function tex(w,h,draw){
  var c=document.createElement('canvas'); c.width=w; c.height=h;
  var g=c.getContext('2d'); draw(g,w,h);
  var tx=new THREE.CanvasTexture(c); tx.needsUpdate=true; return tx;
}
var texGlow=tex(256,256,function(g,w,h){
  var gr=g.createRadialGradient(w/2,h/2,0,w/2,h/2,w/2);
  gr.addColorStop(0,'rgba(255,255,255,1)'); gr.addColorStop(.18,'rgba(214,232,255,.72)');
  gr.addColorStop(.45,'rgba(158,193,255,.2)'); gr.addColorStop(1,'rgba(158,193,255,0)');
  g.fillStyle=gr; g.fillRect(0,0,w,h);
});
var texDot=tex(64,64,function(g,w,h){
  var gr=g.createRadialGradient(32,32,0,32,32,32);
  gr.addColorStop(0,'rgba(255,255,255,1)'); gr.addColorStop(.35,'rgba(255,255,255,.9)'); gr.addColorStop(1,'rgba(255,255,255,0)');
  g.fillStyle=gr; g.fillRect(0,0,w,h);
});
var texRays=tex(512,512,function(g,w,h){
  g.translate(w/2,h/2);
  for(var i=0;i<72;i++){
    var a=(i/72)*Math.PI*2, len=110+Math.random()*140;
    g.rotate(a); g.beginPath(); g.moveTo(0,0); g.lineTo(len,-1.2); g.lineTo(len,1.2); g.closePath();
    g.fillStyle='rgba(200,220,255,'+(0.05+Math.random()*0.14)+')'; g.fill();
    g.rotate(-a);
  }
});
var texNebula=tex(256,256,function(g,w,h){
  g.clearRect(0,0,w,h);
  for(var i=0;i<34;i++){
    var x=w/2+(Math.random()-.5)*w*.75, y=h/2+(Math.random()-.5)*h*.7, r=20+Math.random()*70;
    var gr=g.createRadialGradient(x,y,0,x,y,r);
    gr.addColorStop(0,'rgba(120,150,210,'+(0.05+Math.random()*0.09)+')'); gr.addColorStop(1,'rgba(120,150,210,0)');
    g.fillStyle=gr; g.beginPath(); g.arc(x,y,r,0,7); g.fill();
  }
  g.globalCompositeOperation='destination-in';
  var mask=g.createRadialGradient(w/2,h/2,w*0.08,w/2,h/2,w*0.52);
  mask.addColorStop(0,'rgba(0,0,0,1)'); mask.addColorStop(.7,'rgba(0,0,0,.55)'); mask.addColorStop(1,'rgba(0,0,0,0)');
  g.fillStyle=mask; g.fillRect(0,0,w,h);
  g.globalCompositeOperation='source-over';
});
var texRing=tex(256,256,function(g,w,h){
  g.translate(w/2,h/2);
  g.strokeStyle='rgba(220,236,255,.95)';
  g.shadowColor='rgba(158,193,255,.9)'; g.shadowBlur=18;
  g.lineWidth=5; g.beginPath(); g.arc(0,0,112,0,7); g.stroke();
  g.shadowBlur=0; g.lineWidth=2; g.strokeStyle='rgba(255,255,255,1)';
  g.beginPath(); g.arc(0,0,112,0,7); g.stroke();
});
var texArrow=tex(256,128,function(g,w,h){
  g.clearRect(0,0,w,h);
  g.strokeStyle='#eef1f6'; g.lineWidth=7; g.lineCap='round'; g.lineJoin='round';
  g.beginPath(); g.moveTo(16,104); g.quadraticCurveTo(120,58,232,20); g.stroke();
  g.beginPath(); g.moveTo(178,14); g.lineTo(238,18); g.lineTo(216,74); g.stroke();
});

/* ---- logo sprite texture (image with arrow fallback) ---- */
var logoCanvas=document.createElement('canvas'); logoCanvas.width=1024; logoCanvas.height=472;
var logoCtx=logoCanvas.getContext('2d');
function drawArrowMark(g,w,h){
  g.clearRect(0,0,w,h);
  g.strokeStyle='#eef1f6'; g.lineWidth=w*0.035; g.lineCap='round'; g.lineJoin='round';
  g.beginPath(); g.moveTo(w*.1,h*.8); g.quadraticCurveTo(w*.5,h*.45,w*.92,h*.14); g.stroke();
  g.beginPath(); g.moveTo(w*.7,h*.1); g.lineTo(w*.93,h*.12); g.lineTo(w*.86,h*.36); g.stroke();
}
drawArrowMark(logoCtx,1024,472);
var logoTexture=new THREE.CanvasTexture(logoCanvas);
var logoImg=new Image();
logoImg.onload=function(){
  logoCtx.clearRect(0,0,1024,472);
  logoCtx.drawImage(logoImg,0,0,1024,472);
  logoTexture.needsUpdate=true;
};
logoImg.onerror=function(){ /* keep arrow fallback */ };
logoImg.src='/next-logo.png';

/* ---- sun ---- */
var sunGroup=new THREE.Group(); sunGroup.position.y=13.5; scene.add(sunGroup);
var glowFar=new THREE.Sprite(new THREE.SpriteMaterial({map:texGlow,color:0xcfe0ff,transparent:true,opacity:.34,blending:THREE.AdditiveBlending,depthWrite:false}));
glowFar.scale.set(114,114,1); sunGroup.add(glowFar);
var glowNear=new THREE.Sprite(new THREE.SpriteMaterial({map:texGlow,color:0xffffff,transparent:true,opacity:.62,blending:THREE.AdditiveBlending,depthWrite:false}));
glowNear.scale.set(44,44,1); sunGroup.add(glowNear);
var streak=new THREE.Sprite(new THREE.SpriteMaterial({map:texGlow,color:0xd7e6ff,transparent:true,opacity:.28,blending:THREE.AdditiveBlending,depthWrite:false}));
streak.scale.set(138,2.6,1); sunGroup.add(streak);
var rays=new THREE.Mesh(new THREE.PlaneGeometry(110,110),new THREE.MeshBasicMaterial({map:texRays,transparent:true,opacity:.30,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide,color:0xcfe2ff}));
sunGroup.add(rays);
var rays2=rays.clone(); rays2.scale.set(.62,.62,1); rays2.rotation.z=1.2; rays2.material=rays.material.clone(); rays2.material.opacity=.22; sunGroup.add(rays2);
var logoMat=new THREE.SpriteMaterial({map:logoTexture,transparent:true,opacity:.98,depthWrite:false,depthTest:true,color:0xffffff});
var logoSprite=new THREE.Sprite(logoMat); logoSprite.scale.set(40,18.44,1); logoSprite.renderOrder=20; sunGroup.add(logoSprite);

/* ---- shader library ---- */
var NOISE=[
'vec3 mod289(vec3 x){return x-floor(x*(1.0/289.0))*289.0;}',
'vec4 mod289(vec4 x){return x-floor(x*(1.0/289.0))*289.0;}',
'vec4 permute(vec4 x){return mod289(((x*34.0)+1.0)*x);}',
'vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-0.85373472095314*r;}',
'float snoise(vec3 v){',
' const vec2 C=vec2(1.0/6.0,1.0/3.0); const vec4 D=vec4(0.0,0.5,1.0,2.0);',
' vec3 i=floor(v+dot(v,C.yyy)); vec3 x0=v-i+dot(i,C.xxx);',
' vec3 g=step(x0.yzx,x0.xyz); vec3 l=1.0-g; vec3 i1=min(g.xyz,l.zxy); vec3 i2=max(g.xyz,l.zxy);',
' vec3 x1=x0-i1+C.xxx; vec3 x2=x0-i2+C.yyy; vec3 x3=x0-D.yyy;',
' i=mod289(i);',
' vec4 p=permute(permute(permute(i.z+vec4(0.0,i1.z,i2.z,1.0))+i.y+vec4(0.0,i1.y,i2.y,1.0))+i.x+vec4(0.0,i1.x,i2.x,1.0));',
' float n_=0.142857142857; vec3 ns=n_*D.wyz-D.xzx;',
' vec4 j=p-49.0*floor(p*ns.z*ns.z);',
' vec4 x_=floor(j*ns.z); vec4 y_=floor(j-7.0*x_);',
' vec4 x=x_*ns.x+ns.yyyy; vec4 y=y_*ns.x+ns.yyyy; vec4 h=1.0-abs(x)-abs(y);',
' vec4 b0=vec4(x.xy,y.xy); vec4 b1=vec4(x.zw,y.zw);',
' vec4 s0=floor(b0)*2.0+1.0; vec4 s1=floor(b1)*2.0+1.0; vec4 sh=-step(h,vec4(0.0));',
' vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy; vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;',
' vec3 p0=vec3(a0.xy,h.x); vec3 p1=vec3(a0.zw,h.y); vec3 p2=vec3(a1.xy,h.z); vec3 p3=vec3(a1.zw,h.w);',
' vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));',
' p0*=norm.x; p1*=norm.y; p2*=norm.z; p3*=norm.w;',
' vec4 m=max(0.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.0); m=m*m;',
' return 42.0*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));',
'}',
'float fbm(vec3 p){float s=0.0,a=0.5;for(int i=0;i<5;i++){s+=a*snoise(p);p=p*2.02+vec3(11.3,7.7,3.1);a*=0.5;}return s;}',
'float fbm3(vec3 p){float s=0.0,a=0.5;for(int i=0;i<3;i++){s+=a*snoise(p);p=p*2.03+vec3(5.1,2.3,9.7);a*=0.5;}return s;}'
].join('\n');

var PREFIX=[
'uniform float uTime; uniform vec3 uSun; uniform float uSel;',
'varying vec3 vN; varying vec3 vWP; varying vec2 vUv;',
'vec3 litColor(vec3 N, vec3 P, vec3 albedo, float rough){',
' vec3 L=normalize(uSun-P); vec3 V=normalize(cameraPosition-P);',
'   float ndl=dot(N,L); float lit=smoothstep(-0.12,0.34,ndl);',
' vec3 H=normalize(L+V); float spec=pow(max(dot(N,H),0.0),mix(6.0,80.0,1.0-rough))*mix(0.05,0.42,1.0-rough);',
' return albedo*(0.22+1.18*lit)+vec3(0.60,0.70,0.88)*spec*lit;',
'}',
'float rimLight(vec3 N, vec3 P){vec3 V=normalize(cameraPosition-P);return pow(1.0-max(dot(N,V),0.0),3.0);}',
'float litFactor(vec3 N, vec3 P){return smoothstep(-0.14,0.36,dot(N,normalize(uSun-P)));}'
].join('\n');

var VERT=[
'varying vec3 vN; varying vec3 vWP; varying vec2 vUv;',
'void main(){vUv=uv; vN=normalize(mat3(modelMatrix)*normal); vec4 wp=modelMatrix*vec4(position,1.0); vWP=wp.xyz; gl_Position=projectionMatrix*viewMatrix*wp;}'
].join('\n');

var FRAG_WORK=[
'void main(){',
' float t=uTime*0.02;',
' vec3 p=vec3(vUv.x*6.0,vUv.y*22.0,t);',
' float warp=fbm3(p*0.9+vec3(0.0,0.0,t));',
' float band=sin(vUv.y*34.0+warp*5.0);',
' float fine=fbm3(vec3(vUv.x*16.0,vUv.y*64.0,t*2.0));',
' float g=smoothstep(-0.8,0.85,band);',
' vec3 base=mix(vec3(0.10,0.12,0.16),vec3(0.47,0.52,0.60),g);',
' base=mix(base,vec3(0.70,0.75,0.82),smoothstep(0.5,0.9,fine)*0.20);',
' base*=0.95+0.07*smoothstep(-0.6,0.9,sin(vUv.y*70.0+warp*3.0));',
' base*=0.88+0.12*(1.0-abs(vUv.y*2.0-1.0));',
' float storm=exp(-length(vec2((vUv.x-0.62)*1.8,(vUv.y-0.40)*6.5))*2.2);',
' base=mix(base,vec3(0.70,0.76,0.84),storm*0.50);',
' vec3 N=normalize(vN);',
' vec3 col=litColor(N,vWP,base,0.55);',
' float lit=litFactor(N,vWP);',
' col+=vec3(0.30,0.44,0.80)*rimLight(N,vWP)*(0.22+0.55*lit);',
' col+=vec3(0.55,0.70,1.0)*uSel*0.10;',
' gl_FragColor=vec4(col,1.0);',
'}'
].join('\n');

var FRAG_SERVICES=[
'void main(){',
' vec3 q=vec3(vUv*26.0,uTime*0.012);',
' float n=fbm(q); float n2=fbm(q*3.0+5.0);',
' float craters=smoothstep(0.52,0.74,abs(fbm(q*1.35+vec3(3.1,1.7,7.2))));',
' vec3 base=mix(vec3(0.16,0.19,0.24),vec3(0.55,0.60,0.68),0.5+0.5*n);',
' base=mix(base,vec3(0.58,0.62,0.70),smoothstep(0.58,0.95,n2)*0.35);',
' base*=1.0-0.28*craters;',
' float e=0.03; float nx=fbm(q+vec3(e,0.0,0.0))-n; float ny=fbm(q+vec3(0.0,e,0.0))-n;',
' vec3 N=normalize(vN+vec3(nx,ny,0.0)*1.6);',
' vec3 col=litColor(N,vWP,base,0.3);',
' float night=1.0-litFactor(normalize(vN),vWP);',
' float city=smoothstep(0.62,0.86,fbm(vec3(vUv*78.0,uTime*0.03)));',
' col+=vec3(0.42,0.66,1.0)*city*night*1.6;',
' col+=vec3(0.55,0.70,1.0)*uSel*0.10;',
' col+=vec3(0.3,0.42,0.7)*rimLight(N,vWP)*0.35;',
' gl_FragColor=vec4(col,1.0);',
'}'
].join('\n');

var FRAG_ICE=[
'void main(){',
' float t=uTime*0.015;',
' float cracks=1.0-abs(fbm(vec3(vUv*9.0,t)));',
' cracks=pow(cracks,12.0);',
' float n=fbm(vec3(vUv*20.0,t*2.0));',
' vec3 base=mix(vec3(0.34,0.44,0.56),vec3(0.80,0.87,0.95),0.5+0.5*n);',
' vec3 N=normalize(vN);',
' vec3 col=litColor(N,vWP,base,0.15);',
' float lit=litFactor(N,vWP);',
' col+=vec3(0.48,0.70,1.0)*cracks*(0.10+0.38*lit);',
' float pole=smoothstep(0.62,1.0,abs(vUv.y*2.0-1.0));',
' col+=vec3(0.30,0.72,0.85)*pole*0.18*(0.35+0.65*lit);',
' col+=vec3(0.35,0.55,0.95)*rimLight(N,vWP)*0.5;',
' col+=vec3(0.55,0.70,1.0)*uSel*0.12;',
' gl_FragColor=vec4(col,1.0);',
'}'
].join('\n');

var FRAG_DARK=[
'void main(){',
' float t=uTime*0.02;',
' float n=fbm(vec3(vUv*7.0,t));',
' float veins=pow(1.0-abs(fbm(vec3(vUv*12.0+3.0,t*1.4))),16.0);',
' vec3 base=mix(vec3(0.06,0.075,0.10),vec3(0.24,0.27,0.33),0.5+0.5*n);',
' vec3 N=normalize(vN);',
' vec3 col=litColor(N,vWP,base,0.75);',
' col+=vec3(0.30,0.62,1.0)*veins*(0.75+0.25*sin(uTime*0.8+vUv.y*10.0));',
' col+=vec3(0.28,0.45,0.85)*rimLight(N,vWP)*0.6;',
' col+=vec3(0.55,0.70,1.0)*uSel*0.16;',
' gl_FragColor=vec4(col,1.0);',
'}'
].join('\n');

var FRAG_PROCESS=[
'uniform float uRingIn; uniform float uRingOut; uniform vec3 uCenter;',
'void main(){',
' float t=uTime*0.01;',
' float n=fbm(vec3(vUv*18.0,t)); float n2=fbm(vec3(vUv*42.0,t*2.0));',
' vec3 base=mix(vec3(0.20,0.24,0.31),vec3(0.58,0.63,0.71),0.5+0.5*n);',
' base=mix(base,vec3(0.66,0.70,0.77),smoothstep(0.5,0.95,n2)*0.24);',
' vec3 N=normalize(vN);',
' vec3 col=litColor(N,vWP,base,0.4);',
' vec3 sd=normalize(uSun-vWP);',
' float tt=(uCenter.y-vWP.y)/max(sd.y,0.0001);',
' if(tt>0.0){',
'  vec3 hit=vWP+sd*tt; float rr=length(hit.xz-uCenter.xz);',
'  float inside=smoothstep(uRingIn-0.25,uRingIn+0.25,rr)*(1.0-smoothstep(uRingOut-0.25,uRingOut+0.25,rr));',
'  float bands=0.55+0.45*sin(rr*22.0);',
'  col*=1.0-inside*bands*0.72;',
' }',
' col+=vec3(0.30,0.44,0.80)*rimLight(N,vWP)*0.35;',
' col+=vec3(0.55,0.70,1.0)*uSel*0.10;',
' gl_FragColor=vec4(col,1.0);',
'}'
].join('\n');

var FRAG_MOON=[
'uniform float uKind;',
'void main(){',
' vec3 N=normalize(vN); float lit=litFactor(N,vWP);',
' vec3 base=vec3(0.5); float rough=0.5;',
' if(uKind<0.5){',
'  float n=fbm(vec3(vUv*16.0,uTime*0.01));',
'  float cr=smoothstep(0.55,0.78,abs(fbm(vec3(vUv*34.0,3.0))));',
'  base=mix(vec3(0.34,0.37,0.43),vec3(0.82,0.85,0.90),0.5+0.5*n)*(1.0-0.32*cr); rough=0.45;',
' } else if(uKind<1.5){',
'  float n=fbm(vec3(vUv*11.0,uTime*0.01));',
'  base=mix(vec3(0.62,0.66,0.73),vec3(0.98,1.0,1.0),0.5+0.5*n); rough=0.1;',
' } else if(uKind<2.5){',
'  float n=fbm(vec3(vUv*12.0,uTime*0.012));',
'  float ridge=pow(1.0-abs(n),3.0);',
'  base=mix(vec3(0.30,0.33,0.39),vec3(0.78,0.82,0.89),ridge); rough=0.35;',
' } else {',
'  base=vec3(0.55,0.70,0.95); rough=0.2;',
' }',
' vec3 col=litColor(N,vWP,base,rough);',
' if(uKind>2.5){ col+=vec3(0.45,0.70,1.0)*(0.55+0.45*sin(uTime*1.6+vUv.y*12.0))*0.9; }',
' col+=vec3(0.5,0.68,1.0)*rimLight(N,vWP)*0.45;',
' col+=vec3(0.6,0.75,1.0)*uSel*0.35;',
' gl_FragColor=vec4(col,1.0);',
'}'
].join('\n');

var FRAG_RING=[
'uniform float uInner; uniform float uOuter; uniform float uShadow; uniform float uPlanetR; uniform vec3 uCenter; uniform float uOpacity;',
'varying vec2 vLocal;',
'void main(){',
' float r=length(vLocal); float t=(r-uInner)/(uOuter-uInner);',
' float band=fbm3(vec3(t*22.0,0.0,uTime*0.02));',
' float rings=0.5+0.5*sin(t*24.0+band*4.0);',
' float fine=0.5+0.5*sin(t*66.0+band*2.0);',
' float gap=smoothstep(0.0,0.03,abs(t-0.34))*smoothstep(0.0,0.026,abs(t-0.62))*smoothstep(0.0,0.02,abs(t-0.82));',
' float edge=smoothstep(0.0,0.05,t)*(1.0-smoothstep(0.94,1.0,t));',
' float a=(0.20+0.48*rings)*(0.7+0.3*fine)*gap*edge*uOpacity;',
' vec3 col=mix(vec3(0.34,0.38,0.45),vec3(0.78,0.82,0.89),rings);',
' col+=vec3(0.4,0.55,0.9)*uSel*0.12;',
' if(uShadow>0.5){',
'  vec3 sd=normalize(uSun-vWP); float tt=(uCenter.y-vWP.y)/max(abs(sd.y),0.0001);',
'  if(tt>0.0){ vec3 hit=vWP+sd*tt; float rr=length(hit.xz-uCenter.xz); if(rr<uPlanetR*1.02) col*=0.18; }',
' }',
' gl_FragColor=vec4(col,a);',
'}'
].join('\n');

var VERT_RING=[
'varying vec2 vLocal; varying vec3 vWP;',
'void main(){vLocal=position.xy; vec4 wp=modelMatrix*vec4(position,1.0); vWP=wp.xyz; gl_Position=projectionMatrix*viewMatrix*wp;}'
].join('\n');

var VERT_DISK=[
'varying vec2 vLocal; varying vec3 vWP;',
'void main(){vLocal=position.xy; vec4 wp=modelMatrix*vec4(position,1.0); vWP=wp.xyz; gl_Position=projectionMatrix*viewMatrix*wp;}'
].join('\n');

var FRAG_DISK=[
'uniform float uInner; uniform float uOuter; uniform vec3 uCenter;',
'varying vec2 vLocal;',
'void main(){',
' float r=length(vLocal); float rn=(r-uInner)/(uOuter-uInner);',
' float ang=atan(vLocal.y,vLocal.x);',
' float swirl=fbm3(vec3(cos(ang)*2.2,sin(ang)*2.2,r*0.30-uTime*0.12));',
' float streams=0.5+0.5*sin(ang*24.0+r*3.0+swirl*5.0);',
' float bright=pow(1.0-clamp(rn,0.0,1.0),1.5)*(0.42+0.58*streams);',
' vec3 V=normalize(cameraPosition-vWP);',
' vec3 radial=normalize(vWP-uCenter);',
' vec3 vel=normalize(cross(vec3(0.0,1.0,0.0),radial));',
' float dop=dot(vel,V);',
' float doppler=0.5+1.0*smoothstep(-0.9,0.9,dop);',
' vec3 col=mix(vec3(0.58,0.72,1.0),vec3(1.0),bright);',
' gl_FragColor=vec4(col,clamp(bright*doppler*0.92,0.0,1.0));',
'}'
].join('\n');

var FRAG_HOLE=[
'void main(){',
' vec3 N=normalize(vN); vec3 V=normalize(cameraPosition-vWP);',
' float fres=pow(1.0-max(dot(N,V),0.0),2.4);',
' vec3 col=vec3(0.50,0.66,1.0)*fres*0.40;',
' gl_FragColor=vec4(col,1.0);',
'}'
].join('\n');

var MATS=[];
function shaderMat(frag,extra){
  var m=new THREE.ShaderMaterial({
    uniforms:Object.assign({uTime:uTime,uSun:{value:SUN},uSel:{value:0}},extra||{}),
    vertexShader:VERT, fragmentShader:PREFIX+'\n'+NOISE+'\n'+frag
  });
  MATS.push(m); return m;
}

var planetMats={};
function initPlanetMats(){
  planetMats.work=shaderMat(FRAG_WORK);
  planetMats.services=shaderMat(FRAG_SERVICES);
  planetMats.ice=shaderMat(FRAG_ICE);
  planetMats.dark=shaderMat(FRAG_DARK);
  planetMats.process=shaderMat(FRAG_PROCESS,{uRingIn:{value:10.2},uRingOut:{value:16.6},uCenter:{value:new THREE.Vector3(65,2,112.6)}});
}
initPlanetMats();

function sphere(r,seg,mat){return new THREE.Mesh(new THREE.SphereGeometry(r,seg||64,(seg||64)/2),mat);}

/* ---- planets ---- */
var planets={};
planets.work=sphere(7.2,128,planetMats.work); planets.work.position.set(-54.9,3,-117.8); scene.add(planets.work);
planets.services=sphere(5.5,80,planetMats.services); planets.services.position.set(65,-5,-112.6); scene.add(planets.services);
var teamBary=new THREE.Vector3(130,2,0);
planets.ice=sphere(4.2,72,planetMats.ice); scene.add(planets.ice);
planets.dark=sphere(3.2,64,planetMats.dark); scene.add(planets.dark);
planets.process=sphere(6.8,112,planetMats.process); planets.process.position.set(65,2,112.6); scene.add(planets.process);

/* work ring */
var workRingMat=new THREE.ShaderMaterial({
  uniforms:{uTime:uTime,uSun:{value:SUN},uSel:{value:0},uInner:{value:10.0},uOuter:{value:13.6},uShadow:{value:0},uPlanetR:{value:7.2},uCenter:{value:new THREE.Vector3(-54.9,3,-117.8)},uOpacity:{value:0.86}},
  vertexShader:VERT_RING, fragmentShader:PREFIX+'\n'+NOISE+'\n'+FRAG_RING, transparent:true, side:THREE.DoubleSide, depthWrite:false
});
MATS.push(workRingMat);
var workRing=new THREE.Mesh(new THREE.RingGeometry(10.0,13.6,200,3),workRingMat);
workRing.position.copy(planets.work.position); scene.add(workRing);
workRing.lookAt(workRing.position.clone().add(new THREE.Vector3(0.464,0.884,-0.082).normalize()));

/* process ring */
var procRingMat=new THREE.ShaderMaterial({
  uniforms:{uTime:uTime,uSun:{value:SUN},uSel:{value:0},uInner:{value:10.2},uOuter:{value:16.6},uShadow:{value:1},uPlanetR:{value:6.8},uCenter:{value:new THREE.Vector3(65,2,112.6)},uOpacity:{value:0.96}},
  vertexShader:VERT_RING, fragmentShader:PREFIX+'\n'+NOISE+'\n'+FRAG_RING, transparent:true, side:THREE.DoubleSide, depthWrite:false
});
MATS.push(procRingMat);
var procRing=new THREE.Mesh(new THREE.RingGeometry(10.2,16.6,220,4),procRingMat);
procRing.rotation.x=-Math.PI/2+0.52; procRing.position.copy(planets.process.position); scene.add(procRing);

/* ---- moons ---- */
var MOONS=[];
var moonDefs=[{r:16.2,size:0.78,kind:0,speed:0.42},{r:17.6,size:0.62,kind:1,speed:0.33},{r:19.1,size:0.95,kind:2,speed:0.26},{r:20.6,size:0.55,kind:3,speed:0.20}];
var MOON_TILT=0.40;
var moonGeoCache={};
moonDefs.forEach(function(d,k){
  var mat=shaderMat(FRAG_MOON,{uKind:{value:d.kind}});
  var g=moonGeoCache[d.size]||(moonGeoCache[d.size]=new THREE.SphereGeometry(d.size,40,24));
  var m=new THREE.Mesh(g,mat); m.position.copy(planets.work.position); scene.add(m);
  MOONS.push({mesh:m,mat:mat,r:d.r,ang:k*1.9,speed:d.speed,cur:d.speed,paused:false});
});

/* team orbit + selection halo */
var teamAngle=0.6;
var texHalo=tex(256,256,function(g,w,h){
  g.translate(w/2,h/2);
  var gr=g.createRadialGradient(0,0,64,0,0,126);
  gr.addColorStop(0,'rgba(158,193,255,0)');
  gr.addColorStop(.72,'rgba(158,193,255,.10)');
  gr.addColorStop(.88,'rgba(190,215,255,.85)');
  gr.addColorStop(.94,'rgba(158,193,255,.22)');
  gr.addColorStop(1,'rgba(158,193,255,0)');
  g.fillStyle=gr; g.beginPath(); g.arc(0,0,126,0,7); g.fill();
});
function teamRing(r){
  var s=new THREE.Sprite(new THREE.SpriteMaterial({map:texHalo,color:0x9EC1FF,transparent:true,opacity:.5,blending:THREE.AdditiveBlending,depthWrite:false}));
  s.scale.set(r*2.9,r*2.9,1); s.material.opacity=.35; return s;
}
var iceRing=teamRing(4.2), darkRing=teamRing(3.2);
iceRing.visible=darkRing.visible=false;
planets.ice.add(iceRing); planets.dark.add(darkRing);

/* ---- services satellites + process station ---- */
var satMaterial=new THREE.MeshStandardMaterial({color:0xb9c2cf,metalness:.85,roughness:.32});
var SATS=[];
[[7.5,0.0,0.9],[9.0,2.1,0.7],[10.6,4.2,1.1]].forEach(function(d){
  var s=new THREE.Group();
  var body=new THREE.Mesh(new THREE.SphereGeometry(d[2],20,12),satMaterial); s.add(body);
  var panel=new THREE.Mesh(new THREE.BoxGeometry(d[2]*2.6,0.05,d[2]*1.1),new THREE.MeshStandardMaterial({color:0x2a3140,metalness:.6,roughness:.5}));
  s.add(panel);
  scene.add(s);
  SATS.push({obj:s,r:d[0],ang:d[1],speed:0.5});
});
var station=new THREE.Group();
var stCore=new THREE.Mesh(new THREE.CylinderGeometry(0.28,0.28,2.2,10),satMaterial); stCore.rotation.z=Math.PI/2; station.add(stCore);
var stRing=new THREE.Mesh(new THREE.TorusGeometry(1.35,0.13,8,40),satMaterial); stRing.rotation.x=Math.PI/2; station.add(stRing);
scene.add(station);
var stationAng=0.4;

/* ---- black hole ---- */
var hole=new THREE.Group(); hole.position.set(-74.6,0,106.5); scene.add(hole);
var holeGlow=new THREE.Sprite(new THREE.SpriteMaterial({map:texGlow,color:0x9ec1ff,transparent:true,opacity:.13,blending:THREE.AdditiveBlending,depthWrite:false,depthTest:true}));
holeGlow.scale.set(64,64,1); holeGlow.position.z=-2; hole.add(holeGlow);
var horizonMat=new THREE.ShaderMaterial({uniforms:{uTime:uTime,uSun:{value:SUN},uSel:{value:0}},vertexShader:VERT,fragmentShader:PREFIX+'\n'+FRAG_HOLE});
var horizon=sphere(4.6,64,horizonMat); hole.add(horizon);
var photon=new THREE.Sprite(new THREE.SpriteMaterial({map:texRing,color:0xd6e6ff,transparent:true,opacity:1.0,blending:THREE.AdditiveBlending,depthWrite:false,depthTest:false}));
photon.scale.set(10.8,10.8,1); hole.add(photon);
var diskMat=new THREE.ShaderMaterial({
  uniforms:{uTime:uTime,uSun:{value:SUN},uSel:{value:0},uCenter:{value:new THREE.Vector3(-74.6,0,106.5)},uInner:{value:6.2},uOuter:{value:13.5}},
  vertexShader:VERT_DISK,
  fragmentShader:PREFIX+'\n'+NOISE+'\n'+FRAG_DISK, transparent:true, side:THREE.DoubleSide, depthWrite:false, blending:THREE.AdditiveBlending
});
var diskGroup=new THREE.Group(); hole.add(diskGroup);
diskGroup.quaternion.setFromUnitVectors(new THREE.Vector3(0,0,1),new THREE.Vector3(-0.21,0.35,-0.91).normalize());
var disk=new THREE.Mesh(new THREE.RingGeometry(6.2,13.5,220,6),diskMat); diskGroup.add(disk);
var hotRing=new THREE.Mesh(new THREE.RingGeometry(6.2,6.55,180,1),new THREE.MeshBasicMaterial({color:0xeaf3ff,transparent:true,opacity:.36,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide}));
diskGroup.add(hotRing);


/* arrow that falls into the gate */
var arrowMat=new THREE.MeshBasicMaterial({map:texArrow,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,color:0xffffff,side:THREE.DoubleSide});
var arrow=new THREE.Mesh(new THREE.PlaneGeometry(9,4.5),arrowMat); scene.add(arrow);

/* ---- stars (3 parallax layers) ---- */
function starLayer(count,spread,size,opacity,color){
  var pos=new Float32Array(count*3);
  for(var i=0;i<count;i++){
    pos[i*3]=(Math.random()-.5)*spread;
    pos[i*3+1]=(Math.random()-.5)*spread*0.6;
    pos[i*3+2]=-90-Math.random()*(spread+900);
  }
  var geo=new THREE.BufferGeometry();
  geo.setAttribute('position',new THREE.BufferAttribute(pos,3));
  var mat=new THREE.PointsMaterial({size:size,map:texDot,transparent:true,opacity:opacity,depthWrite:false,color:color,sizeAttenuation:true,blending:THREE.AdditiveBlending});
  var p=new THREE.Points(geo,mat); scene.add(p); return p;
}
var starsFar=starLayer(1100,1500,0.9,.70,0xcfdcf2);
var starsMid=starLayer(700,1000,0.62,.90,0xffffff);
var starsNear=starLayer(260,620,0.42,1.0,0xf0f6ff);

/* ---- nebula wisps ---- */
[[-150,70,-240,300,170,0x5a78b0],[170,-30,-360,260,150,0x6a7fb8],[40,90,-520,340,180,0x4c6aa0]].forEach(function(n){
  var s=new THREE.Sprite(new THREE.SpriteMaterial({map:texNebula,color:n[5],transparent:true,opacity:.40,depthWrite:false,blending:THREE.AdditiveBlending}));
  s.position.set(n[0],n[1],n[2]); s.scale.set(n[3],n[4],1); scene.add(s);
});

/* ---- asteroid belt ---- */
var BELT=[];
var beltGeo=new THREE.IcosahedronGeometry(0.42,0);
var beltMat=new THREE.MeshStandardMaterial({color:0x5b636f,roughness:.95,metalness:.15});
var belt=new THREE.InstancedMesh(beltGeo,beltMat,240);
var dummy=new THREE.Object3D();
for(var bi=0;bi<240;bi++){
  var a=Math.random()*Math.PI*2, rad=172+Math.random()*20;
  dummy.position.set(Math.cos(a)*rad,-9+(Math.random()-.5)*18,Math.sin(a)*rad);
  var sc=0.3+Math.random()*0.9; dummy.scale.setScalar(sc);
  dummy.rotation.set(Math.random()*3,Math.random()*3,Math.random()*3);
  dummy.updateMatrix(); belt.setMatrixAt(bi,dummy.matrix);
}
belt.instanceMatrix.needsUpdate=true; scene.add(belt);

/* ---- camera path ---- */
var CAM=[
  {p:[0,40,55],l:[0,7,0],side:0,shift:0},
  {p:[6.2,11,-128.6],l:[-54.9,3,-117.8],side:-1,shift:12},
  {p:[108.8,3,-68.8],l:[65,-5,-112.6],side:1,shift:12},
  {p:[114,10,59.9],l:[130,2,0],side:-1,shift:11},
  {p:[5.1,10,128.7],l:[65,2,112.6],side:1,shift:12},
  {p:[-114.5,26,59],l:[-74.6,0,106.5],side:-1,shift:7}
];
var camPts=CAM.map(function(c){return new THREE.Vector3(c.p[0],c.p[1],c.p[2]);});
var lookPts=CAM.map(function(c){return new THREE.Vector3(c.l[0],c.l[1],c.l[2]);});
var camCurve=new THREE.CatmullRomCurve3(camPts,false,'catmullrom',0.4);
var lookCurve=new THREE.CatmullRomCurve3(lookPts,false,'catmullrom',0.4);
var camPos=camPts[0].clone();
var camLook=lookPts[0].clone();
var tmpPos=new THREE.Vector3(), tmpLook=new THREE.Vector3(), fwd=new THREE.Vector3(), right=new THREE.Vector3(), up=new THREE.Vector3(0,1,0);
var sSmooth=0;

/* ---- hotspots ---- */
var SPOTS=[];
function addSpot(kind,idx,obj,section,orbit){
  var b=document.createElement('button');
  b.type='button'; b.className='spot'; b.setAttribute('data-kind',kind); b.setAttribute('data-idx',String(idx));
  b.setAttribute('data-section',String(section));
  b.tabIndex=-1; b.setAttribute('aria-hidden','true');
  document.getElementById('spots').appendChild(b);
  refreshSpotLabel(b);
  if(orbit){
    b.addEventListener('pointerenter',function(){orbit.paused=true;});
    b.addEventListener('pointerleave',function(){orbit.paused=false;});
    b.addEventListener('focus',function(){orbit.paused=true;});
    b.addEventListener('blur',function(){orbit.paused=false;});
  }
  SPOTS.push({el:b,obj:obj,section:section});
}
MOONS.forEach(function(m,k){ addSpot('moon',k,m.mesh,1,m); });
addSpot('team',0,planets.ice,3,null);
addSpot('team',1,planets.dark,3,null);

/* selection sync */
window.__NEXT_SYNC=function(){
  var st=window.__NEXT_UI.state;
  MOONS.forEach(function(m,k){ m.mat.uniforms.uSel.value=(k===st.sel)?1:0; });
  iceRing.visible=(st.who===0); darkRing.visible=(st.who===1);
};

/* ---- resize ---- */
function onResize(){
  isMobile=window.innerWidth<760;
  camera.aspect=window.innerWidth/window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setPixelRatio(DPR);
  renderer.setSize(window.innerWidth,window.innerHeight,false);
}
window.addEventListener('resize',onResize);

/* ---- per-frame ---- */
var last=performance.now();
var perfAcc=0,perfFrames=0,degraded=false;
function updatePanels(s){
  var panels=document.querySelectorAll('.panel');
  for(var i=0;i<panels.length;i++){
    var d=Math.abs(s-i);
    var op=1-smooth(0.22,0.44,d);
    op=clamp(op,0,1);
    var el=panels[i];
    el.style.opacity=op.toFixed(3);
    el.style.transform='translateY('+((1-op)*(i===0?-10:10)).toFixed(1)+'px)';
    var active=op>0.06;
    el.style.visibility=active?'visible':'hidden';
    el.style.pointerEvents=op>0.85?'auto':'none';
  }
}
function updateNav(p,sec){
  var nodes=document.querySelectorAll('.node');
  for(var i=0;i<nodes.length;i++){
    nodes[i].setAttribute('aria-current',i===sec?'true':'false');
  }
  var fill=document.getElementById('navFill');
  if(fill) fill.style.transform='scaleX('+p.toFixed(4)+')';
}
function updateCamera(dt){
  var p=window.__NEXT_UI.progress();
  var target=p*(SECTIONS-1);
  if(window.__NEXT_UI.reduceMotion){ sSmooth=target; }
  else { sSmooth=lerp(sSmooth,target,1-Math.exp(-8*dt)); if(Math.abs(sSmooth-target)<0.0004) sSmooth=target; }
  var i=clamp(Math.floor(sSmooth),0,SECTIONS-2);
  var frac=sSmooth-i;
  var e=window.__NEXT_UI.reduceMotion?frac:smooth(0.26,0.74,frac);
  var u=(i+e)/(SECTIONS-1);
  camCurve.getPoint(u,tmpPos);
  lookCurve.getPoint(u,tmpLook);
  var section=clamp(Math.round(sSmooth),0,SECTIONS-1);
  var cfg=CAM[section];
  var shift=cfg.shift;
  if(isMobile) shift=0;
  fwd.copy(tmpLook).sub(tmpPos).normalize();
  right.copy(fwd).cross(up).normalize();
  var effSide=cfg.side*(RTL()?1:-1);
  tmpLook.addScaledVector(right,-effSide*shift);
  if(isMobile) tmpLook.y-=9.5;
  if(!window.__NEXT_UI.reduceMotion){
    tmpPos.x+=Math.sin(time*0.21)*0.35;
    tmpPos.y+=Math.cos(time*0.17)*0.28;
  }
  var k=window.__NEXT_UI.reduceMotion?1000:5.5;
  var a=1-Math.exp(-k*dt);
  camPos.lerp(tmpPos,a);
  camLook.lerp(tmpLook,a);
  camera.position.copy(camPos);
  camera.lookAt(camLook);
  return sSmooth;
}
function updateBodies(dt){
  var animate=!window.__NEXT_UI.reduceMotion;
  var wp=planets.work.position;
  MOONS.forEach(function(m){
    m.cur=lerp(m.cur,m.paused?0:m.speed,1-Math.exp(-7*dt));
    if(animate) m.ang+=m.cur*dt;
    m.mesh.position.set(wp.x+Math.cos(m.ang)*m.r, wp.y+Math.sin(m.ang)*m.r*Math.sin(MOON_TILT), wp.z+Math.sin(m.ang)*m.r*Math.cos(MOON_TILT));
    if(animate) m.mesh.rotation.y+=dt*0.25;
  });
  if(animate){
    teamAngle+=dt*0.16;
    planets.ice.position.set(teamBary.x+Math.cos(teamAngle)*9.2, teamBary.y, teamBary.z+Math.sin(teamAngle)*9.2);
    planets.dark.position.set(teamBary.x-Math.cos(teamAngle)*9.2, teamBary.y, teamBary.z-Math.sin(teamAngle)*9.2);
    planets.work.rotation.y+=dt*0.03; planets.services.rotation.y+=dt*0.05;
    planets.process.rotation.y+=dt*0.04; planets.ice.rotation.y+=dt*0.06; planets.dark.rotation.y+=dt*0.04;
    rays.rotation.z+=dt*0.02; rays2.rotation.z-=dt*0.01;
    var pulse=1+Math.sin(time*1.3)*0.012;
    var dist=Math.max(1,camera.position.length());
    var visW=2*dist*Math.tan(camera.fov*Math.PI/360)*camera.aspect;
    var baseW=Math.min(35,visW*0.80);
    logoSprite.scale.set(baseW*pulse,baseW*0.461*pulse,1);
    var fade=smooth(24,52,dist);
    logoMat.opacity=.98*fade;
    glowNear.material.opacity=(.22+Math.sin(time*1.3)*0.03)*fade;
    glowFar.material.opacity=.13*fade; streak.material.opacity=.10*fade;
    rays.material.opacity=.07*fade; rays2.material.opacity=.05*fade;
    disk.rotation.z=time*0.02; hotRing.rotation.z=time*0.02;
    SATS.forEach(function(s,si){
      s.ang+=dt*s.speed;
      s.obj.position.set(planets.services.position.x+Math.cos(s.ang)*s.r, planets.services.position.y+Math.sin(s.ang*1.3)*1.4, planets.services.position.z+Math.sin(s.ang)*s.r);
      s.obj.rotation.y+=dt*0.8;
    });
    stationAng+=dt*0.22;
    station.position.set(planets.process.position.x+Math.cos(stationAng)*10.5, planets.process.position.y+Math.sin(stationAng*0.7)*1.2, planets.process.position.z+Math.sin(stationAng)*10.5);
    station.rotation.y+=dt*0.4;
    belt.rotation.y+=dt*0.012;
    var au=(time*0.14)%1;
    var ae=au<0.12?0:smooth(0.12,0.92,au);
    var px=lerp(-22,-74,ae), py=lerp(14,0,ae)+Math.sin(ae*Math.PI)*3.0, pz=lerp(128,107.2,ae);
    arrow.position.set(px,py,pz);
    arrow.rotation.z=-0.5+ae*0.9; arrow.rotation.y=0.2;
    var sc=lerp(1,0.04,ae); arrow.scale.set(sc,sc,sc);
    arrowMat.opacity=au<0.1?smooth(0,0.1,au):(1-smooth(0.86,0.99,au));
  } else {
    MOONS.forEach(function(m,k){ m.mesh.position.set(planets.work.position.x+Math.cos(k*1.9)*m.r, planets.work.position.y+Math.sin(k*1.9)*m.r*Math.sin(MOON_TILT), planets.work.position.z+Math.sin(k*1.9)*m.r*Math.cos(MOON_TILT)); });
    planets.ice.position.set(teamBary.x+9.2,teamBary.y,teamBary.z);
    planets.dark.position.set(teamBary.x-9.2,teamBary.y,teamBary.z);
    arrow.visible=false;
  }
}
function updateSpots(s,dt){
  var w=window.innerWidth, h=window.innerHeight;
  var v=new THREE.Vector3();
  SPOTS.forEach(function(sp){
    var op=1-smooth(0.2,0.42,Math.abs(s-sp.section));
    var visible=op>0.35;
    if(visible){
      sp.obj.getWorldPosition(v);
      v.project(camera);
      if(v.z>1){visible=false;}
      else{
        var x=(v.x*0.5+0.5)*w, y=(-v.y*0.5+0.5)*h;
        if(x<-30||x>w+30||y<-30||y>h+30) visible=false;
        sp.el.style.left=x+'px'; sp.el.style.top=y+'px';
      }
    }
    sp.el.classList.toggle('show',visible);
    sp.el.tabIndex=visible?0:-1;
    sp.el.setAttribute('aria-hidden',visible?'false':'true');
  });
}

function frame(now){
  requestAnimationFrame(frame);
  var dt=Math.min(0.05,(now-last)/1000); last=now; time+=dt; uTime.value=time;
  window.__NEXT_UI.tickTween(now);
  var s=updateCamera(dt);
  var p=window.__NEXT_UI.progress();
  var sec=clamp(Math.round(s),0,SECTIONS-1);
  if(sec!==window.__NEXT_UI.state.current){
    window.__NEXT_UI.state.current=sec;
  }
  updatePanels(s); updateNav(p,sec);
  updateBodies(dt);
  updateSpots(s,dt);
  renderer.render(scene,camera);

  perfAcc+=dt; perfFrames++;
  if(!degraded && perfFrames>=90){
    var avg=perfAcc/perfFrames;
    if(avg>0.020){
      degraded=true;
      if(DPR>1){ DPR=Math.max(1,DPR-0.5); onResize(); }
      belt.count=Math.floor(belt.count*0.55);
      starsFar.visible=false;
    }
    perfAcc=0; perfFrames=0;
  }
}
requestAnimationFrame(frame);

window.__NEXT_3D={MOONS:MOONS, planets:planets, selectProject:selectProject};

window.addEventListener('beforeunload',function(){
  scene.traverse(function(o){
    if(o.geometry) o.geometry.dispose();
    if(o.material){ if(Array.isArray(o.material)) o.material.forEach(function(m){m.dispose();}); else o.material.dispose(); }
  });
  renderer.dispose();
});

} /* end THREE guard */

})();
