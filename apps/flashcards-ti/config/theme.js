// ─────────────────────────────────────────────────────────────────────────────
//  apps/flashcards-ti/config/theme.js
//  Tema: dark com acento NEON VERDE (TI / Tecnologia da Informação)
//
//  Para criar um novo tema, copie este arquivo para apps/X/config/theme.js
//  e altere apenas as cores abaixo.
// ─────────────────────────────────────────────────────────────────────────────

const C = {
  // ── Fundo e superfícies (mesmo em todos os apps) ─────────────────────────
  bg:           '#0D0D0D',
  surface:      '#1A1A1A',
  surface2:     '#222222',
  border:       '#2A2A2A',

  // ── Acento primário ──────────────────────────────────────────────────────
  neon:         '#00FF41',               // verde neon
  neonDim:      'rgba(0,255,65,0.12)',
  neonBorder:   'rgba(0,255,65,0.30)',

  // ── Acento secundário (verso do card) ────────────────────────────────────
  purple:       '#7B2FBE',
  purpleLight:  '#B47FFF',
  purpleDim:    'rgba(123,47,190,0.15)',
  purpleBorder: 'rgba(180,127,255,0.35)',

  // ── Fundo dos cards ───────────────────────────────────────────────────────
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
