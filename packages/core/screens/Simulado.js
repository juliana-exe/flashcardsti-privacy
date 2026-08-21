// ─────────────────────────────────────────────────────────────────────────────
//  screens/Simulado.js — Modo Simulado com histórico premium
// ─────────────────────────────────────────────────────────────────────────────

import React, { useState, useCallback, useEffect, useRef } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity,
  ScrollView, Platform, AppState,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  X, Timer, Shuffle, ChevronLeft, CheckCircle, XCircle,
  Trophy, Clock, Award, Flame, TrendingUp, BarChart2, ChevronRight,
} from 'lucide-react-native';
import * as Haptics from 'expo-haptics';
import { CARDS, BANCAS, MATERIAS } from '@flashcards/data';
import C from '@flashcards/theme';
import { APP_STORAGE_PREFIX } from '@flashcards/app-config';
import AdBanner from './AdBanner';

const HISTORY_KEY = `${APP_STORAGE_PREFIX}:simulado_history`;
const MAX_HISTORY  = 50;

const QUESTION_OPTIONS = [10, 20, 30];
const TIME_OPTIONS     = { 10: 15, 20: 30, 30: 45 };
const MONTHS           = ['jan','fev','mar','abr','mai','jun','jul','ago','set','out','nov','dez'];

// ── Helpers ──────────────────────────────────────────────────────────────────
function genId() {
  return 'sim_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 6);
}
function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
function formatTime(s) {
  return `${Math.floor(s / 60).toString().padStart(2,'0')}:${(s % 60).toString().padStart(2,'0')}`;
}
function formatDate(ts) {
  const d = new Date(ts);
  const hh = d.getHours().toString().padStart(2,'0');
  const mm = d.getMinutes().toString().padStart(2,'0');
  return `${d.getDate().toString().padStart(2,'0')} ${MONTHS[d.getMonth()]} ${d.getFullYear()} · ${hh}:${mm}`;
}
function formatDateShort(ts) {
  const d = new Date(ts);
  return `${d.getDate().toString().padStart(2,'0')} ${MONTHS[d.getMonth()]} · ${d.getHours().toString().padStart(2,'0')}:${d.getMinutes().toString().padStart(2,'0')}`;
}
function computeByMateria(respostas) {
  const m = {};
  (respostas || []).forEach(({ card, acerto }) => {
    if (!m[card.materia]) m[card.materia] = { acertos: 0, total: 0 };
    m[card.materia].total++;
    if (acerto) m[card.materia].acertos++;
  });
  return m;
}
function gradeOf(pct) {
  if (pct >= 70) return { label: 'Aprovado',  color: '#00FF41' };
  if (pct >= 50) return { label: 'Regular',   color: '#FFD700' };
  return             { label: 'Reprovado', color: '#FF4444' };
}

// ── HistoryDetail ─────────────────────────────────────────────────────────────
function HistoryDetail({ entry, onBack }) {
  const pct   = entry.total > 0 ? Math.round((entry.acertos / entry.total) * 100) : 0;
  const nota  = entry.total > 0 ? ((entry.acertos / entry.total) * 10).toFixed(1) : '0.0';
  const grade = gradeOf(pct);

  return (
    <ScrollView contentContainerStyle={sr.resultScroll} showsVerticalScrollIndicator={false}>
      <Text style={sr.detailDate}>{formatDate(entry.date)}</Text>

      <View style={sr.resultCard}>
        <Trophy color={C.gold} size={44} strokeWidth={1.5} />
        <Text style={[sr.resultGrade, { color: grade.color }]}>{grade.label}</Text>
        <Text style={sr.resultNota}>{nota}</Text>
        <Text style={sr.resultSub}>nota · {pct}% de acerto</Text>
        <View style={sr.resultRow}>
          <View style={sr.resultStat}>
            <Text style={[sr.resultStatNum, { color: C.neon }]}>{entry.acertos}</Text>
            <Text style={sr.resultStatLbl}>acertos</Text>
          </View>
          <View style={sr.resultSep} />
          <View style={sr.resultStat}>
            <Text style={[sr.resultStatNum, { color: C.red }]}>{entry.total - entry.acertos}</Text>
            <Text style={sr.resultStatLbl}>erros</Text>
          </View>
          <View style={sr.resultSep} />
          <View style={sr.resultStat}>
            <Text style={[sr.resultStatNum, { color: C.gold }]}>{formatTime(entry.tempoGasto)}</Text>
            <Text style={sr.resultStatLbl}>tempo</Text>
          </View>
        </View>
      </View>

      <Text style={sr.secLabel}>DESEMPENHO POR MATÉRIA</Text>
      {Object.entries(entry.byMateria).map(([mat, v]) => {
        const mp = Math.round((v.acertos / v.total) * 100);
        const bc = mp >= 70 ? C.neon : mp >= 50 ? C.gold : C.red;
        return (
          <View key={mat} style={sr.materiaRow}>
            <Text style={sr.materiaName} numberOfLines={1}>{mat}</Text>
            <View style={sr.materiaBar}>
              <View style={[sr.materiaFill, { width: `${mp}%`, backgroundColor: bc }]} />
            </View>
            <Text style={sr.materiaPct}>{mp}%</Text>
          </View>
        );
      })}

      {entry.filtros && (entry.filtros.bancas?.length > 0 || entry.filtros.materias?.length > 0) && (
        <>
          <Text style={sr.secLabel}>FILTROS APLICADOS</Text>
          <View style={sr.filtrosWrap}>
            {[...(entry.filtros.bancas ?? []), ...(entry.filtros.materias ?? [])].map(f => (
              <View key={f} style={sr.filtroChip}><Text style={sr.filtroChipText}>{f}</Text></View>
            ))}
          </View>
        </>
      )}

      <TouchableOpacity style={[sr.btnPrimary, { marginTop: 24 }]} onPress={onBack} activeOpacity={0.85}>
        <Text style={sr.btnPrimaryText}>Fechar</Text>
      </TouchableOpacity>
      <View style={{ height: 40 }} />
    </ScrollView>
  );
}

