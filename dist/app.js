'use strict';
const animals={
  parrot:{index:0,word:'PARROT',name:'앵무새',role:'정찰 · 경고 · 교란',quote:'“쉿! 사람이 온다! …사람이 온다!”',description:'높은 곳에서 수색을 지켜보고, 동료에게 위험을 알립니다. 정신없는 날갯짓으로 술래의 시선을 빼앗는 재주꾼.',skills:['하늘 날기','동료에게 경고','얼굴 앞으로 돌진'],clue:'바닥의 깃털을 따라가 보세요. 새장을 준비하면 더 좋겠죠?',alt:'날개를 펼친 붉은 앵무새 콘셉트'},
  mouse:{index:1,word:'MOUSE',name:'쥐',role:'침투 · 유인 · 도주',quote:'“벽에도 귀가 있고, 나가는 길도 있지.”',description:'작은 벽 틈으로 사라졌다가 엉뚱한 곳에서 나타납니다. 분신으로 술래를 헷갈리게 하지만, 치즈 앞에선 작전도 잠깐 잊습니다.',skills:['벽 틈으로 이동','발가락 깨물기','분신술'],clue:'벽 안에서 긁는 소리가 들리나요? 치즈덫으로 다음 출구를 노려 보세요.',alt:'치즈를 든 작은 회색 쥐 콘셉트'},
  chameleon:{index:2,word:'CHAMELEON',name:'카멜레온',role:'위장 · 매복 · 기습',quote:'“난 그냥 평범한 물건인데?”',description:'혀로 재빨리 자리를 옮기고, 사물인 척 술래를 속입니다. 정체를 들키면 얼굴을 내밀어 혀로 반격하는 능청스러운 위장 전문가.',skills:['혀로 이동','주변에 위장','사물 변신 · 혀 반격'],clue:'익숙한 물건도 다시 보세요. 눈치챘다면 거리를 두고 도구로 대응할 차례입니다.',alt:'꼬리를 둥글게 감은 초록 카멜레온 콘셉트'},
  tortoise:{index:3,word:'TORTOISE',name:'거북이',role:'보호 · 버티기 · 길목 방어',quote:'“급할 것 없지. 내가 지키고 있으니까.”',description:'느려도 괜찮습니다. 단단한 껍질로 버티고, 회전하며 길목을 흔듭니다. 결정적인 순간에는 숨긴 물건을 한 번 보호합니다.',skills:['돈다! 회전 돌진','껍질 속에 숨기','물건 1회 보호'],clue:'빠르게 달아나진 못해요. 회전이 끝나는 빈틈을 기다리세요. 대응 도구는 기획 중입니다.',alt:'단단한 갈색 등껍질의 초록 거북이 콘셉트'}
};
const $=s=>document.querySelector(s);
const systemReduce=matchMedia('(prefers-reduced-motion: reduce)');
let manualReduce=false;try{manualReduce=localStorage.getItem('mc-reduce-motion')==='true'}catch{}
const paramOff=/[?&]motion=off\b/.test(location.search);
const reduced=()=>paramOff||manualReduce||systemReduce.matches;
const motionToggle=$('#motion-toggle');
function syncMotion(){const r=reduced(),h=document.documentElement;h.classList.toggle('motion-off',r);h.classList.toggle('motion-on',!r);if(r)h.classList.remove('intro');document.body.classList.toggle('reduced',r);motionToggle.setAttribute('aria-pressed',String(reduced()));motionToggle.textContent=reduced()?'동작 줄임 · 켜짐':'동작 줄이기';if(reduced())document.getAnimations().forEach(a=>a.cancel());}
motionToggle.addEventListener('click',()=>{manualReduce=!manualReduce;try{localStorage.setItem('mc-reduce-motion',String(manualReduce))}catch{}syncMotion();});
systemReduce.addEventListener('change',syncMotion);
syncMotion();
const EASE_OUT='cubic-bezier(.23,1,.32,1)';
function enter(el,delay=0,dist=12,duration=360){if(reduced()||!el.animate)return;el.animate([{opacity:0,transform:'translateY('+dist+'px)'},{opacity:1,transform:'translateY(0)'}],{duration,delay,easing:EASE_OUT,fill:'backwards'});}
// 동물 전환: '위장 해제' — 색이 빠지고 흐린 상태에서 또렷한 원래 색으로(420ms)
function uncover(){if(reduced())return;const art=$('.animal-art'),word=$('.portrait-word');if(!art.animate)return;art.animate([{opacity:0,transform:'scale(.94)',filter:'saturate(0) blur(6px)'},{opacity:1,transform:'scale(1)',filter:'saturate(1) blur(0)'}],{duration:420,easing:EASE_OUT});word.animate([{opacity:0,transform:'translateY(14px)'},{opacity:1,transform:'none'}],{duration:360,easing:EASE_OUT});}
// 스크롤 등장·첫 화면 연출·포인터 반응은 이 파일 끝 모션 절(IIFE)이 맡는다.
function selectAnimal(key,focus=false){const a=animals[key];document.querySelectorAll('[data-animal]').forEach(b=>{const on=b.dataset.animal===key;b.setAttribute('aria-selected',String(on));b.tabIndex=on?0:-1;if(on&&focus)b.focus();});$('#animal-panel').setAttribute('aria-labelledby','tab-'+key);$('.animal-portrait').dataset.index=a.index;$('.portrait-word').textContent=a.word;$('.animal-art').setAttribute('aria-label',a.alt);$('#animal-number').textContent='NO. 00'+(a.index+1);$('#animal-role').textContent=a.role;$('#animal-name').textContent=a.name;$('#animal-quote').textContent=a.quote;$('#animal-description').textContent=a.description;$('#animal-clue').textContent=a.clue;document.querySelectorAll('#animal-skills li span').forEach((s,i)=>s.textContent=a.skills[i]);enter($('.animal-info'),0,10,300);uncover();document.dispatchEvent(new CustomEvent('mc:animal',{detail:key}));}
document.querySelectorAll('[data-animal]').forEach((b,i,buttons)=>{b.addEventListener('click',()=>selectAnimal(b.dataset.animal));b.addEventListener('keydown',e=>{let n;if(e.key==='ArrowRight')n=(i+1)%buttons.length;if(e.key==='ArrowLeft')n=(i+buttons.length-1)%buttons.length;if(e.key==='Home')n=0;if(e.key==='End')n=buttons.length-1;if(n!==undefined){e.preventDefault();selectAnimal(buttons[n].dataset.animal,true);}});});
const rooms={living:['살다 만 흔적의 거실','소파 위 담요, 바닥의 책, 탁자 아래 바구니와 먹다 남긴 간식. 주민들의 생활 물건 사이로 마법의 매개물을 위장합니다.'],kitchen:['식사가 멈춘 공동 주방','빵 부스러기와 과일, 서로 다른 크기의 그릇, 꺼내 둔 식재료. 열린 찬장과 식탁 아래가 작은 동물에게는 입체적인 통로가 됩니다.'],workshop:['고쳐 쓰는 작업실','분해한 가구, 수선 중인 천, 도구와 잡동사니가 쌓인 선반. 무작위 쓰레기보다 누군가 하던 일이 읽히는 어수선함을 만듭니다.'],loft:['위아래로 이어지는 은신처','다락의 보관 상자와 천 더미, 나무 위 비밀기지. 큰 헌터의 동선과 작은 몸의 우회로가 같은 공간에서 겹쳐집니다.']};
document.querySelectorAll('[data-room]').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('[data-room]').forEach(t=>{t.classList.toggle('active',t===b);t.setAttribute('aria-pressed',String(t===b))});const r=rooms[b.dataset.room];$('#room-label').textContent=r[0];$('#room-description').textContent=r[1];enter($('.room-note'));}));
document.querySelectorAll('[data-side]').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('[data-side]').forEach(t=>t.setAttribute('aria-pressed',String(t===b)));$('.choice-response').textContent=b.dataset.side==='animals'?'수인 팀의 목적: 빼앗은 매개물을 감추고 마법이 풀릴 때까지 버틴다. 본래 모습으로 돌아와 우리 집을 지킨다.':'헌터 팀의 목적: 매개물을 되찾아 마법을 이어간다. 동물 포획과 마법 케이지는 추가 플레이 콘셉트로 개발 중이다.';enter($('.choice-response'));}));
for(let i=0;i<16;i++){const m=document.createElement('i');m.className='mote';m.style.left=(12+i*5.3)+'%';m.style.top=(30+(i*17)%60)+'%';m.style.setProperty('--duration',(6+i%5)+'s');m.style.setProperty('--delay',(-i*.8)+'s');$('.motes').append(m);}
let ticking=false;
function updateScroll(){const range=document.documentElement.scrollHeight-innerHeight;$('.reading-progress').style.transform='scaleX('+(range>0?scrollY/range:0)+')';if(!reduced()&&innerWidth>900&&scrollY<innerHeight){$('.hero-art').style.transform='translate3d(0,'+(scrollY*.13)+'px,0) scale(1.03)';}ticking=false;}
addEventListener('scroll',()=>{if(!ticking){requestAnimationFrame(updateScroll);ticking=true;}},{passive:true});addEventListener('resize',updateScroll);updateScroll();

