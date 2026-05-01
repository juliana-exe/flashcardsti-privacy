// ─────────────────────────────────────────────────────────────────────────────
//  useDailyStreak — Sequência diária de estudos (estilo Duolingo)
//
//  Armazena em AsyncStorage:
//    { streak, lastDate, longest }
//
//  Regras:
//  - markStudied(): conta o dia de hoje. Só incrementa uma vez por dia.
//  - Se o último estudo foi ontem → streak++
//  - Se o último estudo foi há 2+ dias → streak = 1 (recomeça)
// ─────────────────────────────────────────────────────────────────────────────

import { useState, useEffect, useCallback } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

function todayStr() {
  return new Date().toISOString().slice(0, 10); // YYYY-MM-DD
}

function yesterdayStr() {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return d.toISOString().slice(0, 10);
}

export function useDailyStreak(storageKey) {
  const [dailyStreak,   setDailyStreak]   = useState(0);
  const [longestStreak, setLongestStreak] = useState(0);
  const [studiedToday,  setStudiedToday]  = useState(false);
  const [loaded,        setLoaded]        = useState(false);

  useEffect(() => {
    AsyncStorage.getItem(storageKey)
      .then((raw) => {
        if (!raw) return;
        const data = JSON.parse(raw);
        const today     = todayStr();
        const yesterday = yesterdayStr();

        if (data.lastDate === today) {
          setStudiedToday(true);
          setDailyStreak(data.streak || 0);
          setLongestStreak(data.longest || data.streak || 0);
        } else if (data.lastDate === yesterday) {
          // Sequência ativa, mas ainda não estudou hoje
          setDailyStreak(data.streak || 0);
          setLongestStreak(data.longest || data.streak || 0);
        } else {
          // Perdeu a sequência
          setDailyStreak(0);
          setLongestStreak(data.longest || 0);
        }
      })
      .catch(() => {})
      .finally(() => setLoaded(true));
  }, [storageKey]);

  // Chame no primeiro swipe do dia.
  // Retorna o novo valor da sequência.
  const markStudied = useCallback(async () => {
    if (studiedToday) return null; // Já contou hoje (state)

    const today     = todayStr();
    const yesterday = yesterdayStr();

    let stored = {};
    try {
      const raw = await AsyncStorage.getItem(storageKey);
      if (raw) stored = JSON.parse(raw);
    } catch { /* ignore */ }

    // Guard secundário: verifica direto no storage (evita race condition em swipes rápidos)
    if (stored.lastDate === today) return null;

    const continuedStreak = stored.lastDate === yesterday;
    const prevStreak      = continuedStreak ? (stored.streak || 0) : 0;
    const newStreak       = prevStreak + 1;
    const newLongest      = Math.max(stored.longest || 0, newStreak);

    setStudiedToday(true);
    setDailyStreak(newStreak);
    setLongestStreak(newLongest);

    await AsyncStorage.setItem(storageKey, JSON.stringify({
      streak:   newStreak,
      lastDate: today,
      longest:  newLongest,
    })).catch(() => {});

    return newStreak;
  }, [studiedToday, storageKey]);

  return { dailyStreak, longestStreak, studiedToday, markStudied, loaded };
}
