// ─────────────────────────────────────────────────────────────────────────────
//  apps/flashcards-direito/data/index.js
//
//  Estrutura de cada card:
//  {
//    id:         string único,
//    banca:      'CESPE' | 'FCC' | 'VUNESP' | ... ,
//    materia:    string (ex: 'Direito Constitucional'),
//    nivel:      'Médio' | 'Superior',
//    dificuldade:'Fácil' | 'Médio' | 'Difícil',
//    frente:     string (pergunta / termo),
//    verso:      string (resposta / definição),
//  }
// ─────────────────────────────────────────────────────────────────────────────

const cards = [
  {
    id: 'dir_001',
    banca: 'CESPE',
    materia: 'Direito Constitucional',
    nivel: 'Superior',
    dificuldade: 'Fácil',
    frente: 'O que é o princípio da legalidade?',
    verso: 'Ninguém será obrigado a fazer ou deixar de fazer alguma coisa senão em virtude de lei (art. 5º, II, CF/88). Na Administração Pública, em sentido estrito, o administrador só pode fazer o que a lei expressamente autoriza.',
  },
  {
    id: 'dir_002',
    banca: 'FCC',
    materia: 'Direito Administrativo',
    nivel: 'Superior',
    dificuldade: 'Médio',
    frente: 'O que são atos administrativos vinculados?',
    verso: 'São atos em que a lei não deixa qualquer margem de liberdade ao administrador. Preenchidos os requisitos legais, a Administração é obrigada a praticá-los exatamente como a lei determina, sem qualquer juízo de conveniência ou oportunidade.',
  },
  {
    id: 'dir_003',
    banca: 'VUNESP',
    materia: 'Direito Penal',
    nivel: 'Superior',
    dificuldade: 'Difícil',
    frente: 'Diferencie dolo direto de dolo eventual.',
    verso: 'Dolo direto: o agente quer o resultado (representação + vontade). Dolo eventual: o agente não quer o resultado, mas assume o risco de produzi-lo ("se acontecer, tudo bem"). Fórmula de Frank: no dolo eventual, o agente aceita o resultado; na culpa consciente, acredita que pode evitá-lo.',
  },
  // ── Adicione mais cards aqui ou crie arquivos separados por matéria ──────
];

export const CARDS = cards;

export const BANCAS   = ['Todas', ...Array.from(new Set(cards.map((c) => c.banca)))];
export const MATERIAS = ['Todas', ...Array.from(new Set(cards.map((c) => c.materia)))];
