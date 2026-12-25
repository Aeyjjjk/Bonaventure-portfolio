(function(){
'use strict';
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var ST={
  get:function(k){var v=null;try{v=localStorage.getItem('pf-'+k);}catch(e){}
    if(v)return v;try{var m=(window.name||'').match(new RegExp('pf-'+k+'=([a-z]+)'));return m?m[1]:null;}catch(e){return null;}},
  set:function(k,v){try{localStorage.setItem('pf-'+k,v);}catch(e){}
    try{var n=(window.name||'').replace(new RegExp('pf-'+k+'=[a-z]+;?'),'');window.name=n+'pf-'+k+'='+v+';';}catch(e){}}
};
var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* mobile menu */
var mb=$('.menu-btn'),nl=$('#navlist');
if(mb&&nl){
  mb.addEventListener('click',function(){var o=nl.classList.toggle('open');mb.setAttribute('aria-expanded',o);});
  $$('a',nl).forEach(function(a){a.addEventListener('click',function(){nl.classList.remove('open');mb.setAttribute('aria-expanded','false');});});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&nl.classList.contains('open')){nl.classList.remove('open');mb.setAttribute('aria-expanded','false');mb.focus();}});
}

/* scroll progress */
var bar=$('.progress');
function prog(){if(!bar)return;var h=document.documentElement.scrollHeight-innerHeight;bar.style.transform='scaleX('+(h>0?Math.min(1,scrollY/h):0)+')';}
addEventListener('scroll',prog,{passive:true});prog();

