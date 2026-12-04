import {
  EDUCATION,
  EXPERIENCE,
  METRICS,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
  VALUE_PILLARS,
  type PortfolioProject,
} from '../data/portfolio';

export function escapeHtml(raw: string): string {
  return raw
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function renderProjectVisualSvg(type: PortfolioProject['visualType']): string {
  switch (type) {
    case 'fintech':
      return `<svg viewBox="0 0 360 180" fill="none" xmlns="http://www.w3.org/2000/svg" class="card-svg" aria-hidden="true">
        <defs>
          <linearGradient id="fg1" x1="0" y1="0" x2="360" y2="180" gradientUnits="userSpaceOnUse">
            <stop stop-color="#0b1f44"/>
            <stop offset="1" stop-color="#040a18"/>
          </linearGradient>
          <linearGradient id="area1" x1="0" y1="40" x2="0" y2="150" gradientUnits="userSpaceOnUse">
            <stop stop-color="#3b82f6" stop-opacity="0.35"/>
            <stop offset="1" stop-color="#3b82f6" stop-opacity="0"/>
          </linearGradient>
        </defs>
        <rect width="360" height="180" rx="12" fill="url(#fg1)"/>
        <path d="M24 140 H336 M24 104 H336 M24 68 H336" stroke="#1e3a8a" stroke-opacity="0.4" stroke-dasharray="4 4"/>
        <path d="M28 128 L76 112 L118 120 L166 84 L212 92 L264 56 L332 42 L332 146 L28 146 Z" fill="url(#area1)"/>
        <path d="M28 128 L76 112 L118 120 L166 84 L212 92 L264 56 L332 42" stroke="#60a5fa" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
        <rect x="64" y="102" width="8" height="22" rx="2" fill="#3b82f6"/>
        <rect x="114" y="110" width="8" height="18" rx="2" fill="#1d4ed8"/>
        <rect x="162" y="72" width="8" height="28" rx="2" fill="#60a5fa"/>
        <rect x="208" y="84" width="8" height="22" rx="2" fill="#3b82f6"/>
        <rect x="260" y="46" width="8" height="30" rx="2" fill="#93c5fd"/>
        <circle cx="332" cy="42" r="4" fill="#93c5fd"/>
      </svg>`;
    case 'lms':
      return `<svg viewBox="0 0 360 180" fill="none" xmlns="http://www.w3.org/2000/svg" class="card-svg" aria-hidden="true">
        <rect width="360" height="180" rx="12" fill="#071329"/>
        <rect x="24" y="24" width="196" height="114" rx="10" fill="#0c1e3e" stroke="#2563eb" stroke-opacity="0.4"/>
        <circle cx="122" cy="81" r="22" fill="#2563eb" fill-opacity="0.22" stroke="#60a5fa" stroke-width="1.5"/>
        <path d="M116 71 L134 81 L116 91 Z" fill="#93c5fd"/>
        <rect x="24" y="148" width="196" height="6" rx="3" fill="#172554"/>
        <rect x="24" y="148" width="138" height="6" rx="3" fill="#3b82f6"/>
        <rect x="234" y="24" width="102" height="32" rx="8" fill="#0f2347" stroke="#3b82f6" stroke-opacity="0.35"/>
        <rect x="234" y="66" width="102" height="32" rx="8" fill="#0b1a36" stroke="#1e3a8a" stroke-opacity="0.4"/>
        <rect x="234" y="108" width="102" height="32" rx="8" fill="#0b1a36" stroke="#1e3a8a" stroke-opacity="0.4"/>
        <rect x="246" y="37" width="58" height="6" rx="3" fill="#60a5fa"/>
        <rect x="246" y="79" width="70" height="6" rx="3" fill="#3b82f6" fill-opacity="0.65"/>
        <rect x="246" y="121" width="52" height="6" rx="3" fill="#3b82f6" fill-opacity="0.5"/>
      </svg>`;
    case 'edtech':
      return `<svg viewBox="0 0 360 180" fill="none" xmlns="http://www.w3.org/2000/svg" class="card-svg" aria-hidden="true">
        <rect width="360" height="180" rx="12" fill="#061227"/>
        <rect x="24" y="24" width="84" height="132" rx="8" fill="#0b1d3d" stroke="#1e3a8a" stroke-opacity="0.5"/>
        <rect x="36" y="40" width="54" height="6" rx="3" fill="#60a5fa"/>
        <rect x="36" y="58" width="44" height="5" rx="2.5" fill="#3b82f6" fill-opacity="0.5"/>
        <rect x="36" y="74" width="58" height="5" rx="2.5" fill="#3b82f6" fill-opacity="0.35"/>
        <rect x="36" y="90" width="48" height="5" rx="2.5" fill="#3b82f6" fill-opacity="0.35"/>
        <rect x="122" y="24" width="214" height="60" rx="8" fill="#0d2147" stroke="#2563eb" stroke-opacity="0.45"/>
        <rect x="138" y="42" width="110" height="8" rx="4" fill="#93c5fd"/>
        <rect x="138" y="58" width="160" height="6" rx="3" fill="#3b82f6" fill-opacity="0.5"/>
        <rect x="122" y="96" width="100" height="60" rx="8" fill="#0b1a36" stroke="#1e3a8a" stroke-opacity="0.45"/>
        <rect x="236" y="96" width="100" height="60" rx="8" fill="#0b1a36" stroke="#1e3a8a" stroke-opacity="0.45"/>
      </svg>`;
    case 'jobs':
      return `<svg viewBox="0 0 360 180" fill="none" xmlns="http://www.w3.org/2000/svg" class="card-svg" aria-hidden="true">
        <rect width="360" height="180" rx="12" fill="#061124"/>
        <rect x="24" y="22" width="312" height="30" rx="8" fill="#0c1f40" stroke="#2563eb" stroke-opacity="0.45"/>
        <circle cx="42" cy="37" r="5" stroke="#60a5fa" stroke-width="1.5"/>
        <rect x="56" y="34" width="110" height="6" rx="3" fill="#60a5fa" fill-opacity="0.6"/>
        <rect x="24" y="64" width="148" height="92" rx="8" fill="#0b1c3b" stroke="#3b82f6" stroke-opacity="0.35"/>
        <rect x="188" y="64" width="148" height="92" rx="8" fill="#0b1c3b" stroke="#1e3a8a" stroke-opacity="0.5"/>
        <rect x="38" y="80" width="84" height="7" rx="3.5" fill="#93c5fd"/>
        <rect x="38" y="98" width="116" height="5" rx="2.5" fill="#3b82f6" fill-opacity="0.5"/>
        <rect x="38" y="130" width="54" height="12" rx="4" fill="#2563eb" fill-opacity="0.6"/>
        <rect x="202" y="80" width="92" height="7" rx="3.5" fill="#93c5fd"/>
        <rect x="202" y="98" width="112" height="5" rx="2.5" fill="#3b82f6" fill-opacity="0.5"/>
        <rect x="202" y="130" width="54" height="12" rx="4" fill="#1d4ed8" fill-opacity="0.6"/>
      </svg>`;
    case 'realestate':
      return `<svg viewBox="0 0 360 180" fill="none" xmlns="http://www.w3.org/2000/svg" class="card-svg" aria-hidden="true">
        <rect width="360" height="180" rx="12" fill="#061226"/>
        <path d="M52 146 V74 L116 42 L180 74 V146 Z" fill="#0d2248" stroke="#3b82f6" stroke-opacity="0.55" stroke-width="1.5"/>
        <path d="M180 146 V56 L244 30 L308 56 V146 Z" fill="#0a1b3b" stroke="#60a5fa" stroke-opacity="0.45" stroke-width="1.5"/>
        <rect x="80" y="92" width="18" height="22" rx="2" fill="#60a5fa" fill-opacity="0.5"/>
        <rect x="114" y="92" width="18" height="22" rx="2" fill="#3b82f6" fill-opacity="0.4"/>
        <rect x="210" y="72" width="20" height="24" rx="2" fill="#93c5fd" fill-opacity="0.55"/>
        <rect x="246" y="72" width="20" height="24" rx="2" fill="#60a5fa" fill-opacity="0.45"/>
        <rect x="210" y="108" width="20" height="24" rx="2" fill="#3b82f6" fill-opacity="0.45"/>
        <rect x="246" y="108" width="20" height="24" rx="2" fill="#2563eb" fill-opacity="0.5"/>
        <line x1="24" y1="146" x2="336" y2="146" stroke="#2563eb" stroke-opacity="0.5"/>
      </svg>`;
  }
}

/**
 * Generates a complete, self-contained single-file HTML5 portfolio
 * with black-and-blue gradient styling, 3D canvas depth background,
 * 3D hover tilt cards, scroll reveal transitions, category filtering,
 * and responsive mobile-friendly layout.
 */
export function generateStandalonePortfolioHtml(): string {
  const metricsHtml = METRICS.map(
    (m) => `
      <div class="metric-item">
        <div class="metric-value">${escapeHtml(m.value)}</div>
        <div class="metric-label">${escapeHtml(m.label)}</div>
        <div class="metric-context">${escapeHtml(m.context)}</div>
      </div>`,
  ).join('');

  const projectsHtml = PROJECTS.map(
    (p) => `
      <article class="project-card tilt-card reveal-3d" data-category="${escapeHtml(p.category)}">
        <div class="card-glare" aria-hidden="true"></div>
        <div class="project-visual">${renderProjectVisualSvg(p.visualType)}</div>
        <div class="project-body">
          <div class="project-meta">
            <span>${escapeHtml(p.category)}</span>
            <span aria-hidden="true">&middot;</span>
            <span>${escapeHtml(p.impact)}</span>
          </div>
          <h3 class="project-title">${escapeHtml(p.title)}</h3>
          <p class="project-desc">${escapeHtml(p.summary)}</p>
          <div class="project-tech">${p.tech.map(escapeHtml).join(' &middot; ')}</div>
          <div class="project-actions">
            <a class="project-link" href="${escapeHtml(p.url)}" target="_blank" rel="noopener noreferrer">
              Visit Live Site &#8599;
            </a>
          </div>
        </div>
      </article>`,
  ).join('');

  const pillarsHtml = EXPERIENCE.pillars
    .map(
      (pillar, idx) => `
      <button type="button" class="exp-tab${idx === 0 ? ' is-active' : ''}" data-pillar="${escapeHtml(pillar.id)}" aria-selected="${idx === 0 ? 'true' : 'false'}">
        ${escapeHtml(pillar.label)}
      </button>`,
    )
    .join('');

  const pillarPanelsHtml = EXPERIENCE.pillars
    .map(
      (pillar, idx) => `
      <div class="exp-panel${idx === 0 ? ' is-active' : ''}" data-panel="${escapeHtml(pillar.id)}">
        <h3 class="exp-panel-heading">${escapeHtml(pillar.headline)}</h3>
        <ul class="exp-bullets">
          ${pillar.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join('')}
        </ul>
      </div>`,
    )
    .join('');

  const skillsHtml = SKILL_GROUPS.map(
    (group) => `
      <div class="skill-card reveal-3d">
        <h3>${escapeHtml(group.category)}</h3>
        <p class="skill-summary">${escapeHtml(group.summary)}</p>
        <p class="skill-list">${group.items.map(escapeHtml).join(' &middot; ')}</p>
      </div>`,
  ).join('');

  const valuesHtml = VALUE_PILLARS.map(
    (v) => `
      <div class="value-item reveal-3d">
        <span class="value-index">${escapeHtml(v.index)}</span>
        <h3>${escapeHtml(v.title)}</h3>
        <p>${escapeHtml(v.description)}</p>
      </div>`,
  ).join('');

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(PROFILE.name)} — ${escapeHtml(PROFILE.role)} Portfolio</title>
  <meta name="description" content="${escapeHtml(PROFILE.summary)}" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600&family=Outfit:wght@500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet" />
  <style>
    :root {
      --bg-black: #03060d;
      --bg-navy: #07142e;
      --surface: rgba(10, 18, 36, 0.78);
      --border: rgba(148, 163, 184, 0.18);
      --border-hover: rgba(96, 165, 250, 0.55);
      --text: #f8fafc;
      --text-muted: #94a3b8;
      --accent: #2563eb;
      --accent-light: #60a5fa;
    }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    html { scroll-behavior: smooth; background: var(--bg-black); color: var(--text); font-family: 'Plus Jakarta Sans', system-ui, sans-serif; overflow-x: clip; }
    body {
      min-height: 100vh;
      background:
        radial-gradient(ellipse 80% 55% at 15% -5%, rgba(37, 99, 235, 0.28), transparent 60%),
        radial-gradient(ellipse 70% 50% at 88% 18%, rgba(29, 78, 216, 0.22), transparent 62%),
        radial-gradient(ellipse 75% 55% at 50% 65%, rgba(14, 52, 130, 0.22), transparent 65%),
        linear-gradient(180deg, #02040a 0%, #050c1c 35%, #07142e 70%, #030712 100%);
      background-attachment: fixed;
      line-height: 1.6;
      overflow-x: clip;
    }
    h1, h2, h3, h4 { font-family: 'Outfit', system-ui, sans-serif; text-wrap: balance; }
    a { color: inherit; text-decoration: none; }
    #bg-3d { position: fixed; inset: 0; width: 100%; height: 100%; z-index: 0; pointer-events: none; }
    .scroll-bar { position: fixed; top: 0; left: 0; height: 2px; width: 0%; background: linear-gradient(90deg, #2563eb, #60a5fa); z-index: 60; }
    .site-header {
      position: sticky; top: 0; z-index: 50;
      background: rgba(3, 6, 13, 0.82); backdrop-filter: blur(12px);
      border-bottom: 1px solid rgba(148, 163, 184, 0.14);
    }
    .header-inner {
      max-width: 1180px; margin: 0 auto; padding: 14px 24px;
      display: flex; align-items: center; justify-content: space-between; gap: 24px;
    }
    .brand { font-family: 'Outfit', sans-serif; font-weight: 600; font-size: 1.05rem; letter-spacing: -0.02em; white-space: nowrap; }
    .nav-links { display: flex; gap: 28px; font-size: 0.9rem; color: #cbd5e1; }
    .nav-links a { white-space: nowrap; transition: color 180ms ease; }
    .nav-links a:hover { color: #ffffff; }
    .btn-primary {
      display: inline-flex; align-items: center; gap: 8px;
      padding: 10px 18px; border-radius: 10px; border: 1px solid rgba(96, 165, 250, 0.4);
      background: #2563eb; color: #ffffff; font-size: 0.875rem; font-weight: 600;
      white-space: nowrap; cursor: pointer; transition: transform 180ms ease, background 180ms ease;
    }
    .btn-primary:hover { background: #1d4ed8; transform: translateY(-1px); }
    .btn-secondary {
      display: inline-flex; align-items: center; gap: 8px;
      padding: 10px 18px; border-radius: 10px; border: 1px solid var(--border);
      background: rgba(15, 23, 42, 0.65); color: #e2e8f0; font-size: 0.875rem; font-weight: 500;
      white-space: nowrap; cursor: pointer; transition: border-color 180ms ease, background 180ms ease;
    }
    .btn-secondary:hover { border-color: var(--border-hover); background: rgba(30, 58, 138, 0.3); }
    .menu-toggle { display: none; background: transparent; border: 1px solid var(--border); color: #f8fafc; padding: 8px 12px; border-radius: 8px; cursor: pointer; }
    main { position: relative; z-index: 1; }
    .container { max-width: 1180px; margin: 0 auto; padding: 0 24px; }
    .hero { padding: 84px 0 56px; }
    .hero-grid { display: grid; grid-template-columns: 1.15fr 0.85fr; gap: 48px; align-items: stretch; }
    .kicker { font-size: 0.85rem; color: var(--accent-light); margin-bottom: 16px; letter-spacing: 0.01em; }
    .hero h1 { font-size: clamp(2.3rem, 4.4vw, 3.7rem); line-height: 1.08; letter-spacing: -0.03em; margin-bottom: 20px; }
    .hero-summary { color: #cbd5e1; font-size: 1.02rem; max-width: 58ch; margin-bottom: 28px; }
    .hero-actions { display: flex; flex-wrap: wrap; gap: 14px; }
    .hero-stage {
      perspective: 1100px; display: flex; align-items: stretch;
    }
    .stage-card {
      position: relative; width: 100%; border-radius: 20px; padding: 28px;
      background: linear-gradient(155deg, rgba(15, 31, 68, 0.85), rgba(5, 11, 24, 0.92));
      border: 1px solid rgba(96, 165, 250, 0.25);
      transform-style: preserve-3d; transition: transform 220ms cubic-bezier(0.16, 1, 0.3, 1);
      display: flex; flex-direction: column; justify-content: space-between; overflow: hidden;
    }
    .stage-layer { transform: translateZ(28px); }
    .stage-title { font-size: 1.2rem; font-weight: 600; margin-bottom: 8px; }
    .stage-meta { font-family: 'JetBrains Mono', monospace; font-size: 0.8rem; color: #93c5fd; margin-bottom: 18px; }
    .stage-rows { display: grid; gap: 12px; }
    .stage-row { padding: 12px 14px; border-radius: 12px; background: rgba(3, 8, 20, 0.65); border: 1px solid rgba(148, 163, 184, 0.14); }
    .stage-row strong { display: block; font-size: 0.92rem; color: #f8fafc; }
    .stage-row span { font-size: 0.8rem; color: #94a3b8; }
    .metrics-strip {
      margin-top: 48px; display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px;
      border-top: 1px solid var(--border); border-bottom: 1px solid var(--border); padding: 28px 0;
    }
    .metric-value { font-family: 'JetBrains Mono', monospace; font-size: 1.85rem; font-weight: 600; color: #ffffff; font-variant-numeric: tabular-nums; }
    .metric-label { font-size: 0.92rem; font-weight: 600; color: #93c5fd; margin-top: 4px; }
    .metric-context { font-size: 0.8rem; color: var(--text-muted); margin-top: 4px; }
    section.block { padding: 72px 0; scroll-margin-top: 84px; }
    .section-head { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-end; gap: 20px; margin-bottom: 36px; }
    .section-head h2 { font-size: clamp(1.75rem, 3vw, 2.4rem); letter-spacing: -0.02em; }
    .section-sub { color: var(--text-muted); max-width: 58ch; margin-top: 8px; font-size: 0.96rem; }
    .filter-bar { display: inline-flex; gap: 6px; padding: 4px; border-radius: 12px; background: rgba(10, 18, 36, 0.85); border: 1px solid var(--border); }
    .filter-btn {
      padding: 8px 14px; border-radius: 8px; border: 0; background: transparent;
      color: #cbd5e1; font-size: 0.85rem; font-weight: 500; cursor: pointer; transition: background 180ms ease, color 180ms ease;
    }
    .filter-btn.is-active { background: #2563eb; color: #ffffff; }
    .projects-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; perspective: 1200px; }
    .project-card {
      position: relative; border-radius: 18px; background: var(--surface); border: 1px solid var(--border);
      overflow: hidden; transform-style: preserve-3d; display: flex; flex-direction: column;
      transition: transform 220ms cubic-bezier(0.16, 1, 0.3, 1), border-color 220ms ease, box-shadow 220ms ease;
    }
    .project-card:hover {
      border-color: var(--border-hover);
      box-shadow: 0 26px 56px -18px rgba(2, 6, 23, 0.92), 0 0 38px -10px rgba(37, 99, 235, 0.42);
    }
    .project-card.is-hidden { display: none; }
    .card-glare { position: absolute; inset: 0; pointer-events: none; opacity: 0; transition: opacity 220ms ease; }
    .project-card:hover .card-glare { opacity: 1; }
    .project-visual { padding: 16px 16px 0; transform: translateZ(22px); }
    .card-svg { width: 100%; height: auto; display: block; border-radius: 10px; }
    .project-body { padding: 20px; display: flex; flex-direction: column; flex: 1; gap: 10px; transform: translateZ(26px); }
    .project-meta { display: flex; flex-wrap: wrap; gap: 8px; font-size: 0.78rem; color: var(--accent-light); }
    .project-title { font-size: 1.2rem; font-weight: 600; color: #ffffff; }
    .project-desc { font-size: 0.9rem; color: #cbd5e1; flex: 1; }
    .project-tech { font-family: 'JetBrains Mono', monospace; font-size: 0.76rem; color: var(--text-muted); padding-top: 8px; border-top: 1px solid rgba(148, 163, 184, 0.12); }
    .project-actions { padding-top: 6px; }
    .project-link { font-size: 0.875rem; font-weight: 600; color: #60a5fa; transition: color 180ms ease; }
    .project-link:hover { color: #93c5fd; }
    .exp-shell { border-radius: 20px; background: var(--surface); border: 1px solid var(--border); padding: 32px; }
    .exp-meta { font-size: 0.9rem; color: #93c5fd; margin-top: 4px; }
    .exp-tabs { display: flex; flex-wrap: wrap; gap: 8px; margin: 24px 0; }
    .exp-tab {
      padding: 9px 15px; border-radius: 10px; border: 1px solid var(--border);
      background: rgba(5, 11, 24, 0.7); color: #cbd5e1; font-size: 0.85rem; font-weight: 500; cursor: pointer;
    }
    .exp-tab.is-active { background: #2563eb; border-color: #3b82f6; color: #ffffff; }
    .exp-panel { display: none; }
    .exp-panel.is-active { display: block; }
    .exp-panel-heading { font-size: 1.15rem; margin-bottom: 14px; color: #ffffff; }
    .exp-bullets { padding-left: 20px; display: grid; gap: 10px; color: #cbd5e1; font-size: 0.94rem; }
    .skills-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; }
    .skill-card { padding: 24px; border-radius: 16px; background: var(--surface); border: 1px solid var(--border); }
    .skill-card h3 { font-size: 1.08rem; margin-bottom: 8px; }
    .skill-summary { font-size: 0.85rem; color: var(--text-muted); margin-bottom: 14px; }
    .skill-list { font-family: 'JetBrains Mono', monospace; font-size: 0.82rem; color: #e2e8f0; line-height: 1.75; }
    .values-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 24px; margin-top: 32px; }
    .value-item { padding: 24px; border-radius: 16px; background: rgba(7, 16, 35, 0.65); border: 1px solid var(--border); }
    .value-index { font-family: 'JetBrains Mono', monospace; font-size: 0.8rem; color: var(--accent-light); }
    .value-item h3 { font-size: 1.08rem; margin: 6px 0 8px; }
    .value-item p { font-size: 0.9rem; color: #cbd5e1; }
    .contact-card {
      padding: 40px; border-radius: 22px;
      background: linear-gradient(135deg, rgba(16, 36, 78, 0.82), rgba(5, 11, 24, 0.92));
      border: 1px solid rgba(96, 165, 250, 0.28);
      display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 28px;
    }
    .contact-links { display: flex; flex-wrap: wrap; gap: 12px; }
    footer { border-top: 1px solid var(--border); padding: 28px 0; color: var(--text-muted); font-size: 0.85rem; }
    .footer-inner { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 16px; }
    .reveal-3d { opacity: 0; transform: perspective(1000px) translateY(28px) rotateX(6deg); transition: opacity 600ms ease, transform 700ms cubic-bezier(0.16, 1, 0.3, 1); }
    .reveal-3d.is-visible { opacity: 1; transform: perspective(1000px) translateY(0) rotateX(0deg); }
    @media (max-width: 1024px) {
      .hero-grid { grid-template-columns: 1fr; }
      .projects-grid { grid-template-columns: repeat(2, 1fr); }
      .skills-grid { grid-template-columns: repeat(2, 1fr); }
      .metrics-strip { grid-template-columns: repeat(2, 1fr); }
    }
    @media (max-width: 680px) {
      .nav-links { display: none; position: absolute; top: 100%; left: 0; right: 0; flex-direction: column; padding: 16px 24px 24px; background: rgba(3, 6, 13, 0.96); border-bottom: 1px solid var(--border); gap: 14px; }
      .nav-links.open { display: flex; }
      .menu-toggle { display: inline-flex; }
      .projects-grid, .skills-grid, .values-grid, .metrics-strip { grid-template-columns: 1fr; }
      .hero { padding: 48px 0 36px; }
      .exp-shell, .contact-card { padding: 24px; }
    }
    @media (prefers-reduced-motion: reduce) {
      html { scroll-behavior: auto; }
      .reveal-3d { opacity: 1; transform: none; transition: none; }
    }
  </style>
</head>
<body>
  <canvas id="bg-3d" aria-hidden="true"></canvas>
  <div class="scroll-bar" id="scroll-bar" aria-hidden="true"></div>

  <header class="site-header">
    <div class="header-inner">
      <a href="#top" class="brand">${escapeHtml(PROFILE.name)}</a>
      <nav class="nav-links" id="nav-links" aria-label="Primary navigation">
        <a href="#projects">Projects</a>
        <a href="#experience">Experience</a>
        <a href="#skills">Skills</a>
        <a href="#contact">Contact</a>
      </nav>
      <div style="display:flex;align-items:center;gap:10px;">
        <a href="mailto:${escapeHtml(PROFILE.email)}" class="btn-primary">Get in Touch</a>
        <button type="button" class="menu-toggle" id="menu-toggle" aria-label="Toggle navigation" aria-expanded="false">Menu</button>
      </div>
    </div>
  </header>

  <main id="top">
    <section class="hero">
      <div class="container">
        <div class="hero-grid">
          <div>
            <p class="kicker">${escapeHtml(PROFILE.role)} &middot; ${escapeHtml(PROFILE.location)}</p>
            <h1>${escapeHtml(PROFILE.headline)}</h1>
            <p class="hero-summary">${escapeHtml(PROFILE.summary)}</p>
            <div class="hero-actions">
              <a href="#projects" class="btn-primary">Explore Projects</a>
              <a href="${escapeHtml(PROFILE.githubUrl)}" target="_blank" rel="noopener noreferrer" class="btn-secondary">GitHub Profile &#8599;</a>
            </div>
          </div>
          <div class="hero-stage">
            <div class="stage-card tilt-card">
              <div class="card-glare" aria-hidden="true"></div>
              <div class="stage-layer">
                <div class="stage-meta">${PROFILE.coreStack.map(escapeHtml).join(' &middot; ')}</div>
                <div class="stage-title">Production Architecture Highlights</div>
              </div>
              <div class="stage-rows stage-layer">
                <div class="stage-row">
                  <strong>StockEdge Web Analytics</strong>
                  <span>NSE/BSE Screeners, FII/DII Tracking, AI Chart Patterns</span>
                </div>
                <div class="stage-row">
                  <strong>Elearnmarkets LMS Frontend</strong>
                  <span>3M+ Learners, 150+ Courses, 7 Regional Languages</span>
                </div>
                <div class="stage-row">
                  <strong>70% Runtime &amp; LCP Optimization</strong>
                  <span>SSR/SSG, Code Splitting, Memoization, Bundle Hygiene</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="metrics-strip">${metricsHtml}</div>
      </div>
    </section>

    <section id="projects" class="block">
      <div class="container">
        <div class="section-head">
          <div>
            <h2>Selected Projects</h2>
            <p class="section-sub">Interactive production platforms and responsive web applications across fintech, EdTech, and search discovery.</p>
          </div>
          <div class="filter-bar" role="group" aria-label="Filter projects by category">
            <button type="button" class="filter-btn is-active" data-filter="All">All (${PROJECTS.length})</button>
            <button type="button" class="filter-btn" data-filter="Fintech">Fintech</button>
            <button type="button" class="filter-btn" data-filter="EdTech">EdTech</button>
            <button type="button" class="filter-btn" data-filter="Web App">Web App</button>
          </div>
        </div>
        <div class="projects-grid">${projectsHtml}</div>
      </div>
    </section>

    <section id="experience" class="block">
      <div class="container">
        <div class="section-head">
          <div>
            <h2>Professional Experience</h2>
            <p class="section-sub">${escapeHtml(EXPERIENCE.overview)}</p>
          </div>
        </div>
        <div class="exp-shell reveal-3d">
          <h3>${escapeHtml(EXPERIENCE.role)}</h3>
          <div class="exp-meta">${escapeHtml(EXPERIENCE.company)} &middot; ${escapeHtml(EXPERIENCE.period)}</div>
          <div class="exp-tabs" role="tablist">${pillarsHtml}</div>
          ${pillarPanelsHtml}
        </div>
      </div>
    </section>

    <section id="skills" class="block">
      <div class="container">
        <div class="section-head">
          <div>
            <h2>Technical Skills &amp; Principles</h2>
            <p class="section-sub">${escapeHtml(EDUCATION.degree)} &middot; ${escapeHtml(EDUCATION.institution)} (${escapeHtml(EDUCATION.period)})</p>
          </div>
        </div>
        <div class="skills-grid">${skillsHtml}</div>
        <div class="values-grid">${valuesHtml}</div>
      </div>
    </section>

    <section id="contact" class="block">
      <div class="container">
        <div class="contact-card reveal-3d">
          <div>
            <h2>Let&rsquo;s build something fast and reliable.</h2>
            <p class="section-sub">Open to senior frontend engineering roles and architectural consulting across fintech, EdTech, and modern React/Next.js products.</p>
          </div>
          <div class="contact-links">
            <a href="mailto:${escapeHtml(PROFILE.email)}" class="btn-primary">${escapeHtml(PROFILE.email)}</a>
            <a href="${escapeHtml(PROFILE.phoneHref)}" class="btn-secondary">${escapeHtml(PROFILE.phone)}</a>
            <a href="${escapeHtml(PROFILE.githubUrl)}" target="_blank" rel="noopener noreferrer" class="btn-secondary">GitHub &#8599;</a>
          </div>
        </div>
      </div>
    </section>
  </main>

  <footer>
    <div class="container footer-inner">
      <span>&copy; ${new Date().getFullYear()} ${escapeHtml(PROFILE.name)} &middot; ${escapeHtml(PROFILE.location)}</span>
      <span>${escapeHtml(PROFILE.role)}</span>
    </div>
  </footer>

  <script>
    (function () {
      var prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      // Mobile menu toggle
      var menuToggle = document.getElementById('menu-toggle');
      var navLinks = document.getElementById('nav-links');
      if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', function () {
          var isOpen = navLinks.classList.toggle('open');
          menuToggle.setAttribute('aria-expanded', String(isOpen));
        });
        navLinks.querySelectorAll('a').forEach(function (link) {
          link.addEventListener('click', function () {
            navLinks.classList.remove('open');
            menuToggle.setAttribute('aria-expanded', 'false');
          });
        });
      }

      // Scroll progress indicator
      var scrollBar = document.getElementById('scroll-bar');
      var scrollProgress = 0;
      function updateScroll() {
        var max = document.documentElement.scrollHeight - window.innerHeight;
        scrollProgress = max > 0 ? Math.min(Math.max(window.scrollY / max, 0), 1) : 0;
        if (scrollBar) scrollBar.style.width = (scrollProgress * 100).toFixed(2) + '%';
      }
      window.addEventListener('scroll', updateScroll, { passive: true });
      updateScroll();

      // 3D scroll reveal
      var revealEls = document.querySelectorAll('.reveal-3d');
      if (!prefersReduced && 'IntersectionObserver' in window) {
        var io = new IntersectionObserver(function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              io.unobserve(entry.target);
            }
          });
        }, { threshold: 0.12 });
        revealEls.forEach(function (el) { io.observe(el); });
      } else {
        revealEls.forEach(function (el) { el.classList.add('is-visible'); });
      }

      // 3D tilt hover effect on cards
      if (!prefersReduced) {
        document.querySelectorAll('.tilt-card').forEach(function (card) {
          var glare = card.querySelector('.card-glare');
          card.addEventListener('pointermove', function (e) {
            var rect = card.getBoundingClientRect();
            var rx = (e.clientX - rect.left) / rect.width;
            var ry = (e.clientY - rect.top) / rect.height;
            var rotY = ((rx - 0.5) * 18).toFixed(2);
            var rotX = ((0.5 - ry) * 18).toFixed(2);
            card.style.transform = 'perspective(1100px) rotateX(' + rotX + 'deg) rotateY(' + rotY + 'deg) scale3d(1.02, 1.02, 1.02)';
            if (glare) {
              glare.style.background = 'radial-gradient(circle at ' + (rx * 100).toFixed(1) + '% ' + (ry * 100).toFixed(1) + '%, rgba(96,165,250,0.22), transparent 55%)';
            }
          });
          card.addEventListener('pointerleave', function () {
            card.style.transform = 'perspective(1100px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
          });
        });
      }

      // Project category filter
      var filterBtns = document.querySelectorAll('.filter-btn');
      var cards = document.querySelectorAll('.project-card');
      filterBtns.forEach(function (btn) {
        btn.addEventListener('click', function () {
          var cat = btn.getAttribute('data-filter');
          filterBtns.forEach(function (b) { b.classList.toggle('is-active', b === btn); });
          cards.forEach(function (card) {
            var match = cat === 'All' || card.getAttribute('data-category') === cat;
            card.classList.toggle('is-hidden', !match);
          });
        });
      });

      // Experience pillar tabs
      var expTabs = document.querySelectorAll('.exp-tab');
      var expPanels = document.querySelectorAll('.exp-panel');
      expTabs.forEach(function (tab) {
        tab.addEventListener('click', function () {
          var target = tab.getAttribute('data-pillar');
          expTabs.forEach(function (t) {
            var active = t === tab;
            t.classList.toggle('is-active', active);
            t.setAttribute('aria-selected', String(active));
          });
          expPanels.forEach(function (panel) {
            panel.classList.toggle('is-active', panel.getAttribute('data-panel') === target);
          });
        });
      });

      // 3D depth grid canvas background
      var canvas = document.getElementById('bg-3d');
      if (canvas && canvas.getContext) {
        var ctx = canvas.getContext('2d');
        var w = 0, h = 0, mx = 0, my = 0;
        function resize() {
          var dpr = Math.min(window.devicePixelRatio || 1, 1.5);
          w = window.innerWidth;
          h = window.innerHeight;
          canvas.width = Math.floor(w * dpr);
          canvas.height = Math.floor(h * dpr);
          ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        }
        window.addEventListener('resize', resize);
        window.addEventListener('pointermove', function (e) {
          mx = (e.clientX / Math.max(w, 1) - 0.5) * 2;
          my = (e.clientY / Math.max(h, 1) - 0.5) * 2;
        }, { passive: true });
        resize();

        var nodes = [];
        for (var i = 0; i < 42; i++) {
          nodes.push({
            x: (Math.sin(i * 12.9898) * 43758.5453 % 1) * 1200 - 600,
            y: (Math.sin(i * 78.233) * 43758.5453 % 1) * 700 - 350,
            z: (i / 42) * 900 + 120
          });
        }

        function draw(time) {
          ctx.clearRect(0, 0, w, h);
          var cx = w * 0.5 + mx * 28;
          var cy = h * 0.45 + my * 18;
          var fov = 520;
          var zShift = scrollProgress * 320 + (prefersReduced ? 0 : time * 0.015);

          ctx.strokeStyle = 'rgba(59, 130, 246, 0.12)';
          ctx.lineWidth = 1;
          for (var gx = -5; gx <= 5; gx++) {
            var x3d = gx * 140;
            var p1 = fov / (fov + 120);
            var p2 = fov / (fov + 980);
            ctx.beginPath();
            ctx.moveTo(cx + x3d * p1, cy + 220 * p1);
            ctx.lineTo(cx + x3d * p2, cy + 220 * p2);
            ctx.stroke();
          }

          nodes.forEach(function (n) {
            var z = ((n.z - zShift) % 900 + 900) % 900 + 100;
            var scale = fov / (fov + z);
            var sx = cx + n.x * scale;
            var sy = cy + n.y * scale;
            var alpha = Math.max(0.08, 0.55 * (1 - z / 1000));
            ctx.fillStyle = 'rgba(96, 165, 250, ' + alpha.toFixed(3) + ')';
            ctx.beginPath();
            ctx.arc(sx, sy, Math.max(1.2, 3.2 * scale), 0, Math.PI * 2);
            ctx.fill();
          });

          if (!prefersReduced) requestAnimationFrame(draw);
        }
        draw(0);
      }
    })();
  </script>
</body>
</html>`;
}
