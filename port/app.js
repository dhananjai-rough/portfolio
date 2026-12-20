/* ==========================================================================
   EDITABLE PORTFOLIO DATA — Swap your name, email, bio, and projects here
   ========================================================================== */
const PORTFOLIO_DATA = {
  name: 'DHANANJAI',
  role: 'DEVELOPER · CREATIVE · GAMER',
  email: 'dhananjairathi@gmail.com',
  github: 'https://github.com/dhananjai01',
  bio: "Hey, I'm Dhananjai. I build clean, practical web apps and write Python, C++, and Bash. When I'm not coding or solving algorithms, you'll find me on the badminton or basketball court, sketching, vibing to music, or roaming the frontier in Red Dead Redemption 2.",
  cards: [
    {
      id: 'me',
      label: 'ME',
      theme: 'portrait',
      title: 'DHANANJAI',
      subtitle: 'Developer, Sketch Artist & Gamer',
      category: 'Profile / About Me',
      year: '2026',
      role: 'Builder',
      client: 'github.com/dhananjai01',
      tags: ['Python', 'C++', 'Bash', 'RDR2'],
      palette: ['#E2E3E5', '#E84C3D', '#0E0E10', '#FFFFFF'],
      image: 'assets/card-portrait-dog.jpg',
      stamp: 'ICPC\n2026',
      description:
        "I'm Dhananjai — a developer who enjoys writing Python, C++, and Bash, building practical web apps, and pushing myself through ICPC and Hacktoberfest. Outside of code, I love badminton, basketball, drawing, listening to music, and playing video games (RDR2 is my all-time favorite)."
    },
    {
      id: 'checklist',
      label: 'CHECK',
      theme: 'checklist',
      title: 'CHECKLIST WEB APP',
      subtitle: 'Clean, focused daily task & checklist web app',
      category: 'Web App · In Progress',
      year: '2026',
      role: 'Creator & Developer',
      client: 'Personal Project',
      tags: ['Web App', 'Productivity', 'Live'],
      palette: ['#E6F37B', '#F29A69', '#D8E3FA', '#111214'],
      image: 'assets/card-checklist-real.jpg',
      liveUrl: 'https://my-study-checklistweb.vercel.app/',
      description:
        'A distraction-free checklist web app I am currently building to organize everyday tasks quickly. Designed with snappy interactions, minimal clutter, and a crisp layout that keeps priorities front and center.'
    },
    {
      id: 'skills',
      label: 'CODE',
      theme: 'cosmic',
      title: 'PYTHON · C++ · BASH',
      subtitle: 'Core programming languages & command-line craft',
      category: 'Skills & Stack',
      year: '2026',
      role: 'Developer',
      client: 'Core Stack',
      tags: ['Python', 'C++', 'Bash'],
      palette: ['#06070A', '#2B7FFF', '#7DF9FF', '#FFFFFF'],
      image: 'assets/card-code-cat.jpg',
      description:
        'My go-to toolkit spans C++ for fast algorithmic problem solving and competitive programming, Python for clean scripting and rapid building, and Bash for automating workflows straight from the terminal.'
    },
    {
      id: 'icpc',
      label: 'ICPC',
      theme: 'impact',
      title: 'ICPC PARTICIPANT',
      subtitle: 'ICPC Asia West Online Round 2026 — Amritapuri Region',
      category: 'Achievement',
      year: '2026',
      role: 'Participant',
      client: 'Amrita Vishwa Vidyapeetham',
      tags: ['ICPC', 'Algorithms', 'C++', 'Certified'],
      palette: ['#FFFFFF', '#4D74B2', '#F4C344', '#A8322D'],
      image: 'assets/card-icpc.jpg',
      certUrl: 'assets/cert-icpc.jpg',
      description:
        'Actively participated in the ICPC Asia West Online Round 2026 (Amritapuri Region) on 3rd October 2026, solving time-pressured data structures, graph, and math problems in C++ with teamwork and precision.'
    },
    {
      id: 'hacktoberfest',
      label: 'HACK',
      theme: 'editorial',
      title: 'HACKTOBERFEST',
      subtitle: 'Hacktoberfest Hack Day Sonipat × Rishihood University',
      category: 'Achievement',
      year: '2026',
      role: 'Attendee',
      client: 'MLH × DEV · DigitalOcean',
      tags: ['Hacktoberfest', 'Open Source', 'Certified'],
      palette: ['#121B1A', '#FFFFFF', '#E84C3D', '#2D3A38'],
      image: 'assets/card-hacktober.png',
      certUrl: 'assets/cert-hacktober.jpg',
      description:
        'Attended Hacktoberfest Hack Day Sonipat × Rishihood University in person on October 31, 2026 — powered by MLH × DEV and DigitalOcean, collaborating with developers and exploring open source.'
    },
    {
      id: 'offscreen',
      label: 'PLAY',
      theme: 'pulse',
      title: 'OFF-SCREEN LIFE',
      subtitle: 'Badminton, Basketball, RDR2, Drawing & Music',
      category: 'Hobbies & Interests',
      year: '24/7',
      role: 'Player & Artist',
      client: 'Just for Fun',
      tags: ['Badminton', 'Basketball', 'RDR2', 'Drawing', 'Music'],
      palette: ['#F3F3F2', '#0E0E10', '#E84C3D', '#757270'],
      image: 'assets/card-offscreen.jpg',
      description:
        'Away from the keyboard, I stay energized playing badminton and basketball, unwind by sketching and drawing, always have music playing in the background, and escape into video games — with Red Dead Redemption 2 sitting firmly at #1.'
    }
  ]
};

/* ==========================================================================
   INITIALIZE STATIC PROFILE TEXT
   ========================================================================== */
document.getElementById('heroName').textContent = PORTFOLIO_DATA.name;
document.getElementById('heroRole').textContent = PORTFOLIO_DATA.role;
document.getElementById('footerName').textContent = PORTFOLIO_DATA.name;
document.getElementById('copyEmailText').textContent = PORTFOLIO_DATA.email;
document.getElementById('menuEmailLink').textContent = PORTFOLIO_DATA.email;
document.getElementById('menuEmailLink').href = `mailto:${PORTFOLIO_DATA.email}`;
document.getElementById('contactEmailBig').href = `mailto:${PORTFOLIO_DATA.email}`;

/* ==========================================================================
   DUAL-ROW KINETIC WAVE "PORTFOLIO" TYPOGRAPHY
   Matches the undulating split solid/outline wave motion from the video
   ========================================================================== */
const typeRowTop = document.getElementById('typeRowTop');
const typeRowBottom = document.getElementById('typeRowBottom');
const waveRulePath = document.getElementById('waveRulePath');

const WORD = 'PORTFOLIO';
const topChars = [];
const bottomChars = [];

WORD.split('').forEach((letter, i) => {
  const sTop = document.createElement('span');
  sTop.className = `k-char ${i < 5 ? 'is-solid' : 'is-outline'}`;
  sTop.textContent = letter;
  typeRowTop.appendChild(sTop);
  topChars.push(sTop);

  const sBot = document.createElement('span');
  sBot.className = `k-char ${i < 2 ? 'is-outline' : 'is-solid'}`;
  sBot.textContent = letter;
  typeRowBottom.appendChild(sBot);
  bottomChars.push(sBot);
});

let pointerX = 0;
let pointerY = 0;

window.addEventListener('pointermove', (e) => {
  pointerX = (e.clientX / window.innerWidth - 0.5) * 2;
  pointerY = (e.clientY / window.innerHeight - 0.5) * 2;
});

/* ==========================================================================
   CARD ARTWORK RENDERER (used in both Hero Fan & Case Study Modal)
   ========================================================================== */