/* scrollspy: nav links (home) and table of contents (case studies) */
function spy(links,attr){
  if(!links.length||!('IntersectionObserver' in window))return;
  var map={};links.forEach(function(a){var id=a.getAttribute('href').split('#')[1];if(id){var el=document.getElementById(id);if(el)map[id]={a:a,el:el};}});
  var ids=Object.keys(map);if(!ids.length)return;
  function update(){
    var y=scrollY+140,cur=null;
    ids.forEach(function(id){if(map[id].el.offsetTop<=y)cur=id;});
    links.forEach(function(a){a.removeAttribute(attr==='aria-current'?'aria-current':'x');a.classList.remove('on');});
    if(cur){var a=map[cur].a;if(attr==='aria-current')a.setAttribute('aria-current','true');else a.classList.add('on');}
  }
  addEventListener('scroll',update,{passive:true});update();
}
spy($$('.nav ul a[href*="#"]').filter(function(a){return !/^(https?:)?\/\//.test(a.getAttribute('href'))&&document.getElementById((a.getAttribute('href').split('#')[1]||'__'))}),'aria-current');
spy($$('.toc a'),'on');

/* project filter */
var fchips=$$('.filters .chip');
fchips.forEach(function(c){c.addEventListener('click',function(){
  fchips.forEach(function(x){x.setAttribute('aria-pressed',x===c)});
  var f=c.getAttribute('data-f'),n=0;
  $$('.card[data-d]').forEach(function(k){var ok=f==='all'||k.getAttribute('data-d').split(' ').indexOf(f)>-1;k.hidden=!ok;if(ok)n++;});
  var st=$('#filter-status');if(st)st.textContent=n+(n===1?' investigation shown':' investigations shown');
});});

/* methodology tabs */
$$('.mw').forEach(function(w){
  var mt=$$('.method [role="tab"]',w),mp=$('.method-panel',w),dj=$('.mdata',w);
  if(!mt.length||!mp||!dj)return;
  var M=JSON.parse(dj.textContent);
  function sel(i,focus){mt.forEach(function(t,j){t.setAttribute('aria-selected',i===j);t.tabIndex=i===j?0:-1;});
    mp.innerHTML='<h3></h3><p></p>';$('h3',mp).textContent=M[i].t;$('p',mp).textContent=M[i].d;if(focus)mt[i].focus();}
  mt.forEach(function(t,i){t.addEventListener('click',function(){sel(i)});
    t.addEventListener('keydown',function(e){var k=e.key;if(k==='ArrowRight'||k==='ArrowDown'){e.preventDefault();sel((i+1)%mt.length,1)}else if(k==='ArrowLeft'||k==='ArrowUp'){e.preventDefault();sel((i+mt.length-1)%mt.length,1)}});});
  sel(0);
});

/* theme toggle */
var tbtn=$('.theme-btn'),de=document.documentElement;
function setTheme(t,save){
  if(t==='light')de.setAttribute('data-theme','light');else de.setAttribute('data-theme','dark');
  if(tbtn)tbtn.setAttribute('aria-pressed',t==='light');
  if(save)ST.set('theme',t);
}
var th=ST.get('theme')||'light';
setTheme(th,false);
if(tbtn)tbtn.addEventListener('click',function(){setTheme(de.getAttribute('data-theme')==='light'?'dark':'light',true);});

/* role switcher */
var root=$('.rr'),ROLES=['electrical','forensics','soc'];
function setRole(r,fromUser){
  if(ROLES.indexOf(r)<0)return;
  if(root)root.setAttribute('data-role',r);
  document.documentElement.setAttribute('data-role',r);
  $$('[data-role-btn]').forEach(function(b){b.setAttribute('aria-pressed',b.getAttribute('data-role-btn')===r);});
  ST.set('role',r);
  var pr=$('[data-pagerole]');
  if(fromUser&&pr&&pr.getAttribute('data-pagerole')!==r){location.href='index.html';}
}
var init='soc',pr0=$('[data-pagerole]');
init=ST.get('role')||init;
if(pr0)init=pr0.getAttribute('data-pagerole');
setRole(init,false);
$$('[data-role-btn]').forEach(function(b){b.addEventListener('click',function(){setRole(b.getAttribute('data-role-btn'),true);});});

/* profile photos: one per role; show only files that exist (falls back to profile.webp) */
function photoState(){
  $$('.pframe,.portrait .frame').forEach(function(f){
    var any=$$('.pimg',f).some(function(im){return im.dataset.ok==='1'&&im.offsetParent!==null;});
    f.classList.toggle('has',any);
  });
}
$$('.pimg').forEach(function(im){
  function ok(){im.dataset.ok='1';im.hidden=false;photoState();}
  im.addEventListener('load',function(){if(im.naturalWidth>0)ok();});
  im.addEventListener('error',function(){
    var fb=im.getAttribute('data-fb');
    if(fb&&!im.dataset.tried){im.dataset.tried='1';im.src=fb;}else{im.hidden=true;im.dataset.ok='0';photoState();}
  });
  if(im.complete&&im.naturalWidth>0)ok();
});
var _sr=setRole;setRole=function(r,u){_sr(r,u);photoState();};

/* tool cards */
$$('.skillcat').forEach(function(cat){
  var d=$('.tooldesc',cat),tools=$$('.tool',cat);
  tools.forEach(function(t){t.addEventListener('click',function(){
    tools.forEach(function(x){x.setAttribute('aria-expanded',x===t)});
    d.innerHTML='';var b=document.createElement('b');b.textContent=t.textContent+'. ';d.appendChild(b);d.appendChild(document.createTextNode(t.getAttribute('data-how')));
  });});
  if(tools[0])tools[0].click();
});

/* toast */
var toast=$('.toast');var tt;
function say(m){if(!toast)return;toast.textContent=m;toast.classList.add('show');clearTimeout(tt);tt=setTimeout(function(){toast.classList.remove('show')},3800);}
$$('[data-soon]').forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();say(a.getAttribute('data-soon'));});});

