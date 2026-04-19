import { useEffect, useState } from 'react';

let SafeMobileAds = null;
let SafeAdsConsent = null;
try {
  const mod = require('react-native-google-mobile-ads');
  SafeMobileAds = mod?.default ?? mod?.MobileAds ?? null;
  SafeAdsConsent = mod?.AdsConsent ?? null;
} catch (_) {
  SafeMobileAds = null;
  SafeAdsConsent = null;
}

// Configuração base do Google Mobile Ads
// ⚠️  Mude para false antes de publicar!
const UMP_DEBUG = __DEV__;

const ADMOB_APP_ID = 'ca-app-pub-9089334074832265~4644504975'; // App ID real
const ADMOB_BANNER_ID = 'ca-app-pub-9089334074832265/3397806258'; // banner_home_nonpremium
const ADMOB_INTERSTITIAL_ID = 'ca-app-pub-9089334074832265/7133884596'; // interstitial_deck_concluido_nonpremium
const ADMOB_APP_OPEN_ID = 'ca-app-pub-9089334074832265/5032647086'; // app_open_abertura
const ADMOB_REWARDED_ID = 'ca-app-pub-9089334074832265/2633502422'; // rewarded_simulado

export { ADMOB_APP_ID, ADMOB_BANNER_ID, ADMOB_INTERSTITIAL_ID, ADMOB_APP_OPEN_ID, ADMOB_REWARDED_ID };

export function useAdMob() {
  const [adLoaded, setAdLoaded] = useState(false);
  const [consentResolved, setConsentResolved] = useState(false);
  const [canRequestAds, setCanRequestAds] = useState(true);
  // Mantemos não personalizado por padrão por segurança regulatória.
  const [requestNonPersonalizedAdsOnly, setRequestNonPersonalizedAdsOnly] = useState(true);

  useEffect(() => {
    let isMounted = true;

    const initAds = async () => {
      let canRequest = true;
      let nonPersonalizedOnly = true;

      if (SafeAdsConsent) {
        try {
          // Em modo debug, simula localização EEA para testar o formulário de consentimento
          if (UMP_DEBUG && typeof SafeAdsConsent.requestInfoUpdate === 'function') {
            await SafeAdsConsent.requestInfoUpdate({
              debugGeography: 1, // 1 = EEA (Europa), 2 = NOT_EEA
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
            if (typeof info?.canRequestAds === 'boolean') {
              canRequest = info.canRequestAds;
            }
            // Se consentimento foi obtido ou não é necessário, permite ads personalizados
            if (info?.status === 3 || info?.status === 4) {
              nonPersonalizedOnly = false;
            }
          }
        } catch (error) {
          // Em caso de erro na coleta de consentimento, bloqueia ads até próxima inicialização.
          canRequest = false;
          console.warn('[AdMob] Erro ao processar consentimento:', error);
        }
      }

      if (canRequest && SafeMobileAds) {
        try {
          await SafeMobileAds().initialize();
        } catch (error) {
          canRequest = false;
          console.warn('[AdMob] Erro ao inicializar:', error);
        }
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
  };
}
