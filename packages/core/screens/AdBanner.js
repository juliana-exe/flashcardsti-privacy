import React, { useEffect, useRef, useState } from 'react';
import { AppState, Platform, View } from 'react-native';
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

export default function AdBanner({
  requestNonPersonalizedAdsOnly = true,
  adUnitId = ADMOB_BANNER_ID,
}) {
  const [reloadKey, setReloadKey] = useState(0);
  const bannerRef = useRef(null);
  const retryTimerRef = useRef(null);
  const resolvedAdUnitId = __DEV__ && SafeTestIds?.BANNER
    ? SafeTestIds.BANNER
    : (adUnitId || ADMOB_BANNER_ID);

  useEffect(() => {
    if (Platform.OS !== 'ios') {
      return undefined;
    }

    const subscription = AppState.addEventListener('change', (nextState) => {
      if (nextState === 'active') {
        bannerRef.current?.load?.();
      }
    });

    return () => subscription.remove();
  }, []);

  useEffect(() => {
    return () => {
      if (retryTimerRef.current) {
        clearTimeout(retryTimerRef.current);
      }
    };
  }, []);

  // Em ambientes sem módulo nativo (ex.: Expo Go), não tenta renderizar banner.
  if (!SafeBannerAd || !SafeBannerAdSize) {
    return null;
  }

  const scheduleRetry = () => {
    if (retryTimerRef.current) {
      clearTimeout(retryTimerRef.current);
    }

    retryTimerRef.current = setTimeout(() => {
      setReloadKey((value) => value + 1);
    }, 30000);
  };

  return (
    <View style={{ alignItems: 'center', marginVertical: 8, minHeight: 50 }}>
      <SafeBannerAd
        key={reloadKey}
        ref={bannerRef}
        unitId={resolvedAdUnitId}
        size={SafeBannerAdSize.ANCHORED_ADAPTIVE_BANNER}
        requestOptions={{ requestNonPersonalizedAdsOnly }}
        onAdFailedToLoad={(error) => {
          console.warn('[AdMob] Banner falhou a carregar:', error.message ?? error);
          scheduleRetry();
        }}
        onAdLoaded={() => {
          if (retryTimerRef.current) {
            clearTimeout(retryTimerRef.current);
            retryTimerRef.current = null;
          }
          console.log('[AdMob] Banner carregado. unitId:', resolvedAdUnitId);
        }}
        onAdImpression={() => {
          console.log('[AdMob] Banner impression. unitId:', resolvedAdUnitId);
        }}
        onPaid={(event) => {
          console.log('[AdMob] Banner paid event:', event);
        }}
      />
    </View>
  );
}
