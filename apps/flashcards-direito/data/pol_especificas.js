// ─────────────────────────────────────────────────────────────────────────────
//  Carreiras Policiais — Matérias Específicas
//  Criminologia · Medicina Legal · Legislação de Trânsito
//  Direito Penal Militar · Contabilidade e TI
// ─────────────────────────────────────────────────────────────────────────────

const cards = [

  // ══════════════════════════════════════════════════════
  //  CRIMINOLOGIA
  // ══════════════════════════════════════════════════════

  {
    id: 'pol_crim_001',
    materia: 'Criminologia',
    dificuldade: 'Médio',
    frente: 'Qual é a teoria de Cesare Lombroso e por que foi superada?',
    verso: 'Cesare Lombroso (1835-1909): fundador da Escola Positiva, criou a teoria do "criminoso nato" — indivíduos nascem predispostos ao crime por características biológicas (craniana, facial, atavismo evolutivo). Identificava "estigmas" físicos: assimetria facial, orelhas grandes, testa baixa. Críticas: determinismo biológico; preconceito racial e social; ausência de comprovação científica. Foi superada por teorias sociológicas (Escola de Chicago, teorias da reação social). Legado: inaugurou o método científico na criminologia, mas com viés pseudocientífico que foi usado para justificar discriminação.',
  },
  {
    id: 'pol_crim_002',
    materia: 'Criminologia',
    dificuldade: 'Médio',
    frente: 'O que é a Escola de Chicago e quais suas principais teorias?',
    verso: 'Escola de Chicago (1920-1940): estudou a criminalidade urbana nos EUA. Principais teorias: Desorganização Social (Shaw e McKay): crime concentra-se em áreas urbanas degradadas (zonas de transição) com alta mobilidade, pobreza e falta de coesão comunitária. Associação Diferencial (Sutherland): o crime é aprendido em interação com grupos que transmitem valores criminosos; quanto mais contatos criminosos, maior a probabilidade de delinquência. Teoria Ecológica: o crime é resultado de fatores ambientais e sociais, não individuais. Importância: deslocou o foco do indivíduo para o ambiente social.',
  },
  {
    id: 'pol_crim_003',
    materia: 'Criminologia',
    dificuldade: 'Médio',
    frente: 'O que é a Teoria do Labeling Approach (Etiquetamento)?',
    verso: 'Labeling Approach (Becker, Lemert): o desvio não é uma qualidade do ato, mas uma consequência da aplicação de regras e sanções por outros ao "infrator". Conceitos-chave: Desvio primário: ato inicial (pode ser acidental, circunstancial). Desvio secundário: indivíduo internaliza a identidade desviante após ser "etiquetado" pela sociedade e reage conforme a etiqueta. Criminalização secundária: o sistema penal seleciona quem será processado (seletividade). Profecia autorrealizável: a estigmatização reforça a carreira criminosa. Crítica ao sistema: o etiquetamento estigmatiza e perpetua exclusão social. Usado por criminólogos críticos.',
  },
  {
    id: 'pol_crim_004',
    materia: 'Criminologia',
    dificuldade: 'Médio',
    frente: 'O que é a Teoria da Anomia de Durkheim e a adaptação de Merton?',
    verso: 'Émile Durkheim: anomia é o estado de ausência ou enfraquecimento das normas sociais; ocorre em períodos de mudanças rápidas (industrialização, crise). Crime é fato social normal e inevitável; ausência total de crime indicaria sociedade patológica. Robert K. Merton (1938): adaptou a teoria à sociedade americana — anomia surge da disjunção entre metas culturais (sucesso material) e meios legítimos para alcançá-las. 5 modos de adaptação: Conformidade (aceita metas e meios); Inovação (aceita metas, rejeita meios legítimos → crime); Ritualismo (abandona metas, segue meios); Evasão (abandona ambos — álcool, drogas); Rebelião (cria novas metas e meios). Inovação explica criminalidade patrimonial.',
  },
  {
    id: 'pol_crim_005',
    materia: 'Criminologia',
    dificuldade: 'Médio',
    frente: 'O que é a Teoria da Prevenção Situacional do Crime?',
    verso: 'Prevenção Situacional: estratégias que visam reduzir oportunidades para o crime manipulando o ambiente físico. Técnicas: aumentar o esforço (travas, alarmes); aumentar o risco percebido (iluminação, câmeras, vigilância); reduzir as recompensas (remover objetos de valor, marcar bens); reduzir provocações (evitar aglomerações, álcool); remover desculpas (sinalização clara). Exemplo prático: muros, vigilância eletrônica, design urbano (CPTED — Crime Prevention Through Environmental Design). Crítica: pode deslocar o crime para outras áreas (deslocamento espacial ou temporal) sem resolver causas profundas. Muito usada em políticas de segurança pública.',
  },
  {
    id: 'pol_crim_006',
    materia: 'Criminologia',
    dificuldade: 'Médio',
    frente: 'O que é Vitimologia e quais os tipos de vítima segundo a classificação de Mendelsohn?',
    verso: 'Vitimologia: estudo científico da vítima — suas características, papel no crime, impactos psicológicos, revitimização. Benjamin Mendelsohn (pai da Vitimologia): classificou vítimas conforme grau de culpabilidade: 1) Vítima completamente inocente (ideal) — ex.: criança sequestrada. 2) Vítima de culpabilidade menor ou por ignorância. 3) Vítima tão culpável quanto o infrator (vítima-provocadora — ex.: duelista que morre). 4) Vítima mais culpável (provocou o crime). 5) Vítima unicamente culpável (agressora que é lesada em legítima defesa; simuladora). Conceito de vitimização: primária (crime em si), secundária (trauma causado pelo sistema de justiça), terciária (estigma social).',
  },
  {
    id: 'pol_crim_007',
    materia: 'Criminologia',
    dificuldade: 'Fácil',
    frente: 'O que é a cifra negra da criminalidade?',
    verso: 'Cifra negra (dark number): crimes que ocorrem mas não são registrados oficialmente — não chegam ao conhecimento da polícia ou da justiça. Causas: sub-registro (vítima não denuncia por medo, vergonha, descrédito na polícia); crimes sem vítima aparente (corrupção, tráfico); falta de percepção (crimes complexos — sonegação, crimes ambientais). Importância: as estatísticas oficiais subestimam a criminalidade real. Métodos de medição: pesquisas de vitimização (surveys) e autorrelatos de delinquência. Políticas públicas baseadas apenas em dados oficiais podem ser distorcidas.',
  },
  {
    id: 'pol_crim_008',
    materia: 'Criminologia',
    dificuldade: 'Médio',
    frente: 'O que é a Criminologia Crítica e sua visão sobre o sistema penal?',
    verso: 'Criminologia Crítica (Radical, Nova Criminologia — Taylor, Walton, Young; Alessandro Baratta): analisa o sistema penal como instrumento de controle social seletivo que reproduz desigualdades. Teses centrais: 1) Criminalização é processo seletivo — lei é aplicada desigualmente conforme classe, raça, gênero. 2) Crime é construção social — comportamentos são criminalizados conforme interesses de poder. 3) Sistema penal legitima a dominação das classes dominantes. 4) Prisão não ressocializa; estigmatiza e reproduz criminalidade. Proposta: descriminalização, desencarceramento, justiça restaurativa. Influenciou o abolicionismo penal e o garantismo penal (Ferrajoli).',
  },
  {
    id: 'pol_crim_009',
    materia: 'Criminologia',
    dificuldade: 'Médio',
    frente: 'O que é a Teoria das Janelas Quebradas (Broken Windows Theory)?',
    verso: 'Wilson & Kelling (1982): desordem urbana visível (janelas quebradas, grafite, lixo, mendicância) sinaliza ausência de controle social e atrai crimes mais graves. Lógica: se pequenos delitos não são reprimidos, criminosos percebem que a área é vulnerável e cometem crimes maiores. Prevenção: tolerar zero desordem — reprimir infrações menores (vadiagem, pichação) para evitar escalada. Implementação: política de "Tolerância Zero" em Nova York (anos 90, Giuliani) — redução de crimes violentos. Críticas: super-policiamento de comunidades pobres; criminalização da pobreza e de condutas inofensivas; correlação ≠ causalidade (redução do crime pode ter outras causas — economia, demografia).',
  },
  {
    id: 'pol_crim_010',
    materia: 'Criminologia',
    dificuldade: 'Médio',
    frente: 'O que é reincidência criminal e quais fatores influenciam?',
    verso: 'Reincidência: cometimento de novo crime por quem já foi condenado anteriormente. Reincidência legal (art. 63 CP): comete novo crime doloso após trânsito em julgado de sentença condenando por crime anterior, dentro de 5 anos após extinção da pena. Fatores de risco: encarceramento prolongado (dessocialização); estigmatização; falta de apoio familiar; desemprego; uso de drogas; associação com pares criminosos; ausência de políticas de reintegração. Fatores protetivos: educação, trabalho, apoio familiar, tratamento de dependências. Crimonologia: questiona se a prisão reduz ou aumenta a reincidência — dados indicam que prisão sem programas de ressocialização eleva reincidência.',
  },

  // ══════════════════════════════════════════════════════
  //  MEDICINA LEGAL
  // ══════════════════════════════════════════════════════

  {
    id: 'pol_med_001',
    materia: 'Medicina Legal',
    dificuldade: 'Médio',
    frente: 'O que é traumatologia forense e quais as classificações das lesões?',
    verso: 'Traumatologia Forense: estudo das lesões corporais produzidas por agentes mecânicos, físicos, químicos e biológicos. Classificação das lesões: Quanto ao agente: contusões (agente rombo); feridas cortantes (instrumento afiado); perfurantes (ponta); pérfuro-contusas (projéteis de arma de fogo); corto-contusas (machado). Quanto à gravidade jurídica (art. 129 CP): leve, grave, gravíssima. Energias lesivas: mecânica (mais comum), térmica (queimadura, hipotermia), elétrica (eletroplessão), química (ácidos, bases), físico-química (radiação), bioquímica (venenos), biodinâmica (asfixias).',
  },
  {
    id: 'pol_med_002',
    materia: 'Medicina Legal',
    dificuldade: 'Médio',
    frente: 'O que é asfixia mecânica e quais suas modalidades?',
    verso: 'Asfixia: morte por falta de oxigenação (anóxia) ou excesso de CO₂. Asfixias mecânicas: **Enforcamento**: suspensão do corpo por laço atado ao pescoço — típico: suicídio; sulco oblíquo ascendente, interrupção no nó. **Estrangulamento**: constrição do pescoço por laço sem suspensão, geralmente homicídio; sulco horizontal. **Esganadura**: constrição do pescoço pelas mãos — homicídio; equimoses ungueais (marcas de unhas). **Sufocação**: obstrução das vias respiratórias (boca/nariz) — ex.: asfixia por travesseiro. **Soterramento**: obstrução por pó, terra. **Afogamento**: entrada de líquido nas vias respiratórias. Sinais internos: petéquias de Tardieu (face e conjuntivas), congestão visceral.',
  },
  {
    id: 'pol_med_003',
    materia: 'Medicina Legal',
    dificuldade: 'Médio',
    frente: 'O que é Tanatologia Forense e quais são os sinais de morte?',
    verso: 'Tanatologia: estudo da morte. Morte clínica: cessação irreversível das funções cardiorrespiratórias. Morte encefálica: cessação irreversível de todas as funções encefálicas (Lei 9.434/97 — doação de órgãos). Sinais imediatos: parada cardiorrespiratória, perda da consciência, midríase, relaxamento esfincteriano. Sinais mediatos (fenômenos cadavéricos): Abióticos: perda de consciência, insensibilidade, imobilidade. Resfriamento (algor mortis): 1ºC por hora nas primeiras 6-8h. Rigidez cadavérica (rigor mortis): inicia em 2-4h, máximo em 12h, desaparece em 24-36h (Lei de Nysten: musculatura da mandíbula → membros inferiores). Livores cadávericos (livor mortis): acúmulo de sangue em regiões declives — aparecem em 2-4h. Fenômenos transformativos: putrefação (decompposição), mumificação, saponificação.',
  },
  {
    id: 'pol_med_004',
    materia: 'Medicina Legal',
    dificuldade: 'Médio',
    frente: 'O que é cronotanatognose e como se estima o tempo de morte?',
    verso: 'Cronotanatognose: determinação do tempo decorrido desde a morte. Métodos: 1) **Temperatura corporal**: resfriamento de aprox. 1ºC/h nas primeiras 6-8h (fórmula de Bouchut, Glaister). 2) **Rigidez cadavérica**: inicia 2-4h, máximo 12h, desaparece 24-36h. 3) **Livores**: fixos após 8-12h (antes disso, desaparecem à digitopressão). 4) **Putrefação**: mancha verde abdominal (24-48h), gases (48-72h). 5) **Entomologia forense**: ciclo de vida de insetos necrófagos (moscas varejeiras — ovos em 24h, larvas em 48h). 6) **Conteúdo estomacal**: digestão interrompida — 2-4h após refeição ainda há alimento no estômago. A precisão diminui com o tempo.',
  },
  {
    id: 'pol_med_005',
    materia: 'Medicina Legal',
    dificuldade: 'Médio',
    frente: 'O que é ferimento por arma de fogo (FAF) e como se classificam os disparos?',
    verso: 'FAF: lesão por projétil disparado de arma de fogo. Classificação conforme distância: **Tiro encostado**: cano encostado na pele — zona de escoriação com sinal de Benassi (formato do cano), câmara de explosão, fuligem intradérmica; orla equimótica (sinal de Puppe-Werkgartner) e orla de tatuagem. **Queima-roupa (curta distância)**: até 60 cm — halo de esfumaçamento (pólvora não queimada), zona de tatuagem (grãos incrustados na pele — não saem com lavagem). **Longa distância**: > 60 cm — ausência de esfumaçamento e tatuagem; apenas o orifício de entrada (orla de enxugo — limpeza do projétil na pele). Distinção entrada × saída: entrada menor, bordos invertidos; saída maior, irregulares, bordos evertidos. Trajeto retilíneo indica provável direção.',
  },
  {
    id: 'pol_med_006',
    materia: 'Medicina Legal',
    dificuldade: 'Médio',
    frente: 'O que é Toxicologia Forense e quais os exames principais?',
    verso: 'Toxicologia Forense: estudo da detecção de substâncias tóxicas em contextos legais (overdose, envenenamento, DUI — driving under influence). Tipos de análise: Sangue (álcool, drogas ilícitas, medicamentos); Urina (drogas — janela de detecção mais longa); Cabelo (histórico de uso — meses antes); Vísceras (em cadáveres — fígado, estômago); Humor vítreo (álcool — resistente à putrefação). Álcool: concentração de 0,6 dg/L de sangue (6 decigramas por litro = 0,6 g/L) configura crime de trânsito (art. 306 CTB). Drogas: cocaína, maconha (THC), anfetaminas, opioides. Técnicas: cromatografia gasosa, espectrometria de massa.',
  },
  {
    id: 'pol_med_007',
    materia: 'Medicina Legal',
    dificuldade: 'Médio',
    frente: 'O que é Sexologia Forense e quais os principais crimes investigados?',
    verso: 'Sexologia Forense: estudo médico-legal dos crimes sexuais. Principais crimes: estupro (art. 213 CP), estupro de vulnerável (art. 217-A CP), atentado violento ao pudor (revogado em 2009 — hoje unificado com estupro). Exames: **Vítima**: lesões genitais (rupturas himeneais — hímens podem ser complacentes ou rotos anteriormente, dificultando perícia); lesões extragenitais (equimoses, escoriações indicam violência); coleta de sêmen (teste PSA — presença de células seminais); prazo ideal: até 72h após o fato (após isso, material já foi eliminado). **Acusado**: escoriações por defesa da vítima; DSTs. DNA do sêmen: prova pericial crucial. Criança: lesões genitais repetidas indicam abuso crônico.',
  },
  {
    id: 'pol_med_008',
    materia: 'Medicina Legal',
    dificuldade: 'Médio',
    frente: 'Como funciona a identificação médico-legal de cadáveres?',
    verso: 'Identificação: processo de determinar a identidade de pessoa viva ou morta. Métodos: **Datiloscopia**: impressões digitais (mais usado — invariável, individual, classificável). Sistema AFIS (Automated Fingerprint Identification System). **Odontologia Legal**: arcada dentária (tratamentos, próteses, ausências) — usado em carbonização, decomposição avançada. **Antropologia Forense**: análise óssea — sexo (pelve), idade (suturas cranianas, desgaste dental), estatura (ossos longos — fórmulas de regressão), ancestralidade (crânio). **DNA**: identificação genética — mais preciso; usado quando outros métodos falham. **Exame necroscópico**: tatuagens, cicatrizes, defeitos físicos. **Radiologia**: fraturas antigas, próteses, implantes.',
  },
  {
    id: 'pol_med_009',
    materia: 'Medicina Legal',
    dificuldade: 'Médio',
    frente: 'Quais são os documentos médico-legais (perícias e laudos)?',
    verso: '**Atestado médico**: documento simples, constata estado de saúde, emitido por qualquer médico. **Relatório médico**: descrição detalhada de tratamento, procedimentos. **Laudo pericial**: documento técnico-científico emitido por perito oficial após exame pericial — tem fé pública. Laudo cadavérico (necropsia/autópsia): determina causa mortis, circunstâncias. Laudo de lesões corporais: classifica gravidade jurídica (leve/grave/gravíssima). Laudo toxicológico. Laudo de sanidade mental. Laudo de exumação: quando o corpo já foi sepultado. Valor probatório: laudo oficial prevalece sobre atestados particulares; juiz pode determinar nova perícia (art. 159 CPP).',
  },
  {
    id: 'pol_med_010',
    materia: 'Medicina Legal',
    dificuldade: 'Médio',
    frente: 'O que é lesividade jurídica e como a Medicina Legal auxilia na classificação das lesões?',
    verso: 'Lesividade jurídica: classificação da lesão conforme o Código Penal (art. 129). A perícia médico-legal determina: **Leve** (caput): não se enquadra nas outras; cura em até 30 dias sem sequelas. **Grave** (§1º): incapacidade para ocupações habituais > 30 dias; perigo de vida (ex.: hemorragia grave); debilidade permanente de membro, sentido ou função (ex.: perda funcional de dedo); aceleração de parto. **Gravíssima** (§2º): incapacidade permanente para o trabalho; enfermidade incurável (ex.: AIDS, hepatite C); perda ou inutilização de membro, sentido ou função; deformidade permanente; aborto. Perícia complementar: realizada após consolidação da lesão (30-180 dias) para avaliar sequelas permanentes. STJ: a perícia vincula o juiz quanto aos aspectos técnicos, mas não quanto à classificação jurídica final.',
  },

  // ══════════════════════════════════════════════════════
  //  LEGISLAÇÃO DE TRÂNSITO — Código de Trânsito Brasileiro
  // ══════════════════════════════════════════════════════

  {
    id: 'pol_tran_001',
    materia: 'Legislação de Trânsito',
    dificuldade: 'Médio',
    frente: 'Quais são os crimes de trânsito previstos no CTB (arts. 302-312)?',
    verso: 'Art. 302: Homicídio culposo no trânsito — detenção 2-4 anos + suspensão ou proibição do direito de dirigir. Art. 303: Lesão corporal culposa — detenção 6 meses a 2 anos + suspensão/proibição. Art. 306: Embriaguez ao volante — detenção 6 meses a 3 anos + multa + suspensão/proibição. Art. 307: Violação de suspensão ou proibição de dirigir — detenção 6 meses a 1 ano + multa. Art. 308: Participar de "racha" — detenção 6 meses a 3 anos + suspensão/proibição. Art. 309: Dirigir sem habilitação gerando perigo — detenção 6 meses a 1 ano + multa. Art. 310: Permitir que inabilitado dirija — detenção 6 meses a 1 ano + multa. Art. 311: Trafegar em velocidade incompatível com segurança — detenção 6 meses a 1 ano + multa. Art. 312: Inovar artificiosamente o local do acidente (fraude) — detenção 6 meses a 1 ano + multa.',
  },
  {
    id: 'pol_tran_002',
    materia: 'Legislação de Trânsito',
    dificuldade: 'Médio',
    frente: 'Como funciona o crime de embriaguez ao volante (art. 306 CTB)?',
    verso: 'Art. 306: Conduzir veículo automotor com capacidade psicomotora alterada em razão da influência de álcool ou substância psicoativa — detenção 6 meses a 3 anos + multa + suspensão ou proibição do direito de dirigir. Formas de comprovação: 1) Teste do bafômetro (≥ 0,05 mg/L de ar alveolar). 2) Exame de sangue (≥ 6 dg/L de sangue = 0,6 g/L). 3) Prova testemunhal + vídeo + sinais clínicos de embriaguez (STJ: possível, Súmula 600 — "Para a configuração do crime de embriaguez ao volante é prescindível o exame de dosagem alcoólica"). Recusa ao teste: infração administrativa gravíssima + suspensão do direito de dirigir (art. 165 CTB), mas STJ entendeu que não obriga autoincriminação. Lei 13.546/17: agravou penas se embriaguez associada a outros crimes de trânsito.',
  },
  {
    id: 'pol_tran_003',
    materia: 'Legislação de Trânsito',
    dificuldade: 'Médio',
    frente: 'Quais as causas de aumento de pena no homicídio culposo de trânsito?',
    verso: 'Art. 302, §1º: causas de aumento de 1/3 a 1/2 se o agente: I — não possuir Permissão ou CNH; II — praticá-lo em faixa de pedestres ou calçada; III — deixar de prestar socorro (≠ omissão de socorro — art. 304 CTB — quando não é o condutor); IV — no exercício de profissão ou atividade que exija habilitação (motorista profissional, caminhoneiro, taxista); V — com alcoolemia igual ou superior a 6 dg/L (embriaguez). §2º: aplica-se o disposto no art. 292 (suspensão/proibição de dirigir + recolhimento da CNH). §3º: se duas ou mais dessas circunstâncias, aplica majorante de 1/2 a 2/3. Perdão judicial (art. 300): possível se as consequências atingirem o próprio condutor de forma grave e a pena seria excessiva.',
  },
  {
    id: 'pol_tran_004',
    materia: 'Legislação de Trânsito',
    dificuldade: 'Médio',
    frente: 'O que é o crime de "racha" (art. 308 CTB) e como se distingue de homicídio doloso?',
    verso: 'Art. 308: Participar, na via pública, de corrida, disputa ou competição automobilística não autorizada ("racha", "pega"), gerando situação de risco à incolumidade pública ou privada — detenção 6 meses a 3 anos + suspensão/proibição de dirigir + apreensão do veículo. Crime de perigo concreto. Sujeito ativo: não só quem corre, mas quem instiga, promove ou organiza. Se resulta lesão grave: aumenta de 1/3 a 1/2. Se resulta morte: não aplica art. 308; configura homicídio doloso (dolo eventual — STJ, REsp 1.689.173: participante de racha que causa morte aceita o risco do resultado — art. 121 CP com causa de aumento do uso de veículo como arma). Não confundir: o art. 308 é subsidiário ao homicídio doloso.',
  },
  {
    id: 'pol_tran_005',
    materia: 'Legislação de Trânsito',
    dificuldade: 'Médio',
    frente: 'Qual é a competência para julgar crimes de trânsito?',
    verso: 'Regra: Juizados Especiais Criminais (Lei 9.099/95) — crimes de trânsito culposos são de menor potencial ofensivo quando a pena máxima não ultrapassa 2 anos. Homicídio culposo (art. 302, pena 2-4 anos) e embriaguez ao volante (art. 306, 6 meses a 3 anos): NÃO SÃO de menor potencial ofensivo — tramitam na vara criminal comum, rito comum ou sumário (embriaguez). Lesão culposa leve (art. 303): pena 6 meses a 2 anos — menor potencial ofensivo → JECRIM. Suspensão condicional do processo (art. 89, Lei 9.099/95): cabível se pena mínima não ultrapassa 1 ano — não cabe para homicídio culposo de trânsito. Transação penal: cabível nos crimes de menor potencial ofensivo de trânsito (lesão leve culposa).',
  },
  {
    id: 'pol_tran_006',
    materia: 'Legislação de Trânsito',
    dificuldade: 'Médio',
    frente: 'Como funciona a Polícia Rodoviária Federal (PRF) no CTB?',
    verso: 'Art. 20, CTB: compete à PRF: I — exercer o patrulhamento ostensivo nas rodovias federais; II — executar operações de fiscalização; III — realizar perícias, boletins de ocorrência; IV — assegurar livre circulação nas rodovias federais; V — atuar na prevenção e repressão a crimes; VI — realizar blitz. Art. 21: cabe às PMs dos estados e guardas municipais a fiscalização de trânsito nas vias estaduais e municipais. PRF não pode autuar em rodovias estaduais, salvo em situações excepcionais de flagrante delito ou auxílio solicitado. PRF tem poder de polícia administrativa (autuação por infrações de trânsito) e polícia judiciária (flagrante de crimes de trânsito, apreensão de drogas em rodovias federais).',
  },
  {
    id: 'pol_tran_007',
    materia: 'Legislação de Trânsito',
    dificuldade: 'Médio',
    frente: 'Como funciona o sistema de pontos e a suspensão da CNH?',
    verso: 'Art. 259, CTB (com alterações da Lei 14.071/20): Gravíssima: 7 pontos. Grave: 5 pontos. Média: 4 pontos. Leve: 3 pontos. Limite: motorista que atingir 40 pontos em 12 meses (se não cometeu infração gravíssima); 30 pontos (se cometeu 1 gravíssima); 20 pontos (se cometeu 2+ gravíssimas) terá a CNH suspensa. Suspensão do direito de dirigir: de 6 meses a 1 ano (art. 261). Após cumprir a suspensão, deve fazer curso de reciclagem. Infrações não geram mais cassação da CNH (a cassação foi extinta), apenas suspensão. Prescrição da pontuação: 12 meses contados da infração. Sistema de tolerância: até 20% acima da velocidade — notificação; acima disso — multa.',
  },
  {
    id: 'pol_tran_008',
    materia: 'Legislação de Trânsito',
    dificuldade: 'Médio',
    frente: 'Como funciona a CNH no Brasil e quais as categorias?',
    verso: 'Categorias: **A** — motocicletas, motonetas; **B** — veículos < 3,5 toneladas, até 8 passageiros; **C** — veículos de carga > 3,5 ton (exige CNH B há pelo menos 1 ano); **D** — veículos de passageiros acima de 8 lugares (exige C há 2 anos ou B há 2 anos, idade mín. 21, sem infração grave/gravíssima há 1 ano, curso especializado); **E** — combinações veiculares (caminhão com reboque, articulado — exige C ou D há 1 ano, idade mín. 21). Permissão para dirigir: válida por 1 ano, após exames (teórico, prático). CNH definitiva: expedida após 1 ano sem infração grave/gravíssima. Validade da CNH: 10 anos (< 50 anos), 5 anos (50-70), 3 anos (> 70) — Lei 14.071/20 alterou prazos.',
  },
  {
    id: 'pol_tran_009',
    materia: 'Legislação de Trânsito',
    dificuldade: 'Médio',
    frente: 'Qual é a diferença entre infração administrativa e crime de trânsito?',
    verso: 'Infração administrativa: conduta que viola norma do CTB, punida com multa, pontos na CNH, apreensão do veículo, suspensão do direito de dirigir. Exemplos: excesso de velocidade, estacionar em local proibido, avanço de sinal vermelho, trânsito sem cinto. Procedimento: autuação → notificação → defesa prévia → JARI → CETRAN. Crime de trânsito: conduta tipificada nos arts. 302-312 CTB, punida com pena privativa de liberdade + suspensão/proibição de dirigir. Exemplos: homicídio culposo, embriaguez ao volante, racha. Procedimento: inquérito policial → ação penal → juiz criminal. Independência das instâncias: mesma conduta pode gerar infração administrativa E crime (ex.: embriaguez — art. 165 + art. 306).',
  },
  {
    id: 'pol_tran_010',
    materia: 'Legislação de Trânsito',
    dificuldade: 'Médio',
    frente: 'O que são infrações gravíssimas e quais as principais no CTB?',
    verso: 'Infração gravíssima: 7 pontos na CNH + multa de R$ 293,47 (multiplicada por fator conforme a infração). Principais: art. 165: dirigir sob influência de álcool (multa × 10 + suspensão 12 meses + apreensão do veículo). Art. 173: transitar em velocidade superior a 50% da via. Art. 174: competir em velocidade ("racha" administrativo — não confundir com crime do art. 308). Art. 203: ultrapassar pela contramão em local proibido. Art. 210: transpor bloqueio policial. Art. 244: conduzir criança < 10 anos no assento dianteiro. STJ: recusa ao bafômetro configura infração administrativa (não crime), mas não obriga à autoincriminação.',
  },

  // ══════════════════════════════════════════════════════
  //  DIREITO PENAL MILITAR
  // ══════════════════════════════════════════════════════

  {
    id: 'pol_mil_001',
    materia: 'Direito Penal Militar',
    dificuldade: 'Médio',
    frente: 'Qual é a diferença entre crime militar próprio e impróprio?',
    verso: 'Crime militar próprio: só pode ser praticado por militar e só existe no CPM — ex.: deserção (art. 187 CPM), insubordinação (art. 163), motim (art. 149). Se praticado por civil em concurso com militar, o civil responde pelo crime comum equivalente (se houver). Crime militar impróprio: existe tanto no CPM quanto no CP, mas no contexto militar tem previsão e classificação específica — ex.: homicídio (art. 205 CPM vs. art. 121 CP), furto (art. 240 CPM vs. art. 155 CP), lesão corporal. Art. 9º CPM define os crimes militares em tempo de paz (incisos I-III) e em tempo de guerra (art. 10).',
  },
  {
    id: 'pol_mil_002',
    materia: 'Direito Penal Militar',
    dificuldade: 'Médio',
    frente: 'Como funciona a competência da Justiça Militar?',
    verso: 'Art. 124 CF: Justiça Militar da União (JMU): julga crimes militares definidos em lei cometidos por militares das Forças Armadas (Exército, Marinha, Aeronáutica). 1ª instância: Conselhos Especial (1 juiz + 4 oficiais) e Permanente de Justiça. 2ª instância: Superior Tribunal Militar (STM). Justiça Militar Estadual (art. 125, §§3º-5º CF): julga policial militar e bombeiro militar por crime militar estadual. 1ª instância: Conselho. 2ª instância: TJM (onde houver). Exceção — Súmula 698 STF: crime doloso contra a vida de civil praticado por PM ou Bombeiro → Tribunal do Júri (Justiça Comum). Civil em concurso com militar: civil responde pela justiça comum; militar pela JM (STF, Súmula 90 já estava superada, mas princípio se mantém).',
  },
  {
    id: 'pol_mil_003',
    materia: 'Direito Penal Militar',
    dificuldade: 'Médio',
    frente: 'O que é deserção e quais suas modalidades?',
    verso: 'Art. 187 CPM: Deserção é o abandono do serviço militar sem autorização. Pena: detenção 3 meses a 1 ano (deserção simples). Modalidades: I — ausentar-se da unidade por mais de 8 dias (prazo para caracterizar a deserção). II — ausentar-se antes de embarcar para missão. III — deixar de apresentar-se quando foi transferido, nomeado ou exonerado. IV — ausentar-se do lugar de serviço em missão. V — não se apresentar ao término de férias, licença ou trânsito por mais de 8 dias. Causas de aumento de pena (art. 188): em serviço, guarda, missão, durante guerra, mais de 6 meses ausente. Diferença entre deserção × ausência injustificada (transgressão disciplinar): até 8 dias — transgressão; acima disso — deserção (crime).',
  },
  {
    id: 'pol_mil_004',
    materia: 'Direito Penal Militar',
    dificuldade: 'Médio',
    frente: 'Como funciona a prescrição no Direito Penal Militar?',
    verso: 'Art. 125 CPM: Prescrição da pretensão punitiva pela pena em abstrato (antes da sentença final): 2-30 anos (escalonado conforme pena). Art. 128 CPM: Prescrição retroativa (contada entre recebimento da denúncia e sentença — pela pena em concreto). Art. 129 CPM: Prescrição da pretensão executória (após trânsito em julgado — pela pena aplicada). Causas interruptivas (art. 130 CPM): denúncia, pronúncia, início/continuação do cumprimento da pena. Diferença do CP: no CPM não há menção expressa à "prescrição virtual" — mas STM aplica analogia ao STF (que vedou prescrição antecipada). Crimes de deserção: menor potencial ofensivo na JM se praticado em tempo de paz — transação penal possível (Lei 9.099/95 aplicada subsidiariamente).',
  },
  {
    id: 'pol_mil_005',
    materia: 'Direito Penal Militar',
    dificuldade: 'Médio',
    frente: 'O que é transgressão disciplinar militar e como se diferencia do crime militar?',
    verso: 'Transgressão disciplinar: infração às normas administrativas militares — violação de deveres, obrigações, regras de comportamento previstas em regulamentos disciplinares (RDPM — Regulamento Disciplinar da PM, RDE — Regulamento Disciplinar do Exército). Punições administrativas: advertência, repreensão, detenção (prisão disciplinar até 30 dias), licenciamento, exclusão. Exemplos: atraso, falta ao serviço < 8 dias, desrespeito a superiores sem gravidade, uso inadequado de uniforme. Crime militar: conduta tipificada no CPM — pena privativa de liberdade. Diferença-chave: transgressão é apurada em PAD/sindicância; crime é apurado em IPM e julgado pela Justiça Militar. Militar pode responder simultaneamente por transgressão (administrativo) e crime (penal) pela mesma conduta — independência de instâncias.',
  },
  {
    id: 'pol_mil_006',
    materia: 'Direito Penal Militar',
    dificuldade: 'Médio',
    frente: 'Como funcionam as excludentes de ilicitude no CPM?',
    verso: 'Art. 42 CPM: excludentes — legítima defesa; estrito cumprimento do dever legal; exercício regular de direito. Não menciona "estado de necessidade" expressamente (diferente do CP, art. 23). Estado de necessidade: doutrina e STM entendem aplicável por analogia. Art. 43: Legítima defesa própria ou de outrem — repele injusta agressão, atual ou iminente, com meios necessários e moderados. Estrito cumprimento do dever militar: abrange ordens legais e regulamentos (obediência hierárquica). Excesso doloso ou culposo: punível (art. 45 CPM). Obediência à ordem manifestamente ilegal: não exclui a ilicitude (art. 38, §2º); o executor responde pelo crime. Ordem não manifestamente ilegal: exclui a culpabilidade do subordinado.',
  },
  {
    id: 'pol_mil_007',
    materia: 'Direito Penal Militar',
    dificuldade: 'Médio',
    frente: 'Como o STF trata crimes dolosos contra a vida praticados por militares contra civis?',
    verso: 'Súmula 698 STF: "Não se estende aos demais crimes militares impróprios, previstos no Código Penal Militar, a competência do Tribunal do Júri, estabelecida pelo art. 125, § 4º, da Constituição Federal, aprovado pela EC 45/04, ficando eles submetidos à Justiça Castrense." Interpretação: crimes dolosos contra a vida de civil praticados por PM/Bombeiro → Tribunal do Júri (justiça comum estadual). Outros crimes militares impróprios contra civis (lesão, ameaça, tortura etc.) → Justiça Militar. Militares das Forças Armadas que cometem homicídio doloso contra civil: há divergência; STF tem posição de que se é em contexto de atividade militar → JMU; se fora do contexto → júri. EC 45/04 (art. 125, §4º CF): competência do júri para crimes dolosos contra a vida praticados por militares estaduais.',
  },
  {
    id: 'pol_mil_008',
    materia: 'Direito Penal Militar',
    dificuldade: 'Médio',
    frente: 'Quais são as penas no CPM e como funcionam?',
    verso: 'Penas principais (art. 55 CPM): I — morte (fuzilamento — só em tempo de guerra); II — reclusão (3 meses a 30 anos); III — detenção (até 30 anos); IV — prisão (até 2 anos — militar de carreira; pena especial). V — impedimento (oficial impedido de promoção por 1-2 anos). VI — suspensão do exercício do posto, graduação, cargo ou função (3 meses a 2 anos). VII — reforma (aposentadoria compulsória por crime). Penas acessórias (art. 98): perda de posto e patente (crime doloso com pena > 2 anos); indignidade/incompatibilidade para oficiais. Regimes: fechado, semiaberto, aberto (art. 69 — organizações militares em estabelecimentos especiais ou presídio militar). Progressão: possível (aplicação subsidiária da LEP).',
  },

  // ══════════════════════════════════════════════════════
  //  CONTABILIDADE E TI (Crimes Financeiros e Crimes Cibernéticos)
  // ══════════════════════════════════════════════════════

  {
    id: 'pol_ti_001',
    materia: 'Contabilidade e TI',
    dificuldade: 'Médio',
    frente: 'O que são ativo, passivo e patrimônio líquido na contabilidade forense?',
    verso: 'Contabilidade forense/perícia contábil: análise técnica de registros contábeis para fins judiciais (fraudes, lavagem de dinheiro, crimes financeiros). Ativo: bens e direitos da pessoa jurídica (caixa, contas a receber, estoque, imóveis, investimentos). Passivo: obrigações e dívidas (fornecedores, empréstimos, impostos a pagar). Patrimônio Líquido (PL): diferença entre Ativo e Passivo — representa capital social + lucros acumulados. Fórmula: Ativo = Passivo + PL. Crimes: balanço fraudulento (art. 4º, Lei 7.492/86), sonegação fiscal, ocultação de patrimônio. Perícia contábil identifica: movimentações atípicas, subfaturamento, superfaturamento, empresas de fachada (laranjas).',
  },
  {
    id: 'pol_ti_002',
    materia: 'Contabilidade e TI',
    dificuldade: 'Médio',
    frente: 'O que é lavagem de dinheiro (Lei 9.613/98) e quais suas fases?',
    verso: 'Lavagem de dinheiro: processo de ocultar a origem ilícita de valores provenientes de crimes. Art. 1º, Lei 9.613/98: ocultar ou dissimular a natureza, origem, localização, disposição, movimentação ou propriedade de bens, direitos ou valores provenientes de infração penal — reclusão 3-10 anos + multa. Não exige mais rol taxativo de crimes antecedentes (após Lei 12.683/12 — qualquer infração penal). Fases: 1) **Colocação** (placement): inserir o dinheiro ilícito no sistema financeiro (depósitos fracionados — smurfing, casas de câmbio). 2) **Ocultação** (layering): realizar transações complexas para dificultar rastreamento (offshores, empresas fantasmas, múltiplas transferências). 3) **Integração** (integration): aparência lícita — investimentos, compra de imóveis. Pena aumentada se via organização criminosa.',
  },
  {
    id: 'pol_ti_003',
    materia: 'Contabilidade e TI',
    dificuldade: 'Médio',
    frente: 'O que é organização criminosa (Lei 12.850/13) e como se caracteriza?',
    verso: 'Art. 1º, §1º, Lei 12.850/13: organização criminosa é a associação de 4 ou mais pessoas estruturalmente ordenada e caracterizada pela divisão de tarefas, ainda que informalmente, com objetivo de obter vantagem de qualquer natureza, mediante a prática de infrações penais cujas penas máximas sejam superiores a 4 anos, ou que sejam de caráter transnacional. Pena: 3-8 anos + multa. Requisitos cumulativos: ≥ 4 pessoas; estrutura ordenada; divisão de tarefas; objetivo de obter vantagem; prática de crimes graves (pena máx. > 4 anos) ou transnacionais. Diferença de associação criminosa (art. 288 CP): esta exige apenas 3+ pessoas e associação estável, sem exigir estrutura ordenada. Colaboração premiada: arts. 4º-7º — reduções de 1/3 a 2/3 da pena ou perdão judicial.',
  },
  {
    id: 'pol_ti_004',
    materia: 'Contabilidade e TI',
    dificuldade: 'Médio',
    frente: 'Quais são os principais crimes cibernéticos no Brasil?',
    verso: 'Lei 12.737/12 ("Lei Carolina Dieckmann"): tipificou crimes cibernéticos. Art. 154-A CP: **Invasão de dispositivo informático**: invadir dispositivo alheio para obter, adulterar ou destruir dados ou informações sem autorização, ou instalar vulnerabilidades — detenção 3 meses a 1 ano + multa. §§: causas de aumento se de dispositivo de autoridade ou para obter vantagem ilícita. Marco Civil da Internet (Lei 12.965/14): direitos e deveres dos usuários; responsabilidade de provedores. Lei Geral de Proteção de Dados (LGPD — Lei 13.709/18): não tipifica crimes, mas responsabiliza civis e administrativamente por tratamento irregular de dados pessoais. Estelionato eletrônico (art. 171, §2º-A CP): fraude mediante dispositivo eletrônico ou informático — reclusão 4-8 anos. Crimes conexos: pedofilia online, stalking virtual, fake news (discutido).',
  },
  {
    id: 'pol_ti_005',
    materia: 'Contabilidade e TI',
    dificuldade: 'Médio',
    frente: 'Como funciona a perícia forense digital (computação forense)?',
    verso: 'Computação forense / perícia digital: coleta, preservação, análise e apresentação de evidências digitais para investigação criminal. Fases: 1) **Identificação**: localizar dispositivos (computadores, celulares, HDs, pen drives, servidores). 2) **Preservação**: cópia forense (imagem bit-a-bit) com hash criptográfico (MD5, SHA-256) para garantir integridade — cadeia de custódia. 3) **Análise**: recuperar dados apagados, logs de acesso, histórico de navegação, mensagens cifradas, metadados de arquivos. 4) **Apresentação**: laudo pericial. Ferramentas: EnCase, FTK (Forensic Toolkit), Autopsy (código aberto). Desafios: criptografia forte (WhatsApp — dificulta acesso), dados em nuvem (necessidade de cooperação internacional), volatilidade de dados na RAM.',
  },
  {
    id: 'pol_ti_006',
    materia: 'Contabilidade e TI',
    dificuldade: 'Médio',
    frente: 'O que é segurança da informação e quais os princípios básicos (tríade CIA)?',
    verso: 'Segurança da Informação: proteção de dados contra acessos não autorizados, alteração, destruição. Tríade CIA: **Confidencialidade (Confidentiality)**: garantir que informações sejam acessadas apenas por pessoas autorizadas — criptografia, controle de acesso. **Integridade (Integrity)**: garantir que dados não sejam alterados sem autorização — assinaturas digitais, checksums, controle de versão. **Disponibilidade (Availability)**: garantir que informações estejam acessíveis quando necessário — backups, redundância, planos de recuperação de desastres. Outros princípios: autenticidade (verificar identidade de usuários), não-repúdio (impossibilidade de negar autoria de ação — logs, assinatura digital). Aplicação policial: proteção de dados de investigações, comunicações criptografadas, compliance com LGPD.',
  },
  {
    id: 'pol_ti_007',
    materia: 'Contabilidade e TI',
    dificuldade: 'Médio',
    frente: 'O que é a LGPD (Lei Geral de Proteção de Dados) e como afeta a atividade policial?',
    verso: 'Lei 13.709/18 (LGPD): regula o tratamento de dados pessoais (coleta, armazenamento, compartilhamento, exclusão) para proteger direitos fundamentais de liberdade e privacidade. Aplicação: qualquer operação com dados pessoais por pessoas físicas ou jurídicas. Bases legais para tratamento: consentimento, cumprimento de obrigação legal, execução de políticas públicas, proteção da vida, tutela da saúde, legítimo interesse. Atividade policial: art. 4º, III, (a) — LGPD NÃO se aplica ao tratamento de dados para fins de segurança pública, defesa nacional, segurança do Estado ou atividades de investigação e repressão de infrações penais. Mas: órgãos de segurança devem observar legislação específica (LAI — Lei de Acesso à Informação) e evitar tratamento desproporcional de dados. ANPD: Autoridade Nacional de Proteção de Dados — fiscaliza.',
  },

];

export default cards;
