import './style.css';
import { PAGES_DATA, type AIConfig } from './data';

// ── State & Config ──────────────────────────────────────────
let currentConfig: AIConfig;
let modelRows: HTMLElement[] = [];
let tipsContent: any[] = [];
let selectedProvider = 'Google';
let currentVariantIdx = -1;

// ── DOM References ──────────────────────
let modelsEl: HTMLElement;
let tipsSection: HTMLElement;
let tipsHeader: HTMLElement;
let specSection: HTMLElement;
let heroEl: HTMLElement;
let heroText: HTMLElement;
let bubbleLarge: HTMLElement;
let bubble1: HTMLElement;
let bubble2: HTMLElement;
let tipFrames: HTMLElement[];
let promptTextEl: HTMLElement;
let infoTextEl: HTMLElement;
let tipsBadgeEl: HTMLElement;
let tipVideo: HTMLVideoElement;
let chartCanvas: HTMLCanvasElement;
let muteToggle: HTMLButtonElement;
let benefitsSection: HTMLElement;
let exploreSection: HTMLElement;
let benefitsContainer: HTMLElement;
let exploreGrid: HTMLElement;
let floatDiv: HTMLElement;
let heroRing: HTMLElement;
let filterContainer: HTMLElement;

declare var Chart: any;
let chartInstance: any = null;

// ── Metrics ───────────────────────────────────────────────────
let VW = 0, VH = 0;
let LOGO_FULL = 0, LOGO_HALF = 0;
let INIT_CX = 0, INIT_CY = 0, INIT_Y = 0;
let DEST_CX = 0, DEST_CY = 0;

function recalc(): void {
  VW = window.innerWidth;
  VH = window.innerHeight;
  const VMIN = Math.min(VW, VH);
  const mobile = VW < 768;

  if (mobile) {
    // Mobile: Fluid scaling based on VMIN/VH
    LOGO_FULL = Math.min(VH * 0.38, VW * 0.65, VMIN * 0.8);
    LOGO_HALF = LOGO_FULL * 0.5;

    // Initial: Bottom of top half
    INIT_Y = (VH - LOGO_FULL) / 3;
    INIT_CX = VW / 2;
    INIT_CY = INIT_Y + LOGO_FULL / 2;
    // Destination: 19% VH (center of 38% height list)
    DEST_CX = VW * 0.28;
    DEST_CY = VH * 0.19;
  } else {
    // Desktop: Smart Fluid Logo Sizing (VMIN/VH/VW mix)
    LOGO_FULL = Math.min(VH * 0.66, VW * 0.75, VMIN * 0.8);
    LOGO_HALF = LOGO_FULL * 0.5;
    INIT_Y = (VH - LOGO_FULL) / 3;
    INIT_CX = VW / 2;
    INIT_CY = INIT_Y + LOGO_FULL / 2;
    DEST_CX = clamp(VW * 0.12, 100, 250) + LOGO_HALF * 0.5;
    DEST_CY = VH * 0.5;
  }

  if (chartCanvas) {
    chartCanvas.width = chartCanvas.parentElement!.clientWidth;
    chartCanvas.height = chartCanvas.parentElement!.clientHeight;
  }
}

// ── Helpers ───────────────────────────────────────────────────
const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const ease = (t: number) => t * t * (3 - 2 * t);
const isMobile = () => window.innerWidth < 768;

function isLightColor(color: string): boolean {
  if (!color || color === 'transparent') return true;
  const hex = color.replace('#', '');
  let r, g, b;
  if (hex.length === 3) {
    r = parseInt(hex[0] + hex[0], 16);
    g = parseInt(hex[1] + hex[1], 16);
    b = parseInt(hex[2] + hex[2], 16);
  } else {
    r = parseInt(hex.substring(0, 2), 16);
    g = parseInt(hex.substring(2, 4), 16);
    b = parseInt(hex.substring(4, 6), 16);
  }
  const yiq = ((r * 299) + (g * 587) + (b * 114)) / 1000;
  return yiq >= 128;
}