function buildCardMarkup(card, showPill = true) {
  const pill = showPill ? `<span class="card-open-pill">VIEW ↗</span>` : '';

  if (card.theme === 'portrait') {
    return `
      <div class="card-inner card-theme-portrait">
        <img class="card-img" src="${card.image}" alt="${card.title}" draggable="false" />
        <span class="card-stamp">${(card.stamp || '').replace('\n', '<br>')}</span>
        ${pill}
      </div>
    `;
  }

  if (card.theme === 'checklist') {
    return `
      <div class="card-inner" style="background:hsl(6,79%,57%);padding:12px;display:flex;flex-direction:column;justify-content:space-between;">
        <div style="display:flex;justify-content:space-between;align-items:center;font-family:'IBM Plex Mono',monospace;font-size:0.72rem;font-weight:600;color:#fff;letter-spacing:0.06em;">
          <span>STUDY APP</span>
          <span>LIVE ✓</span>
        </div>
        <div style="position:relative;width:100%;flex:1;margin:10px 0;border-radius:12px;overflow:hidden;background:#F4F4EC;display:flex;align-items:center;justify-content:center;box-shadow:0 10px 24px -10px rgba(0,0,0,0.28);">
          <img src="${card.image}" alt="${card.title}" draggable="false" style="width:100%;height:auto;display:block;object-fit:contain;" />
        </div>
        <div style="display:flex;justify-content:space-between;align-items:center;font-family:'IBM Plex Mono',monospace;font-size:0.72rem;font-weight:600;color:#fff;letter-spacing:0.06em;">
          <span>CHECKLIST</span>
          <span>2026</span>
        </div>
        ${pill}
      </div>
    `;
  }

  if (card.theme === 'emblem') {
    return `
      <div class="card-inner card-theme-emblem">
        <span class="card-notch" aria-hidden="true"></span>
        <!-- Iconic black geometric eye-in-cloud emblem -->
        <svg class="emblem-svg" viewBox="0 0 200 200" fill="currentColor" aria-label="Observer emblem">
          <path d="M100 18 C126 18 143 34 148 53 C168 58 182 76 182 100 C182 124 168 142 148 147 C143 166 126 182 100 182 C74 182 57 166 52 147 C32 142 18 124 18 100 C18 76 32 58 52 53 C57 34 74 18 100 18 Z" />
          <path d="M40 100 Q100 50 160 100 Q100 150 40 100 Z" fill="#E84C3D" />
          <circle cx="100" cy="100" r="24" fill="#0E0E10" />
          <path d="M84 100 Q100 84 116 100 Q100 116 84 100 Z" fill="#E84C3D" />
          <circle cx="100" cy="100" r="6" fill="#0E0E10" />
        </svg>
        ${pill}
      </div>
    `;
  }

  if (card.theme === 'cosmic') {
    return `
      <div class="card-inner card-theme-cosmic" style="padding:10px;display:flex;flex-direction:column;justify-content:space-between;">
        <div style="position:relative;flex:1;width:100%;border-radius:12px;overflow:hidden;">
          <img class="card-img" src="${card.image}" alt="${card.title}" draggable="false" style="object-position:42% 35%;transform:scale(1.12);transform-origin:42% 30%;" />
          <div style="position:absolute;left:10px;bottom:10px;background:rgba(14,14,16,0.82);color:#fff;padding:5px 9px;border-radius:6px;font-family:'IBM Plex Mono',monospace;font-size:0.72rem;font-weight:600;letter-spacing:0.06em;">PY · C++ · SH</div>
        </div>
        ${pill}
      </div>
    `;
  }

  if (card.theme === 'auto') {
    return `
      <div class="card-inner card-theme-auto">
        <div class="auto-poster">
          <div class="auto-top-row">
            <span class="auto-brand">Cafe App</span>
            <span class="auto-ratio">02</span>
          </div>
          <span class="auto-cross">+</span>
          <img class="auto-img" src="${card.image}" alt="${card.title}" draggable="false" />
          <div class="auto-bottom">
            <span>IN PROGRESS</span>
            <span>2026</span>
          </div>
        </div>
        ${pill}
      </div>
    `;
  }

  if (card.theme === 'impact') {
    return `
      <div class="card-inner" style="background:#FFFFFF;display:flex;flex-direction:column;justify-content:space-between;padding:18px 14px;">
        <div style="display:flex;justify-content:space-between;align-items:center;font-family:'IBM Plex Mono',monospace;font-size:0.72rem;font-weight:600;color:#4A4745;letter-spacing:0.08em;">
          <span>ICPC</span>
          <span>2026</span>
        </div>
        <img src="${card.image}" alt="${card.title}" draggable="false" style="width:100%;height:auto;max-height:70%;object-fit:contain;display:block;border-radius:8px;" />
        <div style="display:flex;justify-content:space-between;align-items:center;font-family:'IBM Plex Mono',monospace;font-size:0.72rem;font-weight:600;color:#141110;letter-spacing:0.06em;">
          <span>C++ · ALGO</span>
          <span>REGIONAL</span>
        </div>
        ${pill}
      </div>
    `;
  }

  if (card.theme === 'editorial') {
    return `
      <div class="card-inner" style="background:#121B1A;display:flex;flex-direction:column;justify-content:space-between;padding:18px 14px;">
        <div style="display:flex;justify-content:space-between;align-items:center;font-family:'IBM Plex Mono',monospace;font-size:0.72rem;font-weight:600;color:rgba(255,255,255,0.68);letter-spacing:0.08em;">
          <span>OPEN SOURCE</span>
          <span>2026</span>
        </div>
        <img src="${card.image}" alt="${card.title}" draggable="false" style="width:100%;height:auto;max-height:66%;object-fit:contain;display:block;border-radius:6px;" />
        <div style="display:flex;justify-content:space-between;align-items:center;font-family:'IBM Plex Mono',monospace;font-size:0.72rem;font-weight:600;color:#FFFFFF;letter-spacing:0.06em;">
          <span>GITHUB</span>
          <span>dhananjai01</span>
        </div>
        ${pill}
      </div>
    `;
  }

  return `
    <div class="card-inner" style="background:#F4F4F2;position:relative;overflow:hidden;">
      <img class="card-img" src="${card.image}" alt="${card.title}" draggable="false" style="object-position:44% 38%;transform:scale(1.13);transform-origin:42% 28%;" />
      <div style="position:absolute;left:12px;bottom:12px;background:rgba(14,14,16,0.86);color:#fff;padding:5px 9px;border-radius:6px;font-family:'IBM Plex Mono',monospace;font-size:0.72rem;font-weight:600;letter-spacing:0.06em;">OFF-SCREEN</div>
      ${pill}
    </div>
  `;
}

/* ==========================================================================
   ROTATING RADIAL CARD FAN CAROUSEL
   ========================================================================== */
const fanStage = document.getElementById('fanStage');
const fanTrack = document.getElementById('fanTrack');
const dialLabel = document.getElementById('dialLabel');
const dialBtn = document.getElementById('dialBtn');
const prevCardBtn = document.getElementById('prevCardBtn');
const nextCardBtn = document.getElementById('nextCardBtn');
const motionToggleBtn = document.getElementById('motionToggleBtn');

const CARDS = PORTFOLIO_DATA.cards;
const TOTAL = CARDS.length;
const ANGLE_STEP = 23.5; // degrees between neighboring cards on the arc

const cardEls = CARDS.map((card, idx) => {
  const el = document.createElement('button');
  el.type = 'button';
  el.className = 'fan-card';
  el.dataset.cardId = card.id;
  el.setAttribute('aria-label', `${card.title} — ${card.category}`);
  el.innerHTML = buildCardMarkup(card, true);

  el.addEventListener('click', (e) => {
    e.stopPropagation();
    if (dragMoved) return;
    const nearest = Math.round(targetIndex);
    const wrappedNearest = ((nearest % TOTAL) + TOTAL) % TOTAL;
    if (idx === wrappedNearest) {
      openModal(idx);
    } else {
      // Shortest circular path to clicked card
      let diff = idx - wrappedNearest;
      if (diff > TOTAL / 2) diff -= TOTAL;
      if (diff < -TOTAL / 2) diff += TOTAL;
      targetIndex = nearest + diff;
      pauseAutoBriefly();
    }
  });

  fanTrack.appendChild(el);
  return el;
});

let currentIndex = 0; // Start with "ME" portrait card centered!
let targetIndex = 0;
let autoOrbit = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let isHoveringFan = false;
let isDragging = false;
let dragStartX = 0;
let dragStartIndex = 0;
let dragMoved = false;
let resumeTimer = null;

function pauseAutoBriefly() {
  clearTimeout(resumeTimer);
  isHoveringFan = true;
  resumeTimer = setTimeout(() => {
    isHoveringFan = false;
  }, 5500);
}

function getFanRadius() {
  const w = window.innerWidth;
  if (w < 600) return 365;
  if (w < 900) return 440;
  return 505;
}

// Rubber-band resistance bounds for the front-page card roller
const MIN_INDEX = -2;
const MAX_INDEX = TOTAL - 1;
const WHEEL_THRESHOLD = 135; // Lower sensitivity: deliberate scroll needed per card
let wheelAccum = 0;
let wheelCooldown = 0;

function applyRubberBand(val, min = MIN_INDEX, max = MAX_INDEX) {
  if (val < min) return min - Math.pow(min - val, 0.72) * 0.42;
  if (val > max) return max + Math.pow(val - max, 0.72) * 0.42;
  return val;
}

function clampIndex(val) {
  return Math.max(MIN_INDEX, Math.min(MAX_INDEX, Math.round(val)));
}

prevCardBtn.addEventListener('click', () => {
  targetIndex = applyRubberBand(targetIndex - 1);
  if (targetIndex < MIN_INDEX) setTimeout(() => { targetIndex = MIN_INDEX; }, 140);
  pauseAutoBriefly();
});

nextCardBtn.addEventListener('click', () => {
  targetIndex = applyRubberBand(targetIndex + 1);
  if (targetIndex > MAX_INDEX) setTimeout(() => { targetIndex = MAX_INDEX; }, 140);
  pauseAutoBriefly();
});

dialBtn.addEventListener('click', () => {
  const idx = ((Math.round(targetIndex) % TOTAL) + TOTAL) % TOTAL;
  openModal(idx);
});

dialBtn.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    const idx = ((Math.round(targetIndex) % TOTAL) + TOTAL) % TOTAL;
    openModal(idx);
  }
});

