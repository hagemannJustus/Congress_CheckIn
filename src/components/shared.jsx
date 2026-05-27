// Shared primitives: Icon, Avatar, Pill, Button, IconButton.
import React from 'react'
import { initials } from '../data'

// ── Icons ──────────────────────────────────────────────────────────────────
// Stroke-based, 24×24 viewBox. currentColor so they inherit text color.

const ICONS = {
  arrowRight: <path d="M5 12h14M13 6l6 6-6 6" />,
  arrowLeft:  <path d="M19 12H5M11 6l-6 6 6 6" />,
  chevronRight: <path d="M9 6l6 6-6 6" />,
  chevronLeft:  <path d="M15 6l-6 6 6 6" />,
  chevronDown:  <path d="M6 9l6 6 6-6" />,
  check: <path d="M5 13l4 4L19 7" />,
  checkCircle: <g><circle cx="12" cy="12" r="10" /><path d="M8 12l3 3 5-6" /></g>,
  x: <path d="M6 6l12 12M18 6L6 18" />,
  search: <g><circle cx="11" cy="11" r="7" /><path d="M21 21l-4.3-4.3" /></g>,
  scan: (
    <g>
      <path d="M4 8V5a1 1 0 0 1 1-1h3M20 8V5a1 1 0 0 0-1-1h-3M4 16v3a1 1 0 0 0 1 1h3M20 16v3a1 1 0 0 1-1 1h-3" />
      <path d="M4 12h16" />
    </g>
  ),
  plus: <path d="M12 5v14M5 12h14" />,
  minus: <path d="M5 12h14" />,
  user: <g><circle cx="12" cy="8" r="4" /><path d="M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8" /></g>,
  users: (
    <g>
      <circle cx="9" cy="8" r="3.5" />
      <path d="M2 21c0-3.9 3.1-7 7-7s7 3.1 7 7" />
      <path d="M16 4.5a3.5 3.5 0 1 1 0 7M22 21c0-3.5-2.4-6.4-5.5-6.9" />
    </g>
  ),
  clock: <g><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></g>,
  pin: <g><path d="M12 22s7-7.2 7-12a7 7 0 1 0-14 0c0 4.8 7 12 7 12z" /><circle cx="12" cy="10" r="2.5" /></g>,
  calendar: <g><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M16 3v4M8 3v4M3 10h18" /></g>,
  building: (
    <g>
      <path d="M4 21V5a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v16" />
      <path d="M15 21V11h3a2 2 0 0 1 2 2v8" />
      <path d="M8 7h3M8 11h3M8 15h3" />
    </g>
  ),
  edit: <g><path d="M4 20h4l10-10-4-4L4 16v4z" /><path d="M14 6l4 4" /></g>,
  filter: <path d="M4 5h16l-6 8v6l-4-2v-4z" />,
  warn: <g><path d="M12 4l10 17H2L12 4z" /><path d="M12 11v4M12 18v.5" /></g>,
  shield: <g><path d="M12 3l8 3v6c0 5-3.5 8.5-8 9-4.5-.5-8-4-8-9V6l8-3z" /></g>,
  refresh: <g><path d="M3 12a9 9 0 0 1 15.5-6.3L21 8" /><path d="M21 3v5h-5" /><path d="M21 12a9 9 0 0 1-15.5 6.3L3 16" /><path d="M3 21v-5h5" /></g>,
  sparkle: <path d="M12 3l1.7 5.3L19 10l-5.3 1.7L12 17l-1.7-5.3L5 10l5.3-1.7L12 3z" />,
  list: <g><path d="M8 6h13M8 12h13M8 18h13" /><circle cx="4" cy="6" r="1" /><circle cx="4" cy="12" r="1" /><circle cx="4" cy="18" r="1" /></g>,
  grid: <g><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" /></g>,
  rails: <g><path d="M4 6h7v12H4zM13 6h7v12h-7z" /></g>,
};

function Icon({ name, size = 20, strokeWidth = 1.75, style, ...rest }) {
  const path = ICONS[name];
  if (!path) return null;
  // checkCircle and others render fills that need their own stroke=none — but
  // we keep it simple: everything is stroked, no fills, except where the path
  // already has explicit fill.
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
         stroke="currentColor" strokeWidth={strokeWidth}
         strokeLinecap="round" strokeLinejoin="round"
         style={style} {...rest}>
      {path}
    </svg>
  );
}

// ── Avatar ─────────────────────────────────────────────────────────────────
// Deterministic background per person id (consistent across screens).

const AVATAR_HUES = [12, 32, 48, 88, 152, 192, 216, 252, 286, 320];
function avatarBg(id) {
  let h = 0;
  for (let i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) % AVATAR_HUES.length;
  const hue = AVATAR_HUES[h];
  return `oklch(0.82 0.07 ${hue})`;
}
function avatarFg(id) {
  let h = 0;
  for (let i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) % AVATAR_HUES.length;
  const hue = AVATAR_HUES[h];
  return `oklch(0.32 0.10 ${hue})`;
}

