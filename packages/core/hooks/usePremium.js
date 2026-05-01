// ─────────────────────────────────────────────────────────────────────────────
//  hooks/usePremium.js — Gerencia compras IAP via Google Play Billing
//
//  Em desenvolvimento (Expo Go), usa mock local para não crashar.
//  Em produção (build EAS), usa react-native-iap com Google Play Billing.
//
//  SKUs (criar no Play Console > Produtos únicos):
//    premium_custom_cards  — Flashcards Personalizados  R$9,90
//    premium_simulado      — Modo Simulado               R$9,90
// ─────────────────────────────────────────────────────────────────────────────

import { useState, useEffect, useCallback, useRef } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Alert, AppState } from 'react-native';
import Constants from 'expo-constants';

import {
  SKU_CUSTOM_CARDS,
  SKU_SIMULADO,
  SKU_NO_ADS,
  APP_STORAGE_PREFIX,
} from '@flashcards/app-config';

export { SKU_CUSTOM_CARDS, SKU_SIMULADO, SKU_NO_ADS };

const SKUS = [SKU_CUSTOM_CARDS, SKU_SIMULADO, SKU_NO_ADS];

const STORAGE_KEY = `${APP_STORAGE_PREFIX}:premium`;

// Usa mock em Expo Go ou em qualquer build de desenvolvimento.
// Google Play Billing só funciona em builds instalados pela Play Store.
const IS_EXPO_GO = __DEV__
  || Constants.executionEnvironment === 'storeClient'
  || Constants.appOwnership === 'expo';

// ── Integridade do cache local ───────────────────────────────────────────────
// Checksum FNV-1a 32-bit sobre os dados + salt para detectar edição manual
// do AsyncStorage em dispositivos com root. Em produção, o Google Play Billing
// é a fonte de verdade; qualquer adulteração local é sobrescrita no startup.
const _CKSUM_SALT = 'fc_integrity_v1_2026';

function _computeChecksum(data) {
  const s = JSON.stringify(data, Object.keys(data).sort()) + _CKSUM_SALT;
  let h = 0x811c9dc5; // FNV-1a offset basis
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return h.toString(36);
}

async function loadLocalPurchases() {
  try {
    const raw = await AsyncStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const stored = JSON.parse(raw);
    // Formato seguro: { d: { sku: bool }, c: checksum }
    if (stored && typeof stored === 'object' && typeof stored.c === 'string' && stored.d) {
      if (stored.c !== _computeChecksum(stored.d)) {
        // Adulteração detectada — descarta cache, força re-sync com Play Store
        await AsyncStorage.removeItem(STORAGE_KEY);
        return {};
      }
      return stored.d;
    }
    // Formato legado (objeto direto sem checksum) — migra na próxima gravação
    if (stored && typeof stored === 'object' && !Array.isArray(stored)) {
      return stored;
    }
    return {};
  } catch {
    return {};
  }
}

async function saveLocalPurchases(purchases) {
  try {
    if (!purchases || typeof purchases !== 'object') return;
    const payload = { d: purchases, c: _computeChecksum(purchases) };
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  } catch {}
}

// ── Mock para Expo Go ─────────────────────────────────────────────────────────
function usePremiumMock() {
  const [owned, setOwned] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadLocalPurchases()
      .then((local) => setOwned(local))
      .finally(() => setLoading(false));
  }, []);

  const purchase = useCallback((sku) => {
    Alert.alert(
      '🧪 Modo desenvolvimento',
      `No Expo Go as compras são simuladas.\n\nDeseja simular a compra de "${sku}"?`,
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Simular compra',
          onPress: () => {
            setOwned((prev) => {
              const next = { ...prev, [sku]: true };
              saveLocalPurchases(next);
              return next;
            });
          },
        },
      ],
    );
  }, []);

  const restore = useCallback(() => {
    Alert.alert('Modo desenvolvimento', 'Restauração simulada — use o build de produção para restaurar compras reais.');
  }, []);

  return {
    owned,
    products: [],
    loading,
    buying: null,
    purchase,
    restore,
    getPrice: (sku) => sku === SKU_NO_ADS ? 'R$ 6,90' : 'R$ 9,90',
    hasCustomCards: !!owned[SKU_CUSTOM_CARDS],
    hasSimulado:    !!owned[SKU_SIMULADO],
    hasNoAds:       !!owned[SKU_NO_ADS],
    hasAnyPremium:  !!owned[SKU_CUSTOM_CARDS] || !!owned[SKU_SIMULADO] || !!owned[SKU_NO_ADS],
  };
}