/* ---- 모션 절 (옛 dist/motion.js 를 그대로 합침 — 새 dist 파일은 조율기 커밋 규칙에서 빠지므로) ---- */
/* MonoCameleon 홍보 페이지 모션 1차 (T-20261127-015). 외부 패키지 없음 — 자체 JS/CSS.
   설계 근거: docs/motion-plan.md
   - 숨김 상태는 html.motion-on 일 때만 CSS 로 생긴다. motion-off(?motion=off · OS 움직임 줄이기 · 사이트 '동작 줄이기')면
     모든 요소가 처음부터 최종 상태다. 스크립트가 실패해도 motion-on 이 없으면 내용은 그대로 보인다.
   1) 첫 화면 연출(html.intro, CSS 키프레임 약 2.4초): 어둠 속 손전등이 산장을 훑고(수색) → 빛이 퍼진다.
      휠·터치·클릭·키 입력이 오면 그 자리에서 즉시 최종 상태.
   2) 스크롤 등장: .reveal·[data-stagger] 에 .in 을 붙인다(IntersectionObserver). 1.8초 뒤 .settled 로 원래 전환에 돌려준다.
   3) 포인터 반응(정밀 포인터·마우스만): 손전등(첫 화면·산장), 기울기(동물 초상·팀 카드). 터치 기기에는 붙이지 않는다.
   4) 산장 배경 스크롤 시차(폭 901px 이상). */
