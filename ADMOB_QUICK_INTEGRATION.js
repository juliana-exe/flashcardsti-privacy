/**
 * QUICK INTEGRATION GUIDE - Adicionar ao main.js
 * 
 * Esta é uma referência rápida de como integrar as novas otimizações AdMob
 * Copie/adapte os snippets conforme necessário
 */

// ════════════════════════════════════════════════════════════════════════════
// 1. ADICIONAR IMPORTS NO TOPO DO main.js
// ════════════════════════════════════════════════════════════════════════════

import { useAdFrequencyTracker } from '@flashcards/core/hooks/adFrequencyTracker';
import { createAdValidation, logAdStatus } from '@flashcards/core/hooks/adExpiryValidator';
import { BannerAd, BANNER_SIZES } from '@flashcards/core/hooks/useBannerAd';

// ════════════════════════════════════════════════════════════════════════════
// 2. USAR FREQUENCY CONFIG (substituir valores hardcoded)
// ════════════════════════════════════════════════════════════════════════════

// ANTES (hardcoded):
// const INTERSTITIAL_MIN_INTERVAL_MS = 300000; // 5 min
// const APP_OPEN_MIN_INTERVAL_MS = 600000; // 10 min

// DEPOIS (do Firebase Remote Config):
export default function FlashcardsApp() {
  const { frequencyConfig, frequencyConfigLoaded } = useAdMob();
  
  // Aguardar config carregar antes de usar
  useEffect(() => {
    if (!frequencyConfigLoaded) {
      console.log('[AdOptimization] Aguardando frequency config...');
      return;
    }
    console.log('[AdOptimization] Frequency config carregado:', frequencyConfig);
  }, [frequencyConfigLoaded, frequencyConfig]);

  // Usar no lugar dos valores hardcoded:
  const interstitialMinInterval = frequencyConfig?.interstitial_min_interval_ms || 300000;
  const appOpenMinInterval = frequencyConfig?.app_open_min_interval_ms || 600000;
  // ... resto do código
}

// ════════════════════════════════════════════════════════════════════════════
// 3. ADICIONAR FREQUENCY TRACKING PARA INTERSTITIAL
// ════════════════════════════════════════════════════════════════════════════

// No componente/função where you manage interstitials
const interstitialTracker = useAdFrequencyTracker(
  'INTERSTITIAL', 
  frequencyConfig?.max_interstitials_per_day || 5
);

// Ao concluir deck (substitute a lógica existente):
useEffect(() => {
  if (!isFinished || !shouldShowAds) {
    interstitialShownForCompletionRef.current = false;
    return;
  }

  if (interstitialShownForCompletionRef.current) return;

  const now = Date.now();
  if (now - lastInterstitialAtRef.current < interstitialMinInterval) return;

  const interstitial = interstitialRef.current;
  if (!interstitial || !interstitialReadyRef.current) return;

  // ← NEW: Verificar frequency antes de exibir
  interstitialTracker.canShow().then(async (canShow) => {
    if (!canShow) {
      console.log('[AdFrequency] Limite de interstitials atingido hoje');
      return;
    }

    try {
      interstitial.show();
      interstitialShownForCompletionRef.current = true;
      lastInterstitialAtRef.current = now;
      
      // ← NEW: Registrar exibição no tracker
      await interstitialTracker.recordShow();
      
      // ← NEW: Log de debug
      const status = await interstitialTracker.getStatus();
      console.log('[AdFrequency] Interstitial:', status); // { shown: 1, limit: 5, canShow: true, remaining: 4 }
    } catch (error) {
      console.error('[AdMob] Interstitial show error:', error);
    }
  }).catch(console.error);
}, [isFinished, shouldShowAds, frequencyConfig, interstitialMinInterval]);

// ════════════════════════════════════════════════════════════════════════════
// 4. ADICIONAR VALIDAÇÃO DE EXPIRAÇÃO DE ADS (no useEffect de rewarded)
// ════════════════════════════════════════════════════════════════════════════