// ── HistoryList ───────────────────────────────────────────────────────────────
function HistoryList({
  history,
  onSelectEntry,
  shouldShowAds = false,
  requestNonPersonalizedAdsOnly = true,
  bannerHistoryAdUnitId = null,
}) {
  const BAR_H   = 60;
  const total   = history.length;
  const aprovs  = history.filter(e => e.total > 0 && (e.acertos / e.total) >= 0.7).length;
  const aprovPct= total > 0 ? Math.round((aprovs / total) * 100) : 0;
  const melhor  = total > 0 ? Math.max(...history.map(e => e.total > 0 ? Math.round((e.acertos / e.total) * 100) : 0)) : 0;
  let streak = 0;
  for (const e of history) {
    if (e.total > 0 && (e.acertos / e.total) >= 0.7) streak++;
    else break;
  }
  const trend = [...history].slice(0, 7).reverse();

  if (total === 0) return (
    <View style={sr.emptyHistory}>
      <BarChart2 color={C.textMuted} size={52} strokeWidth={1} />
      <Text style={sr.emptyHistoryTitle}>Nenhum simulado ainda</Text>
      <Text style={sr.emptyHistoryDesc}>Complete um simulado para ver o histórico aqui.</Text>
    </View>
  );

  return (
    <ScrollView contentContainerStyle={sr.historyScroll} showsVerticalScrollIndicator={false}>

      {/* ── Stats ─────────────────────────────────────────── */}
      <View style={sr.statsGrid}>
        <View style={sr.statBox}>
          <BarChart2 color={C.gold} size={18} />
          <Text style={sr.statBoxValue}>{total}</Text>
          <Text style={sr.statBoxLabel}>simulados</Text>
        </View>
        <View style={sr.statBox}>
          <Award color={C.neon} size={18} />
          <Text style={[sr.statBoxValue, { color: C.neon }]}>{aprovPct}%</Text>
          <Text style={sr.statBoxLabel}>aprovações</Text>
        </View>
        <View style={sr.statBox}>
          <Trophy color={C.gold} size={18} />
          <Text style={sr.statBoxValue}>{melhor}%</Text>
          <Text style={sr.statBoxLabel}>melhor</Text>
        </View>
        <View style={[sr.statBox, streak >= 3 && sr.statBoxFire]}>
          <Flame color={streak >= 3 ? C.red : C.textMuted} size={18} />
          <Text style={[sr.statBoxValue, streak >= 3 && { color: C.red }]}>{streak}</Text>
          <Text style={sr.statBoxLabel}>sequência</Text>
        </View>
      </View>

      {/* ── Trend chart ───────────────────────────────────── */}
      {trend.length >= 2 && (
        <View style={sr.trendCard}>
          <View style={sr.trendHeader}>
            <TrendingUp color={C.gold} size={14} />
            <Text style={sr.trendTitle}>Evolução — últimos {trend.length} simulados</Text>
          </View>
          <View style={[sr.trendChart, { height: BAR_H + 28 }]}>
            {trend.map((e) => {
              const pct  = e.total > 0 ? Math.round((e.acertos / e.total) * 100) : 0;
              const barH = Math.max(4, Math.round((pct / 100) * BAR_H));
              const col  = pct >= 70 ? C.neon : pct >= 50 ? C.gold : C.red;
              return (
                <View key={e.id} style={sr.trendBarWrap}>
                  <Text style={[sr.trendBarPct, { color: col }]}>{pct}</Text>
                  <View style={[sr.trendBarTrack, { height: BAR_H }]}>
                    <View style={{ width: '100%', height: barH, backgroundColor: col, borderRadius: 4 }} />
                  </View>
                </View>
              );
            })}
          </View>
          <View style={sr.trendLegend}>
            {[['#00FF41','≥70% aprovado'],['#FFD700','≥50% regular'],['#FF4444','<50% reprovado']].map(([col, lbl]) => (
              <View key={lbl} style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
                <View style={{ width: 7, height: 7, borderRadius: 4, backgroundColor: col }} />
                <Text style={sr.trendLegendText}>{lbl}</Text>
              </View>
            ))}
          </View>
        </View>
      )}

      {shouldShowAds && (
        <AdBanner
          adUnitId={bannerHistoryAdUnitId}
          requestNonPersonalizedAdsOnly={requestNonPersonalizedAdsOnly}
        />
      )}

      {/* ── Lista ─────────────────────────────────────────── */}
      <Text style={sr.secLabel}>HISTÓRICO COMPLETO · {total} SIMULADO{total > 1 ? 'S' : ''}</Text>

      {history.map(entry => {
        const pct   = entry.total > 0 ? Math.round((entry.acertos / entry.total) * 100) : 0;
        const grade = gradeOf(pct);
        const nota  = entry.total > 0 ? ((entry.acertos / entry.total) * 10).toFixed(1) : '0.0';
        const topMat = Object.entries(entry.byMateria)
          .sort((a, b) => b[1].total - a[1].total).slice(0, 2);
        return (
          <TouchableOpacity key={entry.id}
            style={[sr.historyItem, { borderLeftColor: grade.color }]}
            onPress={() => onSelectEntry(entry)} activeOpacity={0.8}>
            <View style={sr.historyTop}>
              <View style={[sr.gradeDot, { backgroundColor: grade.color }]} />
              <Text style={[sr.historyGrade, { color: grade.color }]}>{grade.label}</Text>
              <Text style={sr.historyNota}>{nota}</Text>
              <Text style={sr.historyDate}>{formatDateShort(entry.date)}</Text>
              <ChevronRight color={C.textMuted} size={14} />
            </View>
            <Text style={sr.historyScore}>{entry.acertos}/{entry.total} acertos · {formatTime(entry.tempoGasto)}</Text>
            <View style={sr.historyMatRows}>
              {topMat.map(([mat, v]) => {
                const mp = Math.round((v.acertos / v.total) * 100);
                const bc = mp >= 70 ? C.neon : mp >= 50 ? C.gold : C.red;
                return (
                  <View key={mat} style={sr.historyMatRow}>
                    <Text style={sr.historyMatName} numberOfLines={1}>{mat}</Text>
                    <View style={sr.historyMatTrack}>
                      <View style={[sr.historyMatFill, { width: `${mp}%`, backgroundColor: bc }]} />
                    </View>
                    <Text style={sr.historyMatPct}>{mp}%</Text>
                  </View>
                );
              })}
            </View>
          </TouchableOpacity>
        );
      })}
      <View style={{ height: 40 }} />
    </ScrollView>
  );
}