(function () {
  var H = document.documentElement, W = window;
  function on() { return H.classList.contains('motion-on'); }

  // ---- 1) 첫 화면 연출 ----
  var INPUTS = ['wheel', 'touchstart', 'pointerdown', 'keydown'];
  function endIntro() {
    H.classList.remove('intro');
    INPUTS.forEach(function (t) { W.removeEventListener(t, endIntro, true); });
  }
  if (H.classList.contains('intro')) {
    if (W.scrollY > W.innerHeight * 0.5) endIntro();
    else {
      INPUTS.forEach(function (t) { W.addEventListener(t, endIntro, { capture: true, passive: true }); });
      setTimeout(endIntro, 2700);
    }
  }

  // ---- 2) 스크롤 등장 ----
  var groups = { '.story-board': '.plan-row', '.lore-outcomes': 'article', '.dest-list': 'article', '.team-loop': '*', '.skills': 'li', '.side-choice': 'button', '.hunter-tools': 'li', '.hunt-steps': 'li', '.hunter-note ul': 'li' };
  Object.keys(groups).forEach(function (sel) {
    document.querySelectorAll(sel).forEach(function (g) {
      g.setAttribute('data-stagger', '');
      g.querySelectorAll(':scope>' + groups[sel]).forEach(function (c, i) { c.style.setProperty('--i', i); });
    });
  });
  document.querySelectorAll('.furniture-grid>figure,.duel-grid>.team-card').forEach(function (f) {
    f.style.setProperty('--i', [].indexOf.call(f.parentNode.children, f));
  });
  var targets = document.querySelectorAll('.reveal,[data-stagger]');
  function show(el) { el.classList.add('in'); setTimeout(function () { el.classList.add('settled'); }, 1800); }
  if ('IntersectionObserver' in W) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { show(e.target); io.unobserve(e.target); } });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    targets.forEach(function (el) { io.observe(el); });
  } else targets.forEach(function (el) { el.classList.add('in', 'settled'); });

  // ---- 3) 포인터 반응 ----
  var fine = W.matchMedia && W.matchMedia('(hover: hover) and (pointer: fine)').matches;
  function lamp(sec, after) {
    if (!sec || !after) return;
    var el = document.createElement('div');
    el.className = 'search-lamp'; el.setAttribute('aria-hidden', 'true');
    after.parentNode.insertBefore(el, after.nextSibling);
    var x = 0, y = 0, tx = 0, ty = 0, w = 0, h = 0, raf = 0, shown = false;
    function frame() {
      x += (tx - x) * 0.18; y += (ty - y) * 0.18;
      el.style.transform = 'translate3d(' + (x - w * 1.1).toFixed(1) + 'px,' + (y - h * 1.1).toFixed(1) + 'px,0)';
      raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.5 ? W.requestAnimationFrame(frame) : 0;
    }
    sec.addEventListener('pointermove', function (e) {
      if (!on() || e.pointerType !== 'mouse' || H.classList.contains('intro')) return;
      var r = sec.getBoundingClientRect(); w = r.width; h = r.height;
      tx = e.clientX - r.left; ty = e.clientY - r.top;
      if (!shown) { x = tx; y = ty; shown = true; el.classList.add('on'); }
      if (!raf) raf = W.requestAnimationFrame(frame);
    });
    sec.addEventListener('pointerleave', function () { shown = false; el.classList.remove('on'); });
    return el;
  }
  function tilt(sel, max, innerSel) {
    document.querySelectorAll(sel).forEach(function (el) {
      var rx = 0, ry = 0, gx = 0, gy = 0, raf = 0, inner = innerSel && el.querySelector(innerSel);
      function frame() {
        rx += (gx - rx) * 0.15; ry += (gy - ry) * 0.15;
        var done = Math.abs(gx - rx) + Math.abs(gy - ry) < 0.02;
        if (done && !gx && !gy) { el.style.transform = ''; if (inner) inner.style.transform = ''; raf = 0; return; }
        el.style.transform = 'perspective(1000px) rotateX(' + rx.toFixed(2) + 'deg) rotateY(' + ry.toFixed(2) + 'deg)';
        if (inner) inner.style.transform = 'translate3d(' + (ry * 1.6).toFixed(1) + 'px,' + (-rx * 1.6).toFixed(1) + 'px,0)';
        raf = done ? 0 : W.requestAnimationFrame(frame);
      }
      el.addEventListener('pointermove', function (e) {
        if (!on() || e.pointerType !== 'mouse') return;
        var r = el.getBoundingClientRect();
        gy = ((e.clientX - r.left) / r.width - 0.5) * max * 2;
        gx = -((e.clientY - r.top) / r.height - 0.5) * max * 2;
        if (!raf) raf = W.requestAnimationFrame(frame);
      });
      el.addEventListener('pointerleave', function () { gx = 0; gy = 0; if (!raf) raf = W.requestAnimationFrame(frame); });
    });
  }
  if (fine) {
    var hero = document.querySelector('.hero'), world = document.querySelector('.world');
    lamp(hero, hero && hero.querySelector('.search-beam'));
    lamp(world, world && world.querySelector('.world-overlay'));
    tilt('.animal-portrait', 6, '.animal-art');
    tilt('.team-card', 3.5);
    // 헌터 초상: 포인터를 따라 따뜻한 랜턴 빛(가장자리는 어둡게)
    var hp = document.querySelector('.hunter-portrait'), hl = lamp(hp, hp && hp.querySelector('img'));
    if (hl) hl.classList.add('lantern');
  }

  // ---- 3b) 터치 기기: 동물 도감 초상이 화면에 들어오면 '위장 해제'(uncover)를 페이지당 1회 자동 재생 ----
  //   마우스(정밀 포인터) 기기는 건드리지 않는다. 움직임 끔이면 재생 없이 skip(이미 최종 상태).
  //   상태는 .animal-portrait[data-auto-uncover] = playing → done | skip 로 남는다.
  var touch = !fine && W.matchMedia && W.matchMedia('(hover: none), (pointer: coarse)').matches;
  var portrait = document.querySelector('.animal-portrait');
  if (touch && portrait && 'IntersectionObserver' in W && typeof uncover === 'function') {
    var pio = new IntersectionObserver(function (entries) {
      if (!entries.some(function (e) { return e.isIntersecting; })) return;
      pio.disconnect();
      if (!on()) { portrait.dataset.autoUncover = 'skip'; return; }
      portrait.dataset.autoUncover = 'playing';
      uncover();
      setTimeout(function () { portrait.dataset.autoUncover = 'done'; }, 460);
    }, { threshold: 0.5 });
    pio.observe(portrait);
  }

  // ---- 3c) 헌터 수색 장면 (T-20261128-035): 어둠 속 손전등 원이 장면을 훑고, 숨은 쥐·물건을 찾으면 빛이 퍼진다 ----
  //   화면에 들어오기 시작하면 어둠이 덮인다(.scene-frame[data-reveal=dark]).
  //   정밀 포인터: 원이 포인터를 따라가고, 숨은 곳을 비추거나 클릭하면 '찾았다' → found → lit. 4.5초 안에 못 찾으면 자동 재생.
  //   터치 기기: 절반 이상 보이면 자동 재생(랜턴 → 바닥 → 숨은 곳 → 퍼짐, 약 2.6초). 탭하면 즉시 최종.
  //   움직임 끔이면 아무것도 덮지 않는다(data-reveal=skip). 어둠은 JS 가 붙일 때만 생기므로 스크립트 실패 시에도 그림은 보인다.
  var sf = document.querySelector('.scene-frame');
  if (sf && 'IntersectionObserver' in W) (function () {
    var img = sf.querySelector('img'), NW = 1672, NH = 941;
    var LANTERN = [1035, 455], FLOOR = [720, 760], HIDE = [285, 730]; // 원본 그림 좌표: 랜턴 · 바닥 · 서랍장 아래 숨은 쥐와 물건
    var dark = null, hint = null, w = 0, h = 0, r = 0, cx = 0, cy = 0, tx = 0, ty = 0, raf = 0, timer = 0, anim = null, startedAt = 0;
    function state(s) { sf.dataset.reveal = s; }
    function map(p) {
      var s = Math.max(w / NW, h / NH), pos = getComputedStyle(img).objectPosition.split(' ');
      var px = parseFloat(pos[0]) / 100, py = parseFloat(pos[1] || '50%') / 100;
      return [(w - NW * s) * px + p[0] * s, (h - NH * s) * py + p[1] * s];
    }
    function tr(p) { return 'translate3d(' + (p[0] - w * 1.5).toFixed(1) + 'px,' + (p[1] - h * 1.5).toFixed(1) + 'px,0)'; }
    function put(x, y) { cx = x; cy = y; dark.style.transform = tr([x, y]); }
    function measure() { w = sf.clientWidth; h = sf.clientHeight; r = Math.max(56, Math.min(w, h) * 0.2); dark.style.setProperty('--r', r.toFixed(0) + 'px'); }
    function lit() {
      clearTimeout(timer); if (raf) W.cancelAnimationFrame(raf); raf = 0;
      if (anim) { anim.onfinish = anim.oncancel = null; anim = null; }
      if (dark) dark.remove(); if (hint) hint.remove(); dark = hint = null;
      state('lit');
    }
    function play(points, mode) { // points: 화면 좌표 배열. 마지막 점에서 잠깐 멈춘 뒤 원이 커지며 어둠이 걷힌다.
      if (!dark || anim) return;
      clearTimeout(timer); if (raf) W.cancelAnimationFrame(raf); raf = 0;
      state(mode);
      if (!on() || !dark.animate) { lit(); return; }
      var n = points.length, kf = [], last = points[n - 1], span = n > 1 ? 0.62 : 0.2;
      points.forEach(function (p, i) { kf.push({ transform: tr(p), opacity: 1, offset: n > 1 ? span * i / (n - 1) : 0, easing: 'cubic-bezier(.77,0,.175,1)' }); });
      kf.push({ transform: tr(last), opacity: 1, offset: n > 1 ? 0.78 : 0.35, easing: 'cubic-bezier(.23,1,.32,1)' });
      kf.push({ transform: tr(last) + ' scale(4)', opacity: 0, offset: 1 });
      anim = dark.animate(kf, { duration: mode === 'found' ? 1400 : 2600, fill: 'forwards' });
      anim.onfinish = anim.oncancel = lit;
    }
    function auto() { play([[cx, cy], map(FLOOR), map(HIDE)], 'auto'); }
    function found() { play([[cx, cy], map(HIDE)], 'found'); }
    function setDark() {
      if (!on()) { state('skip'); return; }
      dark = document.createElement('div'); dark.className = 'scene-dark'; dark.setAttribute('aria-hidden', 'true');
      hint = document.createElement('span'); hint.className = 'scene-hint'; hint.setAttribute('aria-hidden', 'true');
      hint.textContent = fine ? '랜턴을 움직여 숨은 것을 찾아보세요' : '수색 중…';
      img.parentNode.insertBefore(dark, img.nextSibling); sf.appendChild(hint);
      measure(); var p = map(LANTERN); put(p[0], p[1]); tx = cx; ty = cy;
      state('dark');
    }
    function start() {
      if (!dark || startedAt) return;
      startedAt = Date.now();
      if (fine) timer = setTimeout(auto, 4000); else timer = setTimeout(auto, 250);
    }
    function follow() {
      cx += (tx - cx) * 0.2; cy += (ty - cy) * 0.2; put(cx, cy);
      var hp = map(HIDE);
      if (Math.hypot(cx - hp[0], cy - hp[1]) < r * 0.75) { raf = 0; found(); return; }
      raf = Math.abs(tx - cx) + Math.abs(ty - cy) > 0.5 ? W.requestAnimationFrame(follow) : 0;
    }
    sf.addEventListener('pointermove', function (e) {
      if (!dark || anim || e.pointerType !== 'mouse') return;
      var b = sf.getBoundingClientRect(); tx = e.clientX - b.left; ty = e.clientY - b.top;
      if (startedAt) { clearTimeout(timer); timer = setTimeout(auto, 4000); }
      if (!raf) raf = W.requestAnimationFrame(follow);
    });
    sf.addEventListener('click', function () { if (dark && !anim) found(); });
    W.addEventListener('resize', function () { if (dark) lit(); });
    var sio = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        if (!sf.dataset.reveal) setDark();
        if (e.intersectionRatio >= 0.55) { start(); if (!dark) sio.disconnect(); }
      });
      if (sf.dataset.reveal === 'skip' || startedAt) sio.disconnect();
    }, { threshold: [0, 0.55] });
    sio.observe(sf);
  })();

  // ---- 4) 산장 배경 스크롤 시차 ----
  var wi = document.querySelector('.world-image'), ws = document.querySelector('.world'), ticking = false;
  function parallax() {
    ticking = false;
    if (!on() || W.innerWidth <= 900) { wi.style.transform = ''; return; }
    var r = ws.getBoundingClientRect();
    if (r.bottom < 0 || r.top > W.innerHeight) return;
    wi.style.transform = 'translate3d(0,' + ((r.top + r.height / 2 - W.innerHeight / 2) * -0.05).toFixed(1) + 'px,0) scale(1.12)';
  }
  if (wi && ws) {
    W.addEventListener('scroll', function () { if (!ticking) { ticking = true; W.requestAnimationFrame(parallax); } }, { passive: true });
    W.addEventListener('resize', parallax);
    parallax();
  }
})();

