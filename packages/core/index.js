// ─────────────────────────────────────────────────────────────────────────────
//  packages/core/index.js — Ponto de entrada do pacote compartilhado
// ─────────────────────────────────────────────────────────────────────────────
export { default as Simulado }    from './screens/Simulado';
export { default as CustomCards } from './screens/CustomCards';
export { default as PremiumStore } from './screens/PremiumStore';
export { usePremium }             from './hooks/usePremium';
