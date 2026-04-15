// ─────────────────────────────────────────────────────────────────────────────
//  apps/flashcards-direito/data/carreirasPoliciais.js
//  Agregador de todos os cards de Carreiras Policiais
// ─────────────────────────────────────────────────────────────────────────────

import nucleo from './pol_nucleo';
import leis from './pol_leis';
import especificas from './pol_especificas';
import defesaPessoal from './pol_defesa_pessoal';
import tatica from './pol_tatica';
import balistica from './pol_balistica';
import inteligencia from './pol_inteligencia';
import ordemUnida from './pol_ordem_unida';
import primeirosSocorros from './pol_primeiros_socorros';

// Combina todos os cards dos 9 módulos temáticos (~285 cards total)
const cards = [
  ...nucleo,              // ~40 cards — Direito Penal, Processo Penal, Constitucional, Administrativo
  ...leis,                // ~50 cards — Lei de Drogas, Estatuto do Desarmamento, Abuso de Autoridade, Crimes Hediondos, Maria da Penha, Tortura
  ...especificas,         // ~45 cards — Criminologia, Medicina Legal, Legislação de Trânsito, Dir. Penal Militar, Contabilidade e TI
  ...defesaPessoal,       //  25 cards — Defesa Pessoal e Técnicas de Imobilização
  ...tatica,              //  25 cards — Tática Policial e Abordagem
  ...balistica,           //  25 cards — Balística Forense
  ...inteligencia,        //  25 cards — Inteligência Policial
  ...ordemUnida,          //  25 cards — Ordem Unida e Hierarquia Militar
  ...primeirosSocorros,   //  25 cards — Primeiros Socorros Táticos
];

export default cards;