// Pointer drag / swipe with weighted sensitivity + elastic rubber-band past edges
fanStage.addEventListener('pointerdown', (e) => {
  isDragging = true;
  dragMoved = false;
  dragStartX = e.clientX;
  dragStartIndex = targetIndex;
  clearTimeout(resumeTimer);
});

window.addEventListener('pointermove', (e) => {
  if (!isDragging) return;
  const dx = e.clientX - dragStartX;
  if (Math.abs(dx) > 8) dragMoved = true;
  const raw = dragStartIndex - dx / 360; // Decreased sensitivity (was 185)
  targetIndex = applyRubberBand(raw);
});

window.addEventListener('pointerup', () => {
  if (!isDragging) return;
  isDragging = false;
  // Smooth elastic snap back inside bounds after rubber-band pull
  targetIndex = clampIndex(targetIndex);
  pauseAutoBriefly();
  setTimeout(() => { dragMoved = false; }, 60);
});

fanStage.addEventListener('mouseenter', () => { isHoveringFan = true; });
fanStage.addEventListener('mouseleave', () => { isHoveringFan = false; });

// Calmer, accumulated horizontal wheel / shift-wheel support
fanStage.addEventListener('wheel', (e) => {
  if (Math.abs(e.deltaX) > Math.abs(e.deltaY) || e.shiftKey) {
    e.preventDefault();
    const now = performance.now();
    if (now < wheelCooldown) return;
    const delta = Math.abs(e.deltaX) > 0 ? e.deltaX : e.deltaY;
    wheelAccum += delta;
    if (Math.abs(wheelAccum) >= WHEEL_THRESHOLD) {
      const dir = wheelAccum > 0 ? 1 : -1;
      wheelAccum = 0;
      wheelCooldown = now + 320;
      const next = targetIndex + dir;
      targetIndex = applyRubberBand(next);
      if (next < MIN_INDEX || next > MAX_INDEX) {
        setTimeout(() => { targetIndex = clampIndex(next); }, 160);
      }
      pauseAutoBriefly();
    }
  }
}, { passive: false });

// Motion toggle inside menu
motionToggleBtn.addEventListener('click', () => {
  autoOrbit = !autoOrbit;
  motionToggleBtn.textContent = `Auto-orbit: ${autoOrbit ? 'ON' : 'OFF'}`;
});

/* ==========================================================================
   MAIN 60FPS ANIMATION LOOP (Kinetic Wave + Card Fan)
   ========================================================================== */
let startTime = performance.now();
let lastActiveIdx = -1;
let heroVisible = true;
const heroSectionEl = document.getElementById('hero');
if (heroSectionEl && 'IntersectionObserver' in window) {
  new IntersectionObserver(
    (entries) => { heroVisible = entries[0].isIntersecting; },
    { threshold: 0 }
  ).observe(heroSectionEl);
}

function animate(now) {
  if (!heroVisible) {
    requestAnimationFrame(animate);
    return;
  }
  const t = (now - startTime) * 0.001;

  // 1) Gentle, calmer oscillating auto-orbit
  if (autoOrbit && !isHoveringFan && !isDragging && !modalOverlay.classList.contains('is-open')) {
    targetIndex = Math.sin(t * 0.26) * 0.95;
  }

  // Smooth weighted spring lerp toward targetIndex (heavier, calmer roller feel)
  currentIndex += (targetIndex - currentIndex) * (isDragging ? 0.18 : 0.058);

  const radius = getFanRadius();
  const activeWrapped = ((Math.round(currentIndex) % TOTAL) + TOTAL) % TOTAL;

  if (activeWrapped !== lastActiveIdx) {
    lastActiveIdx = activeWrapped;
    dialLabel.textContent = CARDS[activeWrapped].label;
  }

  // Position every card along the bottom radial arc
  for (let i = 0; i < TOTAL; i++) {
    let offset = i - currentIndex;
    // Wrap seamlessly around the circle
    while (offset > TOTAL / 2) offset -= TOTAL;
    while (offset < -TOTAL / 2) offset += TOTAL;

    const absOffset = Math.abs(offset);
    const angleDeg = offset * ANGLE_STEP;
    const rad = (angleDeg * Math.PI) / 180;

    const x = Math.sin(rad) * radius;
    const y = -Math.cos(rad) * radius;

    const scale = 1 - Math.min(absOffset * 0.055, 0.2);
    const opacity = absOffset > 3.6 ? 0 : 1 - Math.max(0, absOffset - 2.3) * 0.55;
    const zIndex = Math.round(20 - absOffset * 3);
    const isActive = i === activeWrapped;

    const el = cardEls[i];
    el.style.transform = `translate3d(${x}px, ${y}px, 0) rotate(${angleDeg}deg) scale(${scale})`;
    el.style.zIndex = String(zIndex);
    el.style.opacity = String(opacity);
    el.classList.toggle('is-active', isActive);
  }

  // 2) Kinetic Dual-Row Undulating "PORTFOLIO" Typography
  const rowShiftTop = Math.sin(t * 0.9) * 34 + pointerX * 14;
  const rowShiftBot = -Math.sin(t * 0.9) * 34 - pointerX * 14;

  typeRowTop.style.transform = `translate3d(${rowShiftTop}px, 0, 0)`;
  typeRowBottom.style.transform = `translate3d(${rowShiftBot}px, 0, 0)`;

  for (let i = 0; i < WORD.length; i++) {
    const waveTop = Math.sin(t * 1.9 + i * 0.55) * 8 + pointerY * 4;
    const tiltTop = Math.cos(t * 1.9 + i * 0.55) * 4;
    topChars[i].style.transform = `translate3d(0, ${waveTop}px, 0) rotate(${tiltTop}deg)`;

    const waveBot = Math.sin(t * 1.9 + i * 0.55 + Math.PI) * 8 - pointerY * 4;
    const tiltBot = Math.cos(t * 1.9 + i * 0.55 + Math.PI) * 4;
    bottomChars[i].style.transform = `translate3d(0, ${waveBot}px, 0) rotate(${tiltBot}deg)`;

    // Dynamic fill/outline shimmer sweeping across the wave
    const topPhase = Math.sin(t * 1.15 - i * 0.6);
    topChars[i].classList.toggle('is-solid', topPhase > -0.15);
    topChars[i].classList.toggle('is-outline', topPhase <= -0.15);

    const botPhase = Math.sin(t * 1.15 - i * 0.6 + 2.4);
    bottomChars[i].classList.toggle('is-solid', botPhase > -0.1);
    bottomChars[i].classList.toggle('is-outline', botPhase <= -0.1);
  }

  // Subtle breathing wave rule path
  const amp = 14 + Math.sin(t * 1.4) * 5;
  waveRulePath.setAttribute(
    'd',
    `M 0 20 Q 150 ${20 - amp} 300 20 T 600 20 T 900 20 T 1200 20`
  );

  requestAnimationFrame(animate);
}

requestAnimationFrame(animate);

/* ==========================================================================
   SELECTED WORKS INDEX LIST (In-Place Expanding Same Element!)
   Clicking any row expands that exact row smoothly to reveal full details.
   ========================================================================== */
const worksList = document.getElementById('worksList');
let expandedRowEl = null;

