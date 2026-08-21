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

// IDs de anúncios por placement.
// Quando um ID estiver vazio/null, o app usa o banner Home como fallback.
export const ADMOB_BANNER_IDS = {
  HOME: 'ca-app-pub-9089334074832265/3397806258',
  CUSTOM_CARDS: 'ca-app-pub-9089334074832265/3397806258',
  SIMULADO_RESULT: 'ca-app-pub-9089334074832265/3397806258',
  SIMULADO_HISTORY: 'ca-app-pub-9089334074832265/3397806258',
};

// Prefixo usado em todas as chaves do AsyncStorage deste app.
// Cada app deve ter um prefixo único para os dados não colidirem.
export const APP_STORAGE_PREFIX = '@flashcards_ti';
