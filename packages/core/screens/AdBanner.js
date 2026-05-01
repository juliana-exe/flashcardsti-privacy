import React, { useState } from 'react';
import { View } from 'react-native';
import { ADMOB_BANNER_ID } from '../hooks/useAdMob';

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

export default function AdBanner({ requestNonPersonalizedAdsOnly = true }) {
  const [visible, setVisible] = useState(true);
  const adUnitId = __DEV__ && SafeTestIds?.BANNER ? SafeTestIds.BANNER : ADMOB_BANNER_ID;

  // Em ambientes sem módulo nativo (ex.: Expo Go), não tenta renderizar banner.
  if (!SafeBannerAd || !SafeBannerAdSize) {
    return null;
  }

  if (!visible) {
    return null;
  }

  return (
    <View style={{ alignItems: 'center', marginVertical: 8 }}>
      <SafeBannerAd
        unitId={adUnitId}
        size={SafeBannerAdSize.ANCHORED_ADAPTIVE_BANNER}
        requestOptions={{ requestNonPersonalizedAdsOnly }}
        onAdFailedToLoad={(error) => {
          console.warn('[AdMob] Banner falhou a carregar:', error.message ?? error);
          setVisible(false);
        }}
        onAdLoaded={() => {
          console.log('[AdMob] Banner carregado. unitId:', adUnitId);
          setVisible(true);
        }}
      />
    </View>
  );
}