function applyTipContent(data: any, pShift: number, variantIdx: number) {
  if (currentVariantIdx !== variantIdx) {
    (promptTextEl as HTMLElement).innerText = data.prompt;
    (infoTextEl.querySelector('h3') as HTMLElement).innerText = data.title;
    (infoTextEl.querySelector('p') as HTMLElement).innerText = data.info;
    tipsBadgeEl.innerText = data.energy;

    // First tip always white background
    tipsSection.style.backgroundColor = variantIdx === 0 ? "#ffffff" : data.bgColor;
    tipsSection.style.setProperty('--dynamic-text', data.textColor);

    // Apply color to all frames for contrast
    tipFrames.forEach(frame => {
      frame.style.color = data.textColor;
      frame.style.borderColor = `rgba(${isLightColor(data.bgColor) ? '0,0,0' : '255,255,255'}, 0.1)`;
    });

    // MEDIA HANDLING
    const videoContainer = tipVideo.parentElement as HTMLElement;

    // Clear any existing custom media (images or code)
    videoContainer.querySelectorAll('.tip-custom-image, .tip-custom-code').forEach(el => el.remove());

    if (data.mediaType === 'image' && data.imageSrc) {
      tipVideo.style.display = 'none';
      const img = document.createElement('img');
      img.src = data.imageSrc;
      img.className = 'tip-custom-image';
      img.style.width = '100%';
      img.style.height = '100%';
      img.style.objectFit = 'cover';
      videoContainer.appendChild(img);
      tipsSection.dataset.mediaType = 'image';
    } else if (data.mediaType === 'code') {
      tipVideo.style.display = 'none';
      const notebook = document.createElement('div');
      notebook.className = 'tip-notebook tip-custom-code';

      const codeContent = data.codeSnippet || (data.codeFiles && data.codeFiles[0] ? data.codeFiles[0].content : '');
      const lines = codeContent.split('\n') || [];
      const lineNumbers = lines.map((_: string, i: number) => `<div>${i + 1}</div>`).join('');

      notebook.innerHTML = `
        <div class="notebook-header">
          <div class="notebook-controls">
            <div class="nb-dot dot-red"></div>
            <div class="nb-dot dot-yellow"></div>
            <div class="nb-dot dot-green"></div>
          </div>
          <div class="notebook-tabs">
            <div class="notebook-tab active">index.tsx</div>
          </div>
        </div>
        <div class="notebook-body">
          <div class="notebook-gutter">${lineNumbers}</div>
          <div class="notebook-code-container">${codeContent}</div>
        </div>
      `;
      videoContainer.appendChild(notebook);
      tipsSection.dataset.mediaType = 'code';
    }
    else {
      // Default: Video
      tipVideo.style.display = 'block';
      if (tipVideo.getAttribute('src') !== data.videoSrc) {
        tipVideo.src = data.videoSrc || "";
        tipVideo.load();
        tipVideo.play().catch(e => console.log("Auto-play prevented or video not ready", e));
      }
      tipsSection.dataset.mediaType = 'video';
    }
    currentVariantIdx = variantIdx;
  }
  
  // Black at start of shift, then dynamic
  tipsHeader.style.color = pShift > 0.2 ? data.headerCol : "#000";
  updateChart(data.energyPoints);
}

// ── Circular Path (Phase 1 Logic) ─────────────────────────────
function circularPath(t: number): { cx: number; cy: number; size: number } {
  const tc = clamp(t, 0, 1);
  const size = lerp(LOGO_FULL, LOGO_HALF, ease(tc));

  if (isMobile()) {
    // Mobile: simple 3-point path (center → top-right → destination)
    const pts = [
      { cx: INIT_CX, cy: INIT_CY },
      { cx: VW * 0.65, cy: VH * 0.15 },
      { cx: DEST_CX, cy: DEST_CY }
    ];
    const N = pts.length - 1;
    const raw = tc * N;
    const seg = Math.min(Math.floor(raw), N - 1);
    const st = ease(raw - seg);
    return {
      cx: lerp(pts[seg].cx, pts[seg + 1].cx, st),
      cy: lerp(pts[seg].cy, pts[seg + 1].cy, st),
      size
    };
  }

  // Desktop: full 5-waypoint circular path
  const pts = [
    { cx: INIT_CX, cy: INIT_CY },
    { cx: VW * 0.85, cy: VH * 0.12 },
    { cx: VW * 0.85, cy: VH * 0.85 },
    { cx: VW * 0.50, cy: VH * 0.92 },
    { cx: DEST_CX, cy: DEST_CY }
  ];

  const N = pts.length - 1;
  const raw = tc * N;
  const seg = Math.min(Math.floor(raw), N - 1);
  const st = ease(raw - seg);
  const p0 = pts[seg];
  const p1 = pts[seg + 1];

  return {
    cx: lerp(p0.cx, p1.cx, st),
    cy: lerp(p0.cy, p1.cy, st),
    size
  };
}


