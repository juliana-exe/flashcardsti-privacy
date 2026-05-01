// ─────────────────────────────────────────────────────────────────────────────
//  apps/flashcards-ti/config/app.js
//  Config específica do app TI: SKUs do Google Play e prefixo do AsyncStorage.
//
//  ⚠️  Os SKUs precisam ser cadastrados no Google Play Console como
//      "Produtos únicos" antes do build de produção.
// ─────────────────────────────────────────────────────────────────────────────

export const SKU_CUSTOM_CARDS  = 'premium_custom_cards';
export const SKU_SIMULADO      = 'premium_simulado';
export const SKU_NO_ADS        = 'premium_no_ads';

// Prefixo usado em todas as chaves do AsyncStorage deste app.
// Cada app deve ter um prefixo único para os dados não colidirem.
export const APP_STORAGE_PREFIX = '@flashcards_ti';
