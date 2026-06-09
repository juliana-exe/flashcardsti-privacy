import { useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = '@flashcards_ti:ad_frequency_config:v1';
const REMOTE_CONFIG_MODULE_NAME = '@react-native-firebase/remote-config';
const DEFAULT_FETCH_TIMEOUT_MS = 15000;
const DEFAULT_MINIMUM_FETCH_INTERVAL_MS = 60 * 60 * 1000;

export const DEFAULT_FREQUENCY_CONFIG = Object.freeze({
  interstitial_min_interval_ms: 5 * 60 * 1000,
  app_open_min_interval_ms: 10 * 60 * 1000,
  max_interstitials_per_day: 5,
  max_rewarded_per_day: 10,
  banner_refresh_rate_ms: 60 * 1000,
  enable_collapsible_banners: true,
});

function safeRequire(moduleName) {
  try {
    const dynamicRequire = eval('require');
    return dynamicRequire(moduleName);
  } catch (error) {
    return null;
  }
}

function toFiniteNumber(value, fallback) {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
}

function toBoolean(value, fallback) {
  if (typeof value === 'boolean') {
    return value;
  }

  if (typeof value === 'number') {
    return value !== 0;
  }

  if (typeof value === 'string') {
    const normalized = value.trim().toLowerCase();
    if (normalized === 'true' || normalized === '1') {
      return true;
    }
    if (normalized === 'false' || normalized === '0') {
      return false;
    }
  }

  return fallback;
}

function normalizeFrequencyConfig(rawConfig = {}) {
  return {
    interstitial_min_interval_ms: Math.max(
      0,
      Math.floor(
        toFiniteNumber(
          rawConfig.interstitial_min_interval_ms,
          DEFAULT_FREQUENCY_CONFIG.interstitial_min_interval_ms
        )
      )
    ),
    app_open_min_interval_ms: Math.max(
      0,
      Math.floor(
        toFiniteNumber(
          rawConfig.app_open_min_interval_ms,
          DEFAULT_FREQUENCY_CONFIG.app_open_min_interval_ms
        )
      )
    ),
    max_interstitials_per_day: Math.max(
      0,
      Math.floor(
        toFiniteNumber(
          rawConfig.max_interstitials_per_day,
          DEFAULT_FREQUENCY_CONFIG.max_interstitials_per_day
        )
      )
    ),
    max_rewarded_per_day: Math.max(
      0,
      Math.floor(
        toFiniteNumber(
          rawConfig.max_rewarded_per_day,
          DEFAULT_FREQUENCY_CONFIG.max_rewarded_per_day
        )
      )
    ),
    banner_refresh_rate_ms: Math.max(
      0,
      Math.floor(
        toFiniteNumber(
          rawConfig.banner_refresh_rate_ms,
          DEFAULT_FREQUENCY_CONFIG.banner_refresh_rate_ms
        )
      )
    ),
    enable_collapsible_banners: toBoolean(
      rawConfig.enable_collapsible_banners,
      DEFAULT_FREQUENCY_CONFIG.enable_collapsible_banners
    ),
  };
}

async function loadCachedConfig() {
  try {
    const raw = await AsyncStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return null;
    }

    const parsed = JSON.parse(raw);
    const config = normalizeFrequencyConfig(parsed?.config ?? parsed);

    return {
      config,
      source: 'cache',
      lastUpdatedAt: parsed?.lastUpdatedAt ?? null,
    };
  } catch (error) {
    console.warn('[AdMob] Falha ao ler cache de frequency config:', error);
    return null;
  }
}

async function storeCachedConfig(payload) {
  try {
    await AsyncStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        config: payload.config,
        source: payload.source,
        lastUpdatedAt: payload.lastUpdatedAt ?? Date.now(),
      })
    );
  } catch (error) {
    console.warn('[AdMob] Falha ao salvar cache de frequency config:', error);
  }
}

function getRemoteConfigInstance() {
  const remoteConfigModule = safeRequire(REMOTE_CONFIG_MODULE_NAME);

  if (!remoteConfigModule) {
    return null;
  }

  const remoteConfigFactory =
    remoteConfigModule.default ??
    remoteConfigModule.getRemoteConfig ??
    remoteConfigModule;

  if (typeof remoteConfigFactory !== 'function') {
    return null;
  }

  try {
    return remoteConfigFactory();
  } catch (error) {
    console.warn('[AdMob] Falha ao inicializar Firebase Remote Config:', error);
    return null;
  }
}

