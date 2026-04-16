import { useEffect, useState } from 'react';

let SafeMobileAds = null;
try {
  const mod = require('react-native-google-mobile-ads');
  SafeMobileAds = mod?.default ?? mod?.MobileAds ?? null;
} catch (_) {
  SafeMobileAds = null;
}

// Configuração base do Google Mobile Ads

const ADMOB_APP_ID = 'ca-app-pub-9089334074832265~4644504975'; // App ID real
const ADMOB_BANNER_ID = 'ca-app-pub-9089334074832265/4670237319'; // Banner Ad Unit ID real

export function useAdMob() {
  const [adLoaded, setAdLoaded] = useState(false);

  useEffect(() => {
    if (SafeMobileAds) {
      SafeMobileAds().initialize().catch((error) => {
        console.warn('[AdMob] Erro ao inicializar:', error);
      });
    }
  }, []);

  return {
    adLoaded,
    setAdLoaded,
    bannerAdId: ADMOB_BANNER_ID,
    appId: ADMOB_APP_ID,
  };
}