/* lightbox */
var shots=$$('[data-lb]');
if(shots.length){
  var lb=document.createElement('div');lb.className='lb';lb.setAttribute('role','dialog');lb.setAttribute('aria-modal','true');lb.setAttribute('aria-label','Image viewer');
  lb.innerHTML='<div class="lb-bar"><span class="cnt" aria-live="polite"></span><div class="lb-btns"><button type="button" data-a="prev" aria-label="Previous image">&larr;</button><button type="button" data-a="next" aria-label="Next image">&rarr;</button><button type="button" data-a="size" aria-label="Toggle actual size">1:1</button><button type="button" data-a="close" aria-label="Close viewer">Close</button></div></div><div class="lb-stage"><img alt=""></div><div class="lb-cap"></div>';
  document.body.appendChild(lb);
  var img=$('img',lb),cap=$('.lb-cap',lb),cnt=$('.cnt',lb),idx=0,last=null;
  function show(i){idx=Math.max(0,Math.min(shots.length-1,i));var s=shots[idx];img.classList.remove('nat');img.src=s.getAttribute('data-lb');img.alt=s.getAttribute('data-alt')||'';cap.textContent=s.getAttribute('data-cap')||'';cnt.textContent=(idx+1)+' / '+shots.length+(idx===shots.length-1?' \u00b7 last image':idx===0?' \u00b7 first image':'');var pb=$('[data-a=prev]',lb),nb=$('[data-a=next]',lb);pb.disabled=idx===0;nb.disabled=idx===shots.length-1;}
  function open(i){last=document.activeElement;show(i);lb.classList.add('open');document.body.style.overflow='hidden';$('[data-a=close]',lb).focus();}
  function close(){lb.classList.remove('open');document.body.style.overflow='';if(last)last.focus();}
  shots.forEach(function(s,i){s.addEventListener('click',function(){open(i)});});
  lb.addEventListener('click',function(e){var a=e.target.getAttribute&&e.target.getAttribute('data-a');
    if(a==='close'||e.target===$('.lb-stage',lb))close();else if(a==='prev')show(idx-1);else if(a==='next')show(idx+1);else if(a==='size')img.classList.toggle('nat');});
  document.addEventListener('keydown',function(e){if(!lb.classList.contains('open'))return;
    if(e.key==='Escape')close();else if(e.key==='ArrowLeft')show(idx-1);else if(e.key==='ArrowRight')show(idx+1);
    else if(e.key==='Tab'){var f=$$('button',lb).filter(function(b){return !b.disabled;}),fi=f.indexOf(document.activeElement);if(e.shiftKey&&fi<=0){e.preventDefault();f[f.length-1].focus()}else if(!e.shiftKey&&fi===f.length-1){e.preventDefault();f[0].focus()}}});
}

/* contact form: validation and confirmation state. No message is sent. */
var form=$('#contact-form');
if(form){
  var ok=$('#form-ok');
  function bad(id,on){var f=$('#'+id).closest('.field');f.classList.toggle('bad',on);$('#'+id).setAttribute('aria-invalid',on);}
  form.addEventListener('submit',function(e){
    e.preventDefault();
    var n=$('#f-name').value.trim(),m=$('#f-mail').value.trim(),t=$('#f-msg').value.trim();
    var vn=n.length>1,vm=/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(m),vt=t.length>=10;
    bad('f-name',!vn);bad('f-mail',!vm);bad('f-msg',!vt);
    if(!(vn&&vm&&vt)){var first=$('.field.bad input,.field.bad textarea',form);if(first)first.focus();return;}
    form.hidden=true;ok.classList.add('show');ok.focus();
  });
  var again=$('#form-again');if(again)again.addEventListener('click',function(){form.reset();form.hidden=false;ok.classList.remove('show');$('#f-name').focus();});
}

/* collapsible home sections: closed until the reader scrolls to them (or presses the button) */

/* remembered reading position, per page; kept 3 hours; localStorage, then sessionStorage, then window.name */
var PK='pf-pos-'+((location.pathname.split('/').pop()||'index').replace(/[^a-z0-9]/gi,'')||'index');
function posSave(v){var val=v+'_'+Math.floor(Date.now()/60000);
  try{localStorage.setItem(PK,val);}catch(e){}try{sessionStorage.setItem(PK,val);}catch(e){}
  try{window.name=(window.name||'').replace(new RegExp(PK+'=[\\d_-]+;?'),'')+PK+'='+val+';';}catch(e){}}
function posLoad(){var v=null;try{v=localStorage.getItem(PK);}catch(e){}
  if(!v)try{v=sessionStorage.getItem(PK);}catch(e){}
  if(!v)try{var m=(window.name||'').match(new RegExp(PK+'=([\\d_-]+)'));v=m?m[1]:null;}catch(e){}
  if(!v)return null;var a=v.split('_'),ts=+a.pop();if(!ts||Math.floor(Date.now()/60000)-ts>180)return null;return a.join('_');}
