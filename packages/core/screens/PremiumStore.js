// ─────────────────────────────────────────────────────────────────────────────
//  screens/PremiumStore.js — Loja de recursos premium (compra única)
// ─────────────────────────────────────────────────────────────────────────────

import React from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity,
  ScrollView, ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { X, PenLine, Timer, CheckCircle, Lock, BanIcon } from 'lucide-react-native';
import { SKU_CUSTOM_CARDS, SKU_SIMULADO, SKU_NO_ADS } from '../hooks/usePremium';
import C from '@flashcards/theme';

const PRODUCTS = [
  {
    sku:      SKU_NO_ADS,
    icon:     BanIcon,
    color:    C.purpleLight,
    dimColor: C.purpleDim,
    border:   C.purpleBorder,
    title:    'Sem Anúncios',
    desc:     'Remova todos os anúncios do app permanentemente. Banner, intersticiais e App Open — nenhum vai aparecer mais.',
    bullets:  ['Sem banner na tela principal', 'Sem intersticiais entre os cards', 'Sem anúncio ao abrir o app', 'Pagamento único · para sempre'],
  },
  {
    sku:      SKU_CUSTOM_CARDS,
    icon:     PenLine,
    color:    C.neon,
    dimColor: C.neonDim,
    border:   C.neonBorder,
    title:    'Flashcards Personalizados',
    desc:     'Crie seus próprios cards com frente, verso e matéria. Organize em decks separados e estude junto com o conteúdo oficial.',
    bullets:  ['Cards ilimitados em decks / pastas', 'Importe CSV, TXT e Anki', 'Estude junto com os 405 cards oficiais', 'Dados salvos offline'],
  },
  {
    sku:      SKU_SIMULADO,
    icon:     Timer,
    color:    C.gold,
    dimColor: C.goldDim,
    border:   C.goldBorder,
    title:    'Modo Simulado',
    desc:     'Simule condições reais de prova: cronômetro, questões aleatórias e placar final com desempenho por matéria.',
    bullets:  ['Cronômetro estilo prova real', 'Questões aleatórias por filtro', 'Nota e percentual por matéria', 'Histórico de simulados'],
  },
];

export default function PremiumStore({ onClose, premium }) {
  const { owned, buying, loading, purchase, restore, getPrice } = premium;

  return (
    <SafeAreaView style={s.root} edges={['top', 'bottom']}>
      {/* Header */}
      <View style={s.header}>
        <View>
          <Text style={s.headerTitle}>Recursos Premium</Text>
          <Text style={s.headerSub}>Pagamento único · sem assinatura</Text>
        </View>
        <TouchableOpacity style={s.closeBtn} onPress={onClose}>
          <X color={C.textDim} size={20} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={s.scroll} showsVerticalScrollIndicator={false}>
        {PRODUCTS.map((p) => {
          const isOwned   = !!owned[p.sku];
          const isBuying  = buying === p.sku;
          const Icon      = p.icon;

          return (
            <View key={p.sku} style={[s.card, { borderColor: isOwned ? p.border : C.border }]}>
              {/* Topo */}
              <View style={s.cardTop}>
                <View style={[s.iconBox, { backgroundColor: p.dimColor, borderColor: p.border }]}>
                  <Icon color={p.color} size={26} strokeWidth={1.8} />
                </View>
                <View style={s.cardTitles}>
                  <Text style={s.cardTitle}>{p.title}</Text>
                  {isOwned
                    ? <View style={s.ownedBadge}><CheckCircle color={C.neon} size={13} /><Text style={s.ownedText}>Você já tem</Text></View>
                    : <Text style={[s.price, { color: p.color }]}>{getPrice(p.sku)}</Text>}
                </View>
              </View>

              {/* Desc */}
              <Text style={s.desc}>{p.desc}</Text>

              {/* Bullets */}
              <View style={s.bullets}>
                {p.bullets.map((b) => (
                  <View key={b} style={s.bulletRow}>
                    <View style={[s.bulletDot, { backgroundColor: p.color }]} />
                    <Text style={s.bulletText}>{b}</Text>
                  </View>
                ))}
              </View>

              {/* Botão */}
              {!isOwned && (
                <TouchableOpacity
                  style={[s.buyBtn, { borderColor: p.border, backgroundColor: p.dimColor }, isBuying && s.buyBtnDisabled]}
                  onPress={() => purchase(p.sku)}
                  disabled={!!buying || loading}
                  activeOpacity={0.75}
                >
                  {isBuying
                    ? <ActivityIndicator color={p.color} size="small" />
                    : (
                      <>
                        <Lock color={p.color} size={15} />
                        <Text style={[s.buyBtnText, { color: p.color }]}>Desbloquear por {getPrice(p.sku)}</Text>
                      </>
                    )}
                </TouchableOpacity>
              )}
            </View>
          );
        })}

        {/* Restaurar compras */}
        <TouchableOpacity style={s.restoreBtn} onPress={restore} disabled={loading}>
          <Text style={s.restoreText}>Restaurar compras anteriores</Text>
        </TouchableOpacity>

        <Text style={s.legalText}>
          Pagamento único processado pelo Google Play. Disponível em todos os
          dispositivos com a mesma conta Google. Sem cobranças recorrentes.
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  root:       { flex: 1, backgroundColor: C.bg },
  header:     { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 24, paddingTop: 16, paddingBottom: 12 },
  headerTitle:{ fontSize: 20, fontWeight: '900', color: C.text, letterSpacing: 0.5 },
  headerSub:  { fontSize: 12, color: C.textMuted, marginTop: 2 },
  closeBtn:   { width: 36, height: 36, borderRadius: 18, backgroundColor: C.surface2, alignItems: 'center', justifyContent: 'center' },
  scroll:     { paddingHorizontal: 20, paddingBottom: 32, gap: 16 },

  card:       { backgroundColor: C.surface, borderRadius: 20, borderWidth: 1.5, padding: 20, gap: 14 },
  cardTop:    { flexDirection: 'row', alignItems: 'center', gap: 14 },
  iconBox:    { width: 52, height: 52, borderRadius: 14, borderWidth: 1, alignItems: 'center', justifyContent: 'center' },
  cardTitles: { flex: 1, gap: 4 },
  cardTitle:  { fontSize: 16, fontWeight: '800', color: C.text },
  price:      { fontSize: 18, fontWeight: '900' },
  ownedBadge: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  ownedText:  { fontSize: 13, color: C.neon, fontWeight: '700' },

  desc:       { fontSize: 13, color: C.textDim, lineHeight: 20 },
  bullets:    { gap: 8 },
  bulletRow:  { flexDirection: 'row', alignItems: 'center', gap: 10 },
  bulletDot:  { width: 6, height: 6, borderRadius: 3 },
  bulletText: { fontSize: 13, color: C.text },

  buyBtn:         { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, paddingVertical: 14, borderRadius: 14, borderWidth: 1.5 },
  buyBtnDisabled: { opacity: 0.5 },
  buyBtnText:     { fontSize: 15, fontWeight: '800' },

  restoreBtn:  { alignItems: 'center', paddingVertical: 16 },
  restoreText: { fontSize: 13, color: C.textMuted, textDecorationLine: 'underline' },
  legalText:   { fontSize: 11, color: C.textMuted, textAlign: 'center', lineHeight: 17, paddingHorizontal: 8 },
});