useEffect(() => {
  // ... setup existente ...
  
  // ← NEW: Criar validador de expiração
  const rewardedValidation = createAdValidation('REWARDED');

  const ad = SafeRewardedAd.createForAdRequest(unitId, {
    requestNonPersonalizedAdsOnly,
  });
  rewardedRef.current = ad;
  rewardedReadyRef.current = false;

  const unsubLoaded = ad.addAdEventListener(SafeRewardedAdEventType.LOADED, () => {
    rewardedReadyRef.current = true;
    
    // ← NEW: Log de validação
    logAdStatus('REWARDED', rewardedValidation);
    
    // ← NEW: Se expirou, recarregar
    if (rewardedValidation.isExpired()) {
      console.log('[AdExpiry] Rewarded ad expirou, recarregando');
      ad.load();
      return;
    }
  });

  // ... resto dos listeners ...
}, [shouldShowAds, rewardedAdId, requestNonPersonalizedAdsOnly]);

// ════════════════════════════════════════════════════════════════════════════
// 5. ADICIONAR BANNERS EM LOCAIS ESTRATÉGICOS
// ════════════════════════════════════════════════════════════════════════════

// Exemplo: Adicionar banner no topo da home screen (após barra de status)
export function HomeScreenWithBanner() {
  const shouldShowAds = consentResolved && canRequestAds && !premium.hasAnyPremium;

  return (
    <View style={{ flex: 1 }}>
      <StatusBar barStyle="light-content" />
      
      {/* ← NEW: Banner no topo */}
      {shouldShowAds && (
        <BannerAd 
          size={BANNER_SIZES.ADAPTIVE}
          refreshRate={60000}
          onError={(e) => console.log('[AdMob] Banner error:', e)}
          onLoaded={() => console.log('[AdMob] Banner loaded')}
          style={{ borderBottomWidth: 1, borderBottomColor: '#222' }}
        />
      )}
      
      {/* Resto do conteúdo */}
      <ScrollView style={{ flex: 1 }}>
        {/* ... cards, etc */}
      </ScrollView>
    </View>
  );
}

// Exemplo 2: Banner após conclusão de deck
export function DeckResultScreen() {
  return (
    <View style={{ flex: 1 }}>
      {/* Resultado */}
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <Text>Parabéns! Você completou o deck</Text>
      </View>
      
      {/* ← NEW: Banner na base */}
      {shouldShowAds && (
        <BannerAd 
          size={BANNER_SIZES.INLINE}
          style={{ borderTopWidth: 1, borderTopColor: '#222' }}
        />
      )}
    </View>
  );
}

// ════════════════════════════════════════════════════════════════════════════
// 6. CHECKLIST DE INTEGRAÇÃO
// ════════════════════════════════════════════════════════════════════════════

/**
 * ☐ Adicionar imports (BannerAd, trackers, validators)
 * ☐ Usar frequencyConfig em vez de valores hardcoded
 * ☐ Implementar interstitialTracker para frequency capping
 * ☐ Implementar rewardedTracker (se necessário)
 * ☐ Adicionar validação de expiração nos listeners
 * ☐ Adicionar 2-3 banners em telas estratégicas
 * ☐ Testar em dev (anúncios de teste)
 * ☐ Build e upload para Play Store
 * ☐ Testar em dispositivo real com app publicada
 * ☐ Monitorar métricas no AdMob por 7 dias
 * ☐ A/B test: ajustar frequencyConfig no Firebase conforme resultados
 */

// ════════════════════════════════════════════════════════════════════════════
// 7. FIREBASE REMOTE CONFIG - Valores A/B para testar
// ════════════════════════════════════════════════════════════════════════════

/**
 * Após ativar Firebase Remote Config, criar Experiments no Firebase Console:
 * 
 * Variant A (Conservador):
 *   max_interstitials_per_day: 3
 *   interstitial_min_interval_ms: 600000 (10 min)
 *   banner_refresh_rate_ms: 120000 (2 min)
 * 
 * Variant B (Balanceado):
 *   max_interstitials_per_day: 5
 *   interstitial_min_interval_ms: 300000 (5 min)
 *   banner_refresh_rate_ms: 60000 (1 min)
 * 
 * Variant C (Agressivo):
 *   max_interstitials_per_day: 7
 *   interstitial_min_interval_ms: 180000 (3 min)
 *   banner_refresh_rate_ms: 30000 (30s)
 * 
 * Executar por 1-2 semanas, comparar eCPM e User Satisfaction
 * Manter Variant com maior Revenue / (eCPM × User Retention)
 */
