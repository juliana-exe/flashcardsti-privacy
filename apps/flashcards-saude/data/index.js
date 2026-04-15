// ─────────────────────────────────────────────────────────────────────────────
//  apps/flashcards-saude/data/index.js
//  Agrega os módulos deste app e exporta MODULES para o seletor.
//
//  Como adicionar um novo módulo:
//    1. Crie data/nomeModulo.js com o array de cards (export default).
//    2. Importe aqui e adicione um objeto em MODULES.
// ─────────────────────────────────────────────────────────────────────────────

import enfermagemCards from './enfermagem';
import medicinaCards   from './medicina';

export const MODULES = [
  {
    key:         'enfermagem',
    label:       'Enfermagem',
    description: 'SAE, Farmacologia, Saúde Coletiva e mais',
    accentColor: '#A855F7',
    cards:       enfermagemCards,
  },
  {
    key:         'medicina',
    label:       'Medicina',
    description: 'Clínica Médica, Cardiologia, Pediatria e mais',
    accentColor: '#EF4444',
    cards:       medicinaCards,
  },
];

// Derivados convenientes (união de todos os módulos)
const ALL_CARDS = MODULES.flatMap((m) => m.cards);
export const CARDS    = ALL_CARDS;
export const MATERIAS = ['Todas', ...Array.from(new Set(ALL_CARDS.map((c) => c.materia)))];