var folds=$$('[data-fold]');
if(folds.length){
  folds.forEach(function(sec){
    $$('.sec-head',sec).forEach(function(head){
      var body=document.createElement('div'),inn=document.createElement('div');
      body.className='fold-body';inn.className='fold-in';
      while(head.nextSibling)inn.appendChild(head.nextSibling);
      body.appendChild(inn);head.parentNode.appendChild(body);
      var btn=document.createElement('button');btn.type='button';btn.className='fold-btn';btn.setAttribute('aria-expanded','false');
      btn.innerHTML='<span class="o">Show section</span><span class="c">Hide section</span>';
      btn.addEventListener('click',function(){setFold(sec,!sec.classList.contains('open'));sec.setAttribute('data-manual','1');});
      head.appendChild(btn);
    });
    sec.classList.add('fold-ready');
  });
  function setFold(sec,open){sec.classList.toggle('open',open);$$('.fold-btn',sec).forEach(function(b){b.setAttribute('aria-expanded',open);});}
  var hold=false,ht=null,fo=null;
  if('IntersectionObserver' in window){
    fo=new IntersectionObserver(function(es){es.forEach(function(e){
      if(hold||!e.isIntersecting||e.target.getAttribute('data-manual'))return;
      setFold(e.target,true);fo.unobserve(e.target);
    });},{rootMargin:'0px 0px -30% 0px'});
    folds.forEach(function(s){fo.observe(s);});
  }else{folds.forEach(function(s){setFold(s,true);});}
  /* a jump to a section opens only that section, so the page does not shift while it scrolls */
  function jump(id){
    var t=id&&document.getElementById(id);if(!t)return;
    var sec=t.hasAttribute('data-fold')?t:(t.closest?t.closest('[data-fold]'):null);
    hold=true;
    if(sec){sec.classList.add('noanim');setFold(sec,true);if(fo)fo.unobserve(sec);setTimeout(function(){sec.classList.remove('noanim');},60);}
    else{folds.forEach(function(s){if(s.compareDocumentPosition(t)&4){s.classList.add('noanim');setFold(s,true);if(fo)fo.unobserve(s);setTimeout(function(){s.classList.remove('noanim');},60);}});}
    clearTimeout(ht);
    ht=setTimeout(function(){hold=false;if(fo)folds.forEach(function(s){if(!s.classList.contains('open')){fo.unobserve(s);fo.observe(s);}});},2200);
  }
  var umv=false;['wheel','touchmove','keydown'].forEach(function(ev){addEventListener(ev,function(){umv=true;},{passive:true});});
  function settle(t,first){
    umv=false;var n=0;
    function fix(){
      if(umv)return;
      var cs=getComputedStyle(t),want=(parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop)||0)+(parseFloat(cs.scrollMarginTop)||0);
      var d=t.getBoundingClientRect().top-want;
      var atEnd=innerHeight+scrollY>=document.documentElement.scrollHeight-2;
      if(Math.abs(d)>6&&!(atEnd&&d>0))scrollBy({top:d,behavior:'instant'});
      if(++n<5)setTimeout(fix,320);
    }
    setTimeout(fix,first);
  }
  document.addEventListener('click',function(e){
    var a=e.target.closest?e.target.closest('a[href^="#"]'):null;
    if(!a)return;var id=a.getAttribute('href').slice(1);jump(id);
    var t=id&&document.getElementById(id);
    if(t&&!(e.ctrlKey||e.metaKey||e.shiftKey)){
      e.preventDefault();
      var far=Math.abs(t.getBoundingClientRect().top)>innerHeight*1.2;
      t.scrollIntoView({behavior:(far||reduce)?'instant':'smooth',block:'start'});
      settle(t,(far||reduce)?250:800);
    }
  });
  function goHash(smooth){
    var id=decodeURIComponent((location.hash||'').slice(1)),t=id&&document.getElementById(id);if(!t)return;
    jump(id);
    t.scrollIntoView({behavior:(smooth&&!reduce)?'smooth':'instant',block:'start'});
    settle(t,smooth?800:250);
  }
  if(location.hash){jump(location.hash.slice(1));addEventListener('load',function(){goHash(false);});}
  addEventListener('hashchange',function(){goHash(true);});
  /* a refresh returns to the exact place: remember the section and the offset inside it */
  var psecs=$$('#main > section'),pt=0;
  try{history.scrollRestoration='manual';}catch(e){}
  addEventListener('scroll',function(){if(pt)return;pt=setTimeout(function(){pt=0;var cur=0,off=0;
    psecs.forEach(function(s,i){var t=s.getBoundingClientRect().top;if(t<=150){cur=i;off=Math.round(-t);}});
    if(cur===0)off=Math.round(scrollY);
    posSave(cur+'_'+off);if(location.hash&&!hold){try{history.replaceState(null,'',location.pathname+location.search);}catch(e){}}},150);},{passive:true});
  addEventListener('pagehide',function(){var cur=0,off=0;psecs.forEach(function(s,i){var t=s.getBoundingClientRect().top;if(t<=150){cur=i;off=Math.round(-t);}});if(cur===0)off=Math.round(scrollY);posSave(cur+'_'+off);});
  if(!location.hash){
    var sv=posLoad();
    if(sv){var pp=sv.split('_'),sc=psecs[+pp[0]];
      if(sc&&+pp[0]>0){
        hold=true;sc.classList.add('noanim');setFold(sc,true);sc.setAttribute('data-manual','1');if(fo)fo.unobserve(sc);
        scrollTo({top:Math.max(0,sc.getBoundingClientRect().top+scrollY+(+pp[1]||0)),behavior:'instant'});
        var pend=[sc];
        folds.forEach(function(s){if(s===sc||s.classList.contains('open'))return;var t=s.getBoundingClientRect().top;
          if(t>0&&t<innerHeight*0.7){s.classList.add('noanim');setFold(s,true);if(fo)fo.unobserve(s);pend.push(s);}});
        setTimeout(function(){pend.forEach(function(s){s.classList.remove('noanim');});},80);
        clearTimeout(ht);ht=setTimeout(function(){hold=false;if(fo)folds.forEach(function(s){if(!s.classList.contains('open')){fo.unobserve(s);fo.observe(s);}});},900);
      }else if(+pp[0]===0&&+pp[1]>0){scrollTo({top:+pp[1],behavior:'instant'});}
    }
  }
}

