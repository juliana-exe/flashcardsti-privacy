// ─────────────────────────────────────────────────────────────────────────────
//  FlashCards TI — MVP para Concursos Públicos de Tecnologia da Informação
//  Stack: Expo · react-native-reanimated · react-native-gesture-handler · lucide-react-native
// ─────────────────────────────────────────────────────────────────────────────

import { registerRootComponent } from 'expo';

import React, { useState, useCallback, useMemo, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  StatusBar,
  Modal,
  TouchableOpacity,
  Platform,
  ScrollView,
  useWindowDimensions,
  Alert,
  AppState,
} from 'react-native';

import { SafeAreaProvider, SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
  withRepeat,
  cancelAnimation,
  interpolate,
  runOnJS,
  Extrapolation,
} from 'react-native-reanimated';

import {
  GestureHandlerRootView,
  GestureDetector,
  Gesture,
} from 'react-native-gesture-handler';

import {
  CheckCircle,
  XCircle,
  RotateCcw,
  Filter,
  BookOpen,
  Brain,
  Layers,
  X,
  Shuffle,
  Flame,
  PenLine,
  Timer,
  CalendarClock,
} from 'lucide-react-native';

import * as Haptics from 'expo-haptics';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as NavigationBar from 'expo-navigation-bar';
import { CARDS, BANCAS, MATERIAS } from '@flashcards/data';
import { usePremium } from '@flashcards/core/hooks/usePremium';
import { useAdMob } from '@flashcards/core/hooks/useAdMob';
import { useAdFrequencyTracker, adTrackers } from '@flashcards/core/hooks/adFrequencyTracker';
import { createAdValidation, logAdStatus } from '@flashcards/core/hooks/adExpiryValidator';
import { useSRS } from '@flashcards/core/hooks/useSRS';
import { useDailyStreak } from '@flashcards/core/hooks/useDailyStreak';
import { useStudyReminder } from '@flashcards/core/hooks/useStudyReminder';
import PremiumStore from '@flashcards/core/screens/PremiumStore';
import CustomCards from '@flashcards/core/screens/CustomCards';
import Simulado from '@flashcards/core/screens/Simulado';
import AdBanner from '@flashcards/core/screens/AdBanner';
import C from '@flashcards/theme';
import { APP_STORAGE_PREFIX, ADMOB_BANNER_IDS } from '@flashcards/app-config';

// ─────────────────────────────────────────────────────────────────────────────
//  DIMENSÕES & TEMA
// ─────────────────────────────────────────────────────────────────────────────
// Dimensões responsivas recalculadas a cada mudança de orientação / tamanho
function useLayout() {
  const { width, height } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const cardW = width - 48;
  // Desconta insets reais do dispositivo + chrome: header(60) + filterBar(56) + stats(56) + progress(72) + actionBar(110) + margem(46)
  const safeHeight = height - insets.top - insets.bottom;
  const maxCardH = safeHeight - 400;
  const cardH = Math.min(cardW * 1.55, safeHeight * 0.52, maxCardH);
  const swipeThreshold = width * 0.28;
  // Escala tipográfica: base 375 px (iPhone padrão). Clamp entre 0.82 e 1.12.
  const fontScale = Math.min(Math.max(width / 375, 0.82), 1.12);
  // Memoiza para referência estável — evita re-renders desnecessários em FlashCard
  return useMemo(
    () => ({ width, height, cardW, cardH, swipeThreshold, fontScale }),
    [width, height, cardW, cardH, swipeThreshold, fontScale],
  );
}

const DIFF_COLOR = { 'Fácil': C.neon, 'Médio': C.gold, 'Difícil': C.red };

let SafeInterstitialAd = null;
let SafeAdEventType = null;
let SafeRewardedAdEventType = null;
let SafeTestIds = null;
let SafeAppOpenAd = null;
let SafeRewardedAd = null;
try {
  const mod = require('react-native-google-mobile-ads');
  SafeInterstitialAd = mod?.InterstitialAd ?? null;
  SafeAdEventType = mod?.AdEventType ?? null;
  SafeRewardedAdEventType = mod?.RewardedAdEventType ?? null;
  SafeTestIds = mod?.TestIds ?? null;
  SafeAppOpenAd = mod?.AppOpenAd ?? null;
  SafeRewardedAd = mod?.RewardedAd ?? null;
} catch (_) {
  SafeInterstitialAd = null;
  SafeAdEventType = null;
  SafeRewardedAdEventType = null;
  SafeTestIds = null;
  SafeAppOpenAd = null;
  SafeRewardedAd = null;
}

// REMOVED: Agora usando frequencyConfig dinâmico do Firebase em useAdMob()
// const INTERSTITIAL_MIN_INTERVAL_MS = 4 * 60 * 1000;  ← usar frequencyConfig.interstitial_min_interval_ms
// const APP_OPEN_MIN_INTERVAL_MS = 5 * 60 * 1000;      ← usar frequencyConfig.app_open_min_interval_ms
const INTERSTITIAL_CARD_INTERVAL = 15;
const REWARDED_UNLOCK_DURATION_MS = 60 * 60 * 1000; // 1 hora

// CARDS, BANCAS e MATERIAS são importados de ./data.js

// ─────────────────────────────────────────────────────────────────────────────
//  COMPONENTE: FlashCard (flip + swipe)
// ─────────────────────────────────────────────────────────────────────────────
const FlashCard = React.memo(function FlashCard({ card, onSwipeRight, onSwipeLeft, index, total, layout }) {
  const { width: SW, cardW: CARD_W, cardH: CARD_H, swipeThreshold: SWIPE_THRESHOLD, fontScale } = layout;
  const tx   = useSharedValue(0);
  const ty   = useSharedValue(0);
  const rot  = useSharedValue(0);
  const flip = useSharedValue(0);

  // Callbacks executados no lado JS após animação concluir
  const doRight = useCallback(() => onSwipeRight(card.id), [onSwipeRight, card.id]);
  const doLeft  = useCallback(() => onSwipeLeft(card.id),  [onSwipeLeft,  card.id]);

  // ── Gesto de PAN (swipe) ──────────────────────────────────────────────────
  const panGesture = Gesture.Pan()
    .activeOffsetX([-14, 14])
    .onUpdate((e) => {
      tx.value  = e.translationX;
      ty.value  = e.translationY * 0.12;
      rot.value = interpolate(e.translationX, [-SW / 2, 0, SW / 2], [-14, 0, 14], Extrapolation.CLAMP);
    })
    .onEnd((e) => {
      if (e.translationX > SWIPE_THRESHOLD) {
        tx.value = withTiming(SW * 2,  { duration: 280 }, () => runOnJS(doRight)());
        ty.value = withTiming(e.translationY * 1.5, { duration: 280 });
      } else if (e.translationX < -SWIPE_THRESHOLD) {
        tx.value = withTiming(-SW * 2, { duration: 280 }, () => runOnJS(doLeft)());
        ty.value = withTiming(e.translationY * 1.5, { duration: 280 });
      } else {
        tx.value  = withSpring(0, { damping: 14 });
        ty.value  = withSpring(0, { damping: 14 });
        rot.value = withSpring(0, { damping: 14 });
      }
    });

  // ── Gesto de TAP (flip) ───────────────────────────────────────────────────
  const tapGesture = Gesture.Tap()
    .maxDistance(8)
    .onEnd(() => {
      flip.value = withTiming(flip.value > 0.5 ? 0 : 1, { duration: 420 });
    });

  const composed = Gesture.Exclusive(panGesture, tapGesture);

  // ── Estilos animados ──────────────────────────────────────────────────────
  const cardWrapStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: tx.value },
      { translateY: ty.value },
      { rotate: `${rot.value}deg` },
    ],
  }));

  const swipeRightOpacity = useAnimatedStyle(() => ({
    opacity: interpolate(tx.value, [0, SWIPE_THRESHOLD * 0.7], [0, 1], Extrapolation.CLAMP),
  }));

  const swipeLeftOpacity = useAnimatedStyle(() => ({
    opacity: interpolate(tx.value, [-SWIPE_THRESHOLD * 0.7, 0], [1, 0], Extrapolation.CLAMP),
  }));

  // Frente: rotateY 0 → 180 (some behind backfaceVisibility)
  const frontStyle = useAnimatedStyle(() => ({
    transform: [
      { perspective: 1200 },
      { rotateY: `${interpolate(flip.value, [0, 1], [0, 180], Extrapolation.CLAMP)}deg` },
    ],
    backfaceVisibility: 'hidden',
    opacity: flip.value < 0.5 ? 1 : 0,
  }));

  // Verso: rotateY -180 → 0
  const backStyle = useAnimatedStyle(() => ({
    transform: [
      { perspective: 1200 },
      { rotateY: `${interpolate(flip.value, [0, 1], [-180, 0], Extrapolation.CLAMP)}deg` },
    ],
    backfaceVisibility: 'hidden',
    opacity: flip.value >= 0.5 ? 1 : 0,
    position: 'absolute',
    width: '100%',
    height: '100%',
  }));

  const diffColor = DIFF_COLOR[card.dificuldade] ?? C.text;

  return (
    <GestureDetector gesture={composed}>
      <Animated.View style={[styles.cardWrapper, { width: CARD_W, height: CARD_H }, cardWrapStyle]}>

        {/* ── Indicador: Já Sei ─────────────────────────────────────────── */}
        <Animated.View style={[styles.swipeIndicatorRight, swipeRightOpacity]}>
          <CheckCircle color={C.neon} size={38} strokeWidth={2.5} />
          <Text style={[styles.swipeBadgeText, { color: C.neon }]}>JÁ SEI!</Text>
        </Animated.View>

        {/* ── Indicador: Revisar ────────────────────────────────────────── */}
        <Animated.View style={[styles.swipeIndicatorLeft, swipeLeftOpacity]}>
          <XCircle color={C.red} size={38} strokeWidth={2.5} />
          <Text style={[styles.swipeBadgeText, { color: C.red }]}>REVISAR</Text>
        </Animated.View>

        {/* ═══ FRENTE ═══════════════════════════════════════════════════ */}
        <Animated.View style={[styles.card, { width: CARD_W, height: CARD_H, backgroundColor: C.cardFront, borderColor: C.neonBorder }, frontStyle]}>
          {/* Tags */}
          <View style={styles.cardTopRow}>
            <View style={[styles.badge, { borderColor: C.neonBorder }]}>
              <Text style={[styles.badgeText, { color: C.neon }]}>{card.banca}</Text>
            </View>
            <View style={[styles.badge, { borderColor: 'rgba(255,255,255,0.12)' }]}>
              <Text style={[styles.badgeText, { color: diffColor }]}>{card.dificuldade}</Text>
            </View>
          </View>

          {/* Conteúdo central */}
          <View style={styles.cardCenter}>
            <View style={[styles.iconCircle, { backgroundColor: C.neonDim }]}>
              <BookOpen color={C.neon} size={30} strokeWidth={1.5} />
            </View>
            <Text style={styles.cardFaceLabel}>TERMO</Text>
            <Text style={[styles.cardTermText, { fontSize: Math.round(24 * fontScale) }]}>{card.frente}</Text>
            <Text style={styles.cardMateriaText}>{card.materia}</Text>
          </View>

          {/* Rodapé */}
          <View style={styles.cardFooter}>
            <Text style={styles.hintText}>Toque para revelar ↑</Text>
            <Text style={styles.counterText}>{index + 1} / {total}</Text>
          </View>
        </Animated.View>

        {/* ═══ VERSO ════════════════════════════════════════════════════ */}
        <Animated.View style={[styles.card, { width: CARD_W, height: CARD_H, backgroundColor: C.cardBack, borderColor: C.purpleBorder }, backStyle]}>
          {/* Tags */}
          <View style={styles.cardTopRow}>
            <View style={[styles.badge, { borderColor: C.purpleBorder }]}>
              <Text style={[styles.badgeText, { color: C.purpleLight }]}>{card.banca}</Text>
            </View>
            <View style={[styles.badge, { borderColor: 'rgba(255,255,255,0.12)' }]}>
              <Text style={[styles.badgeText, { color: diffColor }]}>{card.dificuldade}</Text>
            </View>
          </View>

          {/* Conteúdo central com scroll para textos longos */}
          <View style={styles.cardCenter}>
            <View style={[styles.iconCircleSmall, { backgroundColor: C.purpleDim }]}>
              <Brain color={C.purpleLight} size={20} strokeWidth={1.5} />
            </View>
            <Text style={[styles.cardFaceLabel, { color: C.purpleLight, marginBottom: 8 }]}>DEFINIÇÃO</Text>
            <ScrollView
              nestedScrollEnabled={true}
              style={{ width: '100%', flexGrow: 0 }}
              contentContainerStyle={{ paddingHorizontal: 4, paddingBottom: 4 }}
              showsVerticalScrollIndicator={false}
              bounces={false}
            >
              <Text style={[styles.cardBodyText, { fontSize: Math.round(13 * fontScale), lineHeight: Math.round(20 * fontScale) }]}>{card.verso}</Text>
            </ScrollView>
          </View>

          {/* Rodapé */}
          <View style={styles.cardFooter}>
            <Text style={styles.hintText}>← Revisar  ·  Já sei →</Text>
            <Text style={styles.counterText}>{index + 1} / {total}</Text>
          </View>
        </Animated.View>

      </Animated.View>
    </GestureDetector>
  );
});

