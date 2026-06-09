import React, { useEffect, useRef, useState } from 'react';
import { AppState, Platform, View, Text } from 'react-native';

let SafeBannerAd = null;
let SafeAdEventType = null;
let SafeBannerAdSize = null;
try {
  const mod = require('react-native-google-mobile-ads');
  SafeBannerAd = mod?.BannerAd ?? null;
  SafeAdEventType = mod?.AdEventType ?? null;
  SafeBannerAdSize = mod?.BannerAdSize ?? null;
} catch (_) {
  SafeBannerAd = null;
  SafeAdEventType = null;
  SafeBannerAdSize = null;
}

const TEST_BANNER_ID = 'ca-app-pub-3940256099942544/6300978111';
const PROD_BANNER_ID = 'ca-app-pub-9089334074832265/3397806258';

const BANNER_SIZES = {
  INLINE: 'inline',
  ADAPTIVE: 'adaptive',
  LARGE_ADAPTIVE: 'large_adaptive',
  INLINE_ADAPTIVE: 'inline_adaptive',
  BANNER: 'banner',
  LARGE_BANNER: 'large_banner',
  MEDIUM_RECTANGLE: 'medium_rectangle',
  FULL_BANNER: 'full_banner',
  LEADERBOARD: 'leaderboard',
  COLLAPSIBLE_TOP: 'collapsible_top',
  COLLAPSIBLE_BOTTOM: 'collapsible_bottom',
};

function resolveBannerSize(size) {
  if (!SafeBannerAdSize) {
    return null;
  }

  switch (size) {
    case BANNER_SIZES.ADAPTIVE:
      return SafeBannerAdSize.ANCHORED_ADAPTIVE_BANNER;
    case BANNER_SIZES.LARGE_ADAPTIVE:
      return SafeBannerAdSize.LARGE_ANCHORED_ADAPTIVE_BANNER ?? SafeBannerAdSize.ANCHORED_ADAPTIVE_BANNER;
    case BANNER_SIZES.INLINE_ADAPTIVE:
      return SafeBannerAdSize.INLINE_ADAPTIVE_BANNER ?? SafeBannerAdSize.BANNER;
    case BANNER_SIZES.LARGE_BANNER:
      return SafeBannerAdSize.LARGE_BANNER ?? SafeBannerAdSize.BANNER;
    case BANNER_SIZES.MEDIUM_RECTANGLE:
      return SafeBannerAdSize.MEDIUM_RECTANGLE ?? SafeBannerAdSize.BANNER;
    case BANNER_SIZES.FULL_BANNER:
      return SafeBannerAdSize.FULL_BANNER ?? SafeBannerAdSize.BANNER;
    case BANNER_SIZES.LEADERBOARD:
      return SafeBannerAdSize.LEADERBOARD ?? SafeBannerAdSize.BANNER;
    case BANNER_SIZES.COLLAPSIBLE_TOP:
    case BANNER_SIZES.COLLAPSIBLE_BOTTOM:
      return SafeBannerAdSize.ANCHORED_ADAPTIVE_BANNER;
    case BANNER_SIZES.INLINE:
    case BANNER_SIZES.BANNER:
    default:
      return SafeBannerAdSize.BANNER;
  }
}

function resolveCollapsiblePosition(size, collapsible) {
  if (collapsible === 'top' || collapsible === 'bottom') {
    return collapsible;
  }

  if (size === BANNER_SIZES.COLLAPSIBLE_TOP) {
    return 'top';
  }

  if (size === BANNER_SIZES.COLLAPSIBLE_BOTTOM) {
    return 'bottom';
  }

  return null;
}

function getApproximateHeight(size) {
  switch (size) {
    case BANNER_SIZES.LARGE_BANNER:
      return 100;
    case BANNER_SIZES.MEDIUM_RECTANGLE:
      return 250;
    case BANNER_SIZES.FULL_BANNER:
      return 60;
    case BANNER_SIZES.LEADERBOARD:
      return 90;
    case BANNER_SIZES.INLINE_ADAPTIVE:
    case BANNER_SIZES.LARGE_ADAPTIVE:
      return 250;
    default:
      return 50;
  }
}

