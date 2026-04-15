// ─────────────────────────────────────────────────────────────────────────────
//  Carreiras Policiais — Núcleo Jurídico
//  Direito Penal · Processo Penal · Direito Constitucional · Direito Administrativo
// ─────────────────────────────────────────────────────────────────────────────

const cards = [

  // ══════════════════════════════════════════════════════
  //  DIREITO PENAL
  // ══════════════════════════════════════════════════════

  {
    id: 'pol_pen_001',
    materia: 'Direito Penal',
    dificuldade: 'Médio',
    frente: 'Quais são os elementos do fato típico?',
    verso: 'Fato típico = conduta + resultado + nexo causal + tipicidade. Conduta: comportamento humano voluntário (comissivo ou omissivo). Resultado: modificação no mundo exterior (naturalístico) ou mera subsunção ao tipo (normativo). Nexo causal: relação causa-efeito entre conduta e resultado (teoria da equivalência dos antecedentes). Tipicidade formal: adequação do fato à letra da lei. Tipicidade material: efetiva lesividade ao bem jurídico.',
  },
  {
    id: 'pol_pen_002',
    materia: 'Direito Penal',
    dificuldade: 'Médio',
    frente: 'Quais são as excludentes de ilicitude (descriminantes) no Código Penal?',
    verso: 'Art. 23 CP — quatro causas: 1) Estado de necessidade (art. 24): sacrifica bem jurídico para salvar outro de perigo atual não provocado voluntariamente, desde que o sacrificado não seja razoavelmente exigível. 2) Legítima defesa (art. 25): repele agressão injusta, atual ou iminente, com meios moderados e necessários. 3) Estrito cumprimento do dever legal. 4) Exercício regular de direito. Excesso doloso ou culposo é punível (art. 23, parágrafo único).',
  },
  {
    id: 'pol_pen_003',
    materia: 'Direito Penal',
    dificuldade: 'Médio',
    frente: 'O que é culpabilidade e quais suas excludentes?',
    verso: 'Culpabilidade = imputabilidade + potencial consciência da ilicitude + exigibilidade de conduta diversa. Excludentes: inimputabilidade (doença mental/desenvolvimento mental incompleto — art. 26; menor de 18 — art. 228 CF); embriaguez completa involuntária em alguns casos; erro de proibição inevitável (art. 21 CP, exclui a culpabilidade); coação moral irresistível; obediência hierárquica à ordem não manifestamente ilegal. Semi-imputável (art. 26 §único): pena reduz de 1/3 a 2/3 ou medida de segurança.',
  },
  {
    id: 'pol_pen_004',
    materia: 'Direito Penal',
    dificuldade: 'Fácil',
    frente: 'Diferencie dolo direto, dolo eventual, culpa consciente e culpa inconsciente.',
    verso: 'Dolo direto: o agente representa o resultado e o quer (vontade dirigida ao resultado). Dolo eventual: representa o resultado como possível e, indiferente, assume o risco ("se acontecer, tudo bem"). Culpa consciente: representa o resultado como possível mas acredita que pode evitá-lo. Culpa inconsciente: não prevê o resultado previsível (negligência/imprudência/imperícia). Fórmula de Frank: no dolo eventual o agente teria agido mesmo prevendo o resultado certo; na culpa consciente, não teria agido.',
  },
  {
    id: 'pol_pen_005',
    materia: 'Direito Penal',
    dificuldade: 'Médio',
    frente: 'Quais as modalidades de homicídio e suas penas? E o que é feminicídio?',
    verso: 'Homicídio simples (art. 121 caput): reclusão 6-20 anos. Privilegiado (§1º): redução 1/6 a 1/3 — motivo de relevante valor social/moral ou sob violenta emoção logo após injusta provocação. Qualificado (§2º): reclusão 12-30 anos — motivo torpe ou fútil, modo insidioso/cruel/perigo comum, recurso que impediu defesa, conexão com outro crime, feminicídio, contra autoridade policial. Feminicídio (VI): contra mulher em razão da condição do sexo feminino (violência doméstica ou discriminação/menosprezo à condição de mulher). Causa de aumento (§7º): +1/3 se durante gestação, 14 anos de gravidez, menor de 14 ou maior de 60 anos, vítima com deficiência, autoridade de segurança pública.',
  },
  {
    id: 'pol_pen_006',
    materia: 'Direito Penal',
    dificuldade: 'Médio',
    frente: 'Quais as modalidades de lesão corporal e quando é de ação penal pública incondicionada?',
    verso: 'Leve (art. 129 caput): detenção 3 meses-1 ano — ação pública condicionada à representação. Grave (§1º): reclusão 1-5 anos — incapacidade > 30 dias, perigo de vida, debilidade permanente de membro/sentido, aceleração do parto. Gravíssima (§2º): reclusão 2-8 anos — incapacidade permanente, enfermidade incurável, perda/inutilização de membro/sentido/função, aborto. Seguida de morte (§3º): reclusão 4-12 anos (preterdolosa). **Ação pública incondicionada**: lesão grave, gravíssima, seguida de morte e lesão leve/culposa praticada contra mulher em violência doméstica (§10-13).',
  },
  {
    id: 'pol_pen_007',
    materia: 'Direito Penal',
    dificuldade: 'Médio',
    frente: 'Qual a diferença entre furto, roubo e latrocínio? E entre roubo e extorsão?',
    verso: 'Furto (art. 155): subtração de coisa alheia móvel sem violência/ameaça — reclusão 1-4 anos + multa. Roubo (art. 157): subtração com violência, grave ameaça ou após reduzi-la a impossibilidade de resistência — reclusão 4-10 anos + multa. Latrocínio (art. 157, §3º, II): roubo com resultado morte — reclusão 20-30 anos. Súmula 610 STF: consumado mesmo que a subtração seja tentada se a morte ocorre. Extorsão (art. 158): constrange a entregar vantagem indevida mediante violência/ameaça — reclusão 4-10 anos. Diferença roubo × extorsão: no roubo o agente subtrai; na extorsão a vítima entrega (há colaboração forçada).',
  },
  {
    id: 'pol_pen_008',
    materia: 'Direito Penal',
    dificuldade: 'Difícil',
    frente: 'Diferencie concurso material, formal próprio, formal impróprio e crime continuado.',
    verso: 'Concurso material (art. 69): 2+ condutas, 2+ crimes — cumulam-se as penas. Concurso formal próprio (art. 70): 1 conduta, 2+ crimes com unidade de desígnios — aplica a mais grave aumentada de 1/6 a 1/2. Concurso formal impróprio: 1 conduta, desígnios autônomos — soma das penas. Crime continuado (art. 71): crimes da mesma espécie, mesmas condições de tempo, lugar, modo de execução e outras similares — aplica a mais grave aumentada de 1/6 a 2/3. STJ: o concurso formal é mais benéfico quando a exasperação não ultrapassa as penas cumuladas; senão, aplica o material.',
  },
  {
    id: 'pol_pen_009',
    materia: 'Direito Penal',
    dificuldade: 'Médio',
    frente: 'Como funciona a dosimetria da pena (sistema trifásico de Nelson Hungria)?',
    verso: '1ª fase: pena-base — circunstâncias judiciais do art. 59 CP (culpabilidade, antecedentes, conduta social, personalidade, motivos, circunstâncias, consequências, comportamento da vítima). 2ª fase: pena provisória — agravantes (art. 61-65) e atenuantes (art. 65). Atenuante da confissão (art. 65, III, d): Súmula 545 STJ — sempre a atenua mesmo que retratada ou parcial. 3ª fase: pena definitiva — causas de aumento (frações) e diminuição. Concurso de causas: há limite — STJ usa o critério da maior majoração ou a mais favorável ao réu.',
  },
  {
    id: 'pol_pen_010',
    materia: 'Direito Penal',
    dificuldade: 'Difícil',
    frente: 'O que é prescrição penal e quais suas modalidades?',
    verso: 'Prescrição: perda do direito de punir pelo decurso do tempo. Modalidades: Prescrição da pretensão punitiva (PPP) — antes do trânsito em julgado; prazo pelo máximo da pena (art. 109 CP); interrompida pelo recebimento da denúncia, pronúncia, decisão confirmatória e publicação da sentença condenatória. Prescrição da pretensão executória (PPE) — após trânsito em julgado; prazo pela pena concretamente fixada. Prescrição retroativa: conta entre recebimento da denúncia e sentença — pela pena concretamente aplicada, retroativa. Prescrição virtual/antecipada: não é aceita pelo STF/STJ.',
  },

  // ══════════════════════════════════════════════════════
  //  PROCESSO PENAL
  // ══════════════════════════════════════════════════════

  {
    id: 'pol_proc_001',
    materia: 'Processo Penal',
    dificuldade: 'Fácil',
    frente: 'O que é o inquérito policial e quais suas características principais?',
    verso: 'Procedimento administrativo investigatório presidido pela autoridade policial (delegado). Características: inquisitorial (não há contraditório pleno), sigiloso (art. 20 CPP), escrito, dispensável (pode haver denúncia sem IP — art. 39 §5º CPP), indisponível (delegado não pode arquivar — só o MP pode pedir). Prazos: 10 dias se indiciado preso (salvo legislação especial); 30 dias se solto (prorrogável). Arquivamento: requerido pelo MP ao juiz — juiz pode discordar e enviar ao PGJ (Súmula 524 STF, revogada pelo CPP 2019 — PGJ decide agora).',
  },
  {
    id: 'pol_proc_002',
    materia: 'Processo Penal',
    dificuldade: 'Médio',
    frente: 'Quais as modalidades de prisão em flagrante delito?',
    verso: 'Art. 302 CPP — Próprio/real: está cometendo ou acabou de cometer. Impróprio/quase flagrante: é perseguido logo após, pela autoridade ou por qualquer pessoa do povo. Ficto/presumido (art. 302, IV): é encontrado logo depois com instrumentos, armas, objetos ou papéis que façam presumir ser o autor do delito. Ação controlada (diferida): a lei autoriza retardar a prisão para capturar maior número de envolvidos (Lei de Drogas, Lei OCRIM). A comunicação ao juiz deve ocorrer em 24h; este decide pela legalidade.',
  },
  {
    id: 'pol_proc_003',
    materia: 'Processo Penal',
    dificuldade: 'Médio',
    frente: 'Quais os requisitos para decretação da prisão preventiva?',
    verso: 'Art. 312 CPP — Dois pressupostos (cumulativos): fumus comissi delicti (indícios suficientes de autoria + prova da existência do crime). Fundamentos alternativos (bastando um): garantia da ordem pública; garantia da ordem econômica; conveniência da instrução criminal; assegurar aplicação da lei penal. Hipóteses (art. 313): crimes dolosos com pena máx. > 4 anos; reincidente em crime doloso; violência doméstica para garantir medidas protetivas; identificação duvidosa. Revisão obrigatória a cada 90 dias (Lei 13.964/19 — Pacote Anticrime). Não cabe para crime culposo.',
  },
  {
    id: 'pol_proc_004',
    materia: 'Processo Penal',
    dificuldade: 'Médio',
    frente: 'Qual é a prisão temporária e como se distingue da preventiva?',
    verso: 'Lei 7.960/89 — cabível apenas na fase do inquérito policial; decretada pelo juiz a requerimento do delegado ou do MP. Prazo: 5 dias prorrogável por mais 5 dias (regra); 30 dias prorrogáveis por mais 30 para crimes hediondos e equiparados. Requisitos: imprescindível para investigar IP + indiciado sem residência fixa ou sem identificação + fundadas razões de participação em crimes taxativos (art. 1º, III). Distinção da preventiva: temporária só no inquérito e tem prazo fixo; preventiva pode ser decretada a qualquer momento e não tem prazo máximo.',
  },
  {
    id: 'pol_proc_005',
    materia: 'Processo Penal',
    dificuldade: 'Médio',
    frente: 'O que é prova ilícita e qual o tratamento da "prova ilícita por derivação"?',
    verso: 'Prova ilícita: obtida com violação à norma constitucional ou material (ex.: confissão mediante tortura, busca sem mandado). Art. 5º, LVI CF: inadmissível no processo. Teoria dos Frutos da Árvore Envenenada (fruits of the poisonous tree): provas derivadas de prova ilícita também são contaminadas. Exceções criadas pela jurisprudência e consolidadas no art. 157 §1º CPP: fonte independente (prova que poderia ser obtida por meio lícito independente); descoberta inevitável (seria inevitavelmente descoberta por meios lícitos). A prova ilícita pode ser usada em favor do réu (prova de inocência — interpretação sistemática do art. 5º).',
  },
  {
    id: 'pol_proc_006',
    materia: 'Processo Penal',
    dificuldade: 'Médio',
    frente: 'Quais os requisitos para interceptação telefônica legal (Lei 9.296/96)?',
    verso: 'Requisitos cumulativos: 1) Ordem judicial fundamentada; 2) Para fins de investigação criminal ou instrução processual penal; 3) Indícios razoáveis de autoria ou participação em infração penal; 4) Prova não possa ser feita por outros meios disponíveis; 5) Infrações penais punidas com pena de reclusão (não cabe para detenção). Prazo: 15 dias renovável por igual período (indefinidamente, conforme STJ). Crime de realizar interceptação sem autorização judicial: reclusão 2-4 anos + multa. WhatsApp/e-mail armazenados: necessitam de ordem judicial — proteção de dados (STJ, RHC 51.531).',
  },
  {
    id: 'pol_proc_007',
    materia: 'Processo Penal',
    dificuldade: 'Fácil',
    frente: 'O que é o habeas corpus e quais suas espécies?',
    verso: 'Ação constitucional (art. 5º, LXVIII CF) que protege a liberdade de locomoção contra ilegalidade ou abuso de poder. Espécies: Repressivo/liberatório: há prisão ilegal em curso → relaxamento. Preventivo: há ameaça concreta de prisão ilegal → salvo-conduto. Suspensivo: suspende o prazo prescricional quando o réu está foragido. Não cabe HC: para trancar inquérito ou AP por crime cuja pena seja exclusivamente multa (Súmula 693 STF); para discutir pena de multa; quando há trânsito em julgado sem possibilidade de revisão pela mesma via. Competência: definida pela autoridade coatora (delegado → juiz; juiz → TJ/TRF; tribunal → STJ/STF).',
  },
  {
    id: 'pol_proc_008',
    materia: 'Processo Penal',
    dificuldade: 'Difícil',
    frente: 'Como se classifica a ação penal e quais as espécies?',
    verso: 'Ação penal pública incondicionada (regra): MP age de ofício, independente de provocação do ofendido. Pública condicionada à representação: MP só age após manifestação da vítima ou representante (ex.: ameaça, lesão corporal leve, estelionato c/ vítima desconhecida — Súmula 714 STF sobre assistente). Pública condicionada à requisição do MJ: crimes contra a honra do Presidente (raridade). Privada: o ofendido ajuíza (ex.: injúria — salvo racial). Privada subsidiária da pública: quando o MP não age no prazo (art. 5º, LIX CF). Princípios da ação pública: obrigatoriedade, indisponibilidade, oficialidade, indivisibilidade (STJ divergência).',
  },
  {
    id: 'pol_proc_009',
    materia: 'Processo Penal',
    dificuldade: 'Difícil',
    frente: 'Como se define a competência penal entre Justiça Federal e Justiça Estadual?',
    verso: 'Justiça Federal (art. 109, IV CF): crimes contra bens, serviços ou interesses da União, suas autarquias ou empresas públicas. JF atrai conexão (Súmula 122 STJ). Outros casos federais: crimes a bordo de navios e aeronaves; crimes previstos em tratados internacionais (tráfico de pessoas, pedofilia transnacional, tráfico internacional de drogas); crimes eleitorais (Justiça Eleitoral). Justiça Estadual: regra residual. Súmula 208 STJ: tráfico interestadual ≠ internacional → Estadual. Súmula 498 STF: policial militar em crime doloso contra a vida de civil → Tribunal do Júri estadual.',
  },
  {
    id: 'pol_proc_010',
    materia: 'Processo Penal',
    dificuldade: 'Médio',
    frente: 'O que é o sistema acusatório e como o Pacote Anticrime o reforçou?',
    verso: 'Sistema acusatório: separação entre as funções de investigar/acusar (Polícia/MP), defender (advogado) e julgar (juiz). Opõe-se ao inquisitório (onde o juiz concentra todas as funções). A CF/88 adota implicitamente o modelo acusatório. Pacote Anticrime (Lei 13.964/19): proibiu expressamente o juiz de decretar prisão preventiva de ofício na fase da investigação (art. 311 CPP — só a requerimento do MP ou representação do delegado). Criou o juiz das garantias (art. 3-A a 3-F CPP) para separar o juiz da investigação do juiz do processo — STF suspendeu e depois validou com ajustes em 2023.',
  },

  // ══════════════════════════════════════════════════════
  //  DIREITO CONSTITUCIONAL
  // ══════════════════════════════════════════════════════

  {
    id: 'pol_const_001',
    materia: 'Direito Constitucional',
    dificuldade: 'Fácil',
    frente: 'O que dispõe o art. 144 da CF sobre os órgãos de segurança pública?',
    verso: 'Art. 144 CF — Órgãos: I — Polícia Federal: investigação de infrações federais, imigração, passaporte, combate ao tráfico e crimes contra a ordem constitucional; polícia judiciária da União. II — PRF: policiamento ostensivo em rodovias federais. III — Polícia Ferroviária Federal. IV — Polícias Civis: polícia judiciária dos estados e investigação de infrações não militares. V — Polícias Militares: policiamento ostensivo e preservação da ordem pública. VI — Corpos de Bombeiros Militares. PMs e CBMs: forças auxiliares e reserva do Exército (§6º). §10º: Polícias Penais (incluídas pela EC 104/2019).',
  },
  {
    id: 'pol_const_002',
    materia: 'Direito Constitucional',
    dificuldade: 'Médio',
    frente: 'Quais são os remédios constitucionais do art. 5º da CF e o que cada um protege?',
    verso: 'Habeas corpus (LXVIII): liberdade de locomoção. Mandado de segurança individual (LXIX): direito líquido e certo contra ato ilegal de autoridade pública — não amparado por HC/HD. MS coletivo (LXX): por partido político com representação ou entidade de classe. Mandado de injunção (LXXI): falta de norma regulamentadora que inviabilize exercício de direito constitucional. Habeas data (LXXII): acesso/retificação de informações pessoais em bancos de dados de entidades governamentais. Ação popular (LXXIII): ato lesivo ao patrimônio público, moralidade, meio ambiente ou patrimônio histórico-cultural — proposta por qualquer cidadão (pessoa física).',
  },
  {
    id: 'pol_const_003',
    materia: 'Direito Constitucional',
    dificuldade: 'Médio',
    frente: 'Quando policiais podem violar domicílio sem mandado judicial?',
    verso: 'Art. 5º, XI CF: A casa é asilo inviolável do indivíduo. Exceções: durante o dia — com consentimento do morador, mandado judicial, flagrante delito, desastre, prestação de socorro. Durante a noite: apenas com consentimento do morador ou mandado judicial. STF (RE 603.616, 2016): "casa" inclui qualquer recinto privado não aberto ao público (quarto de hotel, van onde vive o motorista). STF (RE 1.485.853, 2023 — Tese de Repercussão Geral): é ilícita a entrada forçada em domicílio sem mandado durante o dia baseada apenas em denúncia anônima; exige fundadas razões concretas demonstradas no processo.',
  },
  {
    id: 'pol_const_004',
    materia: 'Direito Constitucional',
    dificuldade: 'Médio',
    frente: 'Quais são os direitos constitucionais do preso (art. 5º, CF)?',
    verso: 'XLIX: respeito à integridade física e moral. LXI: só preso em flagrante ou por ordem escrita e fundamentada. LXII: comunicação imediata à família e ao advogado da prisão e local onde se encontra. LXIII: direito de permanecer calado (direito ao silêncio — Miranda rights BR) e direito à assistência de um advogado. LXIV: identificação dos responsáveis pela prisão policial ou execução de prisão. LXV: relaxamento da prisão ilegal. LXVI: liberdade provisória, com ou sem fiança, nos casos de prisão ilegal. LXVIII: habeas corpus. LEP (Lei 7.210/84, art. 41): lista ampla de direitos do condenado (visita da família, saúde, trabalho, educação, etc.).',
  },
  {
    id: 'pol_const_005',
    materia: 'Direito Constitucional',
    dificuldade: 'Fácil',
    frente: 'Como a CF trata a tortura e o que isso implica para a atividade policial?',
    verso: 'Art. 5º, III: ninguém será submetido à tortura nem a tratamento desumano ou degradante. Art. 5º, XLIII: tortura é crime inafiançável, insuscetível de graça ou anistia. Implicações para a atividade policial: confissão obtida mediante tortura é prova ilícita (art. 5º, LVI CF) e configura crime de tortura (Lei 9.455/97) + abuso de autoridade (Lei 13.869/19) + improbidade administrativa. Servidor que toma conhecimento e omite também é punido (art. 1º, §2º, Lei 9.455/97). STF: vítima de tortura policial tem direito à reparação por dano moral mesmo na ausência de sequela física comprovada.',
  },
  {
    id: 'pol_const_006',
    materia: 'Direito Constitucional',
    dificuldade: 'Médio',
    frente: 'O que é o princípio do devido processo legal e seus desdobramentos?',
    verso: 'Art. 5º, LIV CF: ninguém será privado da liberdade ou de seus bens sem o devido processo legal (due process of law). Aspecto formal (procedural due process): garantias processuais — contraditório (LV), ampla defesa (LV), juiz natural (LIII), motivação das decisões (art. 93, IX), publicidade. Aspecto substantivo (substantive due process): proibição ao arbítrio do legislador — leis materialmente injustas ou desproporcionais. Cláusula pétrea (art. 60, §4º, IV CF): não pode ser suprimida por emenda constitucional. Conexão: princípio da proporcionalidade é instrumento de controle do due process substantivo.',
  },
  {
    id: 'pol_const_007',
    materia: 'Direito Constitucional',
    dificuldade: 'Médio',
    frente: 'Quais os limites constitucionais do uso de força letal pela polícia?',
    verso: 'Não há previsão constitucional explícita; extraem-se dos arts. 5º, caput (inviolabilidade da vida), III (vedação à tortura), XLIX (integridade do preso) e §2º (direitos sem previsão expressa). Normas infraconstitucionais: Lei 13.060/14 (proíbe uso de arma de fogo para dispersão de protesto, contra pessoa com arma branca, após rendição ou fuga, veículos em fuga). Princípio da legalidade, proporcionalidade e necessidade. STF (ADPF 635, "ADPF das Favelas"): impôs limitações às operações policiais em comunidades (relatório ABIN, proibição de operações durante período escolar etc. em 2021).',
  },
  {
    id: 'pol_const_008',
    materia: 'Direito Constitucional',
    dificuldade: 'Difícil',
    frente: 'Quais são as cláusulas pétreas da CF e como elas limitam reformas penais?',
    verso: 'Art. 60, §4º CF: não podem ser objeto de deliberação de emenda que tenda a abolir: I — forma federativa de Estado; II — voto direto, secreto, universal e periódico; III — separação dos poderes; IV — direitos e garantias individuais. Implicações penais: a abolição total do contraditório, da ampla defesa, do habeas corpus, do princípio da legalidade (art. 5º, XXXIX CF) ou da presunção de inocência (art. 5º, LVII CF) seria inconstitucional mesmo mediante emenda. STF distingue "tendência a abolir" (inconstitucional) de "restrição proporcional" (constitucional), permitindo, por exemplo, execução provisória da pena após julgamento pelo Tribunal do Júri (art. 492 CPP).',
  },
  {
    id: 'pol_const_009',
    materia: 'Direito Constitucional',
    dificuldade: 'Médio',
    frente: 'O que é o SUSP e como ele organiza a segurança pública no Brasil?',
    verso: 'Sistema Único de Segurança Pública — Lei 13.675/18. Coordenado pelo Ministério da Justiça e Segurança Pública. Integra todas as forças de segurança (PF, PRF, PCs, PMs, CBMs, IGPs, Guardas Municipais, Polícias Penais). Cria a PNSP (Política Nacional de Segurança Pública) e o FCSP (Fundo de Compensação de Variações Salariais no âmbito da Segurança Pública). Diretrizes: segurança pública como direito fundamental; uso progressivo e proporcional da força; transparência; respeito aos direitos humanos; integração e cooperação entre órgãos. Instrumentos: planos nacionais e estaduais, sistemas de informação integrados, capacitação policial.',
  },
  {
    id: 'pol_const_010',
    materia: 'Direito Constitucional',
    dificuldade: 'Médio',
    frente: 'Como funciona o Tribunal do Júri no Brasil (art. 5º, XXXVIII CF)?',
    verso: 'Garante ao réu julgamento popular para crimes dolosos contra a vida (homicídio doloso, induzimento/instigação/auxílio ao suicídio, infanticídio, aborto). Características constitucionais: plenitude de defesa (mais ampla que no processo ordinário), sigilo das votações, soberania dos veredictos, competência mínima para os crimes dolosos contra a vida. Composição: 7 jurados sorteados; efetiva-se com mínimo de 15 convocados; 4 votos bastam para condenar. Escabinato: juiz de direito + 7 jurados. Desaforamento: pode mudar a competência se houver suspeição dos jurados locais. Apelação limitada pela soberania dos veredictos: novo julgamento, não reforma direta.',
  },

  // ══════════════════════════════════════════════════════
  //  DIREITO ADMINISTRATIVO
  // ══════════════════════════════════════════════════════

  {
    id: 'pol_adm_001',
    materia: 'Direito Administrativo',
    dificuldade: 'Fácil',
    frente: 'Quais são os princípios expressos da Administração Pública na CF (art. 37, caput)?',
    verso: 'LIMPE — Legalidade: o administrador só faz o que a lei autoriza (≠ particular, que faz tudo que a lei não proíbe). Impessoalidade: vedação a favorecimentos, promoção pessoal usando recursos públicos. Moralidade: boa-fé, ética, probidade. Publicidade: transparência dos atos administrativos (exceto segredo de Estado e intimidade). Eficiência (EC 19/98): melhor resultado com menor dispêndio. Outros princípios implícitos: supremacia do interesse público, indisponibilidade do interesse público, continuidade do serviço público, proporcionalidade, razoabilidade, motivação.',
  },
  {
    id: 'pol_adm_002',
    materia: 'Direito Administrativo',
    dificuldade: 'Médio',
    frente: 'Quais são os poderes administrativos e seus limites?',
    verso: 'Poder vinculado: não deixa margem de discricionariedade — administrador obrigado a agir como a lei determina. Poder discricionário: lei deixa margem de liberdade no juízo de conveniência e oportunidade (mérito administrativo) — controlável judicialmente apenas quanto à legalidade. Poder normativo/regulamentar: editar regulamentos, portarias, instruções normativas. Poder hierárquico: organizar, dar ordens, avocar, delegar e rever os atos dos subordinados. Poder disciplinar: aplicar sanções aos servidores e particulares sujeitos à disciplina administrativa. Poder de polícia (art. 78 CTN): limitar liberdades individuais em prol do interesse coletivo — vinculado ao POLI (proporcionalidade, oportunidade, legalidade, incidência geral).',
  },
  {
    id: 'pol_adm_003',
    materia: 'Direito Administrativo',
    dificuldade: 'Médio',
    frente: 'Quais são os elementos (requisitos) do ato administrativo?',
    verso: 'CFOIM — Competência: agente legalmente designado para praticar o ato. Forma: modo pelo qual o ato se exterioriza (em geral: escrito + motivado + publicado). Finalidade: atender ao interesse público previsto na lei (desvio de finalidade = vício). Objeto: conteúdo imediato do ato (o que o ato determina). Motivo: situação de fato e de direito que justifica o ato. Atributos: presunção de legitimidade, imperatividade (impõe obrigações sem anuência), autoexecutoriedade (executa sem autorização judicial prévia), tipicidade. Vícios: nos elementos vinculados (competência, forma, motivo, objeto, finalidade) → nulidade ou anulabilidade.',
  },
  {
    id: 'pol_adm_004',
    materia: 'Direito Administrativo',
    dificuldade: 'Médio',
    frente: 'Como se classificam os agentes públicos?',
    verso: 'Agentes políticos: detentores de mandato eletivo, ministros de Estado, secretários estaduais/municipais, magistrados, membros do MP — investidura diferenciada, responsabilidade política. Servidores públicos: civis e militares em regime de cargo público; vínculo permanente com a Administração. Empregados públicos: regime da CLT, empresas públicas, sociedades de economia mista. Servidores temporários (art. 37, IX CF): contratados por prazo determinado para necessidades excepcionais. Particulares em colaboração: jurados, mesários, médicos credenciados pelo SUS — exercem função pública esporádica. Servidores efetivos: aprovados em concurso público (art. 37, II CF) — têm estabilidade após 3 anos (EC 19/98).',
  },
  {
    id: 'pol_adm_005',
    materia: 'Direito Administrativo',
    dificuldade: 'Difícil',
    frente: 'O que é responsabilidade civil do Estado e como funciona no Brasil?',
    verso: 'Art. 37, §6º CF: teoria da responsabilidade objetiva (independente de culpa) para atos comissivos — basta nexo causal entre a ação do agente público e o dano. Modalidade: responsabilidade direta objetiva, fundada no risco administrativo. Excludentes: culpa exclusiva da vítima, força maior, caso fortuito (externo). Atos omissivos: STF divergia — linha majoritária atual adota a responsabilidade subjetiva (Cury, RE 841.526); minoria mantém objetiva. Ação regressiva: o Estado tem direito de regresso contra o agente que agiu com dolo ou culpa (art. 37, §6º). Responsabilidade objetiva estende-se a empresas privadas prestadoras de serviço público. Fundamento filosófico: teoria do risco administrativo.',
  },
  {
    id: 'pol_adm_006',
    materia: 'Direito Administrativo',
    dificuldade: 'Médio',
    frente: 'O que é o Processo Administrativo Disciplinar (PAD) e suas fases?',
    verso: 'PAD: procedimento formal para apuração de infrações praticadas por servidores públicos. Lei 8.112/90. Fases: 1) Instauração — portaria da comissão processante (3 servidores estáveis). 2) Inquérito administrativo — instrução (produção de provas), defesa (escrita, em 10 dias) e relatório. 3) Julgamento — autoridade competente profere decisão. Garantias: contraditório, ampla defesa, presunção de inocência (STJ). Penalidades: advertência, suspensão (até 90 dias), demissão, cassação de aposentadoria, destituição de cargo em comissão. Para demissão: é obrigatório o PAD, salvo flagrante comprovado e inacumulabilidade de cargos (STF).',
  },
  {
    id: 'pol_adm_007',
    materia: 'Direito Administrativo',
    dificuldade: 'Médio',
    frente: 'O que é improbidade administrativa segundo a Lei 8.429/92 (com alterações da Lei 14.230/21)?',
    verso: 'Atos que importam enriquecimento ilícito (art. 9º), dano ao erário (art. 10) ou violação aos princípios da administração (art. 11). Reforma de 2021 (Lei 14.230): exigiu **dolo específico** para qualquer ato de improbidade (acabou com a modalidade culposa do art. 10). Sanções: perda de bens/valores, ressarcimento integral, perda de função pública, suspensão de direitos políticos (3-14 anos), multa civil (até 24× a remuneração), proibição de contratar com o poder público. Ação de improbidade: exclusividade do MP após EC 19/98; particular pode comunicar o fato mas não ajuizar. Prescrição: 8 anos após o fim do exercício do mandato, cargo ou função.',
  },
  {
    id: 'pol_adm_008',
    materia: 'Direito Administrativo',
    dificuldade: 'Médio',
    frente: 'O que é o poder de polícia administrativa e como se aplica à atividade policial?',
    verso: 'Art. 78 CTN: atividade do Estado de condicionar, restringir, limitar ou disciplinar o exercício de liberdades individuais em prol do bem comum. Modalidades: polícia administrativa (preventiva, sobre bens e atividades — licenças, fiscalização) e polícia judiciária (repressiva, sobre pessoas – IP, prisão). Atributos do poder de polícia: autoexecutoriedade (exceto na cobrança de multa), coercitividade, discricionariedade (nos limites legais). Limites: legalidade (não pode ir além da lei), necessidade (meio menos gravoso), proporcionalidade. Atividade policial de segurança pública: exercício concreto do poder de polícia judiciária e administrativa simultaneamente.',
  },
  {
    id: 'pol_adm_009',
    materia: 'Direito Administrativo',
    dificuldade: 'Difícil',
    frente: 'O que é licitação e quais as modalidades previstas na Lei 14.133/21?',
    verso: 'Procedimento formal pelo qual a Administração seleciona a proposta mais vantajosa para contratar obras, serviços, compras e alienações. Lei 14.133/21 (Nova Lei de Licitações): modalidades — Pregão (bens e serviços comuns, preferência pelo eletrônico). Concorrência (obras, serviços e compras de grande vulto). Concurso (trabalhos técnicos, científicos ou artísticos). Leilão (alienação de bens). Diálogo competitivo (inovações e soluções complexas). Dispensa de licitação: valores pequenos (obras até R$ 100k; serviços até R$ 50k), emergência, entidades sem fins lucrativos. Inexigibilidade: inviabilidade de competição (fornecedor exclusivo, profissional consagrado).',
  },
  {
    id: 'pol_adm_010',
    materia: 'Direito Administrativo',
    dificuldade: 'Médio',
    frente: 'Quais os princípios do servidor público e vedações constitucionais ao exercício de cargo?',
    verso: 'Ingresso por concurso (art. 37, II CF — regra com exceções: cargos em comissão, funções de confiança). Estabilidade: após 3 anos de efetivo exercício, avaliação especial (EC 19/98). Perda do cargo: sentença judicial transitada em julgado; PAD; avaliação periódica negativa; excesso de despesa com pessoal (art. 169 CF). Vedações: acumulação de cargos (art. 37, XVII) — salvo casos expressos (médico + professor, professor + técnico, dois cargos de professor — compatibilidade de horários). Nepotismo: vedado por Súmula Vinculante 13 STF. Teto remuneratório: subsídio de Ministro do STF (art. 37, XI CF).',
  },

];

export default cards;
