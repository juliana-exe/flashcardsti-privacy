/**
 * Utilitário para rastrear e reforçar frequency capping de anúncios
 * Mantém histórico local de quando cada ad foi exibido para garantir limites
 */

import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_PREFIX = '@flashcards_ti:ad_frequency';

export class AdFrequencyTracker {
  constructor(adType) {
    this.adType = adType;
    this.storageKey = `${STORAGE_PREFIX}:${adType}`;
    this.dailyResetKey = `${STORAGE_PREFIX}:${adType}:reset_date`;
  }

  /**
   * Obtém histórico de exibições do ad hoje
   */
  async getTodayCount() {
    try {
      const lastResetDate = await AsyncStorage.getItem(this.dailyResetKey);
      const today = this.getDateKey();

      // Se não existe ou é de outro dia, resetar
      if (lastResetDate !== today) {
        await AsyncStorage.setItem(this.dailyResetKey, today);
        await AsyncStorage.setItem(this.storageKey, '0');
        return 0;
      }

      const raw = await AsyncStorage.getItem(this.storageKey);
      return parseInt(raw || '0', 10);
    } catch (error) {
      console.warn(`[AdFrequencyTracker] Erro ao obter count para ${this.adType}:`, error);
      return 0;
    }
  }

  /**
   * Incrementa o contador de exibições hoje
   */
  async incrementToday() {
    try {
      const today = this.getDateKey();
      await AsyncStorage.setItem(this.dailyResetKey, today);

      const current = await this.getTodayCount();
      await AsyncStorage.setItem(this.storageKey, String(current + 1));
    } catch (error) {
      console.warn(`[AdFrequencyTracker] Erro ao incrementar count para ${this.adType}:`, error);
    }
  }

  /**
   * Verifica se pode exibir baseado no limite
   */
  async canShow(maxPerDay) {
    const count = await this.getTodayCount();
    return count < maxPerDay;
  }

  /**
   * Retorna um objeto com informações de uso
   */
  async getStatus(maxPerDay) {
    const count = await this.getTodayCount();
    return {
      shown: count,
      limit: maxPerDay,
      canShow: count < maxPerDay,
      remaining: Math.max(0, maxPerDay - count),
    };
  }

  /**
   * Chave de data para agrupamento por dia (YYYY-MM-DD)
   */
  getDateKey() {
    const now = new Date();
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
  }

  /**
   * Limpa o histórico (útil para testes)
   */
  async reset() {
    try {
      await AsyncStorage.removeItem(this.storageKey);
      await AsyncStorage.removeItem(this.dailyResetKey);
    } catch (error) {
      console.warn(`[AdFrequencyTracker] Erro ao resetar ${this.adType}:`, error);
    }
  }
}

/**
 * Cria trackers pré-configurados para cada tipo de ad
 */
export const adTrackers = {
  INTERSTITIAL: new AdFrequencyTracker('INTERSTITIAL'),
  APP_OPEN: new AdFrequencyTracker('APP_OPEN'),
  REWARDED: new AdFrequencyTracker('REWARDED'),
  BANNER: new AdFrequencyTracker('BANNER'),
};

/**
 * Hook para usar frequency tracking
 */
export function useAdFrequencyTracker(adType, maxPerDay) {
  const tracker = adTrackers[adType] || new AdFrequencyTracker(adType);

  return {
    tracker,
    async canShow() {
      return tracker.canShow(maxPerDay);
    },
    async recordShow() {
      return tracker.incrementToday();
    },
    async getStatus() {
      return tracker.getStatus(maxPerDay);
    },
  };
}