// ── Chart Rendering (Chart.js) ────────────────────────────────
function initChart() {
  if (!chartCanvas) return;
  chartInstance = new Chart(chartCanvas, {
    type: 'line',
    data: {
      labels: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
      datasets: [{
        label: 'Energy Dynamics',
        data: [50, 50, 50, 50, 50, 50, 50, 50, 50, 50],
        borderColor: '#4285F4',
        borderWidth: 4,
        pointRadius: 0,
        tension: 0.4,
        fill: false
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      animation: { duration: 800, easing: 'easeInOutQuart' },
      scales: {
        x: { display: false },
        y: { display: false, min: 0, max: 100 }
      },
      plugins: { legend: { display: false } }
    }
  });
}

function updateChart(points: number[]) {
  if (!chartInstance) return;
  chartInstance.data.datasets[0].data = points;
  chartInstance.update();
}

// ── Dynamic Injection ─────────────────────────────────────────
const EXPLORE_ICONS: Record<string, string> = {
  image: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>`,
  video: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2" ry="2"/></svg>`,
  text: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>`,
  audio: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>`
};

function renderTechnicalSpecs(config: AIConfig) {
  const contentArea = document.getElementById('spec-content-area');
  if (!contentArea || !config.spec) return;

  const spec = config.spec;

  // 1. Generate lightning bolts for speed
  const bolts = Array(5).fill(0).map((_, i) =>
    `<span class="bolt-icon ${i < spec.speed ? 'active' : ''}">⚡</span>`
  ).join('');

  // 2. Build the 2-column HTML
  contentArea.innerHTML = `
    <div class="spec-grid-container fluid-layout">
      <div class="spec-desc-column spec-text-only">
        <p>${config.description}</p>
      </div>
      
      <div class="spec-table-column">
        <div class="spec-right-intro"><p>${config.specIntro || ''}</p></div>
        <div class="spec-table-container no-box">
          <table class="spec-table">
            <tbody>
              <tr><td>Release Date</td><td>${spec.releaseDate}</td></tr>
              <tr><td>Speed</td><td><div class="bolt-container">${bolts}</div></td></tr>
              <tr><td>Type</td><td>${spec.type}</td></tr>
              <tr><td>Status</td><td><span class="status-badge ${spec.status.toLowerCase()}">${spec.status}</span></td></tr>
              <tr><td>Provider</td><td>${spec.provider}</td></tr>
              ${spec.contextWindow ? `<tr><td>Context Window</td><td>${spec.contextWindow}</td></tr>` : ''}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `;
}

function renderExploreFilters() {
  if (!filterContainer) return;
  const providers = [
    { name: 'Google', icon: '/google-logo.svg', mono: false }, 
    { name: 'OpenAI', icon: '/openai.svg', mono: true }, 
    { name: 'Anthropic', icon: '/anthropic.svg', mono: true }, 
    { name: 'xAI', icon: '/xai.svg', mono: true }, 
    { name: 'Flux', icon: '/flux.svg', mono: true },
    { name: 'Bytedance', icon: '/bytedance-color.svg', mono: false },
    { name: 'Alibaba', icon: '/alibaba.svg', mono: false }
  ];
  filterContainer.innerHTML = providers.map(p => 
    `<button class="filter-btn ${p.name === selectedProvider ? 'active' : ''}" data-provider="${p.name}" data-mono="${p.mono}">
      <img src="${p.icon}" alt="${p.name}" />
    </button>`
  ).join('');
  
  filterContainer.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => { 
      selectedProvider = (btn as HTMLElement).dataset.provider!; 
      renderExploreFilters(); 
      updateExploreGrid(); 
      // Refresh animation for new items
      requestAnimationFrame(update);
    });
  });
}

function updateExploreGrid() {
  if (!exploreGrid) return; 
  exploreGrid.innerHTML = '';
  
  // 1. Collect all unique models from all explore arrays in data.ts
  const allModels: Record<string, any> = {};
  
  Object.values(PAGES_DATA).forEach(page => {
    if (page.explore) {
      page.explore.forEach(m => {
        if (!allModels[m.name]) {
          allModels[m.name] = m;
        }
      });
    }
  });

  // 2. Filter and render
  Object.values(allModels).forEach((m) => {
    if (m.provider.toLowerCase().includes(selectedProvider.toLowerCase())) {
      const card = document.createElement('div'); 
      card.className = 'explore-card'; 
      // Check if this model has a full page in our system
      const hasPage = Object.keys(PAGES_DATA).some(id => 
        PAGES_DATA[id].title.toLowerCase().startsWith(m.name.toLowerCase())
      );
      
      card.innerHTML = `
        <div class="category-icon">${EXPLORE_ICONS[m.category] || EXPLORE_ICONS.text}</div>
        <span class="model-name">${m.name}</span>
        <span class="page-badge">${hasPage ? 'View Page' : 'Coming Soon'}</span>
      `;
      
      if (hasPage) {
        card.addEventListener('click', () => { 
          const id = Object.keys(PAGES_DATA).find(k => PAGES_DATA[k].title.toLowerCase().startsWith(m.name.toLowerCase()));
          if (id) {
            window.history.pushState({}, '', `/${id}`); 
            applyConfig(); 
            window.scrollTo({ top: 0, behavior: 'smooth' }); 
          }
        });
      }
      exploreGrid.appendChild(card);
    }
  });
}