/* ---- 스킬 영상 (T-20261128-040) — 규격: docs/skill-video-spec.md ----
   동물(도감 탭과 연동) × 스킬 3개. 스킬 이름은 위 animals[].skills 그대로 쓴다.
   영상 파일 dist/assets/skills/<동물>-<번호>.webm(+.mp4)이 있으면 자동으로 재생, 없으면 포스터 + '영상 준비 중'.
   - 고른 스킬의 파일만 확인한다(없으면 기억해 두고 다시 요청하지 않음). 외부 주소 요청 없음.
   - muted·loop·playsinline. 화면에 보일 때만 재생(IntersectionObserver), 스킬을 바꾸면 처음부터, 진행 막대.
   - 움직임 끔(?motion=off · OS 설정 · '동작 줄이기')이면 자동 재생하지 않고 포스터 + 재생 버튼.
   상태: .skill-stage[data-state] = loading | poster(파일 없음) | ready(멈춤) | playing */
(function () {
  var stage = document.querySelector('.skill-stage');
  if (!stage) return;
  var W = window, media = stage.querySelector('.skill-media'), bar = stage.querySelector('.skill-progress i');
  var badge = $('#skill-badge'), playBtn = $('#skill-play'), playLabel = playBtn.querySelector('.skill-play-label');
  // 한 줄 설명: 위 animals[].description 문장에서만 가져온다. 근거 문장이 없는 스킬은 '설명 준비 중'(새 사실을 짓지 않음).
  var DESC = {
    parrot: ['높은 곳에서 수색을 지켜봅니다.', '동료에게 위험을 알립니다.', '정신없는 날갯짓으로 술래의 시선을 빼앗습니다.'],
    mouse: ['작은 벽 틈으로 사라졌다가 엉뚱한 곳에서 나타납니다.', '설명 준비 중', '분신으로 술래를 헷갈리게 합니다.'],
    chameleon: ['혀로 재빨리 자리를 옮깁니다.', '설명 준비 중', '사물인 척 술래를 속이고, 정체를 들키면 혀로 반격합니다.'],
    tortoise: ['회전하며 길목을 흔듭니다.', '단단한 껍질로 버팁니다.', '결정적인 순간에 숨긴 물건을 한 번 보호합니다.']
  };
  var KEYS = ['01', '02', '✳'];
  var known = {}; // '<동물>-<번호>': true(파일 있음) | false(없음)
  var cur = { animal: 'parrot', skill: 1 }, video = null, inView = false, raf = 0, userPlay = false, armed = false; // armed: 영역이 가까워진 뒤에만 파일 확인
  function id() { return cur.animal + '-' + cur.skill; }
  function state(s) {
    stage.dataset.state = s;
    var has = s === 'ready' || s === 'playing';
    badge.hidden = has;
    if (!has) badge.textContent = '영상 준비 중';
    playBtn.hidden = !has || (s === 'playing' && !reduced());
    playLabel.textContent = s === 'playing' ? '일시 정지' : '영상 재생';
    playBtn.firstElementChild.textContent = s === 'playing' ? 'Ⅱ' : '▶';
  }
  function tick() {
    if (!video) { raf = 0; return; }
    var d = video.duration;
    bar.style.transform = 'scaleX(' + (d > 0 ? Math.min(1, video.currentTime / d) : 0).toFixed(4) + ')';
    raf = video.paused ? 0 : W.requestAnimationFrame(tick);
  }
  function sync() {
    if (!video || known[id()] !== true) return;
    if (inView && !document.hidden && (!reduced() || userPlay)) {
      var p = video.play();
      if (p && p.catch) p.catch(function () { state('ready'); });
    } else if (!video.paused) video.pause();
  }
  function load() {
    if (raf) W.cancelAnimationFrame(raf); raf = 0;
    if (video) { video.pause(); video.removeAttribute('src'); }
    media.textContent = ''; video = null; bar.style.transform = 'scaleX(0)'; delete stage.dataset.played;
    var key = id();
    if (!armed) { state('loading'); return; }
    if (known[key] === false) { state('poster'); return; }
    var v = document.createElement('video');
    v.muted = true; v.defaultMuted = true; v.loop = true; v.playsInline = true;
    v.setAttribute('muted', ''); v.setAttribute('loop', ''); v.setAttribute('playsinline', '');
    v.setAttribute('aria-hidden', 'true'); v.tabIndex = -1; v.disablePictureInPicture = true;
    v.preload = reduced() ? 'metadata' : 'auto';
    ['webm', 'mp4'].forEach(function (ext) {
      var s = document.createElement('source');
      s.type = 'video/' + ext; s.src = 'assets/skills/' + key + '.' + ext;
      v.appendChild(s);
    });
    v.lastChild.addEventListener('error', function () { // 마지막 후보까지 실패 = 파일 없음 → 포스터 유지
      if (video !== v) return;
      known[key] = false; v.remove(); video = null; state('poster');
    });
    v.addEventListener('loadedmetadata', function () {
      if (video !== v) return;
      known[key] = true; state('ready'); sync();
    });
    v.addEventListener('play', function () { if (video === v) { stage.dataset.played = ''; state('playing'); if (!raf) raf = W.requestAnimationFrame(tick); } });
    v.addEventListener('pause', function () { if (video === v) { state('ready'); tick(); } });
    video = v; state('loading'); media.appendChild(v);
  }
  function render() {
    var a = animals[cur.animal];
    stage.dataset.index = a.index;
    stage.querySelector('.skill-poster-word').textContent = a.word;
    stage.querySelector('.skill-poster-key').textContent = KEYS[cur.skill - 1];
    $('#skill-stage-name').textContent = a.skills[cur.skill - 1];
    $('#skill-stage-animal').textContent = a.name + ' · 스킬 ' + KEYS[cur.skill - 1];
    document.querySelectorAll('[data-skill-animal]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.skillAnimal === cur.animal)); });
    document.querySelectorAll('#skill-list [data-skill]').forEach(function (b, i) {
      b.setAttribute('aria-pressed', String(+b.dataset.skill === cur.skill));
      b.querySelector('.skill-name').textContent = a.skills[i];
      b.querySelector('.skill-desc').textContent = DESC[cur.animal][i];
    });
    userPlay = false;
    load();
  }
  document.addEventListener('mc:animal', function (e) {
    if (!animals[e.detail] || e.detail === cur.animal) return;
    cur.animal = e.detail; cur.skill = 1; render();
  });
  document.querySelectorAll('[data-skill-animal]').forEach(function (b) {
    b.addEventListener('click', function () { selectAnimal(b.dataset.skillAnimal); });
  });
  document.querySelectorAll('#skill-list [data-skill]').forEach(function (b) {
    b.addEventListener('click', function () {
      var n = +b.dataset.skill;
      if (n === cur.skill && video && known[id()]) { video.currentTime = 0; tick(); sync(); return; } // 같은 스킬 = 처음부터
      cur.skill = n; render();
    });
  });
  playBtn.addEventListener('click', function () {
    if (!video) return;
    if (video.paused) { userPlay = true; inView = true; sync(); } else { userPlay = false; video.pause(); }
  });
  function motionChanged() { userPlay = false; if (video && reduced()) video.pause(); state(stage.dataset.state); sync(); }
  motionToggle.addEventListener('click', motionChanged);
  systemReduce.addEventListener('change', motionChanged);
  document.addEventListener('visibilitychange', sync);
  if ('IntersectionObserver' in W) {
    var near = new IntersectionObserver(function (entries) {
      if (!entries.some(function (e) { return e.isIntersecting; })) return;
      near.disconnect(); armed = true; load();
    }, { rootMargin: '400px 0px' });
    near.observe(stage);
    new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { inView = e.isIntersecting && e.intersectionRatio >= 0.35; });
      sync();
    }, { threshold: [0, 0.35, 0.7] }).observe(stage);
  } else { armed = true; inView = true; }
  render();
})();