CARDS.forEach((card, idx) => {
  const row = document.createElement('div');
  row.className = 'work-row';
  row.innerHTML = `
    <button type="button" class="work-row-head" aria-expanded="false">
      <span class="work-row-num">${String(idx + 1).padStart(2, '0')}</span>
      <span class="work-row-title">${card.title}</span>
      <span class="work-row-cat">${card.category}</span>
      <span class="work-row-year">${card.year}</span>
      <span class="work-row-arrow">↗</span>
    </button>
    <div class="work-row-expand">
      <div class="work-row-expand-inner">
        <div class="work-expand-grid">
          <div class="work-expand-visual">${buildCardMarkup(card, false)}</div>
          <div class="work-expand-content">
            <div class="modal-tags">${card.tags.map((tag) => `<span class="modal-tag">${tag}</span>`).join('')}</div>
            <p>${card.description}</p>
            <div class="work-expand-meta">
              <div><span class="mono-label">YEAR</span><strong>${card.year}</strong></div>
              <div><span class="mono-label">ROLE</span><strong>${card.role}</strong></div>
              <div><span class="mono-label">CLIENT</span><strong>${card.client}</strong></div>
            </div>
            <div class="work-expand-actions">
              <div class="palette-swatches">${card.palette.map((hex) => `<span class="swatch" style="background:${hex}" title="${hex}"></span>`).join('')}</div>
              <div style="display:flex;gap:10px;flex-wrap:wrap;">
                ${card.liveUrl ? `<a href="${card.liveUrl}" target="_blank" rel="noreferrer" class="primary-btn" style="background:var(--accent);">OPEN IN WEB ↗</a>` : ''}
                ${card.certUrl ? `<a href="${card.certUrl}" target="_blank" rel="noreferrer" class="primary-btn" style="background:var(--accent);">VIEW CERTIFICATE ↗</a>` : ''}
                <button type="button" class="primary-btn open-full-case-btn">OPEN FULL VIEW ↗</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;

  const headBtn = row.querySelector('.work-row-head');
  const fullCaseBtn = row.querySelector('.open-full-case-btn');

  headBtn.addEventListener('click', () => {
    const isAlreadyOpen = row.classList.contains('is-expanded');
    if (expandedRowEl && expandedRowEl !== row) {
      expandedRowEl.classList.remove('is-expanded');
      expandedRowEl.querySelector('.work-row-head').setAttribute('aria-expanded', 'false');
    }
    row.classList.toggle('is-expanded', !isAlreadyOpen);
    headBtn.setAttribute('aria-expanded', String(!isAlreadyOpen));
    expandedRowEl = !isAlreadyOpen ? row : null;
    worksList.classList.toggle('has-focus', Boolean(expandedRowEl));
  });

  fullCaseBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    openModal(idx);
  });

  worksList.appendChild(row);
});

/* ==========================================================================
   CASE STUDY MODAL DRAWER
   ========================================================================== */
const modalOverlay = document.getElementById('modalOverlay');
const modalCloseBtn = document.getElementById('modalCloseBtn');
const modalPrevBtn = document.getElementById('modalPrevBtn');
const modalNextBtn = document.getElementById('modalNextBtn');
const modalIndex = document.getElementById('modalIndex');
const modalVisual = document.getElementById('modalVisual');
const modalTags = document.getElementById('modalTags');
const modalTitle = document.getElementById('modalTitle');
const modalSubtitle = document.getElementById('modalSubtitle');
const modalYear = document.getElementById('modalYear');
const modalRole = document.getElementById('modalRole');
const modalClient = document.getElementById('modalClient');
const modalDesc = document.getElementById('modalDesc');
const modalSwatches = document.getElementById('modalSwatches');
const modalCtaBtn = document.getElementById('modalCtaBtn');

let activeModalIdx = 0;

function renderModal(idx) {
  activeModalIdx = ((idx % TOTAL) + TOTAL) % TOTAL;
  const card = CARDS[activeModalIdx];

  modalIndex.textContent = `CASE ${String(activeModalIdx + 1).padStart(2, '0')} / ${String(TOTAL).padStart(2, '0')}`;
  modalVisual.innerHTML = buildCardMarkup(card, false);
  modalTitle.textContent = card.title;
  modalSubtitle.textContent = card.subtitle;
  modalYear.textContent = card.year;
  modalRole.textContent = card.role;
  modalClient.textContent = card.client;
  modalDesc.textContent = card.description;

  modalTags.innerHTML = card.tags
    .map((tag) => `<span class="modal-tag">${tag}</span>`)
    .join('');

  modalSwatches.innerHTML = card.palette
    .map((hex) => `<span class="swatch" style="background:${hex}" title="${hex}"></span>`)
    .join('');

  if (card.liveUrl) {
    modalCtaBtn.textContent = 'Open in Web ↗';
    modalCtaBtn.href = card.liveUrl;
    modalCtaBtn.target = '_blank';
    modalCtaBtn.rel = 'noreferrer';
    modalCtaBtn.style.background = 'var(--accent)';
  } else if (card.certUrl) {
    modalCtaBtn.textContent = 'View Certificate ↗';
    modalCtaBtn.href = card.certUrl;
    modalCtaBtn.target = '_blank';
    modalCtaBtn.rel = 'noreferrer';
    modalCtaBtn.style.background = 'var(--accent)';
  } else {
    modalCtaBtn.textContent = 'Commission Similar Work →';
    modalCtaBtn.href = '#contact';
    modalCtaBtn.removeAttribute('target');
    modalCtaBtn.removeAttribute('rel');
    modalCtaBtn.style.background = '';
  }
}

function openModal(idx) {
  renderModal(idx);
  modalOverlay.classList.add('is-open');
  modalOverlay.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  modalOverlay.classList.remove('is-open');
  modalOverlay.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

modalCloseBtn.addEventListener('click', closeModal);
modalPrevBtn.addEventListener('click', () => renderModal(activeModalIdx - 1));
modalNextBtn.addEventListener('click', () => renderModal(activeModalIdx + 1));
modalCtaBtn.addEventListener('click', (e) => {
  if (!modalCtaBtn.getAttribute('target')) closeModal();
});
modalOverlay.addEventListener('click', (e) => {
  if (e.target === modalOverlay) closeModal();
});

/* ==========================================================================
   MENU OVERLAY
   ========================================================================== */
const menuOverlay = document.getElementById('menuOverlay');
const menuOpenBtn = document.getElementById('menuOpenBtn');
const menuCloseBtn = document.getElementById('menuCloseBtn');

function openMenu() {
  menuOverlay.classList.add('is-open');
  menuOverlay.setAttribute('aria-hidden', 'false');
}

function closeMenu() {
  menuOverlay.classList.remove('is-open');
  menuOverlay.setAttribute('aria-hidden', 'true');
}

menuOpenBtn.addEventListener('click', openMenu);
menuCloseBtn.addEventListener('click', closeMenu);
menuOverlay.addEventListener('click', (e) => {
  if (e.target === menuOverlay) closeMenu();
});
document.querySelectorAll('.menu-link').forEach((link) => {
  link.addEventListener('click', closeMenu);
});

/* ==========================================================================
   KEYBOARD NAVIGATION
   ========================================================================== */
window.addEventListener('keydown', (e) => {
  if (modalOverlay.classList.contains('is-open')) {
    if (e.key === 'Escape') closeModal();
    if (e.key === 'ArrowLeft') renderModal(activeModalIdx - 1);
    if (e.key === 'ArrowRight') renderModal(activeModalIdx + 1);
    return;
  }

  if (menuOverlay.classList.contains('is-open')) {
    if (e.key === 'Escape') closeMenu();
    return;
  }

  if (e.key === 'ArrowLeft') {
    targetIndex -= 1;
    pauseAutoBriefly();
  } else if (e.key === 'ArrowRight') {
    targetIndex += 1;
    pauseAutoBriefly();
  }
});

/* ==========================================================================
   COPY EMAIL BUTTON
   ========================================================================== */
const copyEmailBtn = document.getElementById('copyEmailBtn');
const copyBadge = document.getElementById('copyBadge');

copyEmailBtn.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(PORTFOLIO_DATA.email);
  } catch {
    const temp = document.createElement('input');
    temp.value = PORTFOLIO_DATA.email;
    document.body.appendChild(temp);
    temp.select();
    document.execCommand('copy');
    document.body.removeChild(temp);
  }
  copyBadge.textContent = 'COPIED!';
  if (typeof showToast === 'function') showToast('Email copied: ' + PORTFOLIO_DATA.email);
  setTimeout(() => {
    copyBadge.textContent = 'COPY';
  }, 1800);
});

/* ==========================================================================
   TOAST NOTIFICATION HELPER
   ========================================================================== */
let toastTimer = null;
function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('is-visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove('is-visible');
  }, 2600);
}

/* ==========================================================================
   SNAPPY SWISS CURTAIN PRELOADER (~0.65s)
   ========================================================================== */
(function initPreloader() {
  const preloader = document.getElementById('preloader');
  const fill = document.getElementById('preloaderFill');
  const pct = document.getElementById('preloaderPct');
  if (!preloader) return;

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    preloader.classList.add('is-done');
    return;
  }

  let p = 0;
  const step = () => {
    p = Math.min(100, p + Math.ceil(6 + Math.random() * 14));
    if (fill) fill.style.width = `${p}%`;
    if (pct) pct.textContent = `${String(p).padStart(2, '0')}%`;
    if (p < 100) {
      setTimeout(step, 38);
    } else {
      setTimeout(() => {
        preloader.classList.add('is-done');
      }, 140);
    }
  };
  step();
})();

/* ==========================================================================
   GITHUB PROFILE & FEATURED HIGHLIGHTS STRIP (github.com/dhananjai01)
   Replaces the old `my-website` repo with crisp curated highlights.
   ========================================================================== */
(async function initGitHubFeed() {
  const reposEl = document.getElementById('ghRepos');
  const followersEl = document.getElementById('ghFollowers');
  const grid = document.getElementById('githubReposGrid');
  if (!grid) return;

  const CURATED_HIGHLIGHTS = [
    {
      name: 'My Study Checklist',
      description: 'Daily study checklist web app for tracking chapters, sheets, and exam progress — live on Vercel.',
      tag: 'LIVE WEB APP',
      badge: 'VERCEL',
      url: 'https://my-study-checklistweb.vercel.app/'
    },
    {
      name: 'ICPC Asia West 2026',
      description: 'Participant in the Amritapuri Region Online Round — competitive programming & algorithms in C++.',
      tag: 'ACHIEVEMENT',
      badge: 'CERTIFIED',
      url: 'assets/cert-icpc.jpg'
    },
    {
      name: 'Hacktoberfest 26',
      description: 'Hacktoberfest Hack Day Sonipat × Rishihood University (Oct 31, 2026) — MLH × DEV & DigitalOcean.',
      tag: 'OPEN SOURCE',
      badge: 'CERTIFIED',
      url: 'assets/cert-hacktober.jpg'
    }
  ];

  function renderCards(list) {
    grid.innerHTML = list
      .map(
        (item) => `
        <a class="gh-repo-card" href="${item.url}" target="_blank" rel="noreferrer">
          <div>
            <div class="gh-repo-name">${item.name} ↗</div>
            <p class="gh-repo-desc">${item.description}</p>
          </div>
          <div class="gh-repo-meta">
            <span>${item.tag}</span>
            <span>${item.badge}</span>
          </div>
        </a>`
      )
      .join('');
  }

  // Always show the 3 crisp curated cards (never show the old my-website repo)
  renderCards(CURATED_HIGHLIGHTS);

  // Still pull live public profile counts cleanly in the header
  try {
    const userRes = await fetch('https://api.github.com/users/dhananjai01');
    if (!userRes.ok) throw new Error('GitHub API unavailable');
    const user = await userRes.json();
    if (reposEl) reposEl.textContent = String(user.public_repos ?? '03');
    if (followersEl) followersEl.textContent = String(user.followers ?? '--');
  } catch {
    if (reposEl) reposEl.textContent = '03';
    if (followersEl) followersEl.textContent = 'OSS';
  }
})();

/* ==========================================================================
   MINIMAL CONTACT FORM
   ========================================================================== */
(function initContactForm() {
  const form = document.getElementById('contactForm');
  const hint = document.getElementById('formHint');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('cfName').value.trim();
    const email = document.getElementById('cfEmail').value.trim();
    const message = document.getElementById('cfMessage').value.trim();

    if (!name || !email || !message) {
      showToast('Please fill in your name, email, and message.');
      return;
    }

    const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    window.location.href = `mailto:${PORTFOLIO_DATA.email}?subject=${subject}&body=${body}`;
    if (hint) hint.textContent = 'OPENING YOUR EMAIL CLIENT — THANK YOU!';
    showToast('Opening your email client to send message!');
    form.reset();
  });
})();

/* ==========================================================================
   STAGGERED MASK-REVEAL CHOREOGRAPHY (SAFE-BY-DEFAULT)
   ========================================================================== */
(function initScrollReveals() {
  const targets = document.querySelectorAll('.reveal, .section-title, .section-lead, .work-row, .play-card, .cap-card');
  if (!targets.length) return;

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
    targets.forEach((el) => el.classList.add('is-revealed'));
    return;
  }

  targets.forEach((el, i) => {
    el.classList.add('reveal', 'will-reveal');
    el.style.transitionDelay = `${(i % 4) * 45}ms`;
  });

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.01, rootMargin: '0px 0px 40px 0px' }
  );
  targets.forEach((el) => io.observe(el));

  // Safety net: ensure nothing can ever stay masked/hidden
  setTimeout(() => {
    targets.forEach((el) => el.classList.add('is-revealed'));
  }, 1200);
})();

/* ==========================================================================
   SPRINKLED PARTICLES AROUND THE KINETIC "PORTFOLIO" HEADLINE
   ========================================================================== */
(function initHeroParticles() {
  const canvas = document.getElementById('heroParticles');
  const stage = document.getElementById('typeStage');
  if (!canvas || !stage) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const ctx = canvas.getContext('2d');
  let W = 0;
  let H = 0;
  let visible = true;

  function resize() {
    const r = stage.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = r.width * 1.04;
    H = r.height + 36;
    canvas.width = Math.max(1, Math.round(W * dpr));
    canvas.height = Math.max(1, Math.round(H * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resize();
  window.addEventListener('resize', resize);

  if ('IntersectionObserver' in window) {
    new IntersectionObserver(
      (entries) => { visible = entries[0].isIntersecting; },
      { threshold: 0 }
    ).observe(stage);
  }

  const COUNT = 54;
  const particles = Array.from({ length: COUNT }, (_, i) => ({
    x: Math.random() * W,
    y: Math.random() * H,
    r: 1.1 + Math.random() * 2.2,
    vx: (Math.random() - 0.5) * 0.28,
    vy: -0.14 - Math.random() * 0.22,
    phase: Math.random() * Math.PI * 2,
    accent: i % 3 === 0
  }));

  function tick(now) {
    if (visible) {
      const t = now * 0.001;
      ctx.clearRect(0, 0, W, H);
      for (let i = 0; i < COUNT; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        if (p.y < -6) { p.y = H + 6; p.x = Math.random() * W; }
        if (p.x < -6) p.x = W + 6;
        if (p.x > W + 6) p.x = -6;

        const twinkle = 0.28 + (Math.sin(t * 2.2 + p.phase) * 0.5 + 0.5) * 0.55;
        ctx.globalAlpha = twinkle;
        ctx.fillStyle = p.accent ? 'hsl(6, 79%, 57%)' : 'hsl(8, 10%, 10%)';
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    }
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
})();

/* ==========================================================================
   3D POINTER TILT ON BOXY ITEMS (Subtle, hardware-accelerated)
   ========================================================================== */
(function initBoxTilt() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const boxes = document.querySelectorAll('.play-card, .cap-card, .gh-repo-card, .drawing-card');

  boxes.forEach((el) => {
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      const rx = (-py * 5.5).toFixed(2);
      const ry = (px * 5.5).toFixed(2);
      el.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-3px)`;
    });

    el.addEventListener('pointerleave', () => {
      el.style.transform = '';
    });
  });
})();

