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

const MOBILE_THRESHOLD = 950;
const isMobile = () => window.innerWidth < MOBILE_THRESHOLD;

function recalc(): void {
  VW = window.innerWidth;
  VH = window.innerHeight;
  const VMIN = Math.min(VW, VH);
  const mobile = isMobile();

  if (mobile) {
    LOGO_FULL = Math.min(VH * 0.45, VW * 0.75, VMIN * 0.90);
    LOGO_HALF = LOGO_FULL * 0.5;
    INIT_Y = (VH - LOGO_FULL) / 2;
    INIT_CX = VW / 2;
    INIT_CY = VH / 2;
    const approxListWidth = 140;
    const groupWidth = LOGO_HALF + 30 + approxListWidth;
    DEST_CX = (VW / 2) - (groupWidth / 2) + (LOGO_HALF / 2);
    DEST_CY = VH * 0.25; 
  } else {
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

const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const ease = (t: number) => t * t * (3 - 2 * t);

function isLightColor(color: string): boolean {
  if (!color || color === 'transparent') return true;
  const hex = color.replace('#', '');
  let r, g, b;
  if (hex.length === 3) {
    r = parseInt(hex[0] + hex[0], 16); g = parseInt(hex[1] + hex[1], 16); b = parseInt(hex[2] + hex[2], 16);
  } else {
    r = parseInt(hex.substring(0, 2), 16); g = parseInt(hex.substring(2, 4), 16); b = parseInt(hex.substring(4, 6), 16);
  }
  return ((r * 299) + (g * 587) + (b * 114)) / 1000 >= 128;
}

function applyTipContent(data: any, variantIdx: number) {
  if (currentVariantIdx !== variantIdx) {
    const isLight = isLightColor(data.bgColor);
    const contrastCol = isLight ? '#000' : '#fff';
    const borderCol = isLight ? 'rgba(0,0,0,0.15)' : 'rgba(255,255,255,0.15)';

    (promptTextEl as HTMLElement).innerText = data.prompt;
    (infoTextEl.querySelector('h3') as HTMLElement).innerText = data.title;
    (infoTextEl.querySelector('p') as HTMLElement).innerText = data.info;
    tipsBadgeEl.innerText = data.energy;
    tipsSection.style.backgroundColor = data.bgColor;
    tipsSection.style.setProperty('--dynamic-text', contrastCol);
    
    tipFrames.forEach(frame => {
      frame.style.color = contrastCol;
      frame.style.borderColor = borderCol;
    });

    const vc = tipVideo.parentElement as HTMLElement;
    vc.querySelectorAll('.tip-custom-image, .tip-custom-code').forEach(el => el.remove());
    
    // Mute toggle visibility & single icon fix
    if (muteToggle) {
      muteToggle.style.display = (data.mediaType === 'video' || data.mediaType === 'audio') ? 'flex' : 'none';
      muteToggle.innerHTML = tipVideo.muted ? 
        '<svg viewBox=\"0 0 24 24\"><path d=\"M16.5 12c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77zM3 9v6h4l5 5V4L7 9H3z\"/></svg>' : 
        '<svg viewBox=\"0 0 24 24\"><path d=\"M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z\"/></svg>';
    }

    if (data.mediaType === 'image' && data.imageSrc) {
      tipVideo.style.display = 'none';
      const img = document.createElement('img'); img.src = data.imageSrc; img.className = 'tip-custom-image'; img.style.width = '100%'; img.style.height = '100%'; img.style.objectFit = 'cover';
      vc.appendChild(img);
    } else if (data.mediaType === 'code') {
      tipVideo.style.display = 'none';
      const notebook = document.createElement('div'); notebook.className = 'tip-notebook tip-custom-code';
      const code = data.codeSnippet || (data.codeFiles && data.codeFiles[0] ? data.codeFiles[0].content : '');
      notebook.innerHTML = `<div class=\"notebook-header\"><div class=\"notebook-controls\"><div class=\"nb-dot dot-red\"></div><div class=\"nb-dot dot-yellow\"></div><div class=\"nb-dot dot-green\"></div></div></div><div class=\"notebook-body\"><pre class=\"notebook-code-container\"><code>${code}</code></pre></div>`;
      vc.appendChild(notebook);
    } else {
      tipVideo.style.display = 'block';
      if (tipVideo.getAttribute('src') !== data.videoSrc) { tipVideo.src = data.videoSrc || ""; tipVideo.load(); tipVideo.play().catch(() => {}); }
    }
    currentVariantIdx = variantIdx;
  }
  updateChart(data.energyPoints);
}

function circularPath(t: number): { cx: number; cy: number; size: number } {
  const tc = clamp(t, 0, 1), size = lerp(LOGO_FULL, LOGO_HALF, ease(tc));
  const pts = isMobile() ? [{ cx: INIT_CX, cy: INIT_CY }, { cx: VW * 0.8, cy: VH * 0.15 }, { cx: DEST_CX, cy: DEST_CY }] : [{ cx: INIT_CX, cy: INIT_CY }, { cx: VW * 0.85, cy: VH * 0.12 }, { cx: VW * 0.85, cy: VH * 0.85 }, { cx: VW * 0.50, cy: VH * 0.92 }, { cx: DEST_CX, cy: DEST_CY }];
  const raw = tc * (pts.length - 1), seg = Math.min(Math.floor(raw), pts.length - 2), st = ease(raw - seg);
  return { cx: lerp(pts[seg].cx, pts[seg + 1].cx, st), cy: lerp(pts[seg].cy, pts[seg + 1].cy, st), size };
}

function initChart() {
  if (!chartCanvas) return;
  chartInstance = new Chart(chartCanvas, { type: 'line', data: { labels: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], datasets: [{ data: [50, 50, 50, 50, 50, 50, 50, 50, 50, 50], borderColor: '#4285F4', borderWidth: 4, pointRadius: 0, tension: 0.4, fill: false }] }, options: { responsive: true, maintainAspectRatio: false, animation: { duration: 800 }, scales: { x: { display: false }, y: { display: false, min: 0, max: 100 } }, plugins: { legend: { display: false } } } });
}
function updateChart(points: number[]) { if (chartInstance) { chartInstance.data.datasets[0].data = points; chartInstance.update(); } }

const EXPLORE_ICONS: Record<string, string> = { image: `<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"2\" ry=\"2\"/><circle cx=\"8.5\" cy=\"8.5\" r=\"1.5\"/><polyline points=\"21 15 16 10 5 21\"/></svg>`, video: `<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><polygon points=\"23 7 16 12 23 17 23 7\"/><rect x=\"1\" y=\"5\" width=\"15\" height=\"14\" rx=\"2\" ry=\"2\"/></svg>`, text: `<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z\"/></svg>`, audio: `<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M9 18V5l12-2v13\"/><circle cx=\"6\" cy=\"18\" r=\"3\"/><circle cx=\"18\" cy=\"16\" r=\"3\"/></svg>` };

function renderTechnicalSpecs(config: AIConfig) {
  const contentArea = document.getElementById('spec-content-area'); if (!contentArea || !config.spec) return;
  const bolts = Array(5).fill(0).map((_, i) => `<span class=\"bolt-icon ${i < config.spec.speed ? 'active' : ''}\">⚡</span>`).join('');
  
  // Benchmark Data Mapping (Example logic for similar models)
  const isVideo = config.spec.type.toLowerCase().includes('video');
  const benchLogos = isVideo ? ['/openai.svg', '/google-logo.svg', '/bytedance-color.svg', '/kling-color.svg'] : ['/openai.svg', '/anthropic.svg', '/deepseek.svg', '/xai.svg'];

  contentArea.innerHTML = `
    <div class=\"spec-grid-container fluid-layout\">
      <div class=\"spec-desc-column spec-text-only\">
        <p>${config.description}</p>
        <div class=\"spec-benchmarks\">
          <div class=\"bench-bar bar-1\"><img src=\"${benchLogos[0]}\" /></div>
          <div class=\"bench-bar bar-2\"><img src=\"${benchLogos[1]}\" /></div>
          <div class=\"bench-bar bar-3\"><img src=\"${benchLogos[2]}\" /></div>
          <div class=\"bench-bar bar-4\"><img src=\"${benchLogos[3]}\" /></div>
        </div>
      </div>
      <div class=\"spec-table-column\">
        <div class=\"spec-table-container no-box\">
          <table class=\"spec-table\">
            <tbody>
              <tr><td>Release Date</td><td>${config.spec.releaseDate}</td></tr>
              <tr><td>Speed</td><td><div class=\"bolt-container\">${bolts}</div></td></tr>
              <tr><td>Type</td><td>${config.spec.type}</td></tr>
              <tr><td>Status</td><td><span class=\"status-badge ${config.spec.status.toLowerCase()}\">${config.spec.status}</span></td></tr>
              <tr><td>Provider</td><td>${config.spec.provider}</td></tr>
              ${config.spec.contextWindow ? `<tr><td>Context Window</td><td>${config.spec.contextWindow}</td></tr>` : ''}
            </tbody>
          </table>
        </div>
      </div>
    </div>`;
}

function renderExploreFilters() {
  if (!filterContainer) return;
  const providers = [
    { name: 'Google', icon: '/google-logo.svg', mono: false }, 
    { name: 'OpenAI', icon: '/openai.svg', mono: true }, 
    { name: 'Anthropic', icon: '/anthropic.svg', mono: true }, 
    { name: 'Bytedance', icon: '/bytedance-color.svg', mono: false },
    { name: 'xAI', icon: '/xai.svg', mono: true }, 
    { name: 'Alibaba', icon: '/alibaba.svg', mono: false },
    { name: 'DeepSeek', icon: '/deepseek.svg', mono: false },
    { name: 'Kimi', icon: '/kimi.svg', mono: false },
    { name: 'Kling', icon: '/kling-color.svg', mono: false },
    { name: 'Hailuo', icon: '/hailuo.svg', mono: false },
    { name: 'Zhipu', icon: '/zhipu.svg', mono: false },
    { name: 'Flux', icon: '/flux.svg', mono: true },
    { name: 'FOTOcore', icon: '/fotohub.svg', mono: false }
  ];
  filterContainer.innerHTML = providers.map(p => `<button class=\"filter-btn ${p.name === selectedProvider ? 'active' : ''}\" data-provider=\"${p.name}\" data-mono=\"${p.mono}\"><img src=\"${p.icon}\" /></button>`).join('');
  filterContainer.querySelectorAll('.filter-btn').forEach(btn => btn.addEventListener('click', () => { selectedProvider = (btn as HTMLElement).dataset.provider!; renderExploreFilters(); updateExploreGrid(); requestAnimationFrame(update); }));
}

function updateExploreGrid() {
  if (!exploreGrid) return; exploreGrid.innerHTML = '';
  const models = currentConfig.explore || [];
  
  models.forEach((m) => {
    if (m.provider.toLowerCase().includes(selectedProvider.toLowerCase())) {
      const card = document.createElement('div'); card.className = 'explore-card';
      const hasPage = Object.keys(PAGES_DATA).some(id => id.toLowerCase().includes(m.name.toLowerCase().replace(/[\s\.]+/g, '-')));
      
      let logo = 'vite.svg';
      const p = m.provider.toLowerCase();
      if (p.includes('google')) logo = 'google-logo.svg';
      else if (p.includes('openai')) logo = 'openai.svg';
      else if (p.includes('anthropic')) logo = 'anthropic.svg';
      else if (p.includes('xai')) logo = 'xai.svg';
      else if (p.includes('flux')) logo = 'flux.svg';
      else if (p.includes('bytedance')) logo = 'bytedance-color.svg';
      else if (p.includes('alibaba')) logo = 'alibaba.svg';
      else if (p.includes('deepseek')) logo = 'deepseek.svg';
      else if (p.includes('kimi')) logo = 'kimi.svg';
      else if (p.includes('kling')) logo = 'kling-color.svg';
      else if (p.includes('hailuo')) logo = 'hailuo.svg';
      else if (p.includes('zhipu')) logo = 'zhipu.svg';
      else if (p.includes('fotocore')) logo = 'fotohub.svg';

      card.innerHTML = `<img src=\"/${logo}\" class=\"provider-logo-center\" /><div class=\"category-icon\">${EXPLORE_ICONS[m.category] || EXPLORE_ICONS.text}</div><span class=\"model-name\">${m.name}</span><span class=\"page-badge\">${hasPage ? 'View Page' : 'Coming Soon'}</span>`;
      if (hasPage) { 
        card.addEventListener('click', () => { 
          const id = Object.keys(PAGES_DATA).find(k => k.toLowerCase().includes(m.name.toLowerCase().replace(/[\s\.]+/g, '-'))); 
          if (id) { window.history.pushState({}, '', `/${id}`); applyConfig(); window.scrollTo({ top: 0, behavior: 'smooth' }); } 
        }); 
      }
      exploreGrid.appendChild(card);
    }
  });
}

function applyConfig() {
  const pathId = window.location.pathname.replace(/^\/|\/$/g, ''), modelId = pathId || 'gemini-3-1-pro', data = PAGES_DATA[modelId] || PAGES_DATA['gemini-3-1-pro'];
  currentConfig = data; tipsContent = data.tips; currentVariantIdx = -1;
  const darkProviders = ['openai', 'anthropic', 'xai', 'flux', 'deepseek', 'kimi', 'hailuo', 'zhipu'];
  document.body.classList.toggle('provider-dark-logo', darkProviders.some(p => data.spec.provider.toLowerCase().includes(p)));
  document.title = data.title;
  (document.getElementById('logo-img') as HTMLImageElement).src = data.logo.src;
  (document.getElementById('hero-title') as HTMLElement).innerText = data.hero.title.replace(/\n+/g, ' ');
  (document.getElementById('hero-subtitle') as HTMLElement).innerText = data.hero.subtitle;
  (document.getElementById('hero-footer') as HTMLElement).innerHTML = data.hero.footerLines.map(l => `<p>${l}</p>`).join('');
  (document.getElementById('bubble-logo') as HTMLImageElement).src = data.bubble.logoSrc;
  (document.getElementById('bubble-title') as HTMLElement).innerText = data.bubble.title;
  (document.getElementById('hero-desc') as HTMLElement).innerText = data.bubble.desc;
  const listEl = document.getElementById('model-list')!;
  listEl.innerHTML = data.models.map((m, i) => `<li class=\"model-row\" data-i=\"${i}\"><img src=\"${m.icon}\" class=\"model-icon\" /><span class=\"mname\">${m.name}</span><span class=\"mbadge ${m.badge.toLowerCase()}\">${m.badge}</span></li>`).join('');
  
  // ALWAYS 5 CARDS logic
  const fiveBenefits = data.benefits.slice(0, 5);
  while (fiveBenefits.length < 5) fiveBenefits.push({ title: 'Next-Gen Feature', desc: 'Continuous updates and improvements to provide the best AI experience.' });
  benefitsContainer.innerHTML = fiveBenefits.map(b => `<div class=\"benefit-card\"><h3>${b.title}</h3><p>${b.desc}</p></div>`).join('');

  document.body.style.height = '1950vh'; renderTechnicalSpecs(data); renderExploreFilters(); updateExploreGrid();
  if (data.tips.length > 0) {
    const lastColor = data.tips[data.tips.length - 1].bgColor; benefitsSection.style.backgroundColor = lastColor;
    if (specSection) specSection.style.backgroundColor = lastColor;
    const light = isLightColor(lastColor); benefitsSection.classList.toggle('theme-light', light); benefitsSection.classList.toggle('theme-dark', !light);
    if (specSection) { specSection.classList.toggle('theme-light', light); specSection.classList.toggle('theme-dark', !light); }
    benefitsSection.style.setProperty('--benefit-logo', `url('${data.logo.src}')`);
  }
  exploreSection.style.backgroundColor = "#000"; modelRows = Array.from(document.querySelectorAll<HTMLElement>('.model-row'));
}

function showList(progress: number) {
  const r = LOGO_HALF / 2, cx = DEST_CX, cy = DEST_CY;
  const startDeg = -75, endDeg = 75;
  modelRows.forEach((row, i) => {
    const p = clamp((progress - i * 0.08) / 0.3, 0, 1), deg = modelRows.length > 1 ? startDeg + (endDeg - startDeg) * (i / (modelRows.length - 1)) : 0, rad = deg * Math.PI / 180;
    const arcX = cx + (r + 30) * Math.cos(rad), arcY = cy + (r + 30) * Math.sin(rad);
    row.style.left = `${arcX}px`; row.style.top = `${arcY}px`; row.style.opacity = p.toString(); 
    row.style.transform = `translateY(-50%) translateX(${(1 - ease(p)) * 20}px) scale(${lerp(0.8, 1, ease(p))})`;
  });
}
function hideList() { modelRows.forEach(row => { row.style.opacity = '0'; row.style.transform = `translateY(-50%) scale(0.8)`; }); }

function update(): void {
  const sy = window.scrollY, vh = window.innerHeight;
  bubbleLarge.style.opacity = "0"; bubble1.style.opacity = "0"; bubble2.style.opacity = "0";
  tipsSection.classList.remove('active'); benefitsSection.classList.remove('active'); exploreSection.classList.remove('active');
  if (specSection) specSection.classList.remove('active');
  tipsHeader.style.opacity = "0"; heroEl.style.visibility = "visible"; heroRing.style.opacity = "0";

  if (sy < 400 * (vh / 100)) { floatDiv.style.display = "block"; floatDiv.style.opacity = "1"; tipFrames.forEach(f => f.style.display = "none"); }
  else { floatDiv.style.display = "none"; floatDiv.style.opacity = "0"; }

  const p1 = clamp(sy / VH, 0, 1);
  modelsEl.style.transform = `translateY(${(1 - p1) * VH}px)`;
  heroText.style.opacity = `${clamp(1 - p1 * 2.5, 0, 1)}`;
  if (sy >= VH) heroEl.style.visibility = "hidden";

  let logoSize = LOGO_FULL, logoCX = VW / 2, logoCY = VH / 2;
  const pRing = clamp(1 - p1 * 2, 0, 1), ringW = Math.min(VW * 0.6, 800);
  heroRing.style.width = `${ringW}px`; heroRing.style.height = `${ringW * 0.8}px`; heroRing.style.opacity = ease(pRing).toString();
  const ringOffset = isMobile() ? 7 : 2;
  const desktopLift = isMobile() ? 0 : -30;
  heroRing.style.transform = `translate(-50%, -50%) translateY(calc(${LOGO_HALF}px + ${ringOffset}vh + ${desktopLift}px)) rotateX(75deg) rotateZ(${-36 * (1 - pRing)}deg)`;

  if (sy < 100 * (vh / 100)) { const pos = circularPath(p1); logoCX = pos.cx; logoCY = pos.cy; logoSize = pos.size; hideList(); }
  else if (sy < 250 * (vh / 100)) {
    logoCX = DEST_CX; logoCY = DEST_CY; logoSize = LOGO_HALF;
    const pModels = clamp((sy - vh) / (150 * (vh / 100)), 0, 1); showList(pModels);
    const pb = clamp((pModels - 0.1) * 2, 0, 1); bubbleLarge.style.opacity = pb.toString(); bubbleLarge.style.borderRadius = "50%";
    const bc = bubbleLarge.querySelector('.bubble-content') as HTMLElement; if (bc) bc.style.opacity = "1";
    if (!isMobile()) bubbleLarge.style.transform = `translateX(${lerp(120, 0, ease(pb))}px) scale(${lerp(0, VH/650, ease(pb))})`;
    else bubbleLarge.style.transform = `scale(${ease(pb) * 1.04})`;
    [bubble1, bubble2].forEach((b, i) => { b.style.opacity = pb.toString(); b.style.transform = `scale(${ease(clamp((pb - i * 0.1) / 0.9, 0, 1))})`; });
  } else if (sy < 400 * (vh / 100)) {
    const pBlow = clamp((sy - 250 * (vh / 100)) / (150 * (vh / 100)), 0, 1), pExpand = clamp(pBlow * 2, 0, 1), pShrink = clamp((pBlow - 0.5) * 2, 0, 1);
    logoCX = lerp(DEST_CX, VW / 2, pExpand); logoCY = lerp(DEST_CY, VH / 2, pExpand);
    logoSize = pBlow < 0.5 ? lerp(LOGO_HALF, Math.max(VW, VH) * 0.85, ease(pExpand)) : lerp(Math.max(VW, VH) * 0.85, VH * 0.15, ease(pShrink));
    const cover = (Math.max(VW, VH) / 650) * 2.8; bubbleLarge.style.transform = `scale(${lerp(VH/650, cover, ease(pBlow))})`;
    bubbleLarge.style.opacity = "1"; bubbleLarge.style.borderRadius = `${lerp(50, 0, ease(pBlow))}%`;
    const bc = bubbleLarge.querySelector('.bubble-content') as HTMLElement; if (bc) bc.style.opacity = clamp(1 - pExpand * 2, 0, 1).toString();
    hideList();
  } else if (sy < 700 * (vh / 100)) {
    const pTips = clamp((sy - 400 * (vh / 100)) / (300 * (vh / 100)), 0, 1), pExit = clamp((pTips - 0.85) / 0.15, 0, 1);
    tipsSection.classList.add('active');
    const pHeadTop = clamp(pTips / 0.15, 0, 1), pHeadCenter = clamp((pTips - 0.15) / 0.20, 0, 1), pCards = clamp((pTips - 0.35) / 0.65, 0, 1);
    tipsHeader.style.opacity = (pHeadTop * (1 - pExit)).toString(); tipsHeader.style.top = `${lerp(2.5 * 16, vh * 0.5, ease(pHeadCenter))}px`;
    tipsHeader.style.fontSize = `${lerp(1.8 * 16, VW * 0.12, ease(pHeadCenter))}px`;
    tipsHeader.style.transform = `translate(-50%, -50%) scale(${lerp(0.95, 1.05, pTips)})`;
    const isLight = isLightColor(tipsContent[0].bgColor);
    tipsHeader.style.color = pHeadCenter > 0.1 ? (isLight ? "rgba(0,0,0,0.1)" : "rgba(255,255,255,0.1)") : (isLight ? "#000" : "#fff");
    let vIdx = pCards > 0.3 ? Math.min(1 + Math.floor((pCards - 0.3) / 0.23), 3) : 0; applyTipContent(tipsContent[vIdx], vIdx);
    tipFrames.forEach((f, i) => {
      const entry = clamp((pCards - Math.min(i * 0.05, 0.2)) / 0.2, 0, 1);
      f.style.display = "flex"; f.style.opacity = (entry * (1 - pExit)).toString();
      f.style.transform = `scale(${lerp(0.6, 1, ease(entry)) * lerp(1, 0.4, ease(pExit))}) translateY(${lerp(80, 0, ease(entry)) - (ease(pExit) * vh)}px)`;
    });
    if (sy > 650 * (vh / 100)) {
      const pS4Early = clamp((sy - 650 * (vh / 100)) / (150 * (vh / 100)), 0, 1);
      benefitsSection.classList.add('active'); benefitsSection.style.transform = `translateY(${(1 - ease(pS4Early)) * (vh * 0.5)}px)`;
      benefitsSection.style.opacity = ease(pS4Early).toString();
    }
  } else if (sy < 1150 * (vh / 100)) {
    const pBen = clamp((sy - 700 * (vh / 100)) / (450 * (vh / 100)), 0, 1), pExit = clamp((pBen - 0.9) / 0.1, 0, 1);
    benefitsSection.classList.add('active'); benefitsSection.style.transform = `translateY(0)`; benefitsSection.style.opacity = (1 - pExit).toString();
    const bTitle = benefitsSection.querySelector('.section-title') as HTMLElement;
    if (bTitle) { const tProg = clamp(pBen * 8, 0, 1); bTitle.style.opacity = (ease(tProg) * (1 - pExit)).toString(); bTitle.style.transform = `scale(${lerp(0.6, 1, ease(tProg)) * lerp(1, 0.4, ease(pExit))}) translateY(${lerp(60, 0, ease(tProg)) - (ease(pExit) * vh)}px)`; }
    Array.from(benefitsContainer.children).forEach((card, i) => {
      let cardProg = 0, isVisible = false;
      if (isMobile()) {
        if (i < 2) { const entry = clamp(pBen / 0.3, 0, 1), exit = clamp((pBen - 0.3) / 0.1, 0, 1); cardProg = entry * (1 - exit); isVisible = pBen < 0.4; }
        else if (i < 4) { const entry = clamp((pBen - 0.4) / 0.3, 0, 1), exit = clamp((pBen - 0.7) / 0.1, 0, 1); cardProg = entry * (1 - exit); isVisible = pBen >= 0.4 && pBen < 0.8; }
        else { cardProg = clamp((pBen - 0.8) / 0.2, 0, 1); isVisible = pBen >= 0.8; }
      } else {
        if (i < 2) { const entry = clamp(pBen / 0.4, 0, 1), exit = clamp((pBen - 0.45) / 0.1, 0, 1); cardProg = entry * (1 - exit); isVisible = pBen < 0.55; }
        else { cardProg = clamp((pBen - 0.55) / 0.4, 0, 1); isVisible = pBen >= 0.55; }
      }
      if (isVisible && cardProg > 0) {
        (card as HTMLElement).style.display = "flex"; (card as HTMLElement).style.opacity = (ease(cardProg) * (1 - pExit)).toString();
        (card as HTMLElement).style.transform = `scale(${lerp(0.6, 1, ease(cardProg)) * lerp(1, 0.4, ease(pExit))}) translateY(${lerp(60, 0, ease(cardProg)) - (ease(pExit) * vh)}px)`;
      } else { (card as HTMLElement).style.display = "none"; }
    });
    if (sy > 1050 * (vh / 100)) {
      const pS5Early = clamp((sy - 1050 * (vh / 100)) / (100 * (vh / 100)), 0, 1);
      if (specSection) { specSection.classList.add('active'); specSection.style.transform = `translateY(${(1 - ease(pS5Early)) * (vh * 0.5)}px)`; specSection.style.opacity = ease(pS5Early).toString(); }
    }
  } else if (sy < 1550 * (vh / 100)) {
    const pSpec = clamp((sy - 1150 * (vh / 100)) / (400 * (vh / 100)), 0, 1), pExit = clamp((pSpec - 0.9) / 0.1, 0, 1);
    if (specSection) {
      specSection.classList.add('active'); 
      specSection.style.transform = `translateY(${lerp(vh * 0.5, 0, ease(clamp(pSpec * 2, 0, 1))) - (ease(pExit) * vh)}px)`; 
      specSection.style.opacity = (ease(clamp(pSpec * 4, 0, 1)) * (1 - pExit)).toString();
      
      const sTitle = specSection.querySelector('.section-title') as HTMLElement;
      if (sTitle) { const tProg = clamp(pSpec * 4, 0, 1); sTitle.style.opacity = (ease(tProg) * (1-pExit)).toString(); sTitle.style.transform = `scale(${lerp(0.6, 1, ease(tProg))}) translateY(${lerp(60, 0, ease(tProg))}px)`; }
      
      const d = specSection.querySelector('.spec-desc-column') as HTMLElement, t = specSection.querySelector('.spec-table-column') as HTMLElement;
      if (d) { 
        const prog = clamp((pSpec - 0.2) * 3, 0, 1); 
        d.style.opacity = (ease(prog) * (1-pExit)).toString(); 
        d.style.transform = `translateY(${lerp(40, 0, ease(prog))}px)`; 
        
        // Benchmark Bars Animation
        const bars = d.querySelectorAll('.bench-bar');
        bars.forEach((bar, i) => {
          const bProg = clamp((pSpec - 0.3 - (i * 0.05)) * 4, 0, 1);
          (bar as HTMLElement).style.transform = `scaleY(${ease(bProg)})`;
        });
      }
      if (t) { 
        const prog = clamp((pSpec - 0.3) * 3, 0, 1); 
        t.style.opacity = (ease(prog) * (1-pExit)).toString(); 
        t.style.transform = `translateY(${lerp(40, 0, ease(prog))}px)`; 
      }
    }
    if (sy > 1450 * (vh / 100)) {
      const pS6Early = clamp((sy - 1450 * (vh / 100)) / (100 * (vh / 100)), 0, 1);
      exploreSection.classList.add('active'); exploreSection.style.transform = `translateY(${(1 - ease(pS6Early)) * (vh * 0.5)}px)`; exploreSection.style.opacity = ease(pS6Early).toString();
    }
  } else {
    const pExp = clamp((sy - 1550 * (vh / 100)) / (400 * (vh / 100)), 0, 1); exploreSection.classList.add('active'); exploreSection.style.transform = "translateY(0)"; exploreSection.style.opacity = "1";
    const eTitle = exploreSection.querySelector('.section-title') as HTMLElement, eFilters = exploreSection.querySelector('.explore-filters') as HTMLElement;
    if (eTitle) { const tProg = clamp(pExp * 4, 0, 1); eTitle.style.opacity = ease(tProg).toString(); eTitle.style.transform = `scale(${lerp(0.6, 1, ease(tProg))}) translateY(${lerp(60, 0, ease(tProg))}px)`; }
    if (eFilters) { const fProg = clamp((pExp - 0.1) * 4, 0, 1); eFilters.style.opacity = ease(fProg).toString(); eFilters.style.transform = `scale(${lerp(0.8, 1, ease(fProg))}) translateY(${lerp(30, 0, ease(fProg))}px)`; }
    Array.from(exploreGrid.children).forEach((tile, i) => {
      const entry = clamp((pExp - (Math.min(i * 0.05, 0.4) + 0.15)) / 0.2, 0, 1);
      if (entry > 0) { (tile as HTMLElement).style.opacity = ease(entry).toString(); (tile as HTMLElement).style.transform = `scale(${lerp(0.6, 1, ease(entry))}) translateY(${lerp(60, 0, ease(entry))}px)`; }
    });
  }
  floatDiv.style.width = `${logoSize}px`; floatDiv.style.height = `${logoSize}px`; floatDiv.style.left = `${logoCX - logoSize / 2}px`; floatDiv.style.top = `${logoCY - logoSize / 2}px`;
}

function initInteractivity() { if (muteToggle) { muteToggle.addEventListener('click', () => { tipVideo.muted = !tipVideo.muted; muteToggle.classList.toggle('unmuted', !tipVideo.muted); }); } }

function init(): void {
  modelsEl = document.getElementById('models-section')!; tipsSection = document.getElementById('tips-section')!; tipsHeader = document.getElementById('tips-header')!; specSection = document.getElementById('spec-section')!; heroEl = document.getElementById('hero')!; heroText = heroEl.querySelector<HTMLElement>('.hero-text')!; bubbleLarge = document.querySelector<HTMLElement>('.bubble-large')!; bubble1 = document.querySelector<HTMLElement>('.bubble-1')!; bubble2 = document.querySelector<HTMLElement>('.bubble-2')!; tipFrames = Array.from(document.querySelectorAll<HTMLElement>('.tip-frame')); promptTextEl = document.getElementById('frame-prompt-text')!; infoTextEl = document.getElementById('frame-info-text')!; tipsBadgeEl = tipsSection.querySelector('.badge-neutral') as HTMLElement; tipVideo = document.getElementById('tip-video') as HTMLVideoElement; chartCanvas = document.getElementById('tip-chart') as HTMLCanvasElement; muteToggle = document.getElementById('mute-toggle') as HTMLButtonElement; benefitsSection = document.getElementById('benefits-section')!; exploreSection = document.getElementById('explore-section')!; benefitsContainer = document.getElementById('benefits-container')!; exploreGrid = document.getElementById('explore-grid')!; floatDiv = document.getElementById('floating-logo')!; heroRing = document.getElementById('hero-ring')!; filterContainer = document.getElementById('explore-filters')!;
  applyConfig(); recalc(); initChart(); initInteractivity(); update(); document.body.classList.remove('unloaded');
  window.addEventListener('scroll', () => requestAnimationFrame(update), { passive: true });
  window.addEventListener('resize', () => { recalc(); update(); });
  window.addEventListener('popstate', () => { applyConfig(); update(); });
}
document.addEventListener('DOMContentLoaded', init);