// ─────────────────────────────────────────────────────────────────────────────
//  COMPONENTE: Modal de Filtros
// ─────────────────────────────────────────────────────────────────────────────
function FilterModal({ visible, onClose, bancas, materias, niveis, onToggleBanca, onToggleMateria, onToggleNivel, onClear }) {
  const insets = useSafeAreaInsets();
  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <View style={styles.modalOverlay}>
        <View style={[styles.modalSheet, { paddingBottom: Math.max(insets.bottom + 12, 20) }]}>

          {/* Cabeçalho */}
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>Filtros</Text>
            <TouchableOpacity onPress={onClear} style={styles.modalClearBtn}>
              <Text style={styles.modalClearText}>Limpar</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={onClose} style={styles.modalCloseBtn}>
              <X color={C.textDim} size={20} />
            </TouchableOpacity>
          </View>

          <ScrollView showsVerticalScrollIndicator={false} bounces={false} keyboardShouldPersistTaps="handled">
            {/* Banca */}
            <Text style={styles.filterGroupLabel}>BANCA</Text>
            <View style={styles.chipsRow}>
              {BANCAS.filter((b) => b !== 'Todas').map((b) => {
                const active = bancas.has(b);
                return (
                  <TouchableOpacity
                    key={b}
                    style={[styles.chip, active && styles.chipActive]}
                    onPress={() => onToggleBanca(b)}
                  >
                    <Text style={[styles.chipText, active && styles.chipTextActive]}>{b}</Text>
                  </TouchableOpacity>
                );
              })}
            </View>

            {/* Matéria */}
            <Text style={[styles.filterGroupLabel, { marginTop: 22 }]}>MATÉRIA</Text>
            <View style={[styles.chipsRow, { marginBottom: 8 }]}>
              {MATERIAS.filter((m) => m !== 'Todas').map((m) => {
                const active = materias.has(m);
                return (
                  <TouchableOpacity
                    key={m}
                    style={[styles.chip, active && styles.chipActive]}
                    onPress={() => onToggleMateria(m)}
                  >
                    <Text style={[styles.chipText, active && styles.chipTextActive]}>{m}</Text>
                  </TouchableOpacity>
                );
              })}
            </View>

            {/* Nível */}
            <Text style={[styles.filterGroupLabel, { marginTop: 22 }]}>NÍVEL DO CONCURSO</Text>
            <View style={[styles.chipsRow, { marginBottom: 8 }]}>
              {['Médio', 'Superior'].map((n) => {
                const active = niveis.has(n);
                const activeStyle = n === 'Superior'
                  ? { backgroundColor: C.purpleDim, borderColor: C.purpleBorder }
                  : { backgroundColor: C.neonDim, borderColor: C.neonBorder };
                const activeTextColor = n === 'Superior' ? C.purpleLight : C.neon;
                return (
                  <TouchableOpacity
                    key={n}
                    style={[styles.chip, active && activeStyle]}
                    onPress={() => onToggleNivel(n)}
                  >
                    <Text style={[styles.chipText, active && { color: activeTextColor }]}>{n}</Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </ScrollView>

          <TouchableOpacity style={styles.applyBtn} onPress={onClose}>
            <Text style={styles.applyBtnText}>Aplicar Filtros</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
//  COMPONENTE: DeckProgressBar
// ─────────────────────────────────────────────────────────────────────────────
function DeckProgressBar({ total, remaining, fontScale }) {
  const done      = total - remaining;
  const targetPct = total > 0 ? done / total : 0;
  const animPct   = useSharedValue(0);

  useEffect(() => {
    animPct.value = withTiming(targetPct, { duration: 550 });
  }, [targetPct]);

  const fillStyle = useAnimatedStyle(() => ({
    width: `${animPct.value * 100}%`,
  }));

  return (
    <View style={styles.dpWrap}>
      <View style={styles.dpTopRow}>
        <View>
          <Text style={[styles.dpRemNum, { fontSize: Math.round(30 * fontScale) }]}>{remaining}</Text>
          <Text style={styles.dpRemLabel}>cards restantes</Text>
        </View>
        <View style={styles.dpRight}>
          <Text style={styles.dpDone}>
            {done}{' '}
            <Text style={styles.dpDoneLabel}>concluídos</Text>
          </Text>
          <Text style={styles.dpPct}>{Math.round(targetPct * 100)}%</Text>
        </View>
      </View>
      <View style={styles.dpTrack}>
        <Animated.View style={[styles.dpFill, fillStyle]} />
      </View>
    </View>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
//  COMPONENTE: Estado vazio / Deck concluído
// ─────────────────────────────────────────────────────────────────────────────
function EmptyState({ message, onReset, resetLabel = 'Reiniciar Deck' }) {
  return (
    <View style={styles.emptyState}>
      <Layers color={C.neon} size={64} strokeWidth={1} />
      <Text style={styles.emptyText}>{message}</Text>
      <TouchableOpacity style={styles.resetBtn} onPress={onReset}>
        <RotateCcw color={C.bg} size={17} />
        <Text style={styles.resetBtnText}>{resetLabel}</Text>
      </TouchableOpacity>
    </View>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
//  COMPONENTE: Tour guiado (primeiro uso)
// ─────────────────────────────────────────────────────────────────────────────
const TOUR_STEPS = [
  {
    title: 'Toque para revelar a resposta',
    body: 'Veja o termo na frente. Pense na resposta, depois toque para revelar a definição no verso. Assim você testa sua memória de verdade.',
    tip: 'Dica: pense antes de olhar a resposta — faz enorme diferença na retenção!',
  },
  {
    title: 'Marque o que você já sabe',
    body: 'Deslize para a DIREITA (→) se você acertou e já domina aquele conteúdo. Ele sai de circulação para focar no que falta.',
    tip: 'Deslize rápido e com decisão. Sem receio — você sempre pode reabrir depois.',
  },
  {
    title: 'Marque o que precisa revisar',
    body: 'Deslize para a ESQUERDA (←) se errou ou não tem certeza. Ele volta pro deck para revisar. Use Filtros para focar em uma matéria por vez.',
    tip: 'Você também pode usar os botões "Revisar" e "Já Sei" no rodapé — útil para quem prefere tocar em vez de deslizar.',
  },
  {
    title: 'Use Filtros para estudar com foco',
    body: 'Clique no botão "Filtrar por matéria ou banca" para escolher exatamente o que estudar. Combine banca, matéria e nível para sessões estratégicas.',
    tip: 'Exemplo: estude só "Redes de Computadores" com a banca "CESPE" para ficar fera naquele tema específico.',
  },
  {
    title: 'Reinicie o deck a qualquer momento',
    body: 'Segure (long press) a BARRA DE PROGRESSO por alguns segundos para resetar todos os cards. No modo Revisão SRS, o long press encerra a revisão e volta ao deck normal.',
    tip: 'O reset zera seu progresso apenas no filtro atual — se tiver filtros ativos, só aqueles cards são resetados.',
  },
  {
    title: 'Modo "Só Revisar" — domine suas fraquezas',
    body: 'Depois de marcar cards como "Revisar", toque em "Só Revisar" no menu inferior para estudar APENAS os cards que você errou.',
    tip: 'Estratégia vencedora: estude um deck inteiro, depois use "Só Revisar" para consolidar os erros. Repita até dominar!',
  },
  {
    title: 'Revisão Espaçada (SRS) — estude de forma científica',
    body: 'O app usa o algoritmo SM-2 para agendar revisões no momento certo. Quando há cards para revisar, aparece um botão 📅 no topo com a contagem. Toque nele para entrar no modo Revisão e estudar só os cards vencidos.',
    tip: 'Acertar um card adia a próxima revisão (1 → 6 → 15 → ... dias). Errar reinicia o ciclo. Estude todos os dias para maximizar a retenção!',
  },
  {
    title: 'Sequência diária — mantenha o ritmo',
    body: 'A cada dia que você estuda, sua sequência (🔥) cresce no topo do app. O app envia um lembrete às 20h caso você ainda não tenha estudado, com mensagem personalizada pela sua sequência.',
    tip: 'Não quebre a sequência! Estudar 10 minutos por dia todos os dias supera uma maratona de estudo semanal.',
  },
  {
    title: 'Embaralhe para variar seu estudo',
    body: 'Toque no ícone de shuffle (↻) no topo para embaralhar os cards. Assim você não decora a ordem — testa memória de verdade.',
    tip: 'Use embaralhe quando já conhecer bem um deck. No início, a ordem pode ajudar a criar contexto.',
  },
  {
    title: 'Funcionalidades premium',
    body: 'No topo você tem: Simulados (prova em tempo real), Cards Personalizados (adicione seus próprios cards) e Shuffle. Reabra este tour a qualquer hora com long press no título "FLASHCARDS TI".',
    tip: 'Alguns recursos são premium — estude gratuitamente com os cards fornecidos ou adquira o premium para acesso permanente!',
  },
];

function TourModal({ visible, step, onNext, onClose }) {
  const insets = useSafeAreaInsets();
  const current = TOUR_STEPS[step] ?? TOUR_STEPS[0];
  const isLast = step >= TOUR_STEPS.length - 1;

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <View style={styles.tourOverlay}>
        <View style={[styles.tourSheet, { paddingBottom: Math.max(insets.bottom + 14, 20) }]}>
          <View style={styles.tourTopRow}>
            <View style={styles.tourStepBadge}>
              <Text style={styles.tourStepText}>Passo {step + 1} de {TOUR_STEPS.length}</Text>
            </View>
            <TouchableOpacity onPress={onClose} style={styles.tourSkipBtn}>
              <Text style={styles.tourSkipText}>Pular</Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.tourTitle}>{current.title}</Text>
          <Text style={styles.tourBody}>{current.body}</Text>

          <View style={styles.tourTipBox}>
            <Text style={styles.tourTipLabel}>DICA</Text>
            <Text style={styles.tourTipText}>{current.tip}</Text>
          </View>

          <View style={styles.tourDotsRow}>
            {TOUR_STEPS.map((_, idx) => (
              <View
                key={`tour-dot-${idx}`}
                style={[styles.tourDot, idx === step && styles.tourDotActive]}
              />
            ))}
          </View>

          <TouchableOpacity style={styles.tourNextBtn} onPress={onNext}>
            <Text style={styles.tourNextText}>{isLast ? 'Começar a estudar' : 'Próximo'}</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
//  COMPONENTE: ActionBar — botões que somem/aparecem
// ─────────────────────────────────────────────────────────────────────────────
function ActionBar({ buttonsAnim, buttonsVisible, onToggle, onRevisar, onJaSei, navBarHeight = 0 }) {
  const insets = useSafeAreaInsets();
  const slideStyle = useAnimatedStyle(() => ({
    opacity: buttonsAnim.value,
    maxHeight: interpolate(buttonsAnim.value, [0, 1], [0, 120], Extrapolation.CLAMP),
    overflow: 'hidden',
  }));

  const bottomPad = Math.max(insets.bottom, navBarHeight, 16);

  return (
    <View style={[styles.actionBarWrap, { paddingBottom: bottomPad }]}>
      {/* Handle: sempre visível, toggle ao tocar */}
      <TouchableOpacity style={styles.actionHandle} onPress={onToggle} activeOpacity={0.6}>
        <View style={styles.actionHandlePill} />
        <Text style={styles.actionHandleHint}>
          {buttonsVisible ? 'toque para ocultar botões' : '← deslize o card →  ou toque aqui'}
        </Text>
      </TouchableOpacity>

      {/* Botões animados */}
      <Animated.View style={[styles.actions, slideStyle]} pointerEvents={buttonsVisible ? 'auto' : 'none'}>
        <TouchableOpacity style={styles.actionBtnSecondary} onPress={onRevisar} activeOpacity={0.65}>
          <XCircle color={C.red} size={21} />
          <Text style={[styles.actionLbl, { color: C.red }]}>Revisar</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionBtnPrimary} onPress={onJaSei} activeOpacity={0.75}>
          <CheckCircle color={C.neon} size={21} />
          <Text style={[styles.actionLbl, { color: C.neon }]}>Já Sei</Text>
        </TouchableOpacity>
      </Animated.View>
    </View>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
//  APP PRINCIPAL
// ─────────────────────────────────────────────────────────────────────────────
const STORAGE_KEY         = `${APP_STORAGE_PREFIX}:progress`;
const STORAGE_FILTERS_KEY = `${APP_STORAGE_PREFIX}:filters`;
const STORAGE_TOUR_KEY    = `${APP_STORAGE_PREFIX}:tour_seen_v1`;
const STORAGE_SIMULADO_UNLOCK_KEY = `${APP_STORAGE_PREFIX}:simulado_unlocked_until`;
const STORAGE_NO_ADS_PROMO_KEY   = `${APP_STORAGE_PREFIX}:no_ads_promo_last_shown`;
const NO_ADS_PROMO_COOLDOWN_MS   = __DEV__ ? 0 : 3 * 24 * 60 * 60 * 1000; // dev: sempre mostra | prod: 3 dias
const STORAGE_SRS_KEY          = `${APP_STORAGE_PREFIX}:srs_data`;
const STORAGE_DAILY_STREAK_KEY = `${APP_STORAGE_PREFIX}:daily_streak`;

// ── Utilitário: Fisher-Yates shuffle ─────────────────────────────────────────
function shuffleArray(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function App() {
  const layout = useLayout();
  const [bancaFilter,    setBancaFilter]   = useState(new Set());
  const [materiaFilter,  setMateriaFilter] = useState(new Set());
  const [nivelFilter,    setNivelFilter]   = useState(new Set());
  const [reviewOnly,     setReviewOnly]    = useState(false);
  const [showFilters,    setShowFilters]   = useState(false);
  const [showTour,       setShowTour]      = useState(false);
  const [tourStep,       setTourStep]      = useState(0);
  const [buttonsVisible, setButtonsVisible] = useState(true);
  const [shuffled,       setShuffled]      = useState(false);
  const [shuffleOrder,   setShuffleOrder]  = useState([]);
  const [reviewSnapshot,    setReviewSnapshot]    = useState([]);
  const [reviewQueue,       setReviewQueue]       = useState([]); // fila rotativa do modo Só Revisar
  const [streak,            setStreak]            = useState(0);
  const [srsMode,           setSrsMode]           = useState(false);
  const [srsQueue,          setSrsQueue]          = useState([]);
  const srsInitialCountRef = useRef(0);
  const srsAlertShownRef   = useRef(false);
  const buttonsAnim = useSharedValue(1);

  // ── SRS (Repetição Espaçada) ──────────────────────────────────────────────
  const { srsData, updateCard, getDueIds, srsLoaded } = useSRS(STORAGE_SRS_KEY);

  // ── Sequência diária + Notificações ─────────────────────────────────────
  const { dailyStreak, studiedToday, markStudied, loaded: dailyStreakLoaded } = useDailyStreak(STORAGE_DAILY_STREAK_KEY);
  const { scheduleReminder } = useStudyReminder();

  const dueCount = useMemo(() => {
    const now = Date.now();
    return CARDS.reduce((n, c) => {
      const e = srsData[c.id];
      return n + (e && e.nextReview <= now ? 1 : 0);
    }, 0);
  }, [srsData]);

  // Debug: log quando frequency config é carregado
  useEffect(() => {
    if (frequencyConfigLoaded) {
      console.log('[AdOptimization] Frequency config carregado:', {
        interstitialMinInterval,
        appOpenMinInterval,
        maxInterstitialsPerDay,
      });
    }
  }, [frequencyConfigLoaded, interstitialMinInterval, appOpenMinInterval, maxInterstitialsPerDay]);

  // Agenda/atualiza lembrete diário na primeira abertura (após dados carregados)
  useEffect(() => {
    if (!dailyStreakLoaded || !srsLoaded) return;
    scheduleReminder({ hour: 20, minute: 0, streak: dailyStreak, dueCount });
  // Só roda uma vez ao carregar — não reagenda a cada swipe
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dailyStreakLoaded, srsLoaded]);

  // ── Premium / IAP ─────────────────────────────────────────────────────────
  const premium = usePremium();
  const { 
    interstitialAdId, appOpenAdId, rewardedAdId, consentResolved, canRequestAds, requestNonPersonalizedAdsOnly,
    frequencyConfig, frequencyConfigLoaded 
  } = useAdMob();
  const shouldShowAds = consentResolved && canRequestAds && !premium.loading && !premium.hasAnyPremium;
  
  // Valores dinâmicos de frequency capping (do Firebase Remote Config, com fallback)
  const interstitialMinInterval = frequencyConfig?.interstitial_min_interval_ms || 300000; // 5 min
  const appOpenMinInterval = frequencyConfig?.app_open_min_interval_ms || 600000; // 10 min
  const maxInterstitialsPerDay = frequencyConfig?.max_interstitials_per_day || 5;
  const interstitialRef = useRef(null);
  const interstitialReadyRef = useRef(false);
  const lastInterstitialAtRef = useRef(0);
  const interstitialShownForCompletionRef = useRef(false);
  const cardsSinceLastAdRef = useRef(0);
  
  // Frequency tracking para respeitar limites diários de interstitials
  const interstitialTracker = useAdFrequencyTracker('INTERSTITIAL', maxInterstitialsPerDay);
  
  // Ad expiry validation
  const interstitialValidationRef = useRef(null);
  
  const appOpenRef = useRef(null);
  const appOpenReadyRef = useRef(false);
  const lastAppOpenAtRef = useRef(0);
  const rewardedRef = useRef(null);
  const rewardedReadyRef = useRef(false);
  const [simuladoUnlockedUntil, setSimuladoUnlockedUntil] = useState(0);
  const rewardedEarnedRef = useRef(false);
  const [showStore,       setShowStore]       = useState(false);
  const [showCustomCards, setShowCustomCards] = useState(false);
  const [showSimulado,    setShowSimulado]    = useState(false);
  const [showNoAdsPromo,  setShowNoAdsPromo]  = useState(false);

  // Verifica se o Simulado foi desbloqueado temporariamente via rewarded ad
  const isSimuladoTempUnlocked = simuladoUnlockedUntil > Date.now();

  function openPremiumFeature(hasFeature, setter) {
    if (hasFeature) { setter(true); }
    else { setShowStore(true); }
  }

  // Abre Simulado: premium direto, ou rewarded unlock temporário, ou oferece ad/loja
  function openSimulado() {
    if (premium.hasSimulado || isSimuladoTempUnlocked) {
      setShowSimulado(true);
      return;
    }
    // Oferece assistir ad para desbloquear por 1h
    if (rewardedReadyRef.current && rewardedRef.current) {
      Alert.alert(
        'Modo Simulado',
        'Assista um anúncio para desbloquear o Simulado por 1 hora, ou adquira o Premium para acesso permanente.',
        [
          { text: 'Cancelar', style: 'cancel' },
          { text: 'Premium', onPress: () => setShowStore(true) },
          {
            text: 'Assistir anúncio',
            onPress: () => {
              try { rewardedRef.current.show(); } catch { Alert.alert('Anúncio indisponível', 'Não foi possível carregar o anúncio. Tente novamente mais tarde.'); }
            },
          },
        ],
      );
    } else {
      setShowStore(true);
    }
  }

  // ── SRS: iniciar / encerrar modo de revisão ────────────────────────────
  const startSrsMode = useCallback(() => {
    const dueIds = getDueIds(CARDS.map((c) => c.id));
    if (dueIds.length === 0) {
      Alert.alert('Sem revisões hoje', 'Nenhum card agendado para hoje. Continue amanhã!');
      return;
    }
    // Embaralha a fila de revisão
    const shuffled_ = [...dueIds].sort(() => Math.random() - 0.5);
    srsInitialCountRef.current = shuffled_.length;
    setSrsQueue(shuffled_);
    setSrsMode(true);
    setReviewOnly(false);
    setReviewSnapshot([]);
    setReviewQueue([]);
  }, [getDueIds]);

  const endSrsMode = useCallback(() => {
    setSrsMode(false);
    setSrsQueue([]);
    srsInitialCountRef.current = 0;
  }, []);

  // Alerta ao abrir o app se há revisões pendentes
  useEffect(() => {
    if (!srsLoaded || srsAlertShownRef.current) return;
    const dueIds = getDueIds(CARDS.map((c) => c.id));
    if (dueIds.length === 0) return;
    srsAlertShownRef.current = true;
    Alert.alert(
      '📅 Revisões pendentes',
      `${dueIds.length} card${dueIds.length > 1 ? 's' : ''} aguarda${dueIds.length > 1 ? 'm' : ''} revisão hoje!`,
      [
        { text: 'Depois', style: 'cancel' },
        { text: 'Revisar agora', onPress: startSrsMode },
      ],
    );
  }, [srsLoaded, getDueIds, startSrsMode]);

  const closeTour = useCallback((saveSeen = true) => {
    setShowTour(false);
    setTourStep(0);
    if (saveSeen) {
      AsyncStorage.setItem(STORAGE_TOUR_KEY, '1').catch(() => {});
    }
  }, []);

  const openTour = useCallback(() => {
    setTourStep(0);
    setShowTour(true);
  }, []);

  const nextTourStep = useCallback(() => {
    if (tourStep >= TOUR_STEPS.length - 1) {
      closeTour(true);
      return;
    }
    setTourStep((prev) => prev + 1);
  }, [tourStep, closeTour]);

  // progress: { [cardId]: 'know' | 'review' }
  const [progress,       setProgress]      = useState({});
  const [loaded,         setLoaded]        = useState(false);

  const [navBarHeight, setNavBarHeight] = useState(0);
  const [deckAreaHeight, setDeckAreaHeight] = useState(null);

  // ── Modo imersivo: esconde barra de navegação do Android ──────────────────
  useEffect(() => {
    const hideNavBar = async () => {
      try {
        const h = await NavigationBar.getHeightAsync();
        setNavBarHeight(h ?? 0);
        await NavigationBar.setVisibilityAsync('hidden');
        await NavigationBar.setBehaviorAsync('overlay-swipe');
      } catch (_) {}
    };
    hideNavBar();
    // Re-esconde quando o app volta ao foreground (swipe acidental reexibe a nav bar)
    const sub = AppState.addEventListener('change', (state) => {
      if (state === 'active') hideNavBar();
    });
    return () => sub.remove();
  }, []);

  // ── Carrega progresso e filtros salvos ao abrir o app ───────────────────
  useEffect(() => {
    Promise.all([
      AsyncStorage.getItem(STORAGE_KEY),
      AsyncStorage.getItem(STORAGE_FILTERS_KEY),
      AsyncStorage.getItem(STORAGE_TOUR_KEY),
      AsyncStorage.getItem(STORAGE_SIMULADO_UNLOCK_KEY),
    ])
      .then(([rawProgress, rawFilters, rawTourSeen, rawSimuladoUnlock]) => {
        if (rawProgress) {
          try {
            const parsed = JSON.parse(rawProgress);
            if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
              setProgress(parsed);
            }
          } catch {}
        }
        if (rawFilters) {
          try {
            const { bancas, materias, niveis } = JSON.parse(rawFilters);
            if (Array.isArray(bancas))   setBancaFilter(new Set(bancas));
            if (Array.isArray(materias)) setMateriaFilter(new Set(materias));
            if (Array.isArray(niveis))   setNivelFilter(new Set(niveis));
          } catch {}
        }
        if (rawTourSeen !== '1') {
          setShowTour(true);
          // Primeiro lançamento: adia o App Open em APP_OPEN_MIN_INTERVAL_MS
          // para que o usuário não seja interrompido por anúncio na primeira abertura.
          lastAppOpenAtRef.current = Date.now();
        }
        if (rawSimuladoUnlock) {
          const ts = Number(rawSimuladoUnlock);
          if (ts > Date.now()) setSimuladoUnlockedUntil(ts);
        }
      })
      .catch(() => {})
      .finally(() => setLoaded(true));
  }, []);

  // ── Persiste progresso toda vez que muda ──────────────────────────────────
  useEffect(() => {
    if (!loaded) return;
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(progress)).catch(() => {});
  }, [progress, loaded]);

  // ── Persiste filtros toda vez que mudam ───────────────────────────────────
  useEffect(() => {
    if (!loaded) return;
    AsyncStorage.setItem(STORAGE_FILTERS_KEY, JSON.stringify({
      bancas: [...bancaFilter],
      materias: [...materiaFilter],
      niveis: [...nivelFilter],
    })).catch(() => {});
  }, [bancaFilter, materiaFilter, nivelFilter, loaded]);

  // Cards filtrados — apenas banca e matéria (estável, não depende de progress)
  const filteredCards = useMemo(() =>
    CARDS.filter((c) =>
      (bancaFilter.size   === 0 || bancaFilter.has(c.banca)) &&
      (materiaFilter.size === 0 || materiaFilter.has(c.materia)) &&
      (nivelFilter.size   === 0 || nivelFilter.has(c.nivel))
    ),
    [bancaFilter, materiaFilter, nivelFilter]
  );

  // No modo Só Revisar usa o snapshot capturado ao entrar (lista fixa);
  // caso contrário usa filteredCards normalmente.
  const deckBase = useMemo(() => {
    if (!reviewOnly) return filteredCards;
    return reviewSnapshot
      .map((id) => filteredCards.find((c) => c.id === id))
      .filter(Boolean);
  }, [reviewOnly, reviewSnapshot, filteredCards]);

  // Ordem embaralhada — recalculada quando deckBase muda ou shuffle ativa
  const orderedCards = useMemo(() => {
    if (!shuffled) return deckBase;
    // Usa Map para lookup O(1) — evita O(n²) com find/some
    const deckMap = new Map(deckBase.map((c) => [c.id, c]));
    const isValid =
      shuffleOrder.length === deckBase.length &&
      shuffleOrder.every((id) => deckMap.has(id));
    if (isValid) {
      return shuffleOrder.map((id) => deckMap.get(id)).filter(Boolean);
    }
    return deckBase;
  }, [shuffled, shuffleOrder, deckBase]);

  // Cards ainda não avaliados
  // Modo SRS: fila de revisões vencidas
  // Modo Só Revisar: fila rotativa
  // Modo normal: cards sem progresso
  const remaining = useMemo(() => {
    if (srsMode) {
      const cardMap = new Map(CARDS.map((c) => [c.id, c]));
      return srsQueue.map((id) => cardMap.get(id)).filter(Boolean);
    }
    if (reviewOnly) {
      const cardMap = new Map(filteredCards.map((c) => [c.id, c]));
      return reviewQueue.map((id) => cardMap.get(id)).filter(Boolean);
    }
    return orderedCards.filter((c) => !progress[c.id]);
  }, [srsMode, srsQueue, reviewOnly, reviewQueue, filteredCards, orderedCards, progress]);

  // Stats derivadas do progresso salvo (apenas cards do filtro atual)
  const stats = useMemo(() => {
    return filteredCards.reduce(
      (acc, c) => {
        if (progress[c.id] === 'know')   acc.know   += 1;
        if (progress[c.id] === 'review') acc.review += 1;
        return acc;
      },
      { know: 0, review: 0 }
    );
  }, [filteredCards, progress]);

  const currentCard = remaining[0];
  const nextCard    = remaining[1];

  // ── Handlers ─────────────────────────────────────────────────────────────
  // Tenta exibir interstitial a cada N cards estudados (com cooldown).
  const tryShowInterstitialByCards = useCallback(() => {
    if (!shouldShowAds) return;
    cardsSinceLastAdRef.current += 1;
    if (cardsSinceLastAdRef.current < INTERSTITIAL_CARD_INTERVAL) return;
    const now = Date.now();
    if (now - lastInterstitialAtRef.current < interstitialMinInterval) return;
    const ad = interstitialRef.current;
    if (!ad || !interstitialReadyRef.current) return;
    
    // Verificar frequency cap diário
    interstitialTracker.canShow().then(async (canShow) => {
      if (!canShow) {
        console.log('[AdFrequency] Limite de interstitials atingido hoje');
        return;
      }
      
      try {
        ad.show();
        cardsSinceLastAdRef.current = 0;
        lastInterstitialAtRef.current = now;
        
        // Registrar exibição no tracker
        await interstitialTracker.recordShow();
        const status = await interstitialTracker.getStatus();
        console.log('[AdFrequency] Interstitial:', status);
      } catch {
        // Falha silenciosa
      }
    }).catch(console.error);
  }, [shouldShowAds, interstitialMinInterval, interstitialTracker]);

  const handleSwipeRight = useCallback((id) => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    updateCard(id, true); // SRS: agenda próxima revisão
    setStreak((s) => s + 1);
    if (!studiedToday) {
      markStudied().then((newStreak) => {
        if (newStreak != null) scheduleReminder({ hour: 20, minute: 0, streak: newStreak, dueCount });
      });
    }
    if (srsMode) {
      setSrsQueue((prev) => prev.slice(1));
    } else {
      setProgress((prev) => ({ ...prev, [id]: 'know' }));
      if (reviewOnly) {
        setReviewQueue((prev) => prev.slice(1));
      }
    }
    tryShowInterstitialByCards();
  }, [srsMode, reviewOnly, tryShowInterstitialByCards, updateCard, studiedToday, markStudied, scheduleReminder, dueCount]);

  const handleSwipeLeft = useCallback((id) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    updateCard(id, false); // SRS: agenda para amanhã
    setStreak(0);
    if (!studiedToday) {
      markStudied().then((newStreak) => {
        if (newStreak != null) scheduleReminder({ hour: 20, minute: 0, streak: newStreak, dueCount });
      });
    }
    if (srsMode) {
      // Move o card errado para o fim da fila (retry); se for o último, encerra a sessão
      setSrsQueue((prev) => prev.length > 1 ? [...prev.slice(1), prev[0]] : []);
    } else if (reviewOnly) {
      setReviewQueue((prev) => prev.length > 1 ? [...prev.slice(1), prev[0]] : prev);
    } else {
      setProgress((prev) => ({ ...prev, [id]: 'review' }));
    }
    tryShowInterstitialByCards();
  }, [srsMode, reviewOnly, tryShowInterstitialByCards, updateCard, studiedToday, markStudied, scheduleReminder, dueCount]);

  const handleReset = useCallback(() => {
    setProgress((prev) => {
      const next = { ...prev };
      filteredCards.forEach((c) => delete next[c.id]);
      return next;
    });
    setStreak(0);
    // Sai do modo Só Revisar ao reiniciar para não ficar preso na tela de conclusão
    if (reviewOnly) {
      setReviewOnly(false);
      setReviewSnapshot([]);
      setReviewQueue([]);
    }
  }, [filteredCards, reviewOnly]);

  const handleResetConfirm = useCallback(() => {
    const count = filteredCards.filter((c) => progress[c.id]).length;
    if (count === 0) { handleReset(); return; }
    Alert.alert(
      'Reiniciar deck?',
      `Isso vai apagar o progresso de ${count} card${count > 1 ? 's' : ''} ${filteredCards.length < CARDS.length ? 'neste filtro' : 'do deck inteiro'}. Essa ação não pode ser desfeita.`,
      [
        { text: 'Cancelar', style: 'cancel' },
        { text: 'Reiniciar', style: 'destructive', onPress: handleReset },
      ],
      { cancelable: true }
    );
  }, [filteredCards, progress, handleReset]);

  const handleToggleBanca = useCallback((b) => {
    setBancaFilter((prev) => {
      const next = new Set(prev);
      next.has(b) ? next.delete(b) : next.add(b);
      return next;
    });
  }, []);

  const handleToggleMateria = useCallback((m) => {
    setMateriaFilter((prev) => {
      const next = new Set(prev);
      next.has(m) ? next.delete(m) : next.add(m);
      return next;
    });
  }, []);

  const handleToggleNivel = useCallback((n) => {
    setNivelFilter((prev) => {
      const next = new Set(prev);
      next.has(n) ? next.delete(n) : next.add(n);
      return next;
    });
  }, []);

  const handleClearFilters = useCallback(() => {
    setBancaFilter(new Set());
    setMateriaFilter(new Set());
    setNivelFilter(new Set());
    setReviewOnly(false);
    setReviewSnapshot([]);
    setReviewQueue([]);
  }, []);

  const handleShuffle = useCallback(() => {
    const next = !shuffled;
    setShuffled(next);
    if (next) {
      setShuffleOrder(shuffleArray(deckBase).map((c) => c.id));
    } else {
      setShuffleOrder([]);
    }
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  }, [shuffled, deckBase]);

  // Re-embaralha automaticamente quando deckBase muda (filtros/reviewOnly) e shuffle está ativo
  useEffect(() => {
    if (!shuffled || deckBase.length === 0) return;
    const deckMap = new Map(deckBase.map((c) => [c.id, c]));
    const stale =
      shuffleOrder.length !== deckBase.length ||
      !shuffleOrder.every((id) => deckMap.has(id));
    if (stale) {
      setShuffleOrder(shuffleArray(deckBase).map((c) => c.id));
    }
  }, [shuffled, deckBase, shuffleOrder]);

  const toggleButtons = useCallback(() => {
    const next = !buttonsVisible;
    setButtonsVisible(next);
    buttonsAnim.value = withSpring(next ? 1 : 0, { damping: 18, stiffness: 160 });
    Haptics.selectionAsync();
  }, [buttonsVisible, buttonsAnim]);

  const isFinished = remaining.length === 0 && (srsMode ? srsInitialCountRef.current > 0 : orderedCards.length > 0);
  const noCards    = !srsMode && orderedCards.length === 0;
  const filtersOn  = bancaFilter.size > 0 || materiaFilter.size > 0 || nivelFilter.size > 0 || reviewOnly;
  const cardIndex  = srsMode
    ? srsInitialCountRef.current - remaining.length
    : orderedCards.length - remaining.length;

  // Pré-carrega e mantém interstitial pronto para exibir somente em momentos naturais.
  useEffect(() => {
    if (!shouldShowAds || !SafeInterstitialAd || !SafeAdEventType || !interstitialAdId) {
      interstitialRef.current = null;
      interstitialReadyRef.current = false;
      return;
    }

    const unitId = __DEV__ && SafeTestIds?.INTERSTITIAL ? SafeTestIds.INTERSTITIAL : interstitialAdId;
    const ad = SafeInterstitialAd.createForAdRequest(unitId, {
      requestNonPersonalizedAdsOnly,
    });
    interstitialRef.current = ad;
    interstitialReadyRef.current = false;
    interstitialValidationRef.current = createAdValidation('INTERSTITIAL');

    const unsubLoaded = ad.addAdEventListener(SafeAdEventType.LOADED, () => {
      interstitialReadyRef.current = true;
      
      // Validação de expiração: se ad expirou, recarregar
      if (interstitialValidationRef.current?.isExpired?.()) {
        console.log('[AdExpiry] Interstitial expirou, recarregando');
        ad.load();
        return;
      }
      
      console.log('[AdMob] Interstitial carregado');
      logAdStatus('INTERSTITIAL', interstitialValidationRef.current);
    });

    const reload = () => {
      interstitialReadyRef.current = false;
      interstitialValidationRef.current = createAdValidation('INTERSTITIAL');
      ad.load();
      // Após fechar o interstitial, verifica se deve sugerir remoção de anúncios
      AsyncStorage.getItem(STORAGE_NO_ADS_PROMO_KEY).then((raw) => {
        const last = raw ? Number(raw) : 0;
        if (Date.now() - last >= NO_ADS_PROMO_COOLDOWN_MS) {
          setShowNoAdsPromo(true);
        }
      }).catch(() => {});
    };

    const unsubClosed = ad.addAdEventListener(SafeAdEventType.CLOSED, reload);
    const unsubError = ad.addAdEventListener(SafeAdEventType.ERROR, (e) => {
      console.warn('[AdMob] Interstitial falhou a carregar:', e);
      interstitialReadyRef.current = false;
      setTimeout(() => { try { ad.load(); } catch {} }, 30000);
    });

    ad.load();

    return () => {
      unsubLoaded?.();
      unsubClosed?.();
      unsubError?.();
      interstitialRef.current = null;
      interstitialReadyRef.current = false;
    };
  }, [shouldShowAds, interstitialAdId, requestNonPersonalizedAdsOnly]);

  // Exibe interstitial ao concluir deck (somente não premium e com limite de frequência).
  useEffect(() => {
    if (!isFinished) {
      interstitialShownForCompletionRef.current = false;
      return;
    }

    if (!shouldShowAds || interstitialShownForCompletionRef.current) return;

    const now = Date.now();
    if (now - lastInterstitialAtRef.current < interstitialMinInterval) return;

    const interstitial = interstitialRef.current;
    if (!interstitial || !interstitialReadyRef.current) return;

    // Verificar frequency cap diário antes de exibir
    interstitialTracker.canShow().then(async (canShow) => {
      if (!canShow) {
        console.log('[AdFrequency] Limite de interstitials atingido hoje (ao concluir deck)');
        return;
      }

      try {
        interstitial.show();
        interstitialShownForCompletionRef.current = true;
        lastInterstitialAtRef.current = now;
        
        // Registrar exibição no tracker
        await interstitialTracker.recordShow();
      } catch {
        // Falha silenciosa: usuário segue sem bloqueio de fluxo.
      }
    }).catch(console.error);
  }, [isFinished, shouldShowAds, interstitialMinInterval, interstitialTracker]);

  // ── App Open Ad: exibe ao voltar ao foreground (1x por sessão) ────────────
  useEffect(() => {
    if (!shouldShowAds || !SafeAppOpenAd || !SafeAdEventType || !appOpenAdId) {
      appOpenRef.current = null;
      appOpenReadyRef.current = false;
      return;
    }

    const unitId = __DEV__ && SafeTestIds?.APP_OPEN ? SafeTestIds.APP_OPEN : appOpenAdId;
    const ad = SafeAppOpenAd.createForAdRequest(unitId, {
      requestNonPersonalizedAdsOnly,
    });
    appOpenRef.current = ad;
    appOpenReadyRef.current = false;

    const tryShowAppOpen = () => {
      const now = Date.now();
      if (now - lastAppOpenAtRef.current < appOpenMinInterval) return;
      if (!appOpenReadyRef.current || !appOpenRef.current) return;
      try {
        appOpenRef.current.show();
        lastAppOpenAtRef.current = now;
      } catch (e) {
        console.warn('[AdMob] AppOpen show error:', e);
      }
    };

    const unsubLoaded = ad.addAdEventListener(SafeAdEventType.LOADED, () => {
      appOpenReadyRef.current = true;
      // Tenta exibir na primeira vez que o anúncio fica pronto (primeiro lançamento)
      tryShowAppOpen();
    });

    const unsubClosed = ad.addAdEventListener(SafeAdEventType.CLOSED, () => {
      appOpenReadyRef.current = false;
      ad.load();
    });

    const unsubError = ad.addAdEventListener(SafeAdEventType.ERROR, (e) => {
      console.warn('[AdMob] AppOpen falhou a carregar:', e);
      appOpenReadyRef.current = false;
      setTimeout(() => { try { ad.load(); } catch {} }, 30000);
    });

    ad.load();

    // Mostra ao voltar do background (cooldown entre exibições)
    const sub = AppState.addEventListener('change', (nextState) => {
      if (nextState === 'active') tryShowAppOpen();
    });

    return () => {
      unsubLoaded?.();
      unsubClosed?.();
      unsubError?.();
      sub?.remove();
      appOpenRef.current = null;
      appOpenReadyRef.current = false;
    };
  }, [shouldShowAds, appOpenAdId, requestNonPersonalizedAdsOnly, appOpenMinInterval]);

  // ── Rewarded Ad: pré-carrega para desbloquear Simulado por 1h ────────────
  useEffect(() => {
    if (!shouldShowAds || !SafeRewardedAd || !SafeRewardedAdEventType || !SafeAdEventType || !rewardedAdId) {
      rewardedRef.current = null;
      rewardedReadyRef.current = false;
      return;
    }

    const unitId = __DEV__ && SafeTestIds?.REWARDED ? SafeTestIds.REWARDED : rewardedAdId;
    const ad = SafeRewardedAd.createForAdRequest(unitId, {
      requestNonPersonalizedAdsOnly,
    });
    rewardedRef.current = ad;
    rewardedReadyRef.current = false;

    const unsubLoaded = ad.addAdEventListener(SafeRewardedAdEventType.LOADED, () => {
      rewardedReadyRef.current = true;
    });

    const unsubEarned = ad.addAdEventListener(SafeRewardedAdEventType.EARNED_REWARD, () => {
      // Marca que o reward foi ganho; Simulado será aberto no CLOSED
      const until = Date.now() + REWARDED_UNLOCK_DURATION_MS;
      setSimuladoUnlockedUntil(until);
      AsyncStorage.setItem(STORAGE_SIMULADO_UNLOCK_KEY, String(until)).catch(() => {});
      rewardedEarnedRef.current = true;
    });

    const unsubClosed = ad.addAdEventListener(SafeAdEventType.CLOSED, () => {
      rewardedReadyRef.current = false;
      if (rewardedEarnedRef.current) {
        rewardedEarnedRef.current = false;
        setShowSimulado(true);
      }
      ad.load();
    });

    const unsubError = ad.addAdEventListener(SafeAdEventType.ERROR, () => {
      rewardedReadyRef.current = false;
      setTimeout(() => { try { ad.load(); } catch {} }, 30000);
    });

    ad.load();

    return () => {
      unsubLoaded?.();
      unsubEarned?.();
      unsubClosed?.();
      unsubError?.();
      rewardedRef.current = null;
      rewardedReadyRef.current = false;
    };
  }, [shouldShowAds, rewardedAdId, requestNonPersonalizedAdsOnly]);

  // Limita altura do card ao espaço real disponível (evita overlap com barra de progresso)
  const effectiveCardH = deckAreaHeight != null && deckAreaHeight > 80
    ? Math.min(layout.cardH, deckAreaHeight - 20)
    : layout.cardH;

  // Memoiza o layout com cardH efetivo — referência estável para React.memo do FlashCard
  const effectiveLayout = useMemo(
    () => ({ ...layout, cardH: effectiveCardH }),
    [layout, effectiveCardH],
  );

  // Tela de carregamento inicial (AsyncStorage)
  const loadingAnim = useSharedValue(0);
  useEffect(() => {
    loadingAnim.value = withRepeat(withTiming(1, { duration: 900 }), -1, true);
  }, []);
  // Para a animação de loading assim que os dados estão prontos
  useEffect(() => {
    if (loaded) cancelAnimation(loadingAnim);
  }, [loaded]);
  const loadingBarStyle = useAnimatedStyle(() => ({
    width: `${interpolate(loadingAnim.value, [0, 1], [20, 85], Extrapolation.CLAMP)}%`,
    opacity: interpolate(loadingAnim.value, [0, 0.5, 1], [0.6, 1, 0.6], Extrapolation.CLAMP),
  }));

  if (!loaded) {
    return (
      <GestureHandlerRootView style={{ flex: 1 }}>
        <View style={{ flex: 1, backgroundColor: C.bg, alignItems: 'center', justifyContent: 'center', gap: 16 }}>
          <Text style={{ fontSize: 28, fontWeight: '900', letterSpacing: 1.5 }}>
            <Text style={{ color: C.neon }}>FLASH</Text>
            <Text style={{ color: C.text }}>CARDS</Text>
            <Text style={{ color: C.textDim }}> TI</Text>
          </Text>
          <Text style={{ color: C.textMuted, fontSize: 12, letterSpacing: 1 }}>Concursos Públicos</Text>
          <View style={{ marginTop: 24, width: 120, height: 3, backgroundColor: C.surface2, borderRadius: 2, overflow: 'hidden' }}>
            <Animated.View style={[{ height: '100%', backgroundColor: C.neon, borderRadius: 2 }, loadingBarStyle]} />
          </View>
        </View>
      </GestureHandlerRootView>
    );
  }

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <StatusBar barStyle="light-content" />
      <SafeAreaView style={styles.root}>

        {/* ── HEADER ──────────────────────────────────────────────────── */}
        <View style={styles.header}>
          <TouchableOpacity onLongPress={openTour} delayLongPress={600}>
            <Text style={styles.headerTitle}>
              <Text style={{ color: C.neon }}>FLASH</Text>
              <Text style={{ color: C.text }}>CARDS</Text>
              <Text style={{ color: C.textDim }}> TI</Text>
            </Text>
            <Text style={styles.headerSub}>Concursos Públicos</Text>
          </TouchableOpacity>
          <View style={styles.headerActions}>
            {/* Streak Diária (dias consecutivos de estudo) */}
            {dailyStreak >= 1 && (
              <View style={[styles.streakBadge, studiedToday && styles.streakBadgeActive]}>
                <Flame color={studiedToday ? C.neon : C.gold} size={14} />
                <Text style={[styles.streakText, studiedToday && { color: C.neon }]}>
                  {dailyStreak}d
                </Text>
              </View>
            )}
            {/* Botão Revisão SRS */}
            {(dueCount > 0 || srsMode) && (
              <TouchableOpacity
                style={[styles.srsHeaderBtn, srsMode && styles.srsHeaderBtnActive]}
                onPress={srsMode ? endSrsMode : startSrsMode}
                activeOpacity={0.7}
              >
                <CalendarClock color={srsMode ? C.neon : C.purpleLight} size={14} />
                <Text style={[styles.srsHeaderBadgeText, srsMode && { color: C.purpleLight }]}>
                  {srsMode ? 'Revisão' : dueCount}
                </Text>
              </TouchableOpacity>
            )}
            {/* Simulado */}
            <TouchableOpacity
              style={[styles.headerIconBtn, (premium.hasSimulado || isSimuladoTempUnlocked) && styles.headerIconBtnGold]}
              onPress={openSimulado}
              activeOpacity={0.7}
            >
              <Timer color={(premium.hasSimulado || isSimuladoTempUnlocked) ? C.gold : C.textDim} size={18} />
            </TouchableOpacity>
            {/* Custom Cards */}
            <TouchableOpacity
              style={[styles.headerIconBtn, premium.hasCustomCards && styles.headerIconBtnNeon]}
              onPress={() => openPremiumFeature(premium.hasCustomCards, setShowCustomCards)}
              activeOpacity={0.7}
            >
              <PenLine color={premium.hasCustomCards ? C.neon : C.textDim} size={18} />
            </TouchableOpacity>
            {/* Shuffle */}
            <TouchableOpacity
              style={[styles.headerIconBtn, shuffled && styles.headerIconBtnActive]}
              onPress={handleShuffle}
              activeOpacity={0.7}
            >
              <Shuffle color={shuffled ? C.neon : C.textDim} size={18} />
            </TouchableOpacity>
          </View>
        </View>

        {/* ── BOTÃO DE FILTRO ────────────────────────────────────────── */}
        <TouchableOpacity
          style={[styles.filterBar, filtersOn && styles.filterBarActive]}
          onPress={() => setShowFilters(true)}
          activeOpacity={0.75}
        >
          <Filter color={filtersOn ? C.neon : C.textDim} size={18} />
          <Text style={[styles.filterBarTxt, { color: filtersOn ? C.neon : C.textDim }]}>
            {filtersOn ? 'Filtro ativo — toque para alterar' : 'Filtrar por matéria ou banca'}
          </Text>
          {filtersOn && <View style={styles.filterActiveDot} />}
        </TouchableOpacity>

        {/* ── BARRA DE ESTATÍSTICAS ────────────────────────────────────── */}
        <View style={styles.statsBar}>
          <View style={styles.statCell}>
            <CheckCircle color={C.neon} size={15} />
            <Text style={[styles.statNum, { color: C.neon }]}>{stats.know}</Text>
            <Text style={styles.statLbl}>Já Sei</Text>
          </View>
          <View style={styles.statSep} />
          <View style={styles.statCell}>
            <Layers color={C.textDim} size={15} />
            <Text style={[styles.statNum, { color: C.textDim }]}>{filteredCards.length}</Text>
            <Text style={styles.statLbl}>Total</Text>
          </View>
          <View style={styles.statSep} />
          {/* Botão Só Revisar */}
          <TouchableOpacity
            style={[styles.statCell, reviewOnly && styles.statCellActive, !reviewOnly && stats.review === 0 && { opacity: 0.35 }]}
            onPress={() => {
              if (!reviewOnly && stats.review === 0) return;
              if (!reviewOnly) {
                const ids = filteredCards
                  .filter((c) => progress[c.id] === 'review')
                  .map((c) => c.id);
                setReviewSnapshot(ids);
                setReviewQueue([...ids]);
                setReviewOnly(true);
              } else {
                setReviewOnly(false);
                setReviewSnapshot([]);
                setReviewQueue([]);
              }
            }}
            activeOpacity={0.7}
          >
            <XCircle color={reviewOnly ? C.red : C.textDim} size={15} />
            <Text style={[styles.statNum, { color: reviewOnly ? C.red : C.textDim }]}>{stats.review}</Text>
            <Text style={[styles.statLbl, reviewOnly && { color: C.red }]}>Revisar</Text>
          </TouchableOpacity>
        </View>

        {/* ── ANÚNCIO ADMOB ────────────────────────────────────────────── */}
        {shouldShowAds && !showTour && (
          <AdBanner
            adUnitId={ADMOB_BANNER_IDS.HOME}
            requestNonPersonalizedAdsOnly={requestNonPersonalizedAdsOnly}
          />
        )}

        {/* ── BARRA DE PROGRESSO DO DECK (long press = reiniciar) ───── */}
        <TouchableOpacity
          activeOpacity={1}
          delayLongPress={700}
          onLongPress={() => {
            if (srsMode) { endSrsMode(); return; }
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
            handleResetConfirm();
          }}
        >
          <DeckProgressBar
            total={srsMode ? srsInitialCountRef.current : orderedCards.length}
            remaining={remaining.length}
            fontScale={layout.fontScale}
          />
        </TouchableOpacity>

        {/* ── FILTROS ATIVOS (pills) — tappable para editar filtro ──────── */}
        {(filtersOn || srsMode) && (
          <View style={styles.activePills}>
            {srsMode && (
              <TouchableOpacity style={[styles.pill, styles.pillPurple]} onPress={endSrsMode}>
                <Text style={[styles.pillText, styles.pillTextPurple]}>📅 Revisão SRS  ✕</Text>
              </TouchableOpacity>
            )}
            {reviewOnly && (
              <TouchableOpacity style={[styles.pill, styles.pillRed]} onPress={() => { setReviewOnly(false); setReviewSnapshot([]); setReviewQueue([]); }}>
                <Text style={[styles.pillText, styles.pillTextRed]}>Só Revisar  ✕</Text>
              </TouchableOpacity>
            )}
            {[...bancaFilter].map((b) => (
              <TouchableOpacity key={b} style={styles.pill} onPress={() => handleToggleBanca(b)}>
                <Text style={styles.pillText}>{b}  ✕</Text>
              </TouchableOpacity>
            ))}
            {[...materiaFilter].map((m) => (
              <TouchableOpacity key={m} style={styles.pill} onPress={() => handleToggleMateria(m)}>
                <Text style={styles.pillText}>{m}  ✕</Text>
              </TouchableOpacity>
            ))}
            {[...nivelFilter].map((n) => (
              <TouchableOpacity
                key={n}
                style={[styles.pill, n === 'Superior' ? styles.pillPurple : styles.pillNeon]}
                onPress={() => handleToggleNivel(n)}
              >
                <Text style={[styles.pillText, n === 'Superior' ? styles.pillTextPurple : styles.pillTextNeon]}>
                  {n}  ✕
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        )}

        {/* ── ÁREA DOS CARDS ──────────────────────────────────────────── */}
        <View style={styles.deckArea} onLayout={(e) => setDeckAreaHeight(e.nativeEvent.layout.height)}>
          {noCards ? (
            <EmptyState
              message={'Nenhum card\ncom os filtros selecionados.'}
              onReset={handleClearFilters}
              resetLabel="Limpar Filtros"
            />
          ) : isFinished ? (
            <EmptyState
              message={srsMode
                  ? `Revisões do dia concluídas! 🎯\nVocê revisou ${srsInitialCountRef.current} card${srsInitialCountRef.current > 1 ? 's' : ''} hoje.\nVolte amanhã para as próximas.`
                  : `Deck concluído! 🎯\n${stats.know} acertos · ${stats.review} para revisar`
              }
              onReset={srsMode ? endSrsMode : handleReset}
              resetLabel={srsMode ? 'Voltar ao Deck' : 'Reiniciar Deck'}
            />
          ) : (
            <>
              {/* Card do fundo (próximo) */}
              {nextCard && (
                <View style={[styles.shadowCard, { width: layout.cardW, height: effectiveCardH }]} pointerEvents="none" />
              )}
              {/* Card ativo */}
              <FlashCard
                key={currentCard.id}
                card={currentCard}
                onSwipeRight={handleSwipeRight}
                onSwipeLeft={handleSwipeLeft}
                index={cardIndex}
                total={srsMode ? srsInitialCountRef.current : orderedCards.length}
                layout={effectiveLayout}
              />
            </>
          )}
        </View>

        {/* ── BOTÕES DE AÇÃO (deslizáveis) ─────────────────────────────── */}
        {!isFinished && !noCards && currentCard && (
          <ActionBar
            buttonsAnim={buttonsAnim}
            buttonsVisible={buttonsVisible}
            onToggle={toggleButtons}
            onRevisar={() => handleSwipeLeft(currentCard.id)}
            onJaSei={() => handleSwipeRight(currentCard.id)}
            navBarHeight={navBarHeight}
          />
        )}

      </SafeAreaView>

      {/* Modal de filtros (fora da SafeAreaView para cobrir a tela inteira) */}
      <FilterModal
        visible={showFilters}
        onClose={() => setShowFilters(false)}
        bancas={bancaFilter}
        materias={materiaFilter}
        niveis={nivelFilter}
        onToggleBanca={handleToggleBanca}
        onToggleMateria={handleToggleMateria}
        onToggleNivel={handleToggleNivel}
        onClear={handleClearFilters}
      />

      {/* ── PROMO SEM ANÚNCIOS ─────────────────────────────────────── */}
      <Modal
        visible={showNoAdsPromo}
        transparent
        animationType="slide"
        onRequestClose={() => setShowNoAdsPromo(false)}
      >
        <TouchableOpacity
          style={noAdsPromoStyles.overlay}
          activeOpacity={1}
          onPress={() => {
            setShowNoAdsPromo(false);
            AsyncStorage.setItem(STORAGE_NO_ADS_PROMO_KEY, String(Date.now())).catch(() => {});
          }}
        >
          <View style={noAdsPromoStyles.sheet}>
            <Text style={noAdsPromoStyles.emoji}>🚫</Text>
            <Text style={noAdsPromoStyles.title}>Chega de anúncios?</Text>
            <Text style={noAdsPromoStyles.desc}>Remova todos os anúncios do app por apenas{' '}<Text style={noAdsPromoStyles.price}>R$ 6,90</Text>{' '}— pagamento único, para sempre.</Text>
            <TouchableOpacity
              style={noAdsPromoStyles.btn}
              onPress={() => {
                setShowNoAdsPromo(false);
                AsyncStorage.setItem(STORAGE_NO_ADS_PROMO_KEY, String(Date.now())).catch(() => {});
                setShowStore(true);
              }}
            >
              <Text style={noAdsPromoStyles.btnText}>Ver oferta</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={noAdsPromoStyles.dismiss}
              onPress={() => {
                setShowNoAdsPromo(false);
                AsyncStorage.setItem(STORAGE_NO_ADS_PROMO_KEY, String(Date.now())).catch(() => {});
              }}
            >
              <Text style={noAdsPromoStyles.dismissText}>Agora não</Text>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </Modal>

      {/* ── PREMIUM STORE ───────────────────────────────────────────── */}
      <Modal visible={showStore} animationType="slide" onRequestClose={() => setShowStore(false)}>
        <PremiumStore onClose={() => setShowStore(false)} premium={premium} />
      </Modal>

      {/* ── FLASHCARDS PERSONALIZADOS ────────────────────────────────── */}
      <Modal visible={showCustomCards} animationType="slide" onRequestClose={() => setShowCustomCards(false)}>
        <CustomCards
          onClose={() => setShowCustomCards(false)}
          shouldShowAds={shouldShowAds}
          requestNonPersonalizedAdsOnly={requestNonPersonalizedAdsOnly}
          bannerDeckListAdUnitId={ADMOB_BANNER_IDS.CUSTOM_CARDS}
        />
      </Modal>

      {/* ── MODO SIMULADO ────────────────────────────────────────────── */}
      <Modal visible={showSimulado} animationType="slide" onRequestClose={() => setShowSimulado(false)}>
        <Simulado
          onClose={() => setShowSimulado(false)}
          shouldShowAds={shouldShowAds}
          requestNonPersonalizedAdsOnly={requestNonPersonalizedAdsOnly}
          bannerResultAdUnitId={ADMOB_BANNER_IDS.SIMULADO_RESULT}
          bannerHistoryAdUnitId={ADMOB_BANNER_IDS.SIMULADO_HISTORY}
        />
      </Modal>

      {/* ── TOUR GUIADO ──────────────────────────────────────────────── */}
      <TourModal
        visible={showTour}
        step={tourStep}
        onNext={nextTourStep}
        onClose={() => closeTour(true)}
      />

    </GestureHandlerRootView>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
//  ESTILOS
// ─────────────────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({

  // ROOT
  root: { flex: 1, backgroundColor: C.bg },

  // ── HEADER ────────────────────────────────────────────────────────────────
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    paddingTop: 14,
    paddingBottom: 10,
  },
  headerTitle: { fontSize: 22, fontWeight: '900', letterSpacing: 1.5 },
  headerSub: { fontSize: 11, color: C.textMuted, letterSpacing: 1, marginTop: 2 },
  headerActions: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  headerIconBtn: {
    width: 36, height: 36, borderRadius: 10,
    backgroundColor: C.surface, borderWidth: 1, borderColor: C.border,
    alignItems: 'center', justifyContent: 'center',
  },
  headerIconBtnActive: {
    backgroundColor: C.neonDim, borderColor: C.neonBorder,
  },
  headerIconBtnNeon: {
    backgroundColor: C.neonDim, borderColor: C.neonBorder,
  },
  headerIconBtnGold: {
    backgroundColor: 'rgba(255,215,0,0.12)', borderColor: 'rgba(255,215,0,0.35)',
  },
  streakBadge: {
    flexDirection: 'row', alignItems: 'center', gap: 4,
    backgroundColor: 'rgba(255,215,0,0.12)', borderWidth: 1,
    borderColor: 'rgba(255,215,0,0.35)', borderRadius: 10,
    paddingHorizontal: 8, paddingVertical: 5,
  },
  streakBadgeActive: {
    backgroundColor: 'rgba(0,255,65,0.10)',
    borderColor: 'rgba(0,255,65,0.40)',
  },
  streakText: { fontSize: 13, fontWeight: '800', color: C.gold },
  srsHeaderBtn: {
    flexDirection: 'row', alignItems: 'center', gap: 4,
    backgroundColor: C.purpleDim, borderWidth: 1,
    borderColor: C.purpleBorder, borderRadius: 10,
    paddingHorizontal: 8, paddingVertical: 5,
  },
  srsHeaderBtnActive: {
    backgroundColor: 'rgba(123,47,190,0.30)',
    borderColor: C.purpleLight,
  },
  srsHeaderBadgeText: { fontSize: 12, fontWeight: '800', color: C.purpleLight },
  filterBar: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 24,
    marginBottom: 12,
    paddingVertical: 12,
    paddingHorizontal: 16,
    backgroundColor: C.surface,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: C.border,
    gap: 10,
  },
  filterBarActive: {
    borderColor: C.neonBorder,
    backgroundColor: C.neonDim,
  },
  filterBarTxt: {
    flex: 1,
    fontSize: 13,
    fontWeight: '600',
    letterSpacing: 0.3,
  },
  filterActiveDot: {
    width: 8, height: 8, borderRadius: 4, backgroundColor: C.neon,
  },

  // ── STATS ─────────────────────────────────────────────────────────────────
  statsBar: {
    flexDirection: 'row',
    marginHorizontal: 24,
    backgroundColor: C.surface,
    borderRadius: 14,
    paddingVertical: 10,
    paddingHorizontal: 8,
    borderWidth: 1,
    borderColor: C.border,
    marginBottom: 12,
  },
  statCell: {
    flex: 1, flexDirection: 'row', alignItems: 'center',
    justifyContent: 'center', gap: 5,
  },
  statCellActive: {
    backgroundColor: 'rgba(255,68,68,0.10)', borderRadius: 10, marginVertical: 2,
  },
  statNum: { fontSize: 15, fontWeight: '700' },
  statLbl: { fontSize: 12, color: C.textMuted },
  statSep: { width: 1, backgroundColor: C.border, marginVertical: 4 },

  // ── DECK PROGRESS BAR ─────────────────────────────────────────────────────
  dpWrap: {
    marginHorizontal: 24,
    marginBottom: 10,
  },
  dpTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    marginBottom: 8,
  },
  dpRemNum: {
    fontSize: 32,
    fontWeight: '900',
    color: C.neon,
    lineHeight: 34,
  },
  dpRemLabel: {
    fontSize: 11,
    color: C.textMuted,
    letterSpacing: 0.5,
    marginTop: 2,
  },
  dpRight: { alignItems: 'flex-end' },
  dpDone: { fontSize: 13, color: C.text, fontWeight: '600' },
  dpDoneLabel: { color: C.textMuted, fontWeight: '400' },
  dpPct: { fontSize: 11, color: C.neon, fontWeight: '700', marginTop: 2 },
  dpTrack: {
    height: 6,
    backgroundColor: C.surface2,
    borderRadius: 3,
    overflow: 'hidden',
  },
  dpFill: {
    height: '100%',
    backgroundColor: C.neon,
    borderRadius: 3,
    shadowColor: C.neon,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.75,
    shadowRadius: 6,
    elevation: 4,
  },

  // ── ACTIVE PILLS ──────────────────────────────────────────────────────────
  activePills: {
    flexDirection: 'row', flexWrap: 'wrap',
    paddingHorizontal: 24, marginBottom: 6, gap: 6,
  },
  pill: {
    backgroundColor: C.neonDim, borderWidth: 1, borderColor: C.neonBorder,
    borderRadius: 20, paddingHorizontal: 10, paddingVertical: 4,
  },
  pillRed:        { backgroundColor: C.redDim,    borderColor: C.redBorder },
  pillNeon:       { backgroundColor: C.neonDim,   borderColor: C.neonBorder },
  pillPurple:     { backgroundColor: C.purpleDim, borderColor: C.purpleBorder },
  pillText:       { fontSize: 11, color: C.neon,       fontWeight: '700' },
  pillTextRed:    { color: C.red },
  pillTextNeon:   { color: C.neon },
  pillTextPurple: { color: C.purpleLight },

  // ── DECK AREA ─────────────────────────────────────────────────────────────
  deckArea: { flex: 1, alignItems: 'center', justifyContent: 'center' },

  shadowCard: {
    position: 'absolute',
    borderRadius: 24,
    backgroundColor: C.cardFront,
    borderWidth: 1.5,
    borderColor: C.neonBorder,
    transform: [{ scale: 0.95 }, { translateY: 12 }],
  },

  // ── FLASH CARD ────────────────────────────────────────────────────────────
  // width/height passados inline via prop layout (responsivo)
  cardWrapper: {},

  card: {
    borderRadius: 24,
    borderWidth: 1.5,
    padding: 20,
    justifyContent: 'space-between',
    shadowColor: C.neon,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.18,
    shadowRadius: 24,
    elevation: 10,
  },

  cardTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  badge: {
    borderWidth: 1, borderRadius: 8,
    paddingHorizontal: 10, paddingVertical: 4,
  },
  badgeText: { fontSize: 11, fontWeight: '700', letterSpacing: 0.5 },

  cardCenter: {
    flex: 1, alignItems: 'center', justifyContent: 'center', paddingVertical: 8,
  },
  iconCircle: {
    width: 62, height: 62, borderRadius: 18,
    alignItems: 'center', justifyContent: 'center', marginBottom: 18,
  },
  iconCircleSmall: {
    width: 40, height: 40, borderRadius: 12,
    alignItems: 'center', justifyContent: 'center', marginBottom: 8,
  },
  cardFaceLabel: {
    fontSize: 10, fontWeight: '800', color: C.neon,
    letterSpacing: 2.5, marginBottom: 14,
  },
  cardTermText: {
    fontSize: 24, fontWeight: '800', color: C.text,
    textAlign: 'center', letterSpacing: 0.3, marginBottom: 8,
  },
  cardMateriaText: {
    fontSize: 13, color: C.textMuted, textAlign: 'center',
  },
  cardBodyText: {
    fontSize: 14, color: C.text, textAlign: 'center',
    lineHeight: 22, paddingHorizontal: 4,
  },

  cardFooter: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
  },
  hintText:    { fontSize: 11, color: C.textMuted, fontStyle: 'italic' },
  counterText: { fontSize: 12, color: C.textMuted, fontWeight: '600' },

  // ── SWIPE INDICATORS ──────────────────────────────────────────────────────
  swipeIndicatorRight: {
    position: 'absolute', top: '35%', left: 20,
    zIndex: 20, alignItems: 'center', gap: 6,
  },
  swipeIndicatorLeft: {
    position: 'absolute', top: '35%', right: 20,
    zIndex: 20, alignItems: 'center', gap: 6,
  },
  swipeBadgeText: { fontSize: 14, fontWeight: '900', letterSpacing: 1 },

  // ── ACTION BUTTONS ────────────────────────────────────────────────────────
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 4,
    paddingBottom: 4,
    gap: 10,
  },
  actionBtnSecondary: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 17,
    borderRadius: 100,
    gap: 8,
    borderWidth: 1.5,
    borderColor: 'rgba(255,68,68,0.5)',
    backgroundColor: 'rgba(255,68,68,0.08)',
  },
  actionBtnPrimary: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 17,
    borderRadius: 100,
    gap: 8,
    borderWidth: 1.5,
    borderColor: 'rgba(0,255,65,0.5)',
    backgroundColor: 'rgba(0,255,65,0.12)',
  },
  actionLbl: { fontSize: 15, fontWeight: '700', letterSpacing: 0.2 },

  // ActionBar wrapper — paddingBottom aplicado dinamicamente via useSafeAreaInsets
  actionBarWrap: {
    paddingBottom: 0,
  },
  actionHandle: {
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 40,
    gap: 5,
  },
  actionHandlePill: {
    width: 44, height: 4, borderRadius: 2,
    backgroundColor: C.textMuted,
  },
  actionHandleHint: {
    fontSize: 10, color: C.textMuted,
    letterSpacing: 0.4,
    textTransform: 'lowercase',
  },

  // ── EMPTY STATE ───────────────────────────────────────────────────────────
  emptyState: { alignItems: 'center', gap: 14, paddingHorizontal: 32 },
  emptyText: {
    fontSize: 17, color: C.text, textAlign: 'center',
    fontWeight: '600', lineHeight: 26,
  },
  resetBtn: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: C.neon, paddingHorizontal: 24, paddingVertical: 14,
    borderRadius: 14, gap: 8, marginTop: 6,
  },
  resetBtnText: { fontSize: 14, fontWeight: '800', color: C.bg, letterSpacing: 0.5 },

  // ── FILTER MODAL ──────────────────────────────────────────────────────────
  modalOverlay: {
    flex: 1, backgroundColor: 'rgba(0,0,0,0.75)', justifyContent: 'flex-end',
  },
  modalSheet: {
    backgroundColor: C.surface,
    borderTopLeftRadius: 26, borderTopRightRadius: 26,
    padding: 24,
    borderTopWidth: 1, borderColor: C.border,
    maxHeight: '85%',
  },
  modalHeader: {
    flexDirection: 'row', justifyContent: 'space-between',
    alignItems: 'center', marginBottom: 24,
  },
  modalTitle: { fontSize: 19, fontWeight: '800', color: C.text, flex: 1 },
  modalClearBtn: { paddingHorizontal: 10, paddingVertical: 6, marginRight: 6 },
  modalClearText: { fontSize: 13, color: C.textDim, fontWeight: '600' },
  modalCloseBtn: {
    width: 34, height: 34, borderRadius: 17,
    backgroundColor: C.surface2, alignItems: 'center', justifyContent: 'center',
  },
  filterGroupLabel: {
    fontSize: 10, fontWeight: '700', color: C.textMuted,
    letterSpacing: 1.8, marginBottom: 10,
  },
  chipsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: {
    paddingHorizontal: 16, paddingVertical: 8,
    borderRadius: 20, borderWidth: 1, borderColor: C.border, backgroundColor: C.surface2,
  },
  chipActive: { backgroundColor: C.neonDim, borderColor: C.neonBorder },
  chipText:       { fontSize: 13, color: C.textDim, fontWeight: '600' },
  chipTextActive: { color: C.neon },
  applyBtn: {
    backgroundColor: C.neon, borderRadius: 14,
    paddingVertical: 14, alignItems: 'center', marginTop: 28,
  },
  applyBtnText: { fontSize: 15, fontWeight: '800', color: C.bg, letterSpacing: 0.5 },

  // ── TOUR ─────────────────────────────────────────────────────────────────
  tourOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.82)',
    justifyContent: 'flex-end',
    padding: 20,
  },
  tourSheet: {
    backgroundColor: C.surface,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: C.neonBorder,
    paddingHorizontal: 18,
    paddingTop: 16,
  },
  tourTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  tourStepBadge: {
    backgroundColor: C.neonDim,
    borderWidth: 1,
    borderColor: C.neonBorder,
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  tourStepText: {
    fontSize: 11,
    fontWeight: '700',
    color: C.neon,
  },
  tourSkipBtn: {
    paddingHorizontal: 8,
    paddingVertical: 6,
  },
  tourSkipText: {
    fontSize: 12,
    color: C.textDim,
    fontWeight: '700',
  },
  tourTitle: {
    fontSize: 22,
    lineHeight: 28,
    color: C.text,
    fontWeight: '900',
    marginBottom: 8,
  },
  tourBody: {
    fontSize: 14,
    lineHeight: 22,
    color: C.textDim,
  },
  tourTipBox: {
    marginTop: 16,
    borderWidth: 1,
    borderColor: C.purpleBorder,
    backgroundColor: C.purpleDim,
    borderRadius: 14,
    padding: 12,
    gap: 4,
  },
  tourTipLabel: {
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 1.2,
    color: C.purpleLight,
  },
  tourTipText: {
    fontSize: 13,
    lineHeight: 20,
    color: C.text,
  },
  tourDotsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginTop: 16,
    marginBottom: 14,
  },
  tourDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: C.textMuted,
    opacity: 0.5,
  },
  tourDotActive: {
    width: 20,
    backgroundColor: C.neon,
    opacity: 1,
  },
  tourNextBtn: {
    backgroundColor: C.neon,
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: 'center',
  },
  tourNextText: {
    fontSize: 15,
    fontWeight: '900',
    color: C.bg,
    letterSpacing: 0.4,
  },
});

