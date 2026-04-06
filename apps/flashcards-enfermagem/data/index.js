// ─────────────────────────────────────────────────────────────────────────────
//  apps/flashcards-enfermagem/data/index.js
// ─────────────────────────────────────────────────────────────────────────────

const cards = [
  {
    id: 'enf_001',
    banca: 'VUNESP',
    materia: 'Fundamentos de Enfermagem',
    nivel: 'Superior',
    dificuldade: 'Fácil',
    frente: 'O que é a SAE (Sistematização da Assistência de Enfermagem)?',
    verso: 'É um método científico que organiza e direciona o trabalho do enfermeiro em cinco etapas: 1) Coleta de dados (histórico), 2) Diagnóstico de enfermagem, 3) Planejamento, 4) Implementação, 5) Avaliação. Regulamentada pela Resolução COFEN 358/2009, é privativa do enfermeiro.',
  },
  {
    id: 'enf_002',
    banca: 'FCC',
    materia: 'Farmacologia',
    nivel: 'Superior',
    dificuldade: 'Médio',
    frente: 'Quais os 5 certos na administração de medicamentos?',
    verso: 'Paciente certo, Medicamento certo, Via certa, Dose certa, Horário certo. Alguns autores acrescentam: Registro certo, Orientação certa, Direito de recusar, Avaliação certa e Compatibilidade. Os 5 certos originais são a base obrigatória para avaliações.',
  },
  {
    id: 'enf_003',
    banca: 'CESPE',
    materia: 'Saúde Coletiva',
    nivel: 'Superior',
    dificuldade: 'Difícil',
    frente: 'Diferencie prevenção primária, secundária e terciária.',
    verso: 'Primária: evitar que a doença ocorra (vacinação, saneamento, educação em saúde). Secundária: detectar precocemente e tratar (rastreamento, diagnóstico). Terciária: reabilitar sequelas e evitar progressão (fisioterapia, reabilitação). Quaternária: evitar iatrogenias e medicalização excessiva.',
  },
  // ── Adicione mais cards aqui ─────────────────────────────────────────────
];

export const CARDS = cards;

export const BANCAS   = ['Todas', ...Array.from(new Set(cards.map((c) => c.banca)))];
export const MATERIAS = ['Todas', ...Array.from(new Set(cards.map((c) => c.materia)))];