function readRemoteValue(remoteConfig, key, fallback) {
  try {
    const configValue = remoteConfig?.getValue?.(key);
    if (!configValue) {
      return fallback;
    }

    if (typeof fallback === 'boolean') {
      return configValue.asBoolean();
    }

    if (typeof fallback === 'number') {
      return configValue.asNumber();
    }

    return configValue.asString();
  } catch (error) {
    return fallback;
  }
}

function readRemoteConfig(remoteConfig) {
  const rawConfig = {};
  let hasRemoteValue = false;

  for (const [key, fallback] of Object.entries(DEFAULT_FREQUENCY_CONFIG)) {
    const configValue = remoteConfig?.getValue?.(key);
    if (typeof configValue?.getSource === 'function' && configValue.getSource() === 'remote') {
      hasRemoteValue = true;
    }

    rawConfig[key] = readRemoteValue(remoteConfig, key, fallback);
  }

  return {
    config: normalizeFrequencyConfig(rawConfig),
    source: hasRemoteValue ? 'remote' : 'default',
  };
}

async function loadRemoteConfig() {
  const remoteConfig = getRemoteConfigInstance();

  if (!remoteConfig) {
    return null;
  }

  try {
    if (typeof remoteConfig.setDefaults === 'function') {
      await remoteConfig.setDefaults(DEFAULT_FREQUENCY_CONFIG);
    }

    if (typeof remoteConfig.setConfigSettings === 'function') {
      await remoteConfig.setConfigSettings({
        fetchTimeMillis: DEFAULT_FETCH_TIMEOUT_MS,
        minimumFetchIntervalMillis: __DEV__
          ? 0
          : DEFAULT_MINIMUM_FETCH_INTERVAL_MS,
      });
    }

    if (typeof remoteConfig.ensureInitialized === 'function') {
      await remoteConfig.ensureInitialized();
    }

    let activated = false;

    if (typeof remoteConfig.fetchAndActivate === 'function') {
      activated = await remoteConfig.fetchAndActivate();
    } else {
      if (typeof remoteConfig.fetch === 'function') {
        await remoteConfig.fetch(__DEV__ ? 0 : 3600);
      }

      if (typeof remoteConfig.activate === 'function') {
        activated = await remoteConfig.activate();
      }
    }

    const resolvedConfig = readRemoteConfig(remoteConfig);

    return {
      config: resolvedConfig.config,
      source: activated || resolvedConfig.source === 'remote' ? 'remote' : 'default',
      lastUpdatedAt: Date.now(),
    };
  } catch (error) {
    console.warn('[AdMob] Falha ao buscar Firebase Remote Config:', error);
    return null;
  }
}

export function useAdFrequencyConfig() {
  const [state, setState] = useState({
    config: DEFAULT_FREQUENCY_CONFIG,
    loaded: false,
    source: 'default',
    lastUpdatedAt: null,
  });

  useEffect(() => {
    let isActive = true;

    const syncConfig = async () => {
      const cachedConfig = await loadCachedConfig();

      if (!isActive) {
        return;
      }

      if (cachedConfig) {
        setState((currentState) => ({
          ...currentState,
          ...cachedConfig,
          loaded: true,
        }));
      }

      const remoteConfig = await loadRemoteConfig();

      if (!isActive) {
        return;
      }

      if (remoteConfig?.source === 'remote') {
        setState({
          config: remoteConfig.config,
          loaded: true,
          source: remoteConfig.source,
          lastUpdatedAt: remoteConfig.lastUpdatedAt,
        });

        await storeCachedConfig(remoteConfig);
        return;
      }

      if (!cachedConfig) {
        setState({
          config: remoteConfig?.config ?? DEFAULT_FREQUENCY_CONFIG,
          loaded: true,
          source: remoteConfig?.source ?? 'default',
          lastUpdatedAt: remoteConfig?.lastUpdatedAt ?? null,
        });
      }
    };

    syncConfig();

    return () => {
      isActive = false;
    };
  }, []);

  return state;
}