/* ==========================================================================
   CLICK-ONLY FOCUS ON PLAYGROUND CARDS
   Clicking a card spotlights it; clicking outside clears focus.
   ========================================================================== */
(function initClickFocus() {
  const grid = document.querySelector('.playground-grid');
  if (!grid) return;
  const cards = Array.from(grid.querySelectorAll('.play-card'));

  cards.forEach((card) => {
    card.addEventListener('click', (e) => {
      e.stopPropagation();
      const already = card.classList.contains('is-focused');
      cards.forEach((c) => c.classList.remove('is-focused'));
      if (already && e.target.closest('.play-card-top')) {
        grid.classList.remove('has-focus');
      } else {
        card.classList.add('is-focused');
        grid.classList.add('has-focus');
      }
    });
  });

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.play-card')) {
      grid.classList.remove('has-focus');
      cards.forEach((c) => c.classList.remove('is-focused'));
    }
  });
})();

/* ==========================================================================
   RDR2 LIVE CINEMATIC FX (Gunsmoke, Sunset Embers & Click-to-Fire Flash)
   ========================================================================== */
(function initRDR2FX() {
  const stage = document.getElementById('rdr2Stage');
  const canvas = document.getElementById('rdr2Canvas');
  if (!stage || !canvas) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const ctx = canvas.getContext('2d');
  let W = 0;
  let H = 0;
  let visible = false;
  let flash = 0;
  let spawnTimer = 0;

  // Approximate revolver barrel coordinates on the framed RDR2 image
  const barrel = () => ({ x: W * 0.492, y: H * 0.468 });

  const smokes = [];
  const embers = [];

  function resize() {
    const r = stage.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = Math.max(1, r.width);
    H = Math.max(1, r.height);
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resize();
  window.addEventListener('resize', resize);

  // Seed gentle floating embers
  for (let i = 0; i < 24; i++) {
    embers.push({
      x: Math.random() * 1,
      y: Math.random() * 1,
      r: 0.9 + Math.random() * 2.1,
      vx: -0.0005 - Math.random() * 0.0007,
      vy: -0.0008 - Math.random() * 0.0014,
      phase: Math.random() * Math.PI * 2
    });
  }

  function addSmokePuff(isBurst = false) {
    const b = barrel();
    const count = isBurst ? 14 : 1;
    for (let i = 0; i < count; i++) {
      const spread = isBurst ? 2.4 : 0.45;
      smokes.push({
        x: b.x + (Math.random() - 0.5) * (isBurst ? 18 : 8),
        y: b.y + (Math.random() - 0.5) * (isBurst ? 12 : 4),
        vx: (Math.random() - 0.52) * spread - (isBurst ? 0.5 : 0.15),
        vy: -0.55 - Math.random() * (isBurst ? 2.2 : 0.75),
        r: isBurst ? 10 + Math.random() * 14 : 6 + Math.random() * 8,
        grow: isBurst ? 0.55 : 0.28,
        alpha: isBurst ? 0.42 : 0.22,
        life: 1,
        decay: isBurst ? 0.011 + Math.random() * 0.006 : 0.007 + Math.random() * 0.004,
        wobble: Math.random() * Math.PI * 2
      });
    }
  }

  function fireShot() {
    flash = 1;
    addSmokePuff(true);
    stage.classList.remove('is-firing');
    void stage.offsetWidth; // Restart recoil animation cleanly
    stage.classList.add('is-firing');
    setTimeout(() => stage.classList.remove('is-firing'), 300);
  }

  stage.addEventListener('click', fireShot);
  stage.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      fireShot();
    }
  });

  if ('IntersectionObserver' in window) {
    new IntersectionObserver(
      (entries) => { visible = entries[0].isIntersecting; },
      { threshold: 0.05 }
    ).observe(stage);
  } else {
    visible = true;
  }

  function tick(now) {
    if (visible) {
      const t = now * 0.001;
      ctx.clearRect(0, 0, W, H);

      // Continuous gentle curling smoke from the revolver barrel
      spawnTimer += 1;
      if (spawnTimer >= 6) {
        spawnTimer = 0;
        addSmokePuff(false);
      }

      // Draw & update rising gunsmoke plumes
      for (let i = smokes.length - 1; i >= 0; i--) {
        const s = smokes[i];
        s.x += s.vx + Math.sin(t * 2 + s.wobble) * 0.35;
        s.y += s.vy;
        s.r += s.grow;
        s.life -= s.decay;
        if (s.life <= 0) {
          smokes.splice(i, 1);
          continue;
        }
        const a = s.alpha * s.life;
        const grad = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, s.r);
        grad.addColorStop(0, `rgba(242, 238, 232, ${a})`);
        grad.addColorStop(0.55, `rgba(218, 208, 198, ${a * 0.55})`);
        grad.addColorStop(1, 'rgba(200, 190, 180, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Drifting golden sunset embers
      for (let i = 0; i < embers.length; i++) {
        const e = embers[i];
        e.x += e.vx;
        e.y += e.vy;
        if (e.y < -0.02) { e.y = 1.04; e.x = Math.random(); }
        if (e.x < -0.02) { e.x = 1.02; }
        const glow = 0.35 + (Math.sin(t * 3 + e.phase) * 0.5 + 0.5) * 0.6;
        ctx.globalAlpha = glow;
        ctx.fillStyle = '#FFD27A';
        ctx.beginPath();
        ctx.arc(e.x * W, e.y * H, e.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      // Muzzle flash burst on click
      if (flash > 0.01) {
        const b = barrel();
        const radius = (40 + (1 - flash) * 60) * (W / 700);
        const mg = ctx.createRadialGradient(b.x, b.y, 0, b.x, b.y, radius);
        mg.addColorStop(0, `rgba(255, 250, 220, ${flash})`);
        mg.addColorStop(0.35, `rgba(255, 190, 80, ${flash * 0.78})`);
        mg.addColorStop(0.7, `rgba(232, 82, 34, ${flash * 0.32})`);
        mg.addColorStop(1, 'rgba(232, 82, 34, 0)');
        ctx.fillStyle = mg;
        ctx.beginPath();
        ctx.arc(b.x, b.y, radius, 0, Math.PI * 2);
        ctx.fill();
        flash *= 0.82;
      }
    }
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
})();

/* ==========================================================================
   CINEMATIC KINETIC INTRO CONTROLLER
   4 snappy beats -> smooth iris expansion into the live portfolio hero
   ========================================================================== */
(function initPortfolioIntro() {
  const overlay = document.getElementById('introOverlay');
  const skipBtn = document.getElementById('introSkipBtn');
  const replayBtn = document.getElementById('replayIntroBtn');
  const s1 = document.getElementById('introScene1');
  const s2 = document.getElementById('introScene2');
  const s3 = document.getElementById('introScene3');
  const s4 = document.getElementById('introScene4');
  if (!overlay) return;

  const w1 = overlay.querySelector('.intro-cycle-word.w1');
  const w2 = overlay.querySelector('.intro-cycle-word.w2');
  const w3 = overlay.querySelector('.intro-cycle-word.w3');
  const scenes = [s1, s2, s3, s4];
  const words = [w1, w2, w3];
  let timers = [];

  function clearTimers() {
    timers.forEach((id) => clearTimeout(id));
    timers = [];
  }

  function schedule(fn, ms) {
    timers.push(setTimeout(fn, ms));
  }

  function setScene(activeEl, stepClass) {
    scenes.forEach((el) => {
      if (!el) return;
      if (el === activeEl) {
        el.classList.remove('is-exit');
        el.classList.add('is-active');
      } else if (el.classList.contains('is-active')) {
        el.classList.remove('is-active');
        el.classList.add('is-exit');
      } else {
        el.classList.remove('is-active', 'is-exit');
      }
    });
    overlay.classList.remove('step-2', 'step-3', 'step-4');
    if (stepClass) overlay.classList.add(stepClass);
  }

  function setCycleWord(activeWord) {
    words.forEach((w) => w && w.classList.toggle('is-on', w === activeWord));
  }

  function finishIntro() {
    clearTimers();
    overlay.classList.add('is-iris');
    document.body.classList.remove('intro-active');
    schedule(() => {
      overlay.classList.add('is-leaving');
      overlay.setAttribute('aria-hidden', 'true');
    }, 680);
  }

  function playIntro() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      overlay.classList.add('is-leaving');
      overlay.setAttribute('aria-hidden', 'true');
      return;
    }

    clearTimers();
    document.body.classList.add('intro-active');
    overlay.classList.remove(
      'is-leaving',
      'is-iris',
      'is-cursor-in',
      'is-cursor-click',
      'step-2',
      'step-3',
      'step-4'
    );
    overlay.setAttribute('aria-hidden', 'false');
    scenes.forEach((el) => el && el.classList.remove('is-active', 'is-exit'));
    words.forEach((w) => w && w.classList.remove('is-on'));

    // Beat 1: Everything starts with a [Spark *] + cursor glides up & clicks it
    setScene(s1, '');
    schedule(() => overlay.classList.add('is-cursor-in'), 380);
    schedule(() => overlay.classList.add('is-cursor-click'), 1120);
    schedule(() => overlay.classList.remove('is-cursor-click'), 1290);

    // Beat 2: Sweeping orbital arcs + rotating diamond + Idea -> Sketch -> Code
    schedule(() => {
      setScene(s2, 'step-2');
      setCycleWord(w1);
    }, 1680);
    schedule(() => setCycleWord(w2), 2260);
    schedule(() => setCycleWord(w3), 2840);

    // Beat 3: Turning ideas into [experiences] with corner selection handles
    schedule(() => {
      setScene(s3, 'step-3');
    }, 3460);

    // Beat 4: DHANANJAI with stacked ghost echoes expanding outward
    schedule(() => {
      setScene(s4, 'step-4');
    }, 4560);

    // Connected handoff: vermilion pillar drops into .hero-stripe as iris opens
    schedule(finishIntro, 5580);

    // Hard failsafe so the intro can never stay stuck
    schedule(() => {
      overlay.classList.add('is-leaving');
      document.body.classList.remove('intro-active');
    }, 7200);
  }

  if (skipBtn) skipBtn.addEventListener('click', finishIntro);
  if (replayBtn) {
    replayBtn.addEventListener('click', () => {
      closeMenu();
      window.scrollTo({ top: 0, behavior: 'auto' });
      playIntro();
    });
  }

  playIntro();
})();

