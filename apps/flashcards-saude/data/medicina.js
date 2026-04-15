// ─────────────────────────────────────────────────────────────────────────────
//  apps/flashcards-saude/data/medicina.js
//  Cards do módulo Medicina — Agregador (500 cards)
// ─────────────────────────────────────────────────────────────────────────────

import clinica from './med_clinica';
import cardiologia from './med_cardiologia';
import pneumologia from './med_pneumologia';
import gastro from './med_gastro';
import neurologia from './med_neurologia';
import infectologia from './med_infectologia';
import pediatria from './med_pediatria';
import gineco from './med_gineco';
import cirurgia from './med_cirurgia';
import emergencias from './med_emergencias';
import endocrinologia from './med_endocrinologia';
import reumatologia from './med_reumatologia';
import hematologia from './med_hematologia';
import nefrologia from './med_nefrologia';
import dermatologia from './med_dermatologia';
import psiquiatria from './med_psiquiatria';
import oftalmologia from './med_oftalmologia';
import otorrino from './med_otorrino';
import urologia from './med_urologia';
import trauma from './med_trauma';

const cards = [
  ...clinica,
  ...cardiologia,
  ...pneumologia,
  ...gastro,
  ...neurologia,
  ...infectologia,
  ...pediatria,
  ...gineco,
  ...cirurgia,
  ...emergencias,
  ...endocrinologia,
  ...reumatologia,
  ...hematologia,
  ...nefrologia,
  ...dermatologia,
  ...psiquiatria,
  ...oftalmologia,
  ...otorrino,
  ...urologia,
  ...trauma,
];

export default cards;