// ── SimuladoResult ────────────────────────────────────────────────────────────
function SimuladoResult({
  result,
  onRestart,
  onClose,
  onShowHistory,
  shouldShowAds = false,
  requestNonPersonalizedAdsOnly = true,
  bannerResultAdUnitId = null,
}) {
  const pct       = result.total > 0 ? Math.round((result.acertos / result.total) * 100) : 0;
  const nota      = result.total > 0 ? ((result.acertos / result.total) * 10).toFixed(1) : '0.0';
  const grade     = gradeOf(pct);
  const byMateria = computeByMateria(result.respostas);

  return (
    <ScrollView contentContainerStyle={sr.resultScroll} showsVerticalScrollIndicator={false}>
      <View style={sr.resultCard}>
        <Trophy color={C.gold} size={48} strokeWidth={1.5} />
        <Text style={[sr.resultGrade, { color: grade.color }]}>{grade.label}</Text>
        <Text style={sr.resultNota}>{nota}</Text>
        <Text style={sr.resultSub}>nota · {pct}% de acerto</Text>
        <View style={sr.resultRow}>
          <View style={sr.resultStat}>
            <Text style={[sr.resultStatNum, { color: C.neon }]}>{result.acertos}</Text>
            <Text style={sr.resultStatLbl}>acertos</Text>
          </View>
          <View style={sr.resultSep} />
          <View style={sr.resultStat}>
            <Text style={[sr.resultStatNum, { color: C.red }]}>{result.total - result.acertos}</Text>
            <Text style={sr.resultStatLbl}>erros</Text>
          </View>
          <View style={sr.resultSep} />
          <View style={sr.resultStat}>
            <Text style={[sr.resultStatNum, { color: C.gold }]}>{formatTime(result.tempoGasto)}</Text>
            <Text style={sr.resultStatLbl}>tempo</Text>
          </View>
        </View>
      </View>

      <Text style={sr.secLabel}>DESEMPENHO POR MATÉRIA</Text>
      {Object.entries(byMateria).map(([mat, v]) => {
        const mp = Math.round((v.acertos / v.total) * 100);
        const bc = mp >= 70 ? C.neon : mp >= 50 ? C.gold : C.red;
        return (
          <View key={mat} style={sr.materiaRow}>
            <Text style={sr.materiaName} numberOfLines={1}>{mat}</Text>
            <View style={sr.materiaBar}>
              <View style={[sr.materiaFill, { width: `${mp}%`, backgroundColor: bc }]} />
            </View>
            <Text style={sr.materiaPct}>{mp}%</Text>
          </View>
        );
      })}

      {shouldShowAds && (
        <AdBanner
          adUnitId={bannerResultAdUnitId}
          requestNonPersonalizedAdsOnly={requestNonPersonalizedAdsOnly}
        />
      )}

      <TouchableOpacity style={sr.btnPrimary} onPress={onRestart} activeOpacity={0.85}>
        <Shuffle color={C.bg} size={16} />
        <Text style={sr.btnPrimaryText}>Novo simulado</Text>
      </TouchableOpacity>
      <View style={sr.resultSecondaryRow}>
        <TouchableOpacity style={[sr.btnSecondary, { flex: 1 }]} onPress={onShowHistory}>
          <Clock color={C.gold} size={14} />
          <Text style={[sr.btnSecondaryText, { color: C.gold }]}>Ver histórico</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[sr.btnSecondary, { flex: 1 }]} onPress={onClose}>
          <Text style={sr.btnSecondaryText}>Fechar</Text>
        </TouchableOpacity>
      </View>
      <View style={{ height: 40 }} />
    </ScrollView>
  );
}

