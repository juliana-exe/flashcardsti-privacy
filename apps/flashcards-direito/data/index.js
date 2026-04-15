// ─────────────────────────────────────────────────────────────────────────────
//  apps/flashcards-direito/data/index.js
//  Agrega os módulos deste app e exporta MODULES para o seletor.
//
//  Como adicionar um novo módulo:
//    1. Crie data/nomeModulo.js com o array de cards (export default).
//    2. Importe aqui e adicione um objeto em MODULES.
// ─────────────────────────────────────────────────────────────────────────────

import direitoCards        from './direito';
import policiaisCards      from './carreirasPoliciais';

export const MODULES = [
  {
    key:         'direito',
    label:       'Direito',
    description: 'Constitucional, Administrativo, Penal e mais',
    accentColor: '#3B82F6',
    cards:       direitoCards,
  },
  {
    key:         'policial',
    label:       'Carreiras Policiais',
    description: 'Legislação, Armamento, Criminologia e mais',
    accentColor: '#10B981',
    cards:       policiaisCards,
  },
];

// Derivados convenientes (união de todos os módulos)
const ALL_CARDS = MODULES.flatMap((m) => m.cards);
export const CARDS    = ALL_CARDS;
export const MATERIAS = ['Todas', ...Array.from(new Set(ALL_CARDS.map((c) => c.materia)))];
