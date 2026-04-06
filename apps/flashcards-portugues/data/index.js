// ─────────────────────────────────────────────────────────────────────────────
//  apps/flashcards-portugues/data/index.js
// ─────────────────────────────────────────────────────────────────────────────

const cards = [
  {
    id: 'por_001',
    banca: 'CESPE',
    materia: 'Gramática',
    nivel: 'Médio',
    dificuldade: 'Médio',
    frente: 'Qual a diferença entre "há" e "a" no sentido de tempo?',
    verso: '"Há" (verbo haver) indica tempo passado: "Há dois anos que não o vejo". "A" (preposição) indica tempo futuro ou distância: "Daqui a dois dias voltarei". Dica: substitua por "faz" → se fizer sentido, use "há". Ex: "Faz dois anos..." ✓ → "Há dois anos" ✓.',
  },
  {
    id: 'por_002',
    banca: 'FCC',
    materia: 'Interpretação de Texto',
    nivel: 'Médio',
    dificuldade: 'Fácil',
    frente: 'O que é coesão textual?',
    verso: 'Coesão é a ligação formal entre os elementos do texto, realizada por mecanismos linguísticos (pronomes, conjunções, advérbios, elipses, substituições léxicas). Garante a continuidade e a fluidez da leitura. Difere de coerência, que é a lógica e consistência das ideias.',
  },
  {
    id: 'por_003',
    banca: 'VUNESP',
    materia: 'Fonologia',
    nivel: 'Médio',
    dificuldade: 'Difícil',
    frente: 'Diferencie dígrafo de encontro consonantal.',
    verso: 'Dígrafo: duas letras representam UM único fonema. Ex: "ch" em "chave", "lh" em "palha", "nh" em "ninho", "ss" em "passo", "rr" em "carro". Encontro consonantal: duas consoantes com fonemas distintos na mesma sílaba. Ex: "bl" em "blusa", "pr" em "prato", "cr" em "criar".',
  },
  // ── Adicione mais cards aqui ─────────────────────────────────────────────
];

export const CARDS = cards;

export const BANCAS   = ['Todas', ...Array.from(new Set(cards.map((c) => c.banca)))];
export const MATERIAS = ['Todas', ...Array.from(new Set(cards.map((c) => c.materia)))];
