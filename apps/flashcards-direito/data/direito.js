// ─────────────────────────────────────────────────────────────────────────────
//  apps/flashcards-direito/data/direito.js
//  Agregador de todos os cards do módulo Direito
// ─────────────────────────────────────────────────────────────────────────────

import constitucional from './dir_constitucional';
import penal from './dir_penal';
import processualPenal from './dir_proc_penal';
import civil from './dir_civil';
import processualCivil from './dir_proc_civil';
import administrativo from './dir_administrativo';

//  Combina todos os cards das 6 matérias (150 cards no total)
const cards = [
  ...constitucional,      // 25 cards — Direito Constitucional
  ...penal,               // 25 cards — Direito Penal
  ...processualPenal,     // 25 cards — Direito Processual Penal
  ...civil,               // 25 cards — Direito Civil
  ...processualCivil,     // 25 cards — Direito Processual Civil
  ...administrativo,      // 25 cards — Direito Administrativo
];

export default cards;