/* 실제 플레이 영상: 화면에 보일 때만 반복 재생. 움직임 끔이면 자동 재생하지 않고 재생 버튼 */
(function () {
  var clips = document.querySelectorAll('.play-clip');
  if (!clips.length) return;
  clips.forEach(function (clip) {
    var video = clip.querySelector('video'), btn = clip.querySelector('.play-toggle'), inView = false;
    function sync() {
      var auto = !reduced();
      btn.hidden = auto;
      if (auto && inView) { video.preload = 'auto'; var p = video.play(); if (p && p.catch) p.catch(function () { btn.hidden = false; }); }
      else if (auto || !inView) video.pause();
      btn.lastChild.textContent = video.paused ? ' 영상 재생' : ' 일시 정지';
      btn.firstChild.textContent = video.paused ? '▶' : '❚❚';
    }
    btn.addEventListener('click', function () { if (video.paused) video.play(); else video.pause(); });
    video.addEventListener('play', sync); video.addEventListener('pause', sync);
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) { inView = entries[0].intersectionRatio >= 0.35; sync(); }, { threshold: [0, 0.35, 0.7] }).observe(clip);
    } else { inView = true; }
    systemReduce.addEventListener && systemReduce.addEventListener('change', sync);
    if (typeof motionToggle !== 'undefined') motionToggle.addEventListener('click', function () { setTimeout(sync, 0); });
    sync();
  });
})();

/* 방 탭: 고른 방의 실제 게임 화면으로 바꿈 */
(function () {
  var img = document.getElementById('room-shot-img');
  if (!img) return;
  var shots = {
    living: '벽난로 앞 소파와 안락의자, 둥근 러그가 놓인 산장 거실의 실제 게임 화면',
    kitchen: '붉은 타일 바닥에 조리대와 화덕, 높은 의자가 놓인 공동 주방의 실제 게임 화면',
    workshop: '실타래 선반과 물레, 이층 침대가 보이는 2층 작업실의 실제 게임 화면',
    loft: '방석과 쿠션, 낮은 침상과 난간이 있는 다락의 실제 게임 화면'
  };
  document.querySelectorAll('[data-room]').forEach(function (b) {
    b.addEventListener('click', function () {
      var k = b.dataset.room;
      if (!shots[k]) return;
      img.src = 'assets/rooms/' + k + '.webp';
      img.alt = shots[k];
    });
  });
})();