/* ==========================================================================
   INTERACTIVE BADMINTON COURT SIMULATION
   Click to make the player jump, swing, and rally the shuttlecock!
   ========================================================================== */
(function initBadminton() {
  const canvas = document.getElementById('badmintonCanvas');
  const stage = document.getElementById('badmintonStage');
  const scoreEl = document.getElementById('badmintonScore');
  const promptEl = document.getElementById('badmintonPrompt');
  if (!canvas || !stage) return;

  const ctx = canvas.getContext('2d');
  const W = canvas.width;
  const H = canvas.height;
  const GROUND = H - 48;
  const NET_X = W / 2;

  let rally = 0;
  let active = false;
  let hitFlash = 0;

  const player = { x: 135, y: GROUND, vy: 0, swing: 0, side: 1 };
  const bot = { x: W - 135, y: GROUND, vy: 0, swing: 0, side: -1 };
  const shuttle = { x: 175, y: GROUND - 78, vx: 0, vy: 0, trail: [] };
  const particles = [];

  function spawnBurst(x, y, color = '#E84C3D') {
    for (let i = 0; i < 10; i++) {
      const a = Math.random() * Math.PI * 2;
      const sp = 1.6 + Math.random() * 3.8;
      particles.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: 1, color });
    }
  }

  function triggerSmash() {
    active = true;
    promptEl.style.opacity = '0.25';

    // Move player into strike position & jump smash!
    player.vy = -8.6;
    player.swing = 1;
    rally += 1;
    scoreEl.textContent = String(rally);
    hitFlash = 1;

    // Launch crisp smash arc toward opposite court
    shuttle.x = player.x + 28;
    shuttle.y = Math.min(player.y - 68, GROUND - 88);
    shuttle.vx = 7.4 + Math.random() * 1.4;
    shuttle.vy = -5.4 - Math.random() * 1.6;
    spawnBurst(shuttle.x, shuttle.y, '#E84C3D');
  }

  stage.addEventListener('click', triggerSmash);
  stage.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      triggerSmash();
    }
  });

  function drawAthlete(p, color, time) {
    const dir = p.side;
    const isAir = p.y < GROUND - 2;
    const breathe = Math.sin(time * 4 + (dir > 0 ? 0 : 2)) * 2;

    ctx.save();
    ctx.translate(p.x, p.y);

    // Ground shadow
    const shadowScale = Math.max(0.45, 1 - (GROUND - p.y) / 140);
    ctx.fillStyle = 'rgba(14,14,16,0.14)';
    ctx.beginPath();
    ctx.ellipse(0, GROUND - p.y + 4, 22 * shadowScale, 5 * shadowScale, 0, 0, Math.PI * 2);
    ctx.fill();

    // Legs
    ctx.strokeStyle = '#0E0E10';
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-4, -28 + breathe);
    ctx.lineTo(isAir ? -16 : -10, 0);
    ctx.moveTo(4, -28 + breathe);
    ctx.lineTo(isAir ? 18 : 11, isAir ? -8 : 0);
    ctx.stroke();

    // Torso jersey
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.roundRect(-12, -64 + breathe, 24, 38, 8);
    ctx.fill();

    // Head
    ctx.fillStyle = '#0E0E10';
    ctx.beginPath();
    ctx.arc(0, -78 + breathe, 11, 0, Math.PI * 2);
    ctx.fill();

    // Racket arm + swing arc
    const swingAngle = p.swing > 0 ? (-1.2 + (1 - p.swing) * 2.1) * dir : -0.35 * dir;
    ctx.save();
    ctx.translate(6 * dir, -54 + breathe);
    ctx.rotate(swingAngle);

    ctx.strokeStyle = '#0E0E10';
    ctx.lineWidth = 4.5;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(20 * dir, -10);
    ctx.stroke();

    // Racket shaft + oval head
    ctx.strokeStyle = '#0E0E10';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(20 * dir, -10);
    ctx.lineTo(42 * dir, -28);
    ctx.stroke();

    ctx.strokeStyle = color === '#E84C3D' ? '#0E0E10' : '#E84C3D';
    ctx.lineWidth = 2.8;
    ctx.beginPath();
    ctx.ellipse(48 * dir, -34, 11, 14, -0.5 * dir, 0, Math.PI * 2);
    ctx.stroke();

    ctx.restore();
    ctx.restore();
  }

  function loop(now) {
    const t = now * 0.001;

    // Physics
    player.vy += 0.45;
    player.y = Math.min(GROUND, player.y + player.vy);
    if (player.y === GROUND) player.vy = 0;
    player.swing = Math.max(0, player.swing - 0.055);

    bot.vy += 0.45;
    bot.y = Math.min(GROUND, bot.y + bot.vy);
    if (bot.y === GROUND) bot.vy = 0;
    bot.swing = Math.max(0, bot.swing - 0.055);

    if (active) {
      shuttle.vy += 0.14;
      shuttle.vx *= 0.996;
      shuttle.x += shuttle.vx;
      shuttle.y += shuttle.vy;

      shuttle.trail.push({ x: shuttle.x, y: shuttle.y });
      if (shuttle.trail.length > 16) shuttle.trail.shift();

      // Bot tracks and returns!
      if (shuttle.x > NET_X) {
        bot.x += (Math.min(W - 60, Math.max(NET_X + 55, shuttle.x)) - bot.x) * 0.12;
      }
      if (shuttle.vx > 0 && Math.abs(shuttle.x - bot.x) < 28 && shuttle.y > bot.y - 108 && shuttle.y < bot.y - 10) {
        bot.swing = 1;
        bot.vy = -6.5;
        shuttle.vx = -6.8 - Math.random() * 1.1;
        shuttle.vy = -5.6 - Math.random() * 1.4;
        rally += 1;
        scoreEl.textContent = String(rally);
        spawnBurst(shuttle.x, shuttle.y, '#0E0E10');
      }

      // Player auto-returns smoothly when shuttle comes back (plus user can click anytime to smash!)
      if (shuttle.vx < 0 && shuttle.x < 175 && shuttle.y > GROUND - 135) {
        player.swing = 1;
        player.vy = -7.2;
        shuttle.vx = 7.1 + Math.random() * 1.2;
        shuttle.vy = -5.4 - Math.random() * 1.2;
        rally += 1;
        scoreEl.textContent = String(rally);
        spawnBurst(shuttle.x, shuttle.y, '#E84C3D');
      }

      // Keep shuttle in bounds
      if (shuttle.y > GROUND - 6) {
        shuttle.y = GROUND - 6;
        shuttle.vy = -4.8;
      }
      if (shuttle.x < 30 || shuttle.x > W - 30) {
        shuttle.vx *= -0.9;
      }
    } else {
      // Gentle idle hover next to player
      shuttle.x = player.x + 36;
      shuttle.y = GROUND - 78 + Math.sin(t * 3.5) * 8;
    }

    hitFlash = Math.max(0, hitFlash - 0.08);

    // Draw background court
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = '#ECEEEF';
    ctx.fillRect(0, 0, W, H);

    // Accent diagonal graphic stripe
    ctx.fillStyle = 'rgba(232,76,61,0.08)';
    ctx.fillRect(0, 0, W / 2, GROUND);

    // Court lines
    ctx.strokeStyle = '#0E0E10';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(28, GROUND);
    ctx.lineTo(W - 28, GROUND);
    ctx.stroke();

    // Subtle net
    ctx.strokeStyle = 'rgba(14,14,16,0.35)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(NET_X, GROUND);
    ctx.lineTo(NET_X, GROUND - 102);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(14,14,16,0.18)';
    ctx.lineWidth = 1;
    for (let y = GROUND - 96; y < GROUND; y += 12) {
      ctx.beginPath();
      ctx.moveTo(NET_X - 4, y);
      ctx.lineTo(NET_X + 4, y);
      ctx.stroke();
    }

    // Shuttle trail
    if (shuttle.trail.length > 1) {
      ctx.strokeStyle = 'rgba(232,76,61,0.45)';
      ctx.lineWidth = 3;
      ctx.lineCap = 'round';
      ctx.beginPath();
      shuttle.trail.forEach((pt, i) => {
        if (i === 0) ctx.moveTo(pt.x, pt.y);
        else ctx.lineTo(pt.x, pt.y);
      });
      ctx.stroke();
    }

    // Athletes
    drawAthlete(player, '#E84C3D', t);
    drawAthlete(bot, '#0E0E10', t);

    // Shuttlecock
    ctx.save();
    ctx.translate(shuttle.x, shuttle.y);
    const sAngle = active ? Math.atan2(shuttle.vy, shuttle.vx) : 0.4;
    ctx.rotate(sAngle);
    ctx.fillStyle = '#FFFFFF';
    ctx.strokeStyle = '#0E0E10';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(6, 0);
    ctx.lineTo(-10, -7);
    ctx.lineTo(-10, 7);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#E84C3D';
    ctx.beginPath();
    ctx.arc(6, 0, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Particles
    for (let i = particles.length - 1; i >= 0; i--) {
      const pt = particles[i];
      pt.x += pt.vx;
      pt.y += pt.vy;
      pt.life -= 0.04;
      if (pt.life <= 0) {
        particles.splice(i, 1);
        continue;
      }
      ctx.globalAlpha = pt.life;
      ctx.fillStyle = pt.color;
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, 3, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1;
    }

    requestAnimationFrame(loop);
  }

  requestAnimationFrame(loop);
})();