function applyConfig() {
  const pathId = window.location.pathname.replace(/^\/|\/$/g, '');
  const modelId = pathId || 'gemini-3-pro';
  const data = PAGES_DATA[modelId] || PAGES_DATA['gemini-3-pro'];

  if (data) {
    currentConfig = data;
    tipsContent = data.tips;
    currentVariantIdx = -1;

    // Technical Specs (Section 5)
    renderTechnicalSpecs(data);
  }
  
  document.body.classList.toggle('provider-openai', currentConfig.spec.provider.toLowerCase().includes('openai'));

  // 1. Meta & Title
  document.title = currentConfig.title;
  const metaDesc = document.getElementById('page-meta-desc') as HTMLMetaElement;
  if (metaDesc) metaDesc.content = currentConfig.metaDescription;

  // 2. Hero
  (document.getElementById('logo-img') as HTMLImageElement).src = currentConfig.logo.src;
  (document.getElementById('logo-img') as HTMLImageElement).alt = currentConfig.logo.alt;
  (document.getElementById('hero-title') as HTMLElement).innerText = currentConfig.hero.title;
  (document.getElementById('hero-subtitle') as HTMLElement).innerText = currentConfig.hero.subtitle;

  const footerEl = document.getElementById('hero-footer')!;
  footerEl.innerHTML = currentConfig.hero.footerLines.map(line => `<p>${line}</p>`).join('');

  // 3. Bubble
  (document.getElementById('bubble-logo') as HTMLImageElement).src = currentConfig.bubble.logoSrc;
  (document.getElementById('bubble-title') as HTMLElement).innerText = currentConfig.bubble.title;
  (document.getElementById('hero-desc') as HTMLElement).innerText = currentConfig.bubble.desc;

  // 4. Model List
  const listEl = document.getElementById('model-list')!;
  listEl.innerHTML = currentConfig.models.map((m, i) => `
    <li class="model-row" data-i="${i}">
      <img src="${m.icon}" class="model-icon" alt="" aria-hidden="true" />
      <span class="mname">${m.name}</span>
      <span class="mbadge ${m.badge.toLowerCase()}">${m.badge}</span>
    </li>
  `).join('');

  // 5. Benefits
  benefitsContainer.innerHTML = currentConfig.benefits.map(b => `
    <div class="benefit-card">
      <h3>${b.title}</h3>
      <p>${b.desc}</p>
    </div>
  `).join('');

  // Adjust scroll length - EXTRA BREATHING ROOM FOR SECTION 6
  document.body.style.height = '1850vh'; 
  tipsSection.dataset.mediaType = tipsContent[0]?.mediaType || 'video';

  renderExploreFilters();
  updateExploreGrid();

  if (currentConfig.tips.length > 0) {
    const lastTipColor = currentConfig.tips[currentConfig.tips.length - 1].bgColor;

    benefitsSection.style.backgroundColor = lastTipColor;
    if (specSection) specSection.style.backgroundColor = lastTipColor;

    // Automatic Theme Switching
    const light = isLightColor(lastTipColor);
    benefitsSection.classList.toggle('theme-light', light);
    benefitsSection.classList.toggle('theme-dark', !light);
    if (specSection) {
      specSection.classList.toggle('theme-light', light);
      specSection.classList.toggle('theme-dark', !light);
    }

    benefitsSection.style.setProperty('--benefit-logo', `url('${currentConfig.logo.src}')`);
  }
  
  exploreSection.style.backgroundColor = "#000";
  modelRows = Array.from(document.querySelectorAll<HTMLElement>('.model-row'));
}

// ── Model List Stagger (Phase 2) ──────────────────────────────
function showList(progress: number) {
  if (isMobile()) {
    // Mobile: vertical arcade-like reveal
    const mid = (modelRows.length - 1) / 2;
    modelRows.forEach((row: HTMLElement, i: number) => {
      const start = i * 0.08;
      const p = clamp((progress - start) / 0.3, 0, 1);
      row.style.opacity = p.toString();

      // Arc: middle items further left than edges
      const dist = i - mid;
      const arcOffset = (mid * mid - dist * dist) * 1.5;

      row.style.transform = `translateX(${-arcOffset + (1 - ease(p)) * 20}px)`;
      row.style.position = 'relative';
      row.style.top = 'auto';
      row.style.left = 'auto';
    });
  } else {
    placeModelItems();
    modelRows.forEach((row: HTMLElement, i: number) => {
      const start = i * 0.05;
      const end = start + 0.2;
      const p = clamp((progress - start) / (end - start), 0, 1);
      row.style.opacity = p.toString();
      row.style.transform = `translateY(-50%) translateX(${(1 - p) * 20}px)`;
    });
  }
}