/* section drawer: built from the headings visible in the current role view */
var drawer=$('#drawer'),dtab=$('.dr-tab'),dback=$('.dr-back'),mbtn=$('.menu-btn'),dnav=$('.dr-nav'),dclose=$('.dr-close');
var isWide=function(){return innerWidth>=1100;};
function setDrawer(o,save){
  if(!root||!drawer)return;
  root.classList.toggle('dr-open',o);
  [mbtn,dtab].forEach(function(b){if(b)b.setAttribute('aria-expanded',o);});
  if(!isWide())document.documentElement.style.overflow=o?'hidden':'';else document.documentElement.style.overflow='';
  if(save&&isWide())ST.set('drawer',o?'open':'closed');
}
function dDefault(){return isWide()?ST.get('drawer')!=='closed':false;}
var wasWide=isWide();
if(drawer){
  setDrawer(dDefault(),false);
  var tg=function(){setDrawer(!root.classList.contains('dr-open'),true);};
  if(mbtn)mbtn.addEventListener('click',tg);
  if(dtab)dtab.addEventListener('click',function(){setDrawer(true,true);});
  if(dclose)dclose.addEventListener('click',function(){setDrawer(false,true);});
  if(dback)dback.addEventListener('click',function(){setDrawer(false,false);});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&root.classList.contains('dr-open')&&!isWide()){setDrawer(false,false);if(mbtn)mbtn.focus();}});
  addEventListener('resize',function(){var w=isWide();if(w!==wasWide){wasWide=w;setDrawer(dDefault(),false);}});
  /* edge swipe on phones */
  var tx=null,ty=null;
  document.addEventListener('touchstart',function(e){var t=e.touches[0];tx=t.clientX;ty=t.clientY;},{passive:true});
  document.addEventListener('touchend',function(e){
    if(tx===null||isWide())return;var t=e.changedTouches[0],dx=t.clientX-tx,dy=Math.abs(t.clientY-ty);
    var open=root.classList.contains('dr-open');
    if(!open&&tx<28&&dx>60&&dy<50)setDrawer(true,false);else if(open&&dx<-60&&dy<50)setDrawer(false,false);
    tx=null;
  },{passive:true});
}
var CHEV='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>';
var dsecs=[],uidn=0;
function seen(el){return el&&el.getClientRects().length>0;}
function eid(el,p){if(!el.id)el.id=p+(++uidn);return el.id;}
function txt(el){return (el.textContent||'').replace(/\s+/g,' ').trim();}
function buildDrawer(){
  if(!dnav)return;
  dnav.innerHTML='';dsecs=[];
  var main=$('#main');if(!main)return;
  if($('[data-pagerole]')){
    var bk=document.createElement('a');bk.className='dr-home';bk.href='index.html#investigations';bk.textContent='\u2190 All projects';dnav.appendChild(bk);
  }
  var list=$$('#main > section, #main section.cs-sec, #main .cs-hero, footer.site');
  list.forEach(function(sec){
    if(!seen(sec))return;
    var title='';
    if(sec.classList.contains('cs-hero'))title='Overview';
    else if(sec.classList.contains('cs-sec')){var h=$('h2',sec);title=h?txt(h):'';}
    else{
      var lab=$$('.sec-head .label',sec).filter(seen)[0];
      title=lab?txt(lab):(sec.getAttribute('data-nav')||'');
      if(!title){var h2=$$('h2',sec).filter(seen)[0];title=h2?txt(h2):'';}
    }
    if(!title)return;
    var id=eid(sec,'s-');
    var subs=sec.classList.contains('cs-hero')?[]:$$('h3',sec).filter(function(h){return seen(h)&&!h.closest('.method-panel');}).slice(0,14);
    var d=document.createElement('div');d.className='dr-sec';
    var row=document.createElement('div');row.className='dr-row';
    var a=document.createElement('a');a.href='#'+id;a.innerHTML='<i></i>';a.appendChild(document.createTextNode(title));row.appendChild(a);
    var ul=null,x=null;
    if(subs.length){
      ul=document.createElement('ul');ul.className='dr-sub';ul.id='drs-'+id;ul.hidden=true;
      subs.forEach(function(h){var li=document.createElement('li'),sa=document.createElement('a');sa.href='#'+eid(h,'h-');sa.textContent=txt(h);li.appendChild(sa);ul.appendChild(li);});
      x=document.createElement('button');x.type='button';x.className='dr-x';x.setAttribute('aria-expanded','false');x.setAttribute('aria-controls',ul.id);x.setAttribute('aria-label','Show sub-sections of '+title);x.innerHTML=CHEV;
      x.addEventListener('click',function(){var o=ul.hidden;ul.hidden=!o;x.setAttribute('aria-expanded',o);x.dataset.user='1';});
      row.appendChild(x);
    }
    d.appendChild(row);if(ul)d.appendChild(ul);dnav.appendChild(d);
    dsecs.push({sec:sec,d:d,ul:ul,x:x,a:a,subs:subs,sa:ul?$$('a',ul):[]});
  });
  $$('a',dnav).forEach(function(a){a.addEventListener('click',function(){if(!isWide())setTimeout(function(){setDrawer(false,false);},120);});});
  dspy();
}
var dcur=-1,draf=0;
function dspy(){
  draf=0;if(!dsecs.length)return;
  var y=150,cur=0;
  dsecs.forEach(function(o,i){if(o.sec.getBoundingClientRect().top<=y)cur=i;});
  if(innerHeight+scrollY>=document.documentElement.scrollHeight-4)cur=dsecs.length-1;
  var o=dsecs[cur];
  if(cur!==dcur){
    dsecs.forEach(function(q,i){q.d.classList.toggle('on',i===cur);
      if(q.ul&&q.x&&!q.x.dataset.user){var open=i===cur;q.ul.hidden=!open;q.x.setAttribute('aria-expanded',open);}});
    dcur=cur;
    var on=$('.dr-sec.on',dnav);if(on&&dnav.scrollHeight>dnav.clientHeight){var r=on.getBoundingClientRect(),nr=dnav.getBoundingClientRect();if(r.top<nr.top||r.bottom>nr.bottom)dnav.scrollTo({top:dnav.scrollTop+r.top-nr.top-40,behavior:reduce?'auto':'smooth'});}
  }
  var sc=-1,st0=-1e9;o.subs.forEach(function(h,i){var t=h.getBoundingClientRect().top;if(t<=y&&t>st0+4){sc=i;st0=t;}});
  o.sa.forEach(function(a,i){a.classList.toggle('on',i===sc);});
}
addEventListener('scroll',function(){if(!draf)draf=requestAnimationFrame(dspy);},{passive:true});
var _sr2=setRole;setRole=function(r,u){_sr2(r,u);dcur=-1;buildDrawer();};
buildDrawer();
addEventListener('load',function(){dcur=-1;buildDrawer();});

