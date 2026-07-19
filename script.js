// Background particle field now handled by three-bg.js (Three.js WebGL scene)

// ============================================================
// App state + storage
// ============================================================
const STORAGE_KEY = 'dinesh_c_roadmap_v4';
let state = { roadmap:{}, lc:{ total:0, easy:0, medium:0, hard:0 }, lcEntries:[], logEntries:[] };
const prevDisplayed = { items:null, lc:null, log:null };

function load(){
  try{ const raw = localStorage.getItem(STORAGE_KEY); if(raw) state = Object.assign(state, JSON.parse(raw)); }
  catch(e){ console.warn('load failed', e); }
}
function save(){ try{ localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }catch(e){ console.error('save failed', e); } }
function itemKey(mi, ii){ return mi+'_'+ii; }

const YT_ICON = `<span class="yt-icon"><svg viewBox="0 0 24 24" fill="white"><path d="M4 4l16 8-16 8z"/></svg></span>`;
const DOC_ICON = `<span class="doc-icon"><svg viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2"><path d="M6 3h9l5 5v13H6z"/><path d="M15 3v5h5" fill="none"/></svg></span>`;

// ---------- count-up animation for numbers (GSAP-powered) ----------
function animateNumber(el, target){
  const start = parseFloat(el.dataset.val || '0');
  if(typeof gsap === 'undefined'){
    el.textContent = Math.round(target);
    el.dataset.val = target;
    return;
  }
  const obj = { v: start };
  gsap.to(obj, {
    v: target, duration:0.7, ease:"power3.out",
    onUpdate: () => { el.textContent = Math.round(obj.v); },
    onComplete: () => { el.dataset.val = target; }
  });
}

let lastCelebratedPct = 0;
function maybeCelebrate(pct){
  if(pct >= 1 && lastCelebratedPct < 1){
    if(typeof confetti !== 'undefined'){
      confetti({ particleCount:120, spread:80, origin:{ y:0.3 }, colors:['#818cf8','#c084fc','#22d3ee','#4ade80'] });
    }
    playCelebrationArpeggio();
    pushLog(`[★] ROADMAP 100% COMPLETE`);
  }
  lastCelebratedPct = pct;
}