function hideList() {
  modelRows.forEach((row: HTMLElement, i: number) => {
    row.style.opacity = '0';
    if (isMobile()) {
      const mid = (modelRows.length - 1) / 2;
      const dist = i - mid;
      const arcOffset = (mid * mid - dist * dist) * 1.5;
      row.style.transform = `translateX(${-arcOffset + 20}px)`;
    } else {
      row.style.transform = `translateY(-50%) translateX(20px)`;
    }
  });
}

function placeModelItems() {
  const r = LOGO_HALF / 2;
  const cx = DEST_CX;
  const cy = DEST_CY;
  const count = modelRows.length;
  if (count === 0) return;

  const startDeg = -75, endDeg = 75;
  modelRows.forEach((row, i) => {
    const deg = count > 1
      ? startDeg + (endDeg - startDeg) * (i / (count - 1))
      : 0;
    const rad = deg * Math.PI / 180;
    row.style.left = `${cx + (r + 10) * Math.cos(rad)}px`;
    row.style.top = `${cy + (r + 10) * Math.sin(rad)}px`;
  });
}

// ── Main Update Logic ─────────────────────────────────────────
function update(): void {
  const sy = window.scrollY;
  const vh = window.innerHeight;

  // 1. DETERMINISTIC RESET: Ensure every element has a known baseline state
  bubbleLarge.style.opacity = "0";
  bubble1.style.opacity = "0";
  bubble2.style.opacity = "0";
  tipsSection.classList.remove('active');
  benefitsSection.classList.remove('active');
  exploreSection.classList.remove('active');
  if (specSection) specSection.classList.remove('active');
  tipsHeader.style.opacity = "0";
  tipsHeader.style.pointerEvents = "none";
  floatDiv.style.opacity = "1";
  heroEl.style.visibility = "visible";
  heroRing.style.opacity = "0";

  // PHASE 1: Hero -> Models (0 - 100vh)
  const p1 = clamp(sy / VH, 0, 1);

  // Slide models-section over the fixed hero
  modelsEl.style.transform = `translateY(${(1 - p1) * VH}px)`;

  // Hero text and visibility
  heroText.style.opacity = `${clamp(1 - p1 * 2.5, 0, 1)}`;
  if (sy >= VH) heroEl.style.visibility = "hidden";

  // Ring only visible in Phase 1 (stationary ring is now in Hero section)
  const pRing = clamp(1 - p1 * 2, 0, 1);
  // Ellipse Adaptive Logic
  const ringW = Math.min(VW * 0.6, 800);
  heroRing.style.width = `${ringW}px`;
  heroRing.style.height = `${ringW * 0.8}px`;
  heroRing.style.opacity = ease(pRing).toString();
  heroRing.style.transform = `translate(-50%, -50%) translateY(calc(${LOGO_HALF}px + 6vh)) rotateX(75deg) rotateZ(${-36 * (1 - pRing)}deg)`;

  // PHASE 2 & 3: Logo Motion & Blowup (0 - 400vh)
  let logoCX = VW / 2;
  let logoCY = VH / 2;
  let logoSize = LOGO_HALF;

  if (sy < 100 * (vh / 100)) {
    // Initial Logo Path
    const pos = circularPath(p1);
    logoCX = pos.cx;
    logoCY = pos.cy;
    logoSize = pos.size;
    hideList();

  } else if (sy < 250 * (vh / 100)) {
    // PHASE 2: Models List (100 - 250vh)
    logoCX = DEST_CX;
    logoCY = DEST_CY;
    logoSize = LOGO_HALF;

    const pModels = clamp((sy - vh) / (150 * (vh / 100)), 0, 1);
    showList(pModels);

    // Bubbles reveal
    const pb = clamp((pModels - 0.1) * 2, 0, 1);
    bubbleLarge.style.opacity = pb.toString();

    const BUBBLE_BASE = 650;
    if (!isMobile()) {
      // Desktop: scale VH/650 so bubble = 100vh (touches top/bottom/right)
      const targetScale = VH / BUBBLE_BASE;
      const currentScale = lerp(0, targetScale, ease(pb));
      const currentShift = lerp(120, 0, ease(pb));
      bubbleLarge.style.transform = `translateX(${currentShift}px) scale(${currentScale})`;
    } else {
      // Mobile: simple centered reveal
      bubbleLarge.style.transform = `scale(${ease(pb)})`;
    }

    [bubble1, bubble2].forEach((b, idx) => {
      b.style.opacity = pb.toString();
      const pSmall = clamp((pb - idx * 0.1) / 0.9, 0, 1);
      b.style.transform = `scale(${ease(pSmall)})`;
    });

  } else if (sy < 400 * (vh / 100)) {
    // PHASE 3: BLOWUP (250-400vh)
    const pBlow = clamp((sy - 250 * (vh / 100)) / (150 * (vh / 100)), 0, 1); // 250-400
    const pExpand = clamp(pBlow * 2, 0, 1); // 250-325: To 100%
    const pShrink = clamp((pBlow - 0.5) * 2, 0, 1); // 325-400: To 15%

    logoCX = lerp(DEST_CX, VW / 2, pExpand);
    logoCY = lerp(DEST_CY, VH / 2, pExpand);

    if (pBlow < 0.5) {
      logoSize = lerp(LOGO_HALF, Math.max(VW, VH) * 0.85, ease(pExpand));
    } else {
      logoSize = lerp(Math.max(VW, VH) * 0.85, VH * 0.15, ease(pShrink));
    }

    const BUBBLE_BASE = 650;
    const startScale = VH / BUBBLE_BASE;
    const coverScale = (Math.max(VW, VH) / BUBBLE_BASE) * 2.8;

    bubbleLarge.style.transform = `scale(${lerp(startScale, coverScale, ease(pBlow))})`;
    bubbleLarge.style.opacity = "1";
    bubbleLarge.style.borderRadius = `${lerp(50, 0, ease(pBlow))}%`;
    bubbleLarge.style.right = `0px`;

    floatDiv.style.opacity = (1 - ease(pShrink)).toString();
    floatDiv.style.zIndex = "50";

    const bubbleContent = bubbleLarge.querySelector('.bubble-content') as HTMLElement;
    if (bubbleContent) {
      bubbleContent.style.opacity = clamp(1 - pExpand * 2, 0, 1).toString();
    }

    [bubble1, bubble2].forEach(b => b.style.opacity = "0");
    const pHeadIn = clamp((sy - 320 * (vh / 100)) / (40 * (vh / 100)), 0, 1);
    tipsHeader.style.opacity = pHeadIn.toString();
    tipsHeader.style.top = "2.5rem";
    tipsHeader.style.fontSize = "1.8rem";
    tipsHeader.style.letterSpacing = "0.15em";
    tipsHeader.style.color = "#000";
    tipsHeader.style.zIndex = "60";
    tipsHeader.style.transform = `translateX(-50%)`;

    hideList();

  } else if (sy < 650 * (vh / 100)) {
    // PHASE 4: TIPS ACTIVE (400-650vh)
    const pTips = clamp((sy - 400 * (vh / 100)) / (300 * (vh / 100)), 0, 1);
    tipsSection.classList.add('active');

    const pShift = clamp((sy - 400 * (vh / 100)) / (60 * (vh / 100)), 0, 1);
    const currentTop = lerp(2.5 * 16, vh * 0.5, ease(pShift));
    const currentFontSize = lerp(1.8 * 16, VW * 0.12, ease(pShift));

    tipsHeader.style.top = `${currentTop}px`;
    tipsHeader.style.fontSize = `${currentFontSize}px`;
    tipsHeader.style.zIndex = pShift > 0.8 ? "32" : "60";
    tipsHeader.style.letterSpacing = `${lerp(0.15, 4, pTips)}vw`;
    tipsHeader.style.transform = `translate(-50%, -50%) scale(${lerp(0.95, 1.05, pTips)})`;
    tipsHeader.style.opacity = "1";

    floatDiv.style.opacity = "0";
    floatDiv.style.pointerEvents = "none";

    // 4 Variants
    const variantIdx = Math.min(Math.floor(pTips * 4), 3);
    const data = tipsContent[variantIdx];

    applyTipContent(data, pShift, variantIdx);

    tipFrames.forEach(f => {
      f.classList.add('visible');
      f.style.transform = `scale(1) translateY(0)`;
      f.style.opacity = "1";
    });

  } else if (sy < 800 * (vh / 100)) {
    // PHASE 4 EXIT (650-800vh)
    const pExp = clamp((sy - 400 * (vh / 100)) / (400 * (vh / 100)), 0, 1);
    const pExit = clamp((sy - 650 * (vh / 100)) / (150 * (vh / 100)), 0, 1);
    tipsSection.classList.add('active');

    floatDiv.style.opacity = "0";

    tipsHeader.style.top = `${vh * 0.5}px`;
    tipsHeader.style.fontSize = `${VW * 0.12}px`;
    tipsHeader.style.opacity = (1 - ease(pExit)).toString();
    tipsHeader.style.transform = `translate(-50%, -50%) scale(${lerp(1, 6, ease(pExit))})`;
    tipsHeader.style.letterSpacing = `${lerp(0.15, 4, pExp)}vw`;
    tipsHeader.style.zIndex = "32";

    applyTipContent(tipsContent[3], 1, 3);

    tipFrames.forEach(f => {
      f.classList.add('visible');
      f.style.transform = `scale(${lerp(1, 0.4, ease(pExit))}) translateY(${-ease(pExit) * VH}px)`;
      f.style.opacity = (1 - ease(pExit)).toString();
    });

    const pBenEntry = clamp((sy - 650 * (vh / 100)) / (150 * (vh / 100)), 0, 1);
    benefitsSection.classList.add('active');
    benefitsSection.style.transform = `translateY(${(1 - ease(pBenEntry)) * VH}px)`;
    benefitsSection.style.zIndex = "45";

  } else if (sy < 1050 * (vh / 100)) {
    // PHASE 5: BENEFITS ACTIVE (800-1050vh)
    const pBen = clamp((sy - 800 * (vh / 100)) / (150 * (vh / 100)), 0, 1);
    benefitsSection.classList.add('active');
    benefitsSection.style.transform = `translateY(0)`;
    benefitsSection.style.zIndex = "45";

    const bTitle = benefitsSection.querySelector('.section-title') as HTMLElement;
    if (bTitle) {
      bTitle.style.transform = "scale(1)";
      bTitle.style.opacity = "1";
    }

    const cards = Array.from(benefitsContainer.children) as HTMLElement[];
    cards.forEach((card, i) => {
      const isVisible = pBen > (i * 0.1);
      if (isVisible) card.classList.add('visible');
    });

    floatDiv.style.opacity = "0";
    bubbleLarge.style.opacity = "0";

  } else if (sy < 1200 * (vh / 100)) {
    // PHASE 5 EXIT / PHASE 6 ENTRY (1050-1200vh)
    const pBenExit = clamp((sy - 1050 * (vh / 100)) / (150 * (vh / 100)), 0, 1);

    benefitsSection.classList.add('active');
    benefitsSection.style.transform = `translateY(${-ease(pBenExit) * VH}px)`;
    benefitsSection.style.zIndex = "45";

    if (specSection) {
      specSection.classList.add('active');
      specSection.style.transform = `translateY(${(1 - ease(pBenExit)) * VH}px)`;
      specSection.style.zIndex = "46";
    }

    floatDiv.style.opacity = "0";

  } else if (sy < 1400 * (vh / 100)) {
    // PHASE 6: SPECS ACTIVE (1200-1400vh)
    const pSpec = clamp((sy - 1200 * (vh / 100)) / (150 * (vh / 100)), 0, 1);
    
    if (specSection) {
      specSection.classList.add('active');
      specSection.style.transform = "translateY(0)";
      specSection.style.zIndex = "46";
      
      const sTitle = specSection.querySelector('.section-title') as HTMLElement;
      if (sTitle) {
        sTitle.style.opacity = clamp(pSpec * 3, 0, 1).toString();
        sTitle.style.transform = `translateY(${(1 - ease(clamp(pSpec * 3, 0, 1))) * 40}px)`;
      }

      const specDesc = specSection.querySelector('.spec-desc-column') as HTMLElement;
      const specTableCol = specSection.querySelector('.spec-table-column') as HTMLElement;

      if (specDesc) {
        const dProg = clamp((pSpec - 0.2) * 2, 0, 1);
        specDesc.style.opacity = dProg.toString();
        specDesc.style.transform = `translateY(${(1 - ease(dProg)) * 30}px)`;
      }

      if (specTableCol) {
        const tProg = clamp((pSpec - 0.3) * 2, 0, 1);
        specTableCol.style.opacity = tProg.toString();
        specTableCol.style.transform = `translateY(${(1 - ease(tProg)) * 30}px)`;
      }
    }

    floatDiv.style.opacity = "0";
    floatDiv.style.pointerEvents = "none";

  } else if (sy < 1550 * (vh / 100)) {
    // PHASE 6 EXIT / PHASE 7 ENTRY (1400-1550vh)
    const pSpecExit = clamp((sy - 1400 * (vh / 100)) / (150 * (vh / 100)), 0, 1);
    if (specSection) {
      specSection.classList.add('active');
      specSection.style.transform = `translateY(${-ease(pSpecExit) * VH}px)`;
      specSection.style.zIndex = "46";
    }

    exploreSection.classList.add('active');
    exploreSection.style.transform = `translateY(${(1 - ease(pSpecExit)) * VH}px)`;
    exploreSection.style.zIndex = "47";
    floatDiv.style.opacity = "0";
    floatDiv.style.display = "none";

  } else {
    // PHASE 7: EXPLORE ACTIVE (1550vh+)
    const pExp = clamp((sy - 1550 * (vh / 100)) / (150 * (vh / 100)), 0, 1);
    exploreSection.classList.add('active');
    exploreSection.style.transform = "translateY(0)";
    exploreSection.style.zIndex = "47";
    floatDiv.style.opacity = "0";
    floatDiv.style.display = "none";

    const eTitle = exploreSection.querySelector('.section-title') as HTMLElement;
    const eFilters = exploreSection.querySelector('.explore-filters') as HTMLElement;
    
    if (eTitle) {
      eTitle.style.opacity = clamp(pExp * 3, 0, 1).toString();
      eTitle.style.transform = `translateY(${(1 - ease(clamp(pExp * 3, 0, 1))) * 40}px)`;
    }
    if (eFilters) {
      eFilters.style.opacity = clamp((pExp - 0.1) * 3, 0, 1).toString();
      eFilters.style.transform = `translateY(${(1 - ease(clamp((pExp - 0.1) * 3, 0, 1))) * 20}px)`;
    }

    const tiles = Array.from(exploreGrid.children) as HTMLElement[];
    tiles.forEach((tile, i) => {
      // Cap the stagger delay so that even with many items, all become visible
      const start = Math.min(i * 0.05, 0.4) + 0.1;
      const prog = clamp((pExp - start) / 0.2, 0, 1);
      if (prog > 0) {
        tile.classList.add('visible');
        tile.style.transform = `translateY(${(1 - ease(prog)) * 20}px)`;
      } else {
        tile.classList.remove('visible'); 
      }
    });

    bubbleLarge.style.opacity = "0";
  }

  // APPLY LOGO
  floatDiv.style.width = `${logoSize}px`;
  floatDiv.style.height = `${logoSize}px`;
  floatDiv.style.left = `${logoCX - logoSize / 2}px`;
  floatDiv.style.top = `${logoCY - logoSize / 2}px`;

  // Reset display if we scroll back up from Phase 7
  if (sy < 1400 * (vh / 100)) {
    floatDiv.style.display = "block";
  }

  if (sy < 400 * (vh / 100)) {
    tipsSection.classList.remove('active');
    benefitsSection.classList.remove('active');
    if (specSection) specSection.classList.remove('active');
    exploreSection.classList.remove('active');
  }
}

