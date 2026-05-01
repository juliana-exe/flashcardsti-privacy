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
            // status 2 = NOT_REQUIRED, 3 = OBTAINED → permite ads personalizados
            if (info?.status === 2 || info?.status === 3 || info?.status === 4) {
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
  };
}