// ============================================================
// Roadmap rendering
// ============================================================
function renderRoadmap(){
  const panel = document.getElementById('panel-roadmap');
  const container = document.getElementById('timelineContainer');
  const openMonths = new Set(
    Array.from(panel.querySelectorAll('.tl-row.open')).map(m => m.dataset.mi)
  );
  if(typeof ScrollTrigger !== 'undefined'){
    ScrollTrigger.getAll().forEach(st => st.kill());
  }
  container.innerHTML = '<div class="timeline" id="timeline"></div>';
  const timeline = document.getElementById('timeline');
  let totalItems=0, totalDone=0;

  ROADMAP_DATA.forEach((m, mi) => {
    const doneCount = m.items.filter((it,ii)=>state.roadmap[itemKey(mi,ii)]).length;
    totalItems += m.items.length; totalDone += doneCount;
    const pct = Math.round((doneCount/m.items.length)*100);
    const accent = ACCENTS[mi % ACCENTS.length];
    const side = mi % 2 === 0 ? 'left' : 'right';
    const isOpen = openMonths.has(String(mi));

    const circumference = 163; // 2*pi*26
    const ringOffset = circumference - (pct/100)*circumference;

    const row = document.createElement('div');
    row.className = `tl-row ${side}` + (isOpen ? ' open' : '');
    row.dataset.mi = mi;
    row.innerHTML = `
      <div class="tl-card hud-corners" onclick="toggleMonth(${mi})">
        <div class="tl-card-head">
          <span class="m-title">${m.title}</span>
          <span class="tl-chev">▶</span>
        </div>
        <div class="m-range">${m.range} · ${doneCount}/${m.items.length} done</div>
      </div>
      <div class="tl-node-wrap">
        <div class="tl-node" onclick="toggleMonth(${mi})">
          <svg class="ring" width="60" height="60" viewBox="0 0 60 60">
            <circle cx="30" cy="30" r="26" fill="none" stroke="rgba(255,255,255,0.08)" stroke-width="4"/>
            <circle cx="30" cy="30" r="26" fill="none" stroke="${accent}" stroke-width="4" stroke-linecap="round"
              stroke-dasharray="${circumference}" stroke-dashoffset="${ringOffset}"
              style="transition:stroke-dashoffset .6s cubic-bezier(.4,0,.2,1);"/>
          </svg>
          <div class="tl-icon-inner" style="background:${accent}22; color:${accent}">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">${MONTH_ICONS[mi % MONTH_ICONS.length]}</svg>
          </div>
          <div class="tl-pct">${pct}%</div>
        </div>
      </div>
      <div class="tl-spacer"></div>
      <div class="tl-items ${isOpen ? 'open' : ''}" id="items-${mi}">
        <div class="tl-items-inner">
          ${m.items.map((it, ii) => {
            const checked = !!state.roadmap[itemKey(mi,ii)];
            const CIRC = 50.3; // 2*pi*8
            return `
            <div class="item ${checked ? 'done':''}" style="--item-accent:${accent}">
              <div class="item-index">${String(ii+1).padStart(2,'0')}</div>
              <svg class="check-ring" width="22" height="22" viewBox="0 0 22 22" onclick="event.stopPropagation();toggleItem(${mi},${ii})">
                <circle class="track" cx="11" cy="11" r="8" fill="none" stroke="rgba(255,255,255,0.15)" stroke-width="2"/>
                <circle class="fill" cx="11" cy="11" r="8" fill="none" stroke="${accent}" stroke-width="2" stroke-linecap="round"
                  stroke-dasharray="${CIRC}" stroke-dashoffset="${checked ? 0 : CIRC}" transform="rotate(-90 11 11)"/>
                <path class="mark" d="M6.5 11l3 3 6-6.5" fill="none" stroke="${accent}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"
                  stroke-dasharray="14" stroke-dashoffset="${checked ? 0 : 14}"/>
              </svg>
              <div class="item-body">
                <label onclick="event.stopPropagation();toggleItem(${mi},${ii})">${it.t}</label>
                <div class="kw-list">${it.kw.map(r => {
                  if(!r.u){ return `<span class="kw kw-plain">${r.l}</span>`; }
                  const isVideo = r.u.includes('youtube.com');
                  const icon = isVideo ? YT_ICON : DOC_ICON;
                  return `<a class="kw" href="${r.u}" target="_blank" rel="noopener" onclick="event.stopPropagation()">${icon}${r.l}</a>`;
                }).join('')}</div>
              </div>
            </div>
          `;}).join('')}
        </div>
      </div>
    `;
    timeline.appendChild(row);
    if(isOpen){
      const itemsEl = row.querySelector('.tl-items');
      itemsEl.style.maxHeight = itemsEl.scrollHeight + 'px';
    }
  });

  const statItems = document.getElementById('statItems');
  statItems.textContent = `${totalDone}/${totalItems}`;
  animateNumber(document.getElementById('statLc'), state.lc.total);
  animateNumber(document.getElementById('statLog'), state.logEntries.length);

  const overallPct = totalItems ? totalDone/totalItems : 0;
  const ringCircumference = 377;
  const offset = ringCircumference - (overallPct * ringCircumference);
  document.getElementById('progRing').style.strokeDashoffset = offset;
  animateNumber(document.getElementById('ringPctVal'), Math.round(overallPct*100));
  maybeCelebrate(overallPct);
  updateHudNodes(totalDone, totalItems);
  if(typeof updateCharts === 'function') updateCharts();

  if(typeof gsap !== 'undefined' && !renderRoadmap._entranceDone){
    if(typeof ScrollTrigger !== 'undefined'){
      gsap.registerPlugin(ScrollTrigger);
      timeline.querySelectorAll('.tl-row').forEach((row, idx) => {
        gsap.from(row, {
          opacity:0, y:34, duration:0.55, ease:"power2.out",
          scrollTrigger:{ trigger: row, start:'top 88%', toggleActions:'play none none none' }
        });
      });
    } else {
      gsap.from(timeline.querySelectorAll('.tl-row'), {
        opacity:0, y:16, duration:0.45, stagger:0.06, ease:"power2.out"
      });
    }
    renderRoadmap._entranceDone = true;
  }
  initVanillaTilt();
}

window.toggleMonth = function(mi){
  const row = document.querySelector(`.tl-row[data-mi="${mi}"]`);
  const itemsEl = document.getElementById('items-'+mi);
  const isOpen = row.classList.toggle('open');
  itemsEl.classList.toggle('open');
  itemsEl.style.maxHeight = isOpen ? itemsEl.scrollHeight + 'px' : '0px';
}
window.toggleItem = function(mi, ii){
  const nowChecked = !state.roadmap[itemKey(mi,ii)];
  state.roadmap[itemKey(mi,ii)] = nowChecked;
  save();
  renderRoadmap();
  const row = document.querySelector(`.tl-row[data-mi="${mi}"]`);
  const itemsEl = document.getElementById('items-'+mi);
  if(row) row.classList.add('open');
  if(itemsEl){ itemsEl.classList.add('open'); itemsEl.style.maxHeight = itemsEl.scrollHeight + 'px'; }
  playCheckSound(nowChecked);
  const title = ROADMAP_DATA[mi].items[ii].t;
  pushLog(`${nowChecked ? '[✓] Completed' : '[ ] Reopened'}: ${title.slice(0,38)}${title.length>38?'…':''}`);
}

