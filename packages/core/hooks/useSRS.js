// ─────────────────────────────────────────────────────────────────────────────
//  useSRS — Repetição Espaçada (algoritmo SM-2 simplificado)
//
//  Estrutura salva por card:
//  { interval: number (dias), nextReview: timestamp (ms), ease: number, reps: number }
//
//  Uso:
//    const { srsData, updateCard, getDueIds, srsLoaded } = useSRS(STORAGE_KEY);
//    updateCard(cardId, true)  → acertou (agenda revisão futura)
//    updateCard(cardId, false) → errou  (agenda para amanhã)
//    getDueIds(allCardIds)     → retorna IDs com revisão vencida agora
// ─────────────────────────────────────────────────────────────────────────────

import { useState, useEffect, useCallback } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const DAY_MS = 24 * 60 * 60 * 1000;

/**
 * Calcula o próximo agendamento SRS para um card.
 * @param {object|null} entry  - entrada atual do card no srsData (ou null se novo)
 * @param {boolean}     correct - true = acertou, false = errou
 */
export function applySRS(entry, correct) {
  const now = Date.now();
  const current = entry ?? { interval: 0, ease: 2.5, reps: 0, nextReview: 0 };

  if (correct) {
    const newReps = current.reps + 1;
    let newInterval;
    if (newReps === 1)      newInterval = 1;
    else if (newReps === 2) newInterval = 6;
    else                   newInterval = Math.max(1, Math.round(current.interval * current.ease));
    return {
      interval: newInterval,
      nextReview: now + newInterval * DAY_MS,
      ease: Math.min(3.0, current.ease + 0.05),
      reps: newReps,
    };
  } else {
    return {
      interval: 1,
      nextReview: now + DAY_MS,
      ease: Math.max(1.3, current.ease - 0.2),
      reps: 0,
    };
  }
}

/**
 * Hook de repetição espaçada.
 * Persiste automaticamente no AsyncStorage.
 */
export function useSRS(storageKey) {
  const [srsData, setSrsData] = useState({});
  const [srsLoaded, setSrsLoaded] = useState(false);

  // Carrega dados salvos ao montar
  useEffect(() => {
    AsyncStorage.getItem(storageKey)
      .then((raw) => {
        if (raw) {
          try {
            const parsed = JSON.parse(raw);
            if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
              setSrsData(parsed);
            }
          } catch {}
        }
      })
      .finally(() => setSrsLoaded(true));
  }, [storageKey]);

  // Persiste toda vez que muda
  useEffect(() => {
    if (!srsLoaded) return;
    AsyncStorage.setItem(storageKey, JSON.stringify(srsData)).catch(() => {});
  }, [srsData, srsLoaded, storageKey]);

  /** Atualiza o agendamento de um card após ser avaliado */
  const updateCard = useCallback((cardId, correct) => {
    setSrsData((prev) => ({
      ...prev,
      [cardId]: applySRS(prev[cardId] ?? null, correct),
    }));
  }, []);

  /** Retorna os IDs dos cards com revisão vencida agora */
  const getDueIds = useCallback((allCardIds) => {
    const now = Date.now();
    return allCardIds.filter((id) => {
      const entry = srsData[id];
      return entry && entry.nextReview <= now;
    });
  }, [srsData]);

  return { srsData, updateCard, getDueIds, srsLoaded };
}