// ── SimuladoConfig ────────────────────────────────────────────────────────────
function SimuladoConfig({ onStart }) {
  const [qtd,          setQtd]  = useState(20);
  const [bancaFilter,  setBanca] = useState(new Set());
  const [materiaFilter,setMat]  = useState(new Set());

  const available = CARDS.filter(c =>
    (bancaFilter.size === 0  || bancaFilter.has(c.banca)) &&
    (materiaFilter.size === 0 || materiaFilter.has(c.materia))
  );
  const canStart = available.length >= qtd;

  return (
    <ScrollView contentContainerStyle={sr.configScroll} showsVerticalScrollIndicator={false}>
      <Text style={sr.configTitle}>Configure seu simulado</Text>

      <Text style={sr.sectionLabel}>NÚMERO DE QUESTÕES</Text>
      <View style={sr.optionsRow}>
        {QUESTION_OPTIONS.map(n => (
          <TouchableOpacity key={n} style={[sr.optionBtn, qtd === n && sr.optionBtnActive]} onPress={() => setQtd(n)}>
            <Text style={[sr.optionText, qtd === n && sr.optionTextActive]}>{n}</Text>
            <Text style={[sr.optionSub, qtd === n && { color: C.gold }]}>{TIME_OPTIONS[n]} min</Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={sr.sectionLabel}>BANCA (opcional)</Text>
      <View style={sr.chipsRow}>
        {BANCAS.filter(b => b !== 'Todas').map(b => {
          const active = bancaFilter.has(b);
          return (
            <TouchableOpacity key={b} style={[sr.chip, active && sr.chipActive]}
              onPress={() => setBanca(prev => { const n = new Set(prev); n.has(b) ? n.delete(b) : n.add(b); return n; })}>
              <Text style={[sr.chipText, active && sr.chipTextActive]}>{b}</Text>
            </TouchableOpacity>
          );
        })}
      </View>

      <Text style={sr.sectionLabel}>MATÉRIA (opcional)</Text>
      <View style={sr.chipsRow}>
        {MATERIAS.filter(m => m !== 'Todas').map(m => {
          const active = materiaFilter.has(m);
          return (
            <TouchableOpacity key={m} style={[sr.chip, active && sr.chipActive]}
              onPress={() => setMat(prev => { const n = new Set(prev); n.has(m) ? n.delete(m) : n.add(m); return n; })}>
              <Text style={[sr.chipText, active && sr.chipTextActive]}>{m}</Text>
            </TouchableOpacity>
          );
        })}
      </View>

      <Text style={sr.availableText}>
        {available.length} cards disponíveis{!canStart ? ` (mínimo ${qtd})` : ''}
      </Text>

      <TouchableOpacity
        style={[sr.startBtn, !canStart && sr.startBtnDisabled]}
        onPress={() => canStart && onStart({ qtd, bancaFilter, materiaFilter, tempoTotal: TIME_OPTIONS[qtd] * 60 })}
        disabled={!canStart} activeOpacity={0.85}>
        <Shuffle color={canStart ? C.bg : C.textMuted} size={18} />
        <Text style={[sr.startBtnText, !canStart && { color: C.textMuted }]}>Iniciar Simulado</Text>
      </TouchableOpacity>
      <View style={{ height: 40 }} />
    </ScrollView>
  );
}

// ── SimuladoQuestion ──────────────────────────────────────────────────────────
function SimuladoQuestion({ card, index, total, timer, onAcerto, onErro }) {
  const [revealed, setRevealed] = useState(false);
  useEffect(() => { setRevealed(false); }, [card.id]);

  const timerColor = timer < 60 ? C.red : timer < 180 ? C.gold : C.neon;

  return (
    <View style={sr.questionWrap}>
      <View style={sr.questionHeader}>
        <Text style={sr.questionCounter}>Questão {index + 1} de {total}</Text>
        <View style={[sr.timerBadge, { borderColor: timerColor }]}>
          <Timer color={timerColor} size={14} />
          <Text style={[sr.timerText, { color: timerColor }]}>{formatTime(timer)}</Text>
        </View>
      </View>

      <TouchableOpacity
        style={[sr.questionCard, revealed && sr.questionCardBack]}
        onPress={() => !revealed && setRevealed(true)}
        activeOpacity={0.9}>
        <View style={sr.qBadges}>
          <View style={sr.qBadge}><Text style={sr.qBadgeText}>{card.banca}</Text></View>
          <View style={sr.qBadge}><Text style={sr.qBadgeText}>{card.materia}</Text></View>
        </View>
        <Text style={sr.questionFaceLabel}>{revealed ? 'RESPOSTA' : 'PERGUNTA'}</Text>
        <Text style={[sr.questionText, revealed && { color: C.purpleLight }]}>
          {revealed ? card.verso : card.frente}
        </Text>
        {!revealed && <Text style={sr.questionHint}>Toque para revelar a resposta</Text>}
      </TouchableOpacity>

      {revealed && (
        <View style={sr.answerBtns}>
          <TouchableOpacity style={sr.btnErro} onPress={onErro} activeOpacity={0.75}>
            <XCircle color={C.red} size={20} />
            <Text style={sr.btnErroText}>Errei</Text>
          </TouchableOpacity>
          <TouchableOpacity style={sr.btnAcerto} onPress={onAcerto} activeOpacity={0.75}>
            <CheckCircle color={C.neon} size={20} />
            <Text style={sr.btnAcertoText}>Acertei</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}

// ── Principal ─────────────────────────────────────────────────────────────────
export default function Simulado({
  onClose,
  shouldShowAds = false,
  requestNonPersonalizedAdsOnly = true,
  bannerResultAdUnitId = null,
  bannerHistoryAdUnitId = null,
}) {
  const [screen,        setScreen] = useState('config');
  const [history,       setHistory] = useState([]);
  const [selectedEntry, setEntry]  = useState(null);
  const [currentConfig, setConfig] = useState(null);
  const [questions,     setQuestions] = useState([]);
  const [currentIdx,    setIdx]    = useState(0);
  const [respostas,     setResp]   = useState([]);
  const [timer,         setTimer]  = useState(0);
  const [tempoInicio,   setTempoInicio] = useState(0);
  const timerRef  = useRef(null);
  const bgTimeRef = useRef(null);
  const savedRef  = useRef(false); // evita salvar duas vezes no histórico

  // Carrega histórico
  useEffect(() => {
    AsyncStorage.getItem(HISTORY_KEY)
      .then(raw => {
        if (!raw) return;
        try { setHistory(JSON.parse(raw)); } catch { /* dado corrompido — ignora */ }
      })
      .catch(() => {});
  }, []);

  // Salva no histórico quando a tela de resultado aparece
  useEffect(() => {
    if (screen !== 'result' || questions.length === 0 || savedRef.current) return;
    savedRef.current = true;
    const byMateria = computeByMateria(respostas);
    const entry = {
      id:         genId(),
      date:       Date.now(),
      total:      questions.length,
      acertos:    respostas.filter(r => r.acerto).length,
      tempoGasto: tempoInicio - timer,
      tempoTotal: tempoInicio,
      filtros:    currentConfig ? {
        qtd:      currentConfig.qtd,
        bancas:   [...currentConfig.bancaFilter],
        materias: [...currentConfig.materiaFilter],
      } : {},
      byMateria,
    };
    const updated = [entry, ...history].slice(0, MAX_HISTORY);
    setHistory(updated);
    AsyncStorage.setItem(HISTORY_KEY, JSON.stringify(updated)).catch(() => {});
  }, [screen]); // eslint-disable-line react-hooks/exhaustive-deps

  // Cronômetro
  useEffect(() => {
    if (screen !== 'playing') { clearInterval(timerRef.current); return; }
    timerRef.current = setInterval(() => {
      setTimer(t => {
        if (t <= 1) {
          clearInterval(timerRef.current);
          finishSimulado(true);
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(timerRef.current);
  }, [screen]); // eslint-disable-line react-hooks/exhaustive-deps

  // Pausa em background
  useEffect(() => {
    const sub = AppState.addEventListener('change', state => {
      if (screen !== 'playing') return;
      if (state === 'background' || state === 'inactive') {
        bgTimeRef.current = Date.now();
        clearInterval(timerRef.current);
      } else if (state === 'active' && bgTimeRef.current) {
        const elapsed = Math.floor((Date.now() - bgTimeRef.current) / 1000);
        setTimer(t => Math.max(0, t - elapsed));
        bgTimeRef.current = null;
      }
    });
    return () => sub.remove();
  }, [screen]);

  function handleStart(cfg) {
    const pool     = CARDS.filter(c =>
      (cfg.bancaFilter.size  === 0 || cfg.bancaFilter.has(c.banca)) &&
      (cfg.materiaFilter.size === 0 || cfg.materiaFilter.has(c.materia))
    );
    const selected = shuffle(pool).slice(0, cfg.qtd);
    setQuestions(selected);
    setIdx(0);
    setResp([]);
    setTimer(cfg.tempoTotal);
    setTempoInicio(cfg.tempoTotal);
    setConfig(cfg);
    savedRef.current = false;
    setScreen('playing');
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
  }

  const finishSimulado = useCallback((timeout = false) => {
    clearInterval(timerRef.current);
    if (timeout) {
      // Marca questões não respondidas como erradas
      setResp(prev => {
        const answered = new Set(prev.map(r => r.card.id));
        const unanswered = questions.filter(q => !answered.has(q.id)).map(card => ({ card, acerto: false }));
        return [...prev, ...unanswered];
      });
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
    } else {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    }
    setScreen('result');
  }, [questions]);

  function handleResposta(acerto) {
    const card    = questions[currentIdx];
    const newResp = [...respostas, { card, acerto }];
    setResp(newResp);
    Haptics.impactAsync(acerto ? Haptics.ImpactFeedbackStyle.Light : Haptics.ImpactFeedbackStyle.Medium);
    if (currentIdx + 1 >= questions.length) finishSimulado(false);
    else setIdx(i => i + 1);
  }

  const result = {
    total:      questions.length,
    acertos:    respostas.filter(r => r.acerto).length,
    respostas,
    tempoGasto: tempoInicio - timer,
  };

  const isHistory = screen === 'history' || screen === 'historyDetail';

  return (
    <SafeAreaView style={sr.root} edges={['top', 'bottom']}>
      {/* ─── Header ──────────────────────────────────────── */}
      <View style={sr.header}>
        <View style={sr.headerLeft}>
          {isHistory ? (
            <TouchableOpacity style={sr.backBtn}
              onPress={() => screen === 'historyDetail' ? setScreen('history') : setScreen('config')}>
              <ChevronLeft color={C.text} size={22} />
              <Text style={sr.backText}>{screen === 'historyDetail' ? 'Histórico' : 'Simulado'}</Text>
            </TouchableOpacity>
          ) : (
            <>
              <Timer color={C.gold} size={20} />
              <Text style={sr.headerTitle}>
                {screen === 'result' ? 'Resultado' : 'Modo Simulado'}
              </Text>
            </>
          )}
        </View>
        <View style={sr.headerRight}>
          {!isHistory && screen !== 'playing' && (
            <TouchableOpacity style={sr.historyBtn} onPress={() => setScreen('history')}>
              <Clock color={C.gold} size={15} />
              {history.length > 0 && <Text style={sr.historyBadge}>{history.length}</Text>}
            </TouchableOpacity>
          )}
          <TouchableOpacity style={sr.closeBtn} onPress={onClose}>
            <X color={C.textDim} size={18} />
          </TouchableOpacity>
        </View>
      </View>

      {screen === 'config' && <SimuladoConfig onStart={handleStart} />}

      {screen === 'playing' && questions.length > 0 && (
        <SimuladoQuestion
          card={questions[currentIdx]}
          index={currentIdx}
          total={questions.length}
          timer={timer}
          onAcerto={() => handleResposta(true)}
          onErro={()   => handleResposta(false)}
        />
      )}

      {screen === 'result' && (
        <SimuladoResult
          result={result}
          onRestart={() => setScreen('config')}
          onClose={onClose}
          onShowHistory={() => setScreen('history')}
          shouldShowAds={shouldShowAds}
          requestNonPersonalizedAdsOnly={requestNonPersonalizedAdsOnly}
          bannerResultAdUnitId={bannerResultAdUnitId}
        />
      )}

      {screen === 'history' && (
        <HistoryList
          history={history}
          onSelectEntry={e => { setEntry(e); setScreen('historyDetail'); }}
          shouldShowAds={shouldShowAds}
          requestNonPersonalizedAdsOnly={requestNonPersonalizedAdsOnly}
          bannerHistoryAdUnitId={bannerHistoryAdUnitId}
        />
      )}

      {screen === 'historyDetail' && selectedEntry && (
        <HistoryDetail entry={selectedEntry} onBack={() => setScreen('history')} />
      )}
    </SafeAreaView>
  );
}

// ── Estilos ───────────────────────────────────────────────────────────────────
const sr = StyleSheet.create({
  root:        { flex: 1, backgroundColor: C.bg },

  // Header
  header:      { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: C.border },
  headerLeft:  { flexDirection: 'row', alignItems: 'center', gap: 8, flex: 1 },
  headerRight: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  headerTitle: { fontSize: 18, fontWeight: '900', color: C.text },
  closeBtn:    { width: 34, height: 34, borderRadius: 17, backgroundColor: C.surface2, alignItems: 'center', justifyContent: 'center' },
  backBtn:     { flexDirection: 'row', alignItems: 'center', gap: 2 },
  backText:    { fontSize: 14, color: C.text, fontWeight: '600' },
  historyBtn:  { flexDirection: 'row', alignItems: 'center', gap: 5, backgroundColor: C.goldDim, borderWidth: 1, borderColor: C.goldBorder, paddingHorizontal: 10, paddingVertical: 6, borderRadius: 20 },
  historyBadge:{ fontSize: 11, fontWeight: '800', color: C.gold },

  // Config
  configScroll:{ paddingHorizontal: 20, paddingTop: 16, gap: 12 },
  configTitle: { fontSize: 16, color: C.textDim, marginBottom: 4 },
  sectionLabel:{ fontSize: 10, fontWeight: '700', color: C.textMuted, letterSpacing: 1.5, marginTop: 8 },
  optionsRow:  { flexDirection: 'row', gap: 10 },
  optionBtn:   { flex: 1, backgroundColor: C.surface2, borderRadius: 14, borderWidth: 1, borderColor: C.border, paddingVertical: 14, alignItems: 'center', gap: 4 },
  optionBtnActive: { borderColor: C.goldBorder, backgroundColor: C.goldDim },
  optionText:  { fontSize: 22, fontWeight: '900', color: C.textDim },
  optionTextActive: { color: C.gold },
  optionSub:   { fontSize: 11, color: C.textMuted },
  chipsRow:    { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip:        { paddingHorizontal: 14, paddingVertical: 7, borderRadius: 20, borderWidth: 1, borderColor: C.border, backgroundColor: C.surface2 },
  chipActive:  { borderColor: C.goldBorder, backgroundColor: C.goldDim },
  chipText:    { fontSize: 13, color: C.textDim, fontWeight: '600' },
  chipTextActive: { color: C.gold },
  availableText: { fontSize: 12, color: C.textMuted, marginTop: 4 },
  startBtn:    { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10, backgroundColor: C.gold, borderRadius: 16, paddingVertical: 16, marginTop: 12 },
  startBtnDisabled: { backgroundColor: C.surface2 },
  startBtnText:{ fontSize: 16, fontWeight: '800', color: C.bg },

  // Questão
  questionWrap:  { flex: 1, paddingHorizontal: 20, paddingTop: 12, gap: 14 },
  questionHeader:{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  questionCounter: { fontSize: 13, color: C.textDim, fontWeight: '700' },
  timerBadge:    { flexDirection: 'row', alignItems: 'center', gap: 6, borderWidth: 1, borderRadius: 20, paddingHorizontal: 12, paddingVertical: 5 },
  timerText:     { fontSize: 16, fontWeight: '900' },
  questionCard:  { flex: 1, backgroundColor: C.cardFront, borderRadius: 24, borderWidth: 1.5, borderColor: C.neonBorder, padding: 24, alignItems: 'center', justifyContent: 'center', gap: 16 },
  questionCardBack: { backgroundColor: C.cardBack, borderColor: C.purpleBorder },
  qBadges:       { flexDirection: 'row', gap: 8 },
  qBadge:        { backgroundColor: C.surface2, borderRadius: 10, paddingHorizontal: 10, paddingVertical: 4 },
  qBadgeText:    { fontSize: 11, color: C.textDim, fontWeight: '600' },
  questionFaceLabel: { fontSize: 10, fontWeight: '800', color: C.neon, letterSpacing: 2.5 },
  questionText:  { fontSize: 18, fontWeight: '700', color: C.text, textAlign: 'center', lineHeight: 28 },
  questionHint:  { fontSize: 12, color: C.textMuted, fontStyle: 'italic' },
  answerBtns:    { flexDirection: 'row', gap: 12, paddingBottom: 8 },
  btnErro:       { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, backgroundColor: C.redDim, borderWidth: 1.5, borderColor: C.redBorder, borderRadius: 16, paddingVertical: 16 },
  btnErroText:   { fontSize: 16, fontWeight: '800', color: C.red },
  btnAcerto:     { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, backgroundColor: C.neonDim, borderWidth: 1.5, borderColor: C.neonBorder, borderRadius: 16, paddingVertical: 16 },
  btnAcertoText: { fontSize: 16, fontWeight: '800', color: C.neon },

  // Resultado
  resultScroll:  { paddingHorizontal: 20, paddingTop: 12, gap: 12 },
  resultCard:    { backgroundColor: C.surface, borderRadius: 24, borderWidth: 1, borderColor: C.goldBorder, padding: 28, alignItems: 'center', gap: 10, marginBottom: 4 },
  resultGrade:   { fontSize: 22, fontWeight: '900', letterSpacing: 1 },
  resultNota:    { fontSize: 56, fontWeight: '900', color: C.gold, lineHeight: 64 },
  resultSub:     { fontSize: 13, color: C.textDim },
  resultRow:     { flexDirection: 'row', gap: 0, marginTop: 8 },
  resultStat:    { alignItems: 'center', paddingHorizontal: 20, gap: 4 },
  resultSep:     { width: 1, backgroundColor: C.border, alignSelf: 'stretch' },
  resultStatNum: { fontSize: 22, fontWeight: '900' },
  resultStatLbl: { fontSize: 11, color: C.textMuted },
  secLabel:      { fontSize: 10, fontWeight: '700', color: C.textMuted, letterSpacing: 1.5, marginTop: 8 },
  materiaRow:    { flexDirection: 'row', alignItems: 'center', gap: 10 },
  materiaName:   { fontSize: 12, color: C.textDim, width: 110 },
  materiaBar:    { flex: 1, height: 6, backgroundColor: C.surface2, borderRadius: 4, overflow: 'hidden' },
  materiaFill:   { height: '100%', borderRadius: 4 },
  materiaPct:    { fontSize: 12, color: C.textDim, fontWeight: '700', width: 34, textAlign: 'right' },
  btnPrimary:    { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, backgroundColor: C.gold, borderRadius: 16, paddingVertical: 15, marginTop: 8 },
  btnPrimaryText:{ fontSize: 15, fontWeight: '800', color: C.bg },
  resultSecondaryRow: { flexDirection: 'row', gap: 10 },
  btnSecondary:  { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6, backgroundColor: C.surface2, borderWidth: 1, borderColor: C.border, borderRadius: 14, paddingVertical: 12 },
  btnSecondaryText: { fontSize: 13, fontWeight: '700', color: C.textDim },
  detailDate:    { fontSize: 13, color: C.textMuted, textAlign: 'center', marginTop: 4, marginBottom: -4 },
  filtrosWrap:   { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  filtroChip:    { backgroundColor: C.surface2, borderRadius: 10, paddingHorizontal: 10, paddingVertical: 5 },
  filtroChipText:{ fontSize: 12, color: C.textDim },

  // Histórico list
  historyScroll: { paddingHorizontal: 16, paddingTop: 16, gap: 14 },
  emptyHistory:  { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12, paddingHorizontal: 40 },
  emptyHistoryTitle: { fontSize: 17, color: C.text, fontWeight: '700' },
  emptyHistoryDesc:  { fontSize: 13, color: C.textMuted, textAlign: 'center', lineHeight: 20 },

  // Stats grid
  statsGrid:     { flexDirection: 'row', gap: 8 },
  statBox:       { flex: 1, backgroundColor: C.surface, borderRadius: 14, borderWidth: 1, borderColor: C.border, paddingVertical: 14, paddingHorizontal: 6, alignItems: 'center', gap: 5 },
  statBoxFire:   { borderColor: C.redBorder, backgroundColor: C.redDim },
  statBoxValue:  { fontSize: 18, fontWeight: '900', color: C.gold },
  statBoxLabel:  { fontSize: 9, color: C.textMuted, fontWeight: '700', letterSpacing: 0.3, textAlign: 'center' },

  // Trend
  trendCard:     { backgroundColor: C.surface, borderRadius: 16, borderWidth: 1, borderColor: C.goldBorder, padding: 16, gap: 10 },
  trendHeader:   { flexDirection: 'row', alignItems: 'center', gap: 6 },
  trendTitle:    { fontSize: 12, color: C.textDim, fontWeight: '700' },
  trendChart:    { flexDirection: 'row', alignItems: 'flex-end', gap: 6 },
  trendBarWrap:  { flex: 1, alignItems: 'center', gap: 4, justifyContent: 'flex-end' },
  trendBarPct:   { fontSize: 9, fontWeight: '800' },
  trendBarTrack: { width: '100%', backgroundColor: C.surface2, borderRadius: 4, justifyContent: 'flex-end', overflow: 'hidden' },
  trendLegend:   { flexDirection: 'row', justifyContent: 'center', gap: 14, flexWrap: 'wrap' },
  trendLegendText: { fontSize: 9, color: C.textMuted },

  // History items
  historyItem:   { backgroundColor: C.surface, borderRadius: 14, borderWidth: 1, borderColor: C.border, borderLeftWidth: 4, padding: 14, gap: 6 },
  historyTop:    { flexDirection: 'row', alignItems: 'center', gap: 7 },
  gradeDot:      { width: 8, height: 8, borderRadius: 4 },
  historyGrade:  { fontSize: 13, fontWeight: '800', flex: 1 },
  historyNota:   { fontSize: 17, fontWeight: '900', color: C.text },
  historyDate:   { fontSize: 11, color: C.textMuted },
  historyScore:  { fontSize: 12, color: C.textDim },
  historyMatRows:{ gap: 5, marginTop: 2 },
  historyMatRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  historyMatName:{ fontSize: 11, color: C.textMuted, width: 90 },
  historyMatTrack: { flex: 1, height: 4, backgroundColor: C.surface2, borderRadius: 2, overflow: 'hidden' },
  historyMatFill:  { height: '100%', borderRadius: 2 },
  historyMatPct: { fontSize: 10, color: C.textDim, fontWeight: '700', width: 30, textAlign: 'right' },
});