// ============================================================
// LeetCode panel
// ============================================================
function renderLc(){
  document.getElementById('lcStats').innerHTML = `
    <div class="metric hud-corners"><div class="m-lbl">Total</div><input type="number" value="${state.lc.total}" onchange="updateLc('total',this.value)"></div>
    <div class="metric hud-corners easy"><div class="m-lbl">Easy</div><input type="number" value="${state.lc.easy}" onchange="updateLc('easy',this.value)"></div>
    <div class="metric hud-corners med"><div class="m-lbl">Medium</div><input type="number" value="${state.lc.medium}" onchange="updateLc('medium',this.value)"></div>
    <div class="metric hud-corners hard"><div class="m-lbl">Hard</div><input type="number" value="${state.lc.hard}" onchange="updateLc('hard',this.value)"></div>
  `;
  const list = document.getElementById('lcEntries');
  list.innerHTML = state.lcEntries.length === 0 ? '<div class="empty">No solves logged yet.</div>' :
    state.lcEntries.slice().reverse().map((e,ri) => {
      const i = state.lcEntries.length - 1 - ri;
      return `<div class="entry"><div><div class="meta">${e.date}<span class="diff ${e.diff}">${e.diff}</span></div><div class="entry-body">${e.name}</div></div><button class="del" onclick="removeLc(${i})">✕</button></div>`;
    }).join('');
  initVanillaTilt();
}
window.updateLc = function(field, val){ state.lc[field] = parseInt(val)||0; save(); renderRoadmap(); }
window.addLcEntry = function(){
  const name = document.getElementById('lcName').value.trim();
  const diff = document.getElementById('lcDiff').value;
  if(!name) return;
  state.lcEntries.push({ name, diff, date: new Date().toLocaleDateString() });
  state.lc.total++;
  if(diff==='Easy') state.lc.easy++; else if(diff==='Medium') state.lc.medium++; else state.lc.hard++;
  document.getElementById('lcName').value='';
  save(); renderLc(); renderRoadmap();
  playCheckSound(true);
  pushLog(`[+] Logged solve: ${name.slice(0,34)}${name.length>34?'…':''}`);
}
window.removeLc = function(i){
  const e = state.lcEntries[i]; state.lcEntries.splice(i,1);
  if(state.lc.total>0) state.lc.total--;
  if(e){
    if(e.diff==='Easy' && state.lc.easy>0) state.lc.easy--;
    else if(e.diff==='Medium' && state.lc.medium>0) state.lc.medium--;
    else if(e.diff==='Hard' && state.lc.hard>0) state.lc.hard--;
  }
  save(); renderLc(); renderRoadmap();
}

// ============================================================
// Daily log panel
// ============================================================
function renderLog(){
  const list = document.getElementById('logEntries');
  list.innerHTML = state.logEntries.length === 0 ? '<div class="empty">No entries yet.</div>' :
    state.logEntries.slice().reverse().map((e,ri) => {
      const i = state.logEntries.length - 1 - ri;
      return `<div class="entry"><div><div class="meta">${e.date}</div><div class="entry-body">${e.text.replace(/</g,'&lt;')}</div></div><button class="del" onclick="removeLog(${i})">✕</button></div>`;
    }).join('');
}
window.addLogEntry = function(){
  const txt = document.getElementById('logText').value.trim();
  if(!txt) return;
  state.logEntries.push({ text: txt, date: new Date().toLocaleString() });
  document.getElementById('logText').value='';
  save(); renderLog(); renderRoadmap();
  playCheckSound(true);
  pushLog(`[+] Daily log entry added`);
}
window.removeLog = function(i){ state.logEntries.splice(i,1); save(); renderLog(); renderRoadmap(); }