function Avatar({ person, size = 40, style }) {
  const init = initials(person.name);
  return (
    <div style={{
      width: size, height: size, borderRadius: '50%',
      background: avatarBg(person.id), color: avatarFg(person.id),
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontSize: size * 0.38, fontWeight: 600, letterSpacing: '0.02em',
      flexShrink: 0, ...style,
    }}>
      {init}
    </div>
  );
}

// ── Pill / Button ──────────────────────────────────────────────────────────

function Pill({ children, tone = 'neutral', icon, style }) {
  const tones = {
    neutral:  { bg: 'var(--surface-2)',  fg: 'var(--ink-2)',       bd: 'transparent' },
    accent:   { bg: 'var(--accent-soft)',fg: 'var(--accent-ink)',  bd: 'transparent' },
    live:     { bg: 'oklch(0.95 0.04 145)', fg: 'oklch(0.42 0.13 150)', bd: 'transparent' },
    done:     { bg: 'oklch(0.96 0.03 145)', fg: 'oklch(0.45 0.11 150)', bd: 'transparent' },
    warn:     { bg: 'oklch(0.96 0.05 70)',  fg: 'oklch(0.50 0.13 60)',  bd: 'transparent' },
    danger:   { bg: 'oklch(0.96 0.03 25)',  fg: 'oklch(0.52 0.16 25)',  bd: 'transparent' },
    outline:  { bg: 'transparent', fg: 'var(--ink-2)', bd: 'var(--border)' },
  }[tone] || {};
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 6,
      padding: '4px 10px', borderRadius: 999,
      background: tones.bg, color: tones.fg,
      border: `1px solid ${tones.bd}`,
      fontSize: 12, fontWeight: 500, letterSpacing: '0.01em',
      whiteSpace: 'nowrap', ...style,
    }}>
      {icon && <Icon name={icon} size={12} strokeWidth={2.2} />}
      {children}
    </span>
  );
}

function Button({ children, variant = 'primary', icon, iconRight, size = 'md', onClick, disabled, style, ...rest }) {
  const sizes = {
    sm: { h: 32, px: 12, fs: 13, gap: 6, iconSz: 14 },
    md: { h: 44, px: 18, fs: 14, gap: 8, iconSz: 16 },
    lg: { h: 56, px: 24, fs: 15, gap: 10, iconSz: 18 },
  }[size];
  const variants = {
    primary:   { bg: 'var(--accent)', fg: '#fff', bd: 'transparent', sh: '0 1px 2px rgba(0,0,0,.08), 0 0 0 1px var(--accent)' },
    secondary: { bg: 'var(--surface)', fg: 'var(--ink-1)', bd: 'var(--border)', sh: '0 1px 2px rgba(0,0,0,.04)' },
    ghost:     { bg: 'transparent', fg: 'var(--ink-2)', bd: 'transparent', sh: 'none' },
    danger:    { bg: 'oklch(0.96 0.03 25)', fg: 'oklch(0.45 0.16 25)', bd: 'transparent', sh: 'none' },
  }[variant];
  return (
    <button onClick={disabled ? undefined : onClick} disabled={disabled} style={{
      appearance: 'none', display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
      gap: sizes.gap, height: sizes.h, padding: `0 ${sizes.px}px`,
      borderRadius: 999, border: `1px solid ${variants.bd}`,
      background: variants.bg, color: variants.fg,
      fontSize: sizes.fs, fontWeight: 500, letterSpacing: '0.005em',
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? 0.4 : 1,
      boxShadow: variants.sh, fontFamily: 'inherit',
      transition: 'transform .12s, box-shadow .12s',
      ...style,
    }} {...rest}>
      {icon && <Icon name={icon} size={sizes.iconSz} strokeWidth={2} />}
      {children}
      {iconRight && <Icon name={iconRight} size={sizes.iconSz} strokeWidth={2} />}
    </button>
  );
}

function IconButton({ name, onClick, size = 40, iconSize = 20, style, ariaLabel, active }) {
  return (
    <button onClick={onClick} aria-label={ariaLabel} style={{
      width: size, height: size, borderRadius: 12,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      background: active ? 'var(--accent-soft)' : 'transparent',
      color: active ? 'var(--accent-ink)' : 'var(--ink-2)',
      border: '1px solid ' + (active ? 'transparent' : 'transparent'),
      cursor: 'pointer', flexShrink: 0, ...style,
    }}>
      <Icon name={name} size={iconSize} />
    </button>
  );
}

// ── Brand mark ─────────────────────────────────────────────────────────────
function BrandMark({ size = 28 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
      <rect x="2" y="2" width="28" height="28" rx="8" fill="var(--accent)" />
      <path d="M9 16.5 L14 21 L23 11" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export { Icon, Avatar, Pill, Button, IconButton, BrandMark, avatarBg, avatarFg };