/**
 * Componente de Banner Ad com auto-refresh e tratamento de erro
 * 
 * Props:
 * - size: 'inline', 'adaptive', 'collapsible_top', 'collapsible_bottom'
 * - refreshRate: tempo em ms para atualizar (padrão: 60s)
 * - onError: callback de erro
 * - onLoaded: callback quando carregado
 * - style: estilos adicionais do container
 */
export const BannerAd = React.forwardRef(({
  size = BANNER_SIZES.INLINE,
  refreshRate = 60000,
  onError = null,
  onLoaded = null,
  style = {},
  adId = null,
  requestNonPersonalizedAdsOnly = true,
  collapsible = null,
}, ref) => {
  const [height, setHeight] = useState(getApproximateHeight(size));
  const adRef = useRef(null);
  const refreshTimerRef = useRef(null);
  const retryTimerRef = useRef(null);

  const bannerAdId = __DEV__ ? TEST_BANNER_ID : (adId || PROD_BANNER_ID);
  const bannerSize = resolveBannerSize(size);
  const collapsiblePosition = resolveCollapsiblePosition(size, collapsible);

  useEffect(() => {
    if (!SafeBannerAd || !SafeAdEventType) {
      return;
    }
    setHeight(getApproximateHeight(size));

    return () => {
      if (refreshTimerRef.current) {
        clearInterval(refreshTimerRef.current);
      }
      if (retryTimerRef.current) {
        clearTimeout(retryTimerRef.current);
      }
    };
  }, [size]);

  useEffect(() => {
    if (Platform.OS !== 'ios') {
      return undefined;
    }

    const subscription = AppState.addEventListener('change', (nextState) => {
      if (nextState === 'active') {
        adRef.current?.load?.();
      }
    });

    return () => subscription.remove();
  }, []);

  if (!SafeBannerAd || !SafeAdEventType) {
    return null;
  }

  const handleError = (error) => {
    console.warn('[BannerAd] Erro:', error);
    if (onError) onError(error);

    if (retryTimerRef.current) {
      clearTimeout(retryTimerRef.current);
    }

    retryTimerRef.current = setTimeout(() => {
      adRef.current?.load?.();
    }, 30000);
  };

  const handleLoaded = () => {
    if (retryTimerRef.current) {
      clearTimeout(retryTimerRef.current);
      retryTimerRef.current = null;
    }

    if (onLoaded) onLoaded();
    
    // Iniciar refresh automático se configurado
    if (refreshRate > 0) {
      if (refreshTimerRef.current) clearInterval(refreshTimerRef.current);
      refreshTimerRef.current = setInterval(() => {
        if (adRef.current) {
          try {
            // Recarregar banner
            adRef.current.load?.();
          } catch (e) {
            console.warn('[BannerAd] Erro ao recarregar:', e);
          }
        }
      }, refreshRate);
    }
  };

  return (
    <View
      ref={ref}
      style={[
        {
          height,
          backgroundColor: 'transparent',
          alignItems: 'center',
          justifyContent: 'center',
        },
        style,
      ]}
    >
      {__DEV__ ? (
        // Em dev, mostrar placeholder
        <View style={{ height, backgroundColor: '#1a1a1a', width: '100%', justifyContent: 'center', alignItems: 'center' }}>
          <Text style={{ color: '#666', fontSize: 12 }}>Banner Ad (Test)</Text>
        </View>
      ) : (
        // Em produção, usar o componente real
        <SafeBannerAd
          ref={adRef}
          unitId={bannerAdId}
          size={bannerSize}
          onAdLoaded={handleLoaded}
          onAdFailedToLoad={handleError}
          onAdOpened={() => {}}
          onAdClosed={() => {}}
          requestOptions={{
            requestNonPersonalizedAdsOnly,
            ...(collapsiblePosition
              ? { networkExtras: { collapsible: collapsiblePosition } }
              : {}),
          }}
        />
      )}
    </View>
  );
});

BannerAd.displayName = 'BannerAd';

/**
 * Hook para controlar múltiplos banners na aplicação
 */
export function useBannerAds(shouldShow = true) {
  const [bannersReady, setBannersReady] = useState(false);

  return {
    bannersReady,
    setBannersReady,
    shouldShow,
    BannerComponent: BannerAd,
  };
}

export { BANNER_SIZES };