// ============================================================
// Tabs with sliding glider
// ============================================================
function initTabs(){
  const tabs = document.querySelectorAll('.tab');
  const glider = document.querySelector('.tab-glider');
  function moveGlider(tab){
    glider.style.width = tab.offsetWidth + 'px';
    glider.style.transform = `translateX(${tab.offsetLeft - 5}px)`;
  }
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t=>t.classList.remove('active'));
      document.querySelectorAll('.panel').forEach(p=>p.classList.remove('active'));
      tab.classList.add('active');
      document.getElementById('panel-'+tab.dataset.tab).classList.add('active');
      moveGlider(tab);
      playTabSound();
    });
  });
  requestAnimationFrame(() => moveGlider(document.querySelector('.tab.active')));
  window.addEventListener('resize', () => moveGlider(document.querySelector('.tab.active')));
}

// ============================================================
// Tone.js — subtle sound layer (opt-in via mute toggle)
// ============================================================
let soundOn = false;
let synth = null, toneReady = false;
function initSound(){
  const btn = document.getElementById('soundToggle');
  if(!btn) return;
  btn.addEventListener('click', async () => {
    if(typeof Tone === 'undefined') return;
    if(!toneReady){ await Tone.start(); toneReady = true; }
    if(!synth){
      synth = new Tone.Synth({ oscillator:{ type:'sine' }, envelope:{ attack:0.005, decay:0.1, sustain:0, release:0.15 } }).toDestination();
      synth.volume.value = -14;
    }
    soundOn = !soundOn;
    btn.classList.toggle('on', soundOn);
    btn.textContent = soundOn ? '🔊' : '🔇';
    if(soundOn) playTone('C5', '32n');
  });
}
function playTone(note, dur){
  if(!soundOn || !synth) return;
  try{ synth.triggerAttackRelease(note, dur); }catch(e){}
}
function playCheckSound(checked){ playTone(checked ? 'E5' : 'C4', '32n'); }
function playTabSound(){ playTone('G4', '32n'); }
function playCelebrationArpeggio(){
  if(!soundOn || !synth) return;
  ['C5','E5','G5','C6'].forEach((n,i) => {
    setTimeout(() => playTone(n, '16n'), i*90);
  });
}

// ============================================================
// Live system log ticker
// ============================================================
const hudLogEntries = [];
function pushLog(msg){
  const el = document.getElementById('hudLog');
  if(!el) return;
  const time = new Date().toLocaleTimeString([], { hour12:false });
  hudLogEntries.push(`<div class="hud-log-line"><span class="t">${time}</span>${msg}</div>`);
  if(hudLogEntries.length > 5) hudLogEntries.shift();
  el.innerHTML = hudLogEntries.join('');
}
function initVanillaTilt(){
  if(typeof VanillaTilt === 'undefined') return;
  const targets = document.querySelectorAll('.tl-card:not(.vanilla-tilt), .metric:not(.vanilla-tilt), .card:not(.vanilla-tilt)');
  VanillaTilt.init(Array.from(targets), {
    max: 7, speed: 350, glare: true, "max-glare": 0.2, scale: 1.02, perspective: 900
  });
}

// ============================================================
// Boot sequence intro
// ============================================================
function initBoot(){
  const overlay = document.getElementById('bootOverlay');
  const linesEl = document.getElementById('bootLines');
  const bar = document.getElementById('bootBar');
  if(!overlay) return;

  const lines = [
    'INITIALIZING ROADMAP.SYS ...',
    'MOUNTING /dev/embedded-linux-track ...',
    'LOADING KERNEL MODULES ... <span class="ok">OK</span>',
    'LINKING RESOURCE INDEX (books, docs, video) ... <span class="ok">OK</span>',
    'CALIBRATING PROGRESS RINGS ... <span class="ok">OK</span>',
    'SPAWNING PARTICLE FIELD ... <span class="ok">OK</span>',
    'READY.'
  ];

  let i = 0;
  function typeNext(){
    if(i >= lines.length){
      setTimeout(() => {
        overlay.classList.add('hide');
        document.body.classList.add('booted');
        startUptime();
      }, 350);
      return;
    }
    const div = document.createElement('div');
    div.className = 'boot-line';
    div.innerHTML = lines[i] + '<span class="boot-cursor"></span>';
    linesEl.appendChild(div);
    bar.style.width = Math.round(((i+1)/lines.length)*100) + '%';
    i++;
    setTimeout(typeNext, 180 + Math.random()*160);
  }
  typeNext();
}

