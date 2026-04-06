// ─────────────────────────────────────────────────────────────────────────────
//  apps/flashcards-medicina/data/index.js
// ─────────────────────────────────────────────────────────────────────────────

const cards = [
  {
    id: 'med_001',
    banca: 'REVALIDA',
    materia: 'Clínica Médica',
    nivel: 'Superior',
    dificuldade: 'Médio',
    frente: 'Quais os critérios de Framingham para insuficiência cardíaca?',
    verso: 'Maiores: DPN, ortopneia, turgência jugular, estertores, cardiomegalia, edema agudo de pulmão, galope B3, refluxo hepatojugular, perda de peso >4,5 kg em 5 dias com tratamento. Menores: edema de MMII, tosse noturna, dispneia aos esforços, hepatomegalia, derrame pleural, capacidade vital reduzida 1/3, taquicardia >120. Diagnóstico: 2 maiores OU 1 maior + 2 menores.',
  },
  {
    id: 'med_002',
    banca: 'CFM',
    materia: 'Cardiologia',
    nivel: 'Superior',
    dificuldade: 'Difícil',
    frente: 'Qual o mecanismo de ação dos inibidores da ECA?',
    verso: 'Bloqueiam a enzima conversora de angiotensina, impedindo a conversão de angiotensina I em angiotensina II. Reduzem a vasoconstrição, a secreção de aldosterona e a retenção de sódio/água. Efeito adverso mais comum: tosse seca (acúmulo de bradicinina). Contraindicados na gravidez (categoria X).',
  },
  {
    id: 'med_003',
    banca: 'REVALIDA',
    materia: 'Pediatria',
    nivel: 'Superior',
    dificuldade: 'Fácil',
    frente: 'Quais os marcos do desenvolvimento neuropsicomotor ao 1 ano?',
    verso: 'Sustento de cabeça: 3-4 meses. Sentar sem apoio: 6-7 meses. Engatinhar: 9 meses. Andar com apoio: 10-11 meses. Andar sozinho: 12 meses. Palavras com significado ("mama", "dada"): 12 meses. Pinça fina: 9-10 meses.',
  },
  // ── Adicione mais cards aqui ─────────────────────────────────────────────
];

export const CARDS = cards;

export const BANCAS   = ['Todas', ...Array.from(new Set(cards.map((c) => c.banca)))];
export const MATERIAS = ['Todas', ...Array.from(new Set(cards.map((c) => c.materia)))];
