// ─────────────────────────────────────────────────────────────────────────────
//  packages/core/theme/index.js
//
//  Tema padrão (TI — dark/neon verde).
//  Cada app SOBREESCREVE este arquivo via alias do Metro:
//    '@flashcards/theme'  →  apps/X/config/theme.js
//
//  Cores que mudam por app: neon, neonDim, neonBorder, cardFront, cardBack,
//    purpleLight, purpleDim, purpleBorder  (acento primário/secundário).
//  Cores fixas em todos os apps: bg, surface, surface2, border, text,
//    textDim, textMuted, gold/red e variantes.
// ─────────────────────────────────────────────────────────────────────────────

const C = {
  // ── Fundo e superfícies ─────────────────────────────────────────────────
  bg:           '#0D0D0D',
  surface:      '#1A1A1A',
  surface2:     '#222222',
  border:       '#2A2A2A',

  // ── Acento primário (muda por app) ──────────────────────────────────────
  neon:         '#00FF41',
  neonDim:      'rgba(0,255,65,0.12)',
  neonBorder:   'rgba(0,255,65,0.30)',

  // ── Acento secundário / verso do card (muda por app) ────────────────────
  purple:       '#7B2FBE',
  purpleLight:  '#B47FFF',
  purpleDim:    'rgba(123,47,190,0.15)',
  purpleBorder: 'rgba(180,127,255,0.35)',

  // ── Fundo dos cards (muda por app) ───────────────────────────────────────
  cardFront:    '#111122',
  cardBack:     '#160A25',

  // ── Fixo em todos os apps ────────────────────────────────────────────────
  red:          '#FF4444',
  redDim:       'rgba(255,68,68,0.12)',
  redBorder:    'rgba(255,68,68,0.35)',
  gold:         '#FFD700',
  goldDim:      'rgba(255,215,0,0.12)',
  goldBorder:   'rgba(255,215,0,0.35)',
  text:         '#E8E8E8',
  textDim:      '#999999',
  textMuted:    '#555555',
};

export default C;