// ============================================================
// Custom cursor
// ============================================================
function initCursor(){
  const dot = document.getElementById('cursorDot');
  const ring = document.getElementById('cursorRing');
  if(!dot || !ring) return;

  let rx=0, ry=0, tx=0, ty=0;
  window.addEventListener('mousemove', (e) => {
    dot.style.left = e.clientX+'px'; dot.style.top = e.clientY+'px';
    tx = e.clientX; ty = e.clientY;
  });
  function loop(){
    rx += (tx-rx)*0.18; ry += (ty-ry)*0.18;
    ring.style.left = rx+'px'; ring.style.top = ry+'px';
    requestAnimationFrame(loop);
  }
  loop();

  document.addEventListener('mouseover', (e) => {
    if(e.target.closest('a, button, .tl-card, .check, .tl-node, input, select, textarea')){
      ring.classList.add('cursor-hover');
    }
  });
  document.addEventListener('mouseout', (e) => {
    if(e.target.closest('a, button, .tl-card, .check, .tl-node, input, select, textarea')){
      ring.classList.remove('cursor-hover');
    }
  });
}

// ============================================================
// HUD telemetry panel
// ============================================================
let bootTime = null;
function startUptime(){
  bootTime = Date.now();
  setInterval(() => {
    const el = document.getElementById('hudUptime');
    if(!el || !bootTime) return;
    const s = Math.floor((Date.now()-bootTime)/1000);
    const hh = String(Math.floor(s/3600)).padStart(2,'0');
    const mm = String(Math.floor((s%3600)/60)).padStart(2,'0');
    const ss = String(s%60).padStart(2,'0');
    el.textContent = `${hh}:${mm}:${ss}`;
  }, 1000);
}
function updateHudNodes(done, total){
  const el = document.getElementById('hudNodes');
  if(el) el.textContent = `${done}/${total}`;
  const status = document.getElementById('hudStatus');
  if(status) status.textContent = total && done===total ? 'COMPLETE' : 'NOMINAL';
}

// ============================================================
// Glitch title
// ============================================================
function initGlitch(){
  const h1 = document.getElementById('mainTitle');
  if(!h1) return;
  h1.setAttribute('data-text', h1.textContent);
  setInterval(() => {
    h1.classList.add('glitching');
    setTimeout(() => h1.classList.remove('glitching'), 350);
  }, 4500 + Math.random()*2000);
}

// ============================================================
// Chart.js — progress by month + difficulty breakdown
// ============================================================
let monthChart = null, diffChart = null;
function initCharts(){
  if(typeof Chart === 'undefined') return;
  Chart.defaults.font.family = "'Inter', sans-serif";
  Chart.defaults.color = '#8b8b93';

  const monthCtx = document.getElementById('monthProgressChart');
  if(monthCtx){
    monthChart = new Chart(monthCtx, {
      type:'bar',
      data:{
        labels: ROADMAP_DATA.map(m => m.range.replace('Month ','M')),
        datasets:[{ data: ROADMAP_DATA.map(()=>0), backgroundColor: ACCENTS, borderRadius:6, maxBarThickness:36 }]
      },
      options:{
        responsive:true, maintainAspectRatio:false,
        plugins:{ legend:{ display:false }, tooltip:{ callbacks:{ label: c => c.parsed.y+'% complete' } } },
        scales:{
          y:{ min:0, max:100, grid:{ color:'rgba(255,255,255,0.06)' }, ticks:{ callback:v=>v+'%' } },
          x:{ grid:{ display:false } }
        }
      }
    });
  }

  const diffCtx = document.getElementById('difficultyChart');
  if(diffCtx){
    diffChart = new Chart(diffCtx, {
      type:'doughnut',
      data:{
        labels:['Easy','Medium','Hard'],
        datasets:[{ data:[0,0,0], backgroundColor:['#4ade80','#fbbf24','#f87171'], borderWidth:0 }]
      },
      options:{
        responsive:true, maintainAspectRatio:false, cutout:'68%',
        plugins:{ legend:{ position:'bottom', labels:{ boxWidth:10, padding:14 } } }
      }
    });
  }
}
function updateCharts(){
  if(monthChart){
    monthChart.data.datasets[0].data = ROADMAP_DATA.map((m, mi) => {
      const done = m.items.filter((it,ii)=>state.roadmap[itemKey(mi,ii)]).length;
      return Math.round((done/m.items.length)*100);
    });
    monthChart.update();
  }
  if(diffChart){
    diffChart.data.datasets[0].data = [state.lc.easy, state.lc.medium, state.lc.hard];
    diffChart.update();
  }
}

// ============================================================
// Init
// ============================================================
load();
renderRoadmap();
renderLc();
renderLog();
initTabs();
initBoot();
initCursor();
initGlitch();
initCharts();
updateCharts();
initSound();
pushLog('[i] System ready.');
initVanillaTilt();