/* focus: move into the drawer when it opens on phones; hint for sideways-scrolling tables and diagrams */
if(drawer&&mbtn){
  var _sd=setDrawer;setDrawer=function(o,s){_sd(o,s);if(o&&!isWide()){setTimeout(function(){drawer.focus({preventScroll:true});},60);}};
}
$$('.dscroll,.tbl').forEach(function(el){
  var h=document.createElement('p');h.className='scrollhint';h.textContent='Swipe sideways to see the whole '+(el.classList.contains('tbl')?'table':'diagram')+' \u2192';
  el.parentNode.insertBefore(h,el);
  function chk(){h.classList.toggle('on',el.scrollWidth>el.clientWidth+4&&el.scrollLeft<4);}
  el.addEventListener('scroll',chk,{passive:true});addEventListener('resize',chk);chk();addEventListener('load',chk);
});
/* back to top */
var tt2=document.createElement('button');tt2.type='button';tt2.className='totop';tt2.setAttribute('aria-label','Back to top');
tt2.innerHTML='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><path d="M6 15l6-6 6 6"/></svg>';
document.body.appendChild(tt2);
tt2.addEventListener('click',function(){scrollTo({top:0,behavior:reduce?'auto':'smooth'});});
addEventListener('scroll',function(){tt2.classList.toggle('show',scrollY>900);},{passive:true});
/* expand / collapse every section */
var dfoot=$('.dr-foot'),allf=$$('[data-fold]');
if(dfoot&&allf.length){
  var ab=document.createElement('button');ab.type='button';ab.className='dr-all';
  dfoot.parentNode.insertBefore(ab,dfoot);
  var vis=function(){return allf.filter(seen);};
  var allOpen=function(){var v=vis();return v.length>0&&v.every(function(s){return s.classList.contains('open');});};
  var syncAll=function(){var o=allOpen();ab.setAttribute('data-open',o?'1':'0');ab.textContent=o?'Collapse all sections':'Expand all sections';ab.setAttribute('aria-pressed',o);};
  var subs=function(open){dsecs.forEach(function(q){if(q.ul&&q.x){q.ul.hidden=!open;q.x.setAttribute('aria-expanded',open);if(open)q.x.dataset.user='1';else delete q.x.dataset.user;}});};
  ab.addEventListener('click',function(){
    var open=!allOpen(),keep=dsecs[dcur>=0?dcur:0],ky=keep?keep.sec.getBoundingClientRect().top:0;
    vis().forEach(function(s){s.classList.add('noanim');s.classList.toggle('open',open);$$('.fold-btn',s).forEach(function(b){b.setAttribute('aria-expanded',open);});s.setAttribute('data-manual','1');setTimeout(function(){s.classList.remove('noanim');},80);});
    subs(open);syncAll();
    if(!open){dcur=-1;dspy();}
    if(keep){requestAnimationFrame(function(){scrollTo({top:scrollY+keep.sec.getBoundingClientRect().top-ky,behavior:'instant'});});}
  });
  var mo=new MutationObserver(syncAll);allf.forEach(function(s){mo.observe(s,{attributes:true,attributeFilter:['class']});});
  var _sr3=setRole;setRole=function(r,u){_sr3(r,u);syncAll();};
  syncAll();
}

/* pages without collapsing sections: remember the plain scroll position */
if(!$$('[data-fold]').length){
  try{history.scrollRestoration='manual';}catch(e){}
  var svp=posLoad(),yy=svp?(+svp.split('_')[1]||0):0;
  if(!location.hash&&yy>0){
    var goY=function(){if(Math.abs(scrollY-yy)>4)scrollTo({top:yy,behavior:'instant'});};
    goY();setTimeout(goY,350);addEventListener('load',function(){goY();setTimeout(goY,400);});
  }
  var ptt=0;
  addEventListener('scroll',function(){if(ptt)return;ptt=setTimeout(function(){ptt=0;posSave('0_'+Math.round(scrollY));},150);},{passive:true});
  addEventListener('pagehide',function(){posSave('0_'+Math.round(scrollY));});
}
requestAnimationFrame(function(){requestAnimationFrame(function(){if(root)root.classList.add('ready');});});
})();