const noAdsPromoStyles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.72)',
    justifyContent: 'flex-end',
  },
  sheet: {
    backgroundColor: C.surface,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    borderTopWidth: 1,
    borderColor: C.purpleBorder,
    padding: 28,
    alignItems: 'center',
    gap: 10,
  },
  emoji: { fontSize: 36 },
  title: {
    fontSize: 20,
    fontWeight: '900',
    color: C.text,
    textAlign: 'center',
  },
  desc: {
    fontSize: 14,
    color: C.textDim,
    textAlign: 'center',
    lineHeight: 22,
  },
  price: {
    color: C.purpleLight,
    fontWeight: '800',
  },
  btn: {
    marginTop: 8,
    width: '100%',
    backgroundColor: C.purpleDim,
    borderWidth: 1,
    borderColor: C.purpleBorder,
    borderRadius: 14,
    paddingVertical: 15,
    alignItems: 'center',
  },
  btnText: {
    fontSize: 15,
    fontWeight: '800',
    color: C.purpleLight,
    letterSpacing: 0.3,
  },
  dismiss: { paddingVertical: 10 },
  dismissText: {
    fontSize: 13,
    color: C.textMuted,
  },
});

function Root() {
  return (
    <SafeAreaProvider>
      <App />
    </SafeAreaProvider>
  );
}

registerRootComponent(Root);
