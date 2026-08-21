import { useEffect, useState } from 'react';
import { useAdFrequencyConfig } from './useAdFrequencyConfig';

let SafeMobileAds = null;
let SafeAdsConsent = null;
let SafeAdsConsentStatus = null;
try {
  const mod = require('react-native-google-mobile-ads');
  SafeMobileAds = mod?.default ?? mod?.MobileAds ?? null;
  SafeAdsConsent = mod?.AdsConsent ?? null;
  SafeAdsConsentStatus = mod?.AdsConsentStatus ?? null;
} catch (_) {
  SafeMobileAds = null;
  SafeAdsConsent = null;
  SafeAdsConsentStatus = null;
}

// Configuração base do Google Mobile Ads
// Em produção, __DEV__ é false, então o app usará IDs reais em vez de test IDs.
const UMP_DEBUG = __DEV__;

// Test IDs (Google-provided) — usados apenas em desenvolvimento
const TEST_ADS = {
  APP_ID: 'ca-app-pub-3940256099942544~3347511713',
  BANNER_ID: 'ca-app-pub-3940256099942544/6300978111',
  INTERSTITIAL_ID: 'ca-app-pub-3940256099942544/1033173712',
  APP_OPEN_ID: 'ca-app-pub-3940256099942544/3419835294',
  REWARDED_ID: 'ca-app-pub-3940256099942544/5224354917',
};

// IDs reais do publisher (produção)
const PROD_ADS = {
  APP_ID: 'ca-app-pub-9089334074832265~4644504975',
  BANNER_ID: 'ca-app-pub-9089334074832265/3397806258',
  INTERSTITIAL_ID: 'ca-app-pub-9089334074832265/7133884596',
  APP_OPEN_ID: 'ca-app-pub-9089334074832265/5032647086',
  REWARDED_ID: 'ca-app-pub-9089334074832265/2633502422',
};

const ADMOB_APP_ID = __DEV__ ? TEST_ADS.APP_ID : PROD_ADS.APP_ID;
const ADMOB_BANNER_ID = __DEV__ ? TEST_ADS.BANNER_ID : PROD_ADS.BANNER_ID;
const ADMOB_INTERSTITIAL_ID = __DEV__ ? TEST_ADS.INTERSTITIAL_ID : PROD_ADS.INTERSTITIAL_ID;
const ADMOB_APP_OPEN_ID = __DEV__ ? TEST_ADS.APP_OPEN_ID : PROD_ADS.APP_OPEN_ID;
const ADMOB_REWARDED_ID = __DEV__ ? TEST_ADS.REWARDED_ID : PROD_ADS.REWARDED_ID;

export { ADMOB_APP_ID, ADMOB_BANNER_ID, ADMOB_INTERSTITIAL_ID, ADMOB_APP_OPEN_ID, ADMOB_REWARDED_ID };

export function useAdMob() {
  const [adLoaded, setAdLoaded] = useState(false);
  const [consentResolved, setConsentResolved] = useState(false);
  const [canRequestAds, setCanRequestAds] = useState(true);
  // Mantemos não personalizado por padrão por segurança regulatória.
  const [requestNonPersonalizedAdsOnly, setRequestNonPersonalizedAdsOnly] = useState(true);

  // Carregar configuração de frequency capping do Firebase (com fallback)
  const frequencyConfig = useAdFrequencyConfig();

  useEffect(() => {
    let isMounted = true;

    const initAds = async () => {
      let canRequest = true;
      let nonPersonalizedOnly = true;

      if (SafeAdsConsent) {
        try {
          // Em modo debug, simula localização NOT_EEA (2) para não exigir consentimento
          // e permitir que anúncios de teste fluam normalmente.
          // Use debugGeography: 1 (EEA) apenas se quiser testar o fluxo de consentimento.
          if (UMP_DEBUG && typeof SafeAdsConsent.requestInfoUpdate === 'function') {
            await SafeAdsConsent.requestInfoUpdate({
              debugGeography: 2, // 2 = NOT_EEA → sem exigência de consentimento em dev
              testDeviceIdentifiers: ['EMULATOR'],
            });
          } else if (typeof SafeAdsConsent.requestInfoUpdate === 'function') {
            await SafeAdsConsent.requestInfoUpdate();
          }

          if (typeof SafeAdsConsent.loadAndShowConsentFormIfRequired === 'function') {
            await SafeAdsConsent.loadAndShowConsentFormIfRequired();
          }

          if (typeof SafeAdsConsent.getConsentInfo === 'function') {
            const info = await SafeAdsConsent.getConsentInfo();
            console.log('[AdMob] ConsentInfo:', JSON.stringify({
              status: info?.status,
              canRequestAds: info?.canRequestAds,
            }));
            if (typeof info?.canRequestAds === 'boolean') {
              canRequest = info.canRequestAds;
            }
            // O SDK retorna strings como NOT_REQUIRED / OBTAINED.
            // Quando o consentimento não é exigido ou já foi obtido, podemos
            // permitir anúncios personalizados.
            if (
              info?.status === SafeAdsConsentStatus?.NOT_REQUIRED ||
              info?.status === SafeAdsConsentStatus?.OBTAINED
            ) {
              nonPersonalizedOnly = false;
            }
          }
        } catch (error) {
          // Se o fluxo UMP falhar (ex: sem rede), permite anúncios não personalizados
          // como fallback seguro. Bloquear seria pior do que servir sem consentimento.
          canRequest = true;
          nonPersonalizedOnly = true;
          console.warn('[AdMob] Erro ao processar consentimento (fallback não-personalizado):', error);
        }
      }

      if (canRequest && SafeMobileAds) {
        try {
          if (__DEV__) {
            await SafeMobileAds().setRequestConfiguration({
              testDeviceIdentifiers: [
                'EMULATOR',
                // Para celular físico em dev: conecte via USB, rode o app e procure no Logcat:
                // "Use RequestConfiguration.Builder().setTestDeviceIds(Arrays.asList("XXXX"))"
                // cole o hash XXXX aqui.
              ],
            });
          }
          await SafeMobileAds().initialize();
          console.log('[AdMob] SDK inicializado. canRequestAds:', canRequest, '| nonPersonalized:', nonPersonalizedOnly);
        } catch (error) {
          // Falha na inicialização: mantém canRequest como estava (não bloqueia)
          console.warn('[AdMob] Erro ao inicializar:', error);
        }
      } else {
        console.log('[AdMob] Ads bloqueados. canRequestAds:', canRequest, '| SafeMobileAds:', !!SafeMobileAds);
      }

      if (!isMounted) return;
      setCanRequestAds(canRequest);
      setRequestNonPersonalizedAdsOnly(nonPersonalizedOnly);
      setConsentResolved(true);
    };

    initAds();

    return () => {
      isMounted = false;
    };
  }, []);

  return {
    adLoaded,
    setAdLoaded,
    consentResolved,
    canRequestAds,
    requestNonPersonalizedAdsOnly,
    bannerAdId: ADMOB_BANNER_ID,
    interstitialAdId: ADMOB_INTERSTITIAL_ID,
    appOpenAdId: ADMOB_APP_OPEN_ID,
    rewardedAdId: ADMOB_REWARDED_ID,
    appId: ADMOB_APP_ID,
    // Frequency capping configuration (A/B test via Firebase Remote Config)
    frequencyConfig: frequencyConfig.config,
    frequencyConfigLoaded: frequencyConfig.loaded,
    frequencyConfigSource: frequencyConfig.source,
  };
}
