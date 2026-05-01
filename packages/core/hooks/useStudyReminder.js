// ─────────────────────────────────────────────────────────────────────────────
//  useStudyReminder — Notificações locais diárias (estilo Duolingo)
//
//  Agenda um lembrete diário no horário configurado (padrão 20:00).
//  A mensagem varia conforme a sequência atual e cards pendentes.
//
//  Uso:
//    const { scheduleReminder, cancelReminder, requestPermission } = useStudyReminder();
//
//    // Agendar (chame ao abrir o app + após marcar estudo do dia):
//    await scheduleReminder({ hour: 20, minute: 0, streak: 5, dueCount: 3 });
// ─────────────────────────────────────────────────────────────────────────────

import { useCallback } from 'react';
import * as Notifications from 'expo-notifications';

// Garante que notificações em foreground apareçam como banner
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList:   true,
    shouldPlaySound:  false,
    shouldSetBadge:   false,
  }),
});

const NOTIF_ID = 'daily_study_reminder';

function buildContent(streak, dueCount) {
  const hasReview = dueCount > 0;
  const reviewText = hasReview
    ? `${dueCount} revisão${dueCount > 1 ? 'ões' : ''} esperando por você.`
    : 'Abra o app e estude pelo menos um card.';

  if (streak >= 30) {
    return {
      title: `🔥 ${streak} dias de sequência! Incrível!`,
      body:  hasReview ? `${dueCount} card${dueCount > 1 ? 's' : ''} para revisar. Continue arrasando!` : 'Mantenha sua sequência de campeão!',
    };
  }
  if (streak >= 14) {
    return {
      title: `🏆 ${streak} dias! Você é consistente`,
      body:  reviewText,
    };
  }
  if (streak >= 7) {
    return {
      title: `🔥 ${streak} dias seguidos! Não quebre agora`,
      body:  reviewText,
    };
  }
  if (streak >= 3) {
    return {
      title: `⚡ ${streak} dias de sequência! Continue!`,
      body:  reviewText,
    };
  }
  if (streak >= 1) {
    return {
      title: '📚 Hora de estudar FlashCards TI!',
      body:  hasReview ? `${dueCount} revisão${dueCount > 1 ? 'ões' : ''} programada${dueCount > 1 ? 's' : ''} para hoje.` : 'Estude hoje e construa uma sequência!',
    };
  }
  // Sem sequência ainda
  return {
    title: '📚 Lembrete de estudos — FlashCards TI',
    body:  hasReview ? `${dueCount} card${dueCount > 1 ? 's' : ''} para revisar hoje.` : 'Revise seus flashcards e comece uma sequência de estudos!',
  };
}

export function useStudyReminder() {
  // Solicita permissão de notificação (Android 13+ / iOS).
  // Chama automaticamente quando scheduleReminder é executado.
  const requestPermission = useCallback(async () => {
    try {
      const { status: existing } = await Notifications.getPermissionsAsync();
      if (existing === 'granted') return true;
      const { status } = await Notifications.requestPermissionsAsync();
      return status === 'granted';
    } catch {
      return false;
    }
  }, []);

  // Cancela notificações antigas e agenda novo lembrete diário.
  const scheduleReminder = useCallback(async ({
    hour     = 20,
    minute   = 0,
    streak   = 0,
    dueCount = 0,
  } = {}) => {
    try {
      const granted = await requestPermission();
      if (!granted) return false;

      await Notifications.cancelAllScheduledNotificationsAsync();

      const { title, body } = buildContent(streak, dueCount);

      await Notifications.scheduleNotificationAsync({
        identifier: NOTIF_ID,
        content: { title, body, sound: null },
        trigger: {
          type:    Notifications.SchedulableTriggerInputTypes.DAILY,
          hour,
          minute,
        },
      });
      return true;
    } catch {
      return false;
    }
  }, [requestPermission]);

  // Remove todos os lembretes agendados.
  const cancelReminder = useCallback(async () => {
    try {
      await Notifications.cancelAllScheduledNotificationsAsync();
    } catch { /* ignore */ }
  }, []);

  return { scheduleReminder, cancelReminder, requestPermission };
}