// ── Produção: Google Play Billing ─────────────────────────────────────────────
function usePremiumReal() {
  const [owned, setOwned]       = useState({});
  const [products, setProducts] = useState([]);
  const [loading, setLoading]   = useState(true);
  const [buying, setBuying]     = useState(null);
  const iapReadyRef             = useRef(false); // true após initConnection concluído

  const markOwned = useCallback(async (sku) => {
    setOwned((prev) => {
      const next = { ...prev, [sku]: true };
      saveLocalPurchases(next);
      return next;
    });
  }, []);

  useEffect(() => {
    let purchaseUpdateSub;
    let purchaseErrorSub;
    let mounted = true;

    async function setup() {
      try {
        const iap = await import('react-native-iap');
        const {
          initConnection, endConnection, fetchProducts,
          getAvailablePurchases, purchaseErrorListener,
          purchaseUpdatedListener, finishTransaction,
        } = iap;

        // Segurança: em produção, o cache local não é fonte de verdade.
        // O entitlement premium só é concedido após validação pela Play Store.
        if (mounted) setOwned({});

        await initConnection();
        iapReadyRef.current = true;

        purchaseUpdateSub = purchaseUpdatedListener(async (purchase) => {
          // rn-iap v14: purchaseState é string enum ('purchased' | 'pending' | 'unknown')
          // — NÃO mais purchaseStateAndroid numérico (1 = PURCHASED, 2 = PENDING)
          const isPurchased = purchase?.purchaseState === 'purchased';

          // Valida campos obrigatórios E que a compra está concluída (não pendente)
          const isValid =
            purchase != null &&
            isPurchased &&
            typeof purchase.productId === 'string' &&
            SKUS.includes(purchase.productId) &&
            (typeof purchase.transactionId === 'string' || typeof purchase.purchaseToken === 'string');

          if (isValid) {
            // Só confirma (acknowledge) quando estado é 'purchased' — janela de 3 dias
            // começa apenas após transição 'pending' → 'purchased'
            if (!purchase.isAcknowledgedAndroid) {
              await finishTransaction({ purchase, isConsumable: false });
            }
            if (mounted) markOwned(purchase.productId);
          }
          // Se 'pending': não concede, não confirma — aguarda transição para 'purchased'
          if (mounted) setBuying(null);
        });

        purchaseErrorSub = purchaseErrorListener((err) => {
          if (err?.code !== 'E_USER_CANCELLED') {
            Alert.alert('Erro na compra', err?.message ?? 'Tente novamente.');
          }
          if (mounted) setBuying(null);
        });

        const [available] = await Promise.all([
          getAvailablePurchases(),
        ]);

        if (mounted) {
          const restored = {};
          (available ?? []).forEach((p) => {
            if (SKUS.includes(p.productId)) restored[p.productId] = true;
          });
          setOwned(restored);
          saveLocalPurchases(restored);
        }

        const prods = await fetchProducts({ skus: SKUS });
        if (mounted) setProducts(prods);
      } catch {
        // Sem conexão ou erro de billing: mantém premium bloqueado até validação online
      } finally {
        if (mounted) setLoading(false);
      }
    }

    setup();

    // Play Billing recomenda chamar queryPurchasesAsync ao entrar em foreground
    // para processar compras feitas fora do app (família, outro dispositivo, etc.)
    const appStateSub = AppState.addEventListener('change', async (nextState) => {
      if (nextState !== 'active' || !iapReadyRef.current || !mounted) return;
      try {
        const { getAvailablePurchases } = await import('react-native-iap');
        const available = await getAvailablePurchases();
        if (!mounted) return;
        const restored = {};
        available?.forEach((p) => {
          if (SKUS.includes(p.productId)) restored[p.productId] = true;
        });
        if (Object.keys(restored).length > 0) {
          setOwned((prev) => {
            const next = { ...prev, ...restored };
            saveLocalPurchases(next);
            return next;
          });
        }
      } catch { /* falha silenciosa — não bloqueia o app */ }
    });

    return () => {
      mounted = false;
      iapReadyRef.current = false;
      appStateSub.remove();
      purchaseUpdateSub?.remove();
      purchaseErrorSub?.remove();
      import('react-native-iap').then(({ endConnection }) => endConnection()).catch(() => {});
    };
  }, [markOwned]);

  const purchase = useCallback(async (sku) => {
    if (owned[sku]) return;
    try {
      setBuying(sku);
      const iap = await import('react-native-iap');

      // rn-iap v14: fetchProducts antes de comprar é recomendado para garantir
      // que o billing client tenha o produto em cache (evita erros no Play Billing v5+).
      if (products.length === 0) {
        try {
          const prods = await iap.fetchProducts({ skus: SKUS });
          setProducts(prods);
        } catch { /* falha silenciosa — requestPurchase pode funcionar mesmo assim */ }
      }

      // rn-iap v14: nova assinatura de requestPurchase com { request, type }
      await iap.requestPurchase({
        request: { android: { skus: [sku] } },
        type: 'in-app',
      });
    } catch (e) {
      if (e?.code !== 'E_USER_CANCELLED') {
        Alert.alert('Erro', e?.message ?? 'Não foi possível iniciar a compra.');
      }
      setBuying(null);
    }
  }, [owned, products]);

  const restore = useCallback(async () => {
    try {
      setLoading(true);
      const { getAvailablePurchases } = await import('react-native-iap');
      // getAvailablePurchases → queryPurchasesAsync(INAPP): retorna apenas compras
      // ativas (não consumidas, não reembolsadas). Mais confiável que getPurchaseHistory
      // para produtos não-consumíveis permanentes.
      const available = await getAvailablePurchases();
      const restored = { ...owned };
      let count = 0;
      available?.forEach((p) => {
        if (SKUS.includes(p.productId) && !restored[p.productId]) {
          restored[p.productId] = true;
          count++;
        }
      });
      setOwned(restored);
      saveLocalPurchases(restored);
      Alert.alert(
        'Restaurar compras',
        count > 0 ? `${count} recurso(s) restaurado(s)!` : 'Nenhuma compra encontrada nesta conta.',
      );
    } catch {
      Alert.alert('Erro', 'Não foi possível restaurar. Verifique sua conexão.');
    } finally {
      setLoading(false);
    }
  }, [owned]);

  const getPrice = (sku) => {
    const p = products.find((x) => x.productId === sku);
    const fallback = sku === SKU_NO_ADS ? 'R$\u00a06,90' : 'R$\u00a09,90';
    return p?.localizedPrice ?? fallback;
  };

  return {
    owned, products, loading, buying,
    purchase, restore, getPrice,
    hasCustomCards: !!owned[SKU_CUSTOM_CARDS],
    hasSimulado:    !!owned[SKU_SIMULADO],
    hasNoAds:       !!owned[SKU_NO_ADS],
    hasAnyPremium:  !!owned[SKU_CUSTOM_CARDS] || !!owned[SKU_SIMULADO] || !!owned[SKU_NO_ADS],
  };
}

// ── Export: escolhe mock ou real automaticamente ──────────────────────────────
export function usePremium() {
  // eslint-disable-next-line react-hooks/rules-of-hooks
  return IS_EXPO_GO ? usePremiumMock() : usePremiumReal();
}


