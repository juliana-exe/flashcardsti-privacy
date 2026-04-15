// ─────────────────────────────────────────────────────────────────────────────
//  apps/flashcards-saude/data/enfermagem.js
//  Cards do módulo Enfermagem — Agregador (500 cards)
// ─────────────────────────────────────────────────────────────────────────────

import fundamentos from './enf_fundamentos';
import medicocirurgica from './enf_medicocirurgica';
import urgencia from './enf_urgencia';
import saudeMulher from './enf_saude_mulher';
import pediatria from './enf_pediatria';
import saudeMental from './enf_saude_mental';
import administracao from './enf_administracao';
import saudePublica from './enf_saude_publica';
import farmacologia from './enf_farmacologia';
import etica from './enf_etica';
import uti from './enf_uti';
import neonatologia from './enf_neonatologia';
import oncologia from './enf_oncologia';
import feridas from './enf_feridas';
import cardiologia from './enf_cardiologia';
import neurologia from './enf_neurologia';
import infectologia from './enf_infectologia';
import perioperatorio from './enf_perioperatorio';
import geriatria from './enf_geriatria';
import transplantes from './enf_transplantes';

const cards = [
  ...fundamentos,
  ...medicocirurgica,
  ...urgencia,
  ...saudeMulher,
  ...pediatria,
  ...saudeMental,
  ...administracao,
  ...saudePublica,
  ...farmacologia,
  ...etica,
  ...uti,
  ...neonatologia,
  ...oncologia,
  ...feridas,
  ...cardiologia,
  ...neurologia,
  ...infectologia,
  ...perioperatorio,
  ...geriatria,
  ...transplantes,
];

export default cards;