// ── Interactivity ─────────────────────────────────────────────
function initInteractivity() {
  if (muteToggle) {
    muteToggle.addEventListener('click', () => {
      tipVideo.muted = !tipVideo.muted;
      muteToggle.classList.toggle('unmuted', !tipVideo.muted);
    });
  }
}

// ── Init ──────────────────────────────────────────────────────
function init(): void {
  modelsEl = document.getElementById('models-section')!;
  tipsSection = document.getElementById('tips-section')!;
  tipsHeader = document.getElementById('tips-header')!;
  specSection = document.getElementById('spec-section')!;
  heroEl = document.getElementById('hero')!;
  heroText = heroEl.querySelector<HTMLElement>('.hero-text')!;
  bubbleLarge = document.querySelector<HTMLElement>('.bubble-large')!;
  bubble1 = document.querySelector<HTMLElement>('.bubble-1')!;
  bubble2 = document.querySelector<HTMLElement>('.bubble-2')!;
  tipFrames = Array.from(document.querySelectorAll<HTMLElement>('.tip-frame'));
  promptTextEl = document.getElementById('frame-prompt-text')!;
  infoTextEl = document.getElementById('frame-info-text')!;
  tipsBadgeEl = tipsSection.querySelector('.badge-neutral') as HTMLElement;
  tipVideo = document.getElementById('tip-video') as HTMLVideoElement;
  chartCanvas = document.getElementById('tip-chart') as HTMLCanvasElement;
  muteToggle = document.getElementById('mute-toggle') as HTMLButtonElement;
  benefitsSection = document.getElementById('benefits-section')!;
  exploreSection = document.getElementById('explore-section')!;
  benefitsContainer = document.getElementById('benefits-container')!;
  exploreGrid = document.getElementById('explore-grid')!;
  floatDiv = document.getElementById('floating-logo')!;
  heroRing = document.getElementById('hero-ring')!;
  filterContainer = document.getElementById('explore-filters')!;

  applyConfig();
  recalc();
  initChart();
  initInteractivity();
  update();

  // Uncloak after first update
  document.body.classList.remove('unloaded');

  window.addEventListener('scroll', () => requestAnimationFrame(update), { passive: true });
  window.addEventListener('resize', () => { recalc(); update(); });
  window.addEventListener('popstate', () => { applyConfig(); update(); });
}

document.addEventListener('DOMContentLoaded', init);