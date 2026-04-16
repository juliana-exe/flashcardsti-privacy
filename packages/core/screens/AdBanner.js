import React, { useEffect, useState } from 'react';
import { View } from 'react-native';

let SafeMobileAds = null;
let SafeBannerAd = null;
let SafeBannerAdSize = null;
let SafeTestIds = null;
try {
  const mod = require('react-native-google-mobile-ads');
  SafeMobileAds = mod?.default ?? mod?.MobileAds ?? null;
  SafeBannerAd = mod?.BannerAd ?? null;
  SafeBannerAdSize = mod?.BannerAdSize ?? null;
  SafeTestIds = mod?.TestIds ?? null;
} catch (_) {
  SafeMobileAds = null;
  SafeBannerAd = null;
  SafeBannerAdSize = null;
  SafeTestIds = null;
}

/**
 * Componente para exibir banner de anúncio AdMob
 * Uso:
 *   <AdBanner />
 * 
 * ⚠️ Configure o BANNER_ID com seu ID real do AdMob
 */

// Banner Ad Unit ID real do AdMob
const BANNER_ID = 'ca-app-pub-9089334074832265/4670237319'; // ID real (produção)

export default function AdBanner() {
  const [bannerError, setBannerError] = useState(false);
  const adUnitId = __DEV__ && SafeTestIds?.BANNER ? SafeTestIds.BANNER : BANNER_ID;

  useEffect(() => {
    setBannerError(false);
    if (SafeMobileAds) {
      SafeMobileAds().initialize().catch(() => {});
    }
  }, []);

  if (bannerError) {
    return null; // Se não conseguir carregar o banner, não mostra nada
  }

  // Em ambientes sem módulo nativo (ex.: Expo Go), não tenta renderizar banner.
  if (!SafeBannerAd || !SafeBannerAdSize) {
    return null;
  }

  return (
    <View style={{ alignItems: 'center', marginVertical: 8 }}>
      <SafeBannerAd
        unitId={adUnitId}
        size={SafeBannerAdSize.ANCHORED_ADAPTIVE_BANNER}
        requestOptions={{ requestNonPersonalizedAdsOnly: true }}
        onAdFailedToLoad={(error) => {
          console.warn('[AdMob] Banner falhou a carregar:', error);
          setBannerError(true);
        }}
        onAdLoaded={() => {
          console.log('[AdMob] Banner carregado');
        }}
      />
    </View>
  );
}
