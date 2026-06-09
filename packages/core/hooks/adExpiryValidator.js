/**
 * Utilitário para validar expiração de ads conforme recomendação do Google AdMob
 * 
 * Regras:
 * - App Open ads: máximo 4 horas (recomendação Google)
 * - Rewarded/Interstitial ads: máximo 1 hora
 * - Banner ads: máximo 1 hora
 * 
 * Se um ad ultrapassar esse tempo, deve ser descartado e um novo deve ser carregado
 */

const AD_EXPIRY_TIMES = {
  APP_OPEN: 4 * 60 * 60 * 1000,  // 4 horas
  REWARDED: 1 * 60 * 60 * 1000,  // 1 hora
  INTERSTITIAL: 1 * 60 * 60 * 1000, // 1 hora
  BANNER: 1 * 60 * 60 * 1000,    // 1 hora
};

/**
 * Cria um objeto de validação com timestamp
 */
export function createAdValidation(type) {
  return {
    type,
    createdAt: Date.now(),
    isExpired() {
      const maxAge = AD_EXPIRY_TIMES[type] || AD_EXPIRY_TIMES.REWARDED;
      return Date.now() - this.createdAt > maxAge;
    },
    getAgeMs() {
      return Date.now() - this.createdAt;
    },
    getTimeRemainingMs() {
      const maxAge = AD_EXPIRY_TIMES[type] || AD_EXPIRY_TIMES.REWARDED;
      return Math.max(0, maxAge - (Date.now() - this.createdAt));
    },
  };
}

/**
 * Validates whether an ad object is expired
 * Usage:
 *   const validation = createAdValidation('REWARDED');
 *   ad.on('load', () => {
 *     if (validation.isExpired()) {
 *       // Reload
 *     }
 *   });
 */
export function isAdExpired(validation) {
  return validation?.isExpired?.() ?? true;
}

export function getAdAgeMs(validation) {
  return validation?.getAgeMs?.() ?? Infinity;
}

export function getAdTimeRemainingMs(validation) {
  return validation?.getTimeRemainingMs?.() ?? 0;
}

/**
 * Log útil para debug
 */
export function logAdStatus(type, validation) {
  if (!validation) {
    console.log(`[AdStatus] ${type}: sem validação`);
    return;
  }
  const ageMs = validation.getAgeMs();
  const remainingMs = validation.getTimeRemainingMs();
  const expired = validation.isExpired();
  console.log(
    `[AdStatus] ${type}: ${expired ? '❌ EXPIRADO' : '✅ válido'} (${(ageMs / 60000).toFixed(1)}m / ${(remainingMs / 60000).toFixed(1)}m restante)`
  );
}