/* ==========================================================================
   INTERACTIVE BASKETBALL COURT SIMULATION
   Click to dribble, jump, and shoot a live jumper through the hoop!
   ========================================================================== */
(function initBasketball() {
  const canvas = document.getElementById('basketballCanvas');
  const stage = document.getElementById('basketballStage');
  const scoreEl = document.getElementById('basketballScore');
  const promptEl = document.getElementById('basketballPrompt');
  if (!canvas || !stage) return;

  const ctx = canvas.getContext('2d');
  const W = canvas.width;
  const H = canvas.height;
  const GROUND = H - 48;
  const HOOP_X = W - 118;
  const HOOP_Y = GROUND - 172;

  let points = 0;
  let state = 'idle'; // 'idle' | 'shooting'
  let netSwish = 0;
  let scoredThisShot = false;
  let floatText = null;

  const player = { x: 148, y: GROUND, vy: 0, armUp: 0 };
  const ball = { x: 182, y: GROUND - 18, vx: 0, vy: 0, rot: 0 };

  function shootBall() {
    if (state === 'shooting' && ball.y < HOOP_Y + 90) return;
    promptEl.style.opacity = '0.25';
    state = 'shooting';
    scoredThisShot = false;

    player.vy = -8.4;
    player.armUp = 1;

    ball.x = player.x + 22;
    ball.y = player.y - 78;

    // Exact parabolic velocity targeting the hoop rim center!
    const T = 44; // frames to reach hoop
    const g = 0.34;
    ball.vx = (HOOP_X - ball.x) / T;
    ball.vy = (HOOP_Y - ball.y - 0.5 * g * T * T) / T;
  }

  stage.addEventListener('click', shootBall);
  stage.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      shootBall();
    }
  });

  function loop(now) {
    const t = now * 0.001;

    // Player jump physics
    player.vy += 0.48;
    player.y = Math.min(GROUND, player.y + player.vy);
    if (player.y === GROUND) player.vy = 0;
    player.armUp = Math.max(0, player.armUp - 0.03);

    // Ball physics
    if (state === 'idle') {
      // Rhythmic live dribble bounce
      const bounce = Math.abs(Math.sin(t * 5.2));
      ball.x = player.x + 30;
      ball.y = GROUND - 13 - bounce * 42;
      ball.rot += 0.04;
    } else {
      ball.vy += 0.34;
      ball.x += ball.vx;
      ball.y += ball.vy;
      ball.rot += 0.14;

      // Detect hoop swish!
      if (!scoredThisShot && ball.vy > 0 && Math.abs(ball.x - HOOP_X) < 22 && Math.abs(ball.y - HOOP_Y) < 18) {
        scoredThisShot = true;
        points += 2;
        scoreEl.textContent = String(points);
        netSwish = 1;
        floatText = { x: HOOP_X, y: HOOP_Y - 26, text: 'SWISH! +2', life: 1 };
      }

      // Ground bounce & reset
      if (ball.y > GROUND - 13) {
        ball.y = GROUND - 13;
        ball.vy *= -0.52;
        ball.vx *= 0.72;
        if (Math.abs(ball.vy) < 1.2) {
          state = 'idle';
        }
      }
      if (ball.x > W - 20) {
        ball.vx *= -0.65;
      }
    }

    netSwish = Math.max(0, netSwish - 0.035);

    // Clear & draw court
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = '#ECEEEF';
    ctx.fillRect(0, 0, W, H);

    // Key paint rectangle
    ctx.fillStyle = 'rgba(14,14,16,0.05)';
    ctx.fillRect(W - 210, GROUND - 8, 210, 8);

    // Baseline
    ctx.strokeStyle = '#0E0E10';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(24, GROUND);
    ctx.lineTo(W - 24, GROUND);
    ctx.stroke();

    // Hoop pole & backboard
    ctx.strokeStyle = '#0E0E10';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(W - 72, GROUND);
    ctx.lineTo(W - 72, HOOP_Y - 52);
    ctx.stroke();

    ctx.fillStyle = '#FFFFFF';
    ctx.strokeStyle = '#0E0E10';
    ctx.lineWidth = 3;
    ctx.fillRect(W - 88, HOOP_Y - 58, 10, 74);
    ctx.strokeRect(W - 88, HOOP_Y - 58, 10, 74);

    // Net with swish physics
    const sway = Math.sin(t * 24) * netSwish * 14;
    ctx.strokeStyle = '#0E0E10';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    for (let i = -2; i <= 2; i++) {
      ctx.moveTo(HOOP_X + i * 9, HOOP_Y);
      ctx.lineTo(HOOP_X + i * 5 + sway, HOOP_Y + 34);
    }
    ctx.moveTo(HOOP_X - 18, HOOP_Y + 12);
    ctx.lineTo(HOOP_X + 18 + sway * 0.5, HOOP_Y + 12);
    ctx.moveTo(HOOP_X - 14, HOOP_Y + 24);
    ctx.lineTo(HOOP_X + 14 + sway * 0.8, HOOP_Y + 24);
    ctx.stroke();

    // Rim
    ctx.strokeStyle = '#E84C3D';
    ctx.lineWidth = 4.5;
    ctx.beginPath();
    ctx.moveTo(HOOP_X - 24, HOOP_Y);
    ctx.lineTo(HOOP_X + 24, HOOP_Y);
    ctx.stroke();

    // Draw athlete
    ctx.save();
    ctx.translate(player.x, player.y);
    const s = Math.max(0.5, 1 - (GROUND - player.y) / 140);
    ctx.fillStyle = 'rgba(14,14,16,0.14)';
    ctx.beginPath();
    ctx.ellipse(0, GROUND - player.y + 4, 22 * s, 5 * s, 0, 0, Math.PI * 2);
    ctx.fill();

    // Legs
    ctx.strokeStyle = '#0E0E10';
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-5, -28);
    ctx.lineTo(-10, 0);
    ctx.moveTo(5, -28);
    ctx.lineTo(10, 0);
    ctx.stroke();

    // Jersey
    ctx.fillStyle = '#0E0E10';
    ctx.beginPath();
    ctx.roundRect(-13, -64, 26, 38, 8);
    ctx.fill();
    ctx.fillStyle = '#E84C3D';
    ctx.fillRect(-13, -52, 26, 6);

    // Head
    ctx.fillStyle = '#0E0E10';
    ctx.beginPath();
    ctx.arc(0, -78, 11, 0, Math.PI * 2);
    ctx.fill();

    // Shooting arm
    ctx.strokeStyle = '#0E0E10';
    ctx.lineWidth = 4.8;
    ctx.beginPath();
    ctx.moveTo(8, -54);
    const ax = player.armUp > 0 ? 22 : 24;
    const ay = player.armUp > 0 ? -88 : -38;
    ctx.lineTo(ax, ay);
    ctx.stroke();
    ctx.restore();

    // Draw basketball
    ctx.save();
    ctx.translate(ball.x, ball.y);
    ctx.rotate(ball.rot);
    ctx.fillStyle = '#E86A33';
    ctx.strokeStyle = '#0E0E10';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(0, 0, 13, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(-13, 0);
    ctx.lineTo(13, 0);
    ctx.moveTo(0, -13);
    ctx.lineTo(0, 13);
    ctx.stroke();
    ctx.restore();

    // Floating score pop
    if (floatText) {
      floatText.y -= 0.9;
      floatText.life -= 0.02;
      ctx.globalAlpha = Math.max(0, floatText.life);
      ctx.font = '800 18px "Archivo Black", sans-serif';
      ctx.fillStyle = '#E84C3D';
      ctx.textAlign = 'center';
      ctx.fillText(floatText.text, floatText.x, floatText.y);
      ctx.globalAlpha = 1;
      if (floatText.life <= 0) floatText = null;
    }

    requestAnimationFrame(loop);
  }

  requestAnimationFrame(loop);
})();

/* ==========================================================================
   ORGANIZED DRAWINGS GALLERY & LIGHTBOX VIEWER
   All 5 real drawings by Dhananjai, cleanly framed & clickable to zoom.
   ========================================================================== */
const USER_DRAWINGS = [
  {
    title: 'Goku — Ultra Instinct',
    src: 'assets/drawings/goku-ui.jpg',
    meta: 'Pencil Sketch · Dragon Ball'
  },
  {
    title: 'Goku — Full Power',
    src: 'assets/drawings/goku-power.jpg',
    meta: 'Ink & Graphite · Dragon Ball'
  },
  {
    title: 'Roronoa Zoro',
    src: 'assets/drawings/zoro.jpg',
    meta: 'Signed Pencil Sketch · One Piece'
  },
  {
    title: 'Heatblast',
    src: 'assets/drawings/heatblast.jpg',
    meta: 'Signed Marker Art · Ben 10'
  },
  {
    title: 'Symbiote Spider-Man',
    src: 'assets/drawings/spiderman.jpg',
    meta: 'Ink Brush Silhouette · Marvel'
  }
];

(function initDrawingsGallery() {
  const gallery = document.getElementById('drawingsGallery');
  const overlay = document.getElementById('sketchbookOverlay');
  const imgEl = document.getElementById('lightboxImg');
  const counterEl = document.getElementById('sketchbookCounter');
  const titleEl = document.getElementById('sketchbookTitle');
  const metaEl = document.getElementById('sketchbookMeta');
  const closeBtn = document.getElementById('sketchCloseBtn');
  const prevBtn = document.getElementById('sketchPrevBtn');
  const nextBtn = document.getElementById('sketchNextBtn');
  if (!gallery || !overlay || !imgEl) return;

  let currentIdx = 0;

  USER_DRAWINGS.forEach((item, idx) => {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'drawing-card';
    card.setAttribute('aria-label', `Open ${item.title}`);
    card.innerHTML = `
      <div class="drawing-card-img-wrap">
        <img src="${item.src}" alt="${item.title}" loading="lazy" />
        <span class="drawing-card-num">${String(idx + 1).padStart(2, '0')}</span>
      </div>
      <div class="drawing-card-info">
        <strong>${item.title}</strong>
        <span>${item.meta}</span>
      </div>
    `;
    card.addEventListener('click', () => openLightbox(idx));
    gallery.appendChild(card);
  });

  function renderLightbox(idx) {
    currentIdx = ((idx % USER_DRAWINGS.length) + USER_DRAWINGS.length) % USER_DRAWINGS.length;
    const item = USER_DRAWINGS[currentIdx];
    imgEl.src = item.src;
    imgEl.alt = item.title;
    counterEl.textContent = `DRAWING ${String(currentIdx + 1).padStart(2, '0')} / ${String(USER_DRAWINGS.length).padStart(2, '0')}`;
    titleEl.textContent = item.title;
    metaEl.textContent = item.meta;
  }

  function openLightbox(idx) {
    renderLightbox(idx);
    overlay.classList.add('is-open');
    overlay.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    overlay.classList.remove('is-open');
    overlay.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  closeBtn.addEventListener('click', closeLightbox);
  prevBtn.addEventListener('click', () => renderLightbox(currentIdx - 1));
  nextBtn.addEventListener('click', () => renderLightbox(currentIdx + 1));
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) closeLightbox();
  });

  window.addEventListener('keydown', (e) => {
    if (!overlay.classList.contains('is-open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') renderLightbox(currentIdx - 1);
    if (e.key === 'ArrowRight') renderLightbox(currentIdx + 1);
  });
})();
