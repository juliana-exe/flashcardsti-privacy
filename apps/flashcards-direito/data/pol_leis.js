// ─────────────────────────────────────────────────────────────────────────────
//  Carreiras Policiais — Legislação Extravagante
//  Lei de Drogas · Estatuto do Desarmamento · Abuso de Autoridade
//  Crimes Hediondos · Lei Maria da Penha · Tortura
// ─────────────────────────────────────────────────────────────────────────────

const cards = [

  // ══════════════════════════════════════════════════════
  //  LEI DE DROGAS — Lei 11.343/2006
  // ══════════════════════════════════════════════════════

  {
    id: 'pol_drog_001',
    materia: 'Lei de Drogas',
    dificuldade: 'Médio',
    frente: 'O que configura tráfico de drogas (art. 33, Lei 11.343/06) e qual a pena?',
    verso: 'Art. 33: importar, exportar, remeter, preparar, produzir, fabricar, adquirir, vender, expor à venda, oferecer, fornecer, ter em depósito, transportar, trazer consigo, guardar, prescrever, ministrar, entregar a consumo ou fornecer droga, ainda que gratuitamente, sem autorização ou em desacordo com determinação legal. Pena: reclusão 5-15 anos + multa. O tipo é plurinuclear/misto alternativo — basta um dos verbos. Não há distinção de quantidade na letra da lei; a quantidade é circunstância judicial e pode configurar causa de aumento ou influenciar na pena-base.',
  },
  {
    id: 'pol_drog_002',
    materia: 'Lei de Drogas',
    dificuldade: 'Médio',
    frente: 'O que é porte para consumo pessoal (art. 28) e quais as consequências?',
    verso: 'Art. 28: adquirir, guardar, ter em depósito, transportar ou trazer consigo drogas para consumo pessoal. Não há pena privativa de liberdade — apenas penas alternativas: advertência sobre os efeitos das drogas; prestação de serviços à comunidade; medida educativa de comparecimento a programa ou curso educativo. Descriminalização x despenalização: a conduta foi despenalizada (sem pena de prisão) mas não descriminalizada (continua sendo infração penal). STF (RE 635.659 — repercussão geral reconhecida): debateu a descriminalização do porte de maconha para uso próprio; em 2024 decidiu que é inconstitucional punir o usuário com privação de liberdade.',
  },
  {
    id: 'pol_drog_003',
    materia: 'Lei de Drogas',
    dificuldade: 'Difícil',
    frente: 'O que é o tráfico privilegiado (art. 33, §4º) e seus requisitos?',
    verso: 'Art. 33, §4º (tráfico privilegiado ou tráfico de menor potencial): redução da pena de 1/6 a 2/3 quando o agente for primário, de bons antecedentes, não se dedique às atividades criminosas e não integre organização criminosa. Exige todos os requisitos cumulativamente. STJ (Súmula 512): NÃO se aplica a associação para o tráfico (art. 35). STF (HC 118.533): o tráfico privilegiado NÃO é equiparado a crime hediondo — afasta vedações de regime e progressão diferenciadas. Pena mínima com máxima redução (2/3 de 5 anos = mínimo possível de 1 ano e 8 meses de reclusão).',
  },
  {
    id: 'pol_drog_004',
    materia: 'Lei de Drogas',
    dificuldade: 'Médio',
    frente: 'O que é associação para o tráfico (art. 35) e o que a diferencia de organização criminosa?',
    verso: 'Art. 35: associarem-se 2 ou mais pessoas para praticar, reiteradamente ou não, qualquer dos crimes dos arts. 33, caput e §1º, e 34. Pena: reclusão 3-10 anos + multa. Diferença de aplicação: basta a associação estável e permanente; não precisa de reiteração efetiva do crime. Diferença do crime organizado (Lei 12.850/13): o OCRIM exige ao menos 4 pessoas + estrutura ordenada + objetivo de obter vantagem mediante prática de infrações graves + divisão de tarefas. A mesma conduta pode configurar crime de associação (art. 35) e não necessariamente OCRIM. Concurso: possível entre associação (art. 35) e tráfico (art. 33).',
  },
  {
    id: 'pol_drog_005',
    materia: 'Lei de Drogas',
    dificuldade: 'Médio',
    frente: 'Quais as causas de aumento de pena na Lei de Drogas (art. 40)?',
    verso: 'Art. 40 — causas de aumento (1/6 a 2/3): I — natureza, procedência da substância e circunstâncias do fato; II — tráfico interestadual ou internacional; III — tráfico praticado nas imediações de estabelecimentos de ensino, hospitais, presídios, quartéis, delegacias, aeroportos, rodoviárias, igrejas, estádios; IV — emprego de violência, grave ameaça, arma de fogo ou outro agente perturbador da área; V — fornecimento a criança ou adolescente ou a quem tenha comprometida a capacidade de determinação; VI — financiamento ou custeio; VII — agente de saúde ou de educação; VIII — tráfico nas imediações de presídios. A aplicação é cumulável com o §4º do art. 33?',
  },
  {
    id: 'pol_drog_006',
    materia: 'Lei de Drogas',
    dificuldade: 'Médio',
    frente: 'Como a Lei de Drogas trata a ação controlada e a infiltração de agentes?',
    verso: 'Ação controlada (art. 53, II): retardar a intervenção policial, mesmo que ocorra o flagrante, para obter informações sobre as redes de tráfico, com autorização judicial. Infiltração de agentes (art. 53, I): policiais se introduzem disfarçados em organização criminosa ou rede de tráfico, com autorização judicial. Ambas precisam de autorização do juiz competente. Flagrante prorrogado ou diferido. O reconhecimento do flagrante é lícito quando autorizado. Comparação com a Lei 12.850/13 (OCRIM): regras mais detalhadas para infiltração, procedimentos próprios. Na Lei de Drogas, ação controlada é mais usada em prisões de "mulas" aguardando entregador maior.',
  },
  {
    id: 'pol_drog_007',
    materia: 'Lei de Drogas',
    dificuldade: 'Médio',
    frente: 'Como os tribunais distinguem usuário de traficante de drogas na prática?',
    verso: 'Art. 28, §2º — critérios não taxativos para o juiz distinguir: I — natureza e quantidade da substância; II — local e condições em que se desenvolveu a ação; III — circunstâncias sociais e pessoais; IV — conduta e antecedentes do agente. Não há quantidade legal que separe usuário de traficante. STJ: quem porta pequena quantidade mas em local de venda, com embalagens separadas, balança, lista de clientes → tráfico. A prova testemunhal policial tem valor (Súmula 70 STJ: não é ilegal a condenação baseada apenas em depoimentos de policiais). A destinação (consumo x comercialização) é questão de fato a ser provada.',
  },
  {
    id: 'pol_drog_008',
    materia: 'Lei de Drogas',
    dificuldade: 'Médio',
    frente: 'O tráfico de drogas é crime hediondo? Quais as vedações especiais?',
    verso: 'Sim — art. 2º, Lei 8.072/90: tráfico ilícito de entorpecentes e drogas afins (art. 33, caput e §1º) é equiparado a hediondo. Vedações: fiança (art. 5º, XLIII CF), anistia e graça (idem), liberdade provisória antes vedada (STF entendeu inconstitucional a vedação absoluta). Progressão de regime: 2/5 da pena se primário; 3/5 se reincidente em crime hediondo ou equiparado (Lei 8.072/90, art. 2º, §2º). EXCEÇÃO: tráfico privilegiado (art. 33, §4º) NÃO é hediondo (STF, HC 118.533) — progressão segue regra geral (1/6, 1/4, 1/3, 1/2 etc., a depender da primariedade e natureza). Livramento condicional: vedado para hediondos (art. 83, V CP, antes da reforma) — após 2019, permitido em alguns casos.',
  },
  {
    id: 'pol_drog_009',
    materia: 'Lei de Drogas',
    dificuldade: 'Difícil',
    frente: 'O que são drogas para fins da Lei 11.343/06 e como funciona a lista da ANVISA?',
    verso: 'Art. 1º, parágrafo único: drogas são substâncias ou produtos capazes de causar dependência, especificados em lei ou relacionados em listas atualizadas periodicamente pelo Poder Executivo da União. Portaria SVS/MS 344/98 da ANVISA: lista as substâncias entorpecentes, psicotrópicas, e precursoras. A atualização da lista pode incluir novas substâncias. Elemento normativo do tipo: o agente deve saber que a substância consta (ou deveria saber). Discussão jurídica: se a substância não está na lista ANVISA, pode gerar atipicidade formal (sem tipicidade), como o caso do canabidiol (CBD) reconhecido como terapêutico mas sujeito a classificação específica.',
  },
  {
    id: 'pol_drog_010',
    materia: 'Lei de Drogas',
    dificuldade: 'Médio',
    frente: 'Quais são os crimes do art. 33 §1º e 34 a 39 da Lei de Drogas?',
    verso: 'Art. 33, §1º: importar/exportar sementes, insumos, equipamentos para produção de drogas — mesma pena. Art. 34: fabricar, adquirir, utilizar, transportar ou ainda oferecer para usos não autorizados equipamento, aparelho, instrumento, material, matéria-prima destinada à fabricação de drogas — reclusão 3-10 anos. Art. 35: associação para o tráfico (já detalhado). Art. 36: financiamento do tráfico — reclusão 8-20 anos + multa. Art. 37: colaboração como informante de organização criminosa para fins de tráfico — reclusão 2-6 anos. Art. 38: prescrição culposa de droga por médico/dentista/veterinário. Art. 39: condução de veículo ou embarcação após uso de droga.',
  },

  // ══════════════════════════════════════════════════════
  //  ESTATUTO DO DESARMAMENTO — Lei 10.826/2003
  // ══════════════════════════════════════════════════════

  {
    id: 'pol_arm_001',
    materia: 'Estatuto do Desarmamento',
    dificuldade: 'Médio',
    frente: 'Qual é a diferença entre posse e porte ilegal de arma de fogo?',
    verso: 'Posse ilegal (art. 12): ter em casa ou no local de trabalho arma de fogo de uso permitido sem autorização — detenção 1-3 anos + multa. Porte ilegal (art. 14): portar — carregar consigo — arma de uso permitido sem autorização fora de casa/trabalho — reclusão 2-4 anos + multa. Diferença-chave: o elemento espacial. Quem tem em casa sem registro: posse (art. 12). Quem carrega na rua sem porte: porte (art. 14). Arma desmontada ou com defeito: STJ firmou que configura o crime (Súmula 513: a abolitio criminis temporária pelo prazo de entrega voluntária não se aplica às condutas perpetradas depois do fim do prazo).',
  },
  {
    id: 'pol_arm_002',
    materia: 'Estatuto do Desarmamento',
    dificuldade: 'Médio',
    frente: 'Qual é a distinção entre arma de uso permitido, uso restrito e uso proibido?',
    verso: 'Uso permitido: armas que civis podem adquirir com registro — pistolas e revólveres com calibres .22, .38, .380, .40, 9mm (parabellum) com cano curto. Regulamentadas pelo Decreto 9.847/19. Uso restrito: armas reservadas para uso das Forças Militares, polícias, serviços de segurança — rifles de maior potência, armas automáticas, submetralhadoras, fuzil, espingarda calibre grande. Civis têm acesso limitado (CAC: Colecionador, Atirador, Caçador). Uso proibido: armas adaptadas para automáticas, silenciadores; não civis nem militares normalmente (armas de guerra). Posse/porte de uso restrito: reclusão 3-6 anos (art. 16).',
  },
  {
    id: 'pol_arm_003',
    materia: 'Estatuto do Desarmamento',
    dificuldade: 'Médio',
    frente: 'O que é disparo de arma de fogo (art. 15) e em quais casos é crime mais grave?',
    verso: 'Art. 15: disparar arma de fogo ou acionar munição em lugar habitado ou em suas adjacências, em via pública ou em direção a ela, desde que o fato não constitua crime mais grave — detenção 2-4 anos + multa. É crime de perigo comum. Não é crime se: lugar ermo, sem risco a terceiros, ou se constitui outro crime mais grave (ex.: tentativa de homicídio — absorve o disparo pelo princípio da consunção). Art. 15, §único: penas aumentadas se a arma for de uso proibido ou restrito. Nota: estande de tiro homologado e disparo ostensivo policial em missão não configuram o crime.',
  },
  {
    id: 'pol_arm_004',
    materia: 'Estatuto do Desarmamento',
    dificuldade: 'Médio',
    frente: 'Quais são os crimes mais graves do Estatuto (arts. 16, 17 e 18) e suas penas?',
    verso: 'Art. 16: posse ou porte de arma de fogo de uso restrito, ou de arma proibida, ou de munição de calibre restrito — reclusão 3-6 anos + multa. §único: condutas mais graves (modificar características, suppressor de som, transportar para organização criminosa) — reclusão 4-8 anos. Art. 17: comércio ilegal de arma — reclusão 4-8 anos. Art. 18: tráfico internacional de arma de fogo — reclusão 8-16 anos. Esses crimes são inafiançáveis (exceto art. 12, 13 e 14)? Não — arts. 16, 17 e 18 são vedados de liberdade provisória sem fiança (STF declarou inconstitucional a vedação absoluta, como fez com hediondos). Todos insuscetíveis de liberdade provisória segundo a lei (com ressalvas do STF).',
  },
  {
    id: 'pol_arm_005',
    materia: 'Estatuto do Desarmamento',
    dificuldade: 'Fácil',
    frente: 'O que é omissão de cautela (art. 13) no Estatuto do Desarmamento?',
    verso: 'Art. 13: deixar de observar as cautelas necessárias para impedir que menor de 18 anos ou pessoa com deficiência mental se apodere de arma de fogo que esteja sob sua posse ou que seja de sua propriedade — detenção 1-2 anos + multa. Crime culposo. Isso incentiva o proprietário legal da arma a guardá-la em cofre ou com sistema de segurança. Não confundir: se o menor comete um crime com a arma, o dono da arma pode também responder por omissão de cautela + participação ou omissão no crime, de acordo com o caso. Pena mais branda: reflexo da culpa (não dolo).',
  },
  {
    id: 'pol_arm_006',
    materia: 'Estatuto do Desarmamento',
    dificuldade: 'Médio',
    frente: 'Quem são os autorizados a portar arma de fogo por força de lei?',
    verso: 'Art. 6º, Lei 10.826/03 — são autorizados por lei: policiais federais, civis e militares, membros das Forças Armadas, guardas municipais de municípios > 50.000 hab., agentes do sistema prisional, agentes penitenciários, guardas portuários, membros do MP, magistrados, advogados credenciados pela OAB, agentes de segurança privada no horário de trabalho, colecionadores, atiradores e caçadores (CAC) nas hipóteses legais. Estrangeiros e nacionais foragidos: vedado. Mesmo quem pode portar deve observar as condições legais de registro, capacitação técnica e habilitação psicológica.',
  },
  {
    id: 'pol_arm_007',
    materia: 'Estatuto do Desarmamento',
    dificuldade: 'Médio',
    frente: 'Como o STJ trata a posse de arma de fogo sem munição?',
    verso: 'STJ (Súmula 513 — revogada em parte): a abolitio criminis temporária prevista na Lei 10.826/2003 aplica-se ao crime do art. 30, mas não alcança a infração do art. 14. Posição atual: arma sem munição ainda configura crime. STJ firmou que o crime do art. 14 (porte) é de perigo abstrato — prescinde de munição para se consumar; a potencialidade lesiva não precisa estar em ato. Idêntico para posse (art. 12). Arma completamente inapta a disparar (irreparavelmente defeituosa): STJ divide — majoritariamente entende que não há crime por falta de tipicidade material (ausência de lesividade ao bem jurídico).',
  },
  {
    id: 'pol_arm_008',
    materia: 'Estatuto do Desarmamento',
    dificuldade: 'Difícil',
    frente: 'O que é o Sistema Nacional de Armas (SINARM) e o SIGMA?',
    verso: 'SINARM (art. 1º): sistema informatizado da Polícia Federal que cadastra e controla o registro e o porte de armas de fogo no Brasil para uso civil. Situações cadastradas: nome do proprietário, tipo, marca, modelo, calibre, número de série, local de uso. SIGMA (Sistema de Gerenciamento Militar de Armas): Exército — controla as armas de uso restrito, militares e das empresas de segurança privada. Articulação: o Exército supervisiona a venda, fabricação e importação de armas; a PF cuida do registro de armas de uso permitido para civis. Rastreabilidade: o número de série é obrigatório (supressão do número = crime do art. 16 §único).',
  },
  {
    id: 'pol_arm_009',
    materia: 'Estatuto do Desarmamento',
    dificuldade: 'Médio',
    frente: 'Quais os requisitos para obter o registro de arma de fogo para um civil?',
    verso: 'Art. 4º, Lei 10.826/03: comprovação de ocupação lícita e residência fixa; capacidade técnica para manuseio (teste) e aptidão psicológica; ausência de antecedentes criminais; declaração de efetiva necessidade. Para o porte (art. 10): além dos requisitos do registro, comprovar efetiva necessidade de portar arma. Decreto 9.847/19 flexibilizou os critérios de "efetiva necessidade" e ampliou o número de armas permitidas por pessoa. CAC (Colecionadores, Atiradores, Caçadores): requisitos específicos do Exército — registro em clube, testes periódicos, laudos psicológicos anuais.',
  },
  {
    id: 'pol_arm_010',
    materia: 'Estatuto do Desarmamento',
    dificuldade: 'Médio',
    frente: 'A arma de fogo empregada em crime aumenta a pena? Como isso funciona?',
    verso: 'O emprego de arma em crimes pode: a) qualificar o crime (ex.: roubo com arma — reclusão 4-10 anos, mas com arma a pena pode subir via causa de aumento); b) ser causa de aumento específica (ex.: art. 157, §2º-A: +2/3 se há emprego de arma de fogo no roubo); c) circunstância judicial desfavorável (art. 59 CP). O porte ilegal é absorvido pelo crime praticado com a arma (princípio da consunção) quando o porte funciona como meio necessário — STJ diverge em casos: se o porte é habitual e o crime eventual, admite concurso. Súmula 174 STJ (cancelada): não mais se aplica a majorante de arma de brinquedo.',
  },

  // ══════════════════════════════════════════════════════
  //  ABUSO DE AUTORIDADE — Lei 13.869/2019
  // ══════════════════════════════════════════════════════

  {
    id: 'pol_abu_001',
    materia: 'Abuso de Autoridade',
    dificuldade: 'Médio',
    frente: 'Qual é o elemento subjetivo especial do crime de abuso de autoridade?',
    verso: 'Art. 1º, §1º, Lei 13.869/19: o crime de abuso de autoridade exige dolo específico — finalidade de prejudicar outrem ou de beneficiar a si mesmo ou a terceiro, ou por mero capricho ou satisfação pessoal. Não basta o dolo genérico de praticar a conduta; é necessária uma dessas motivações específicas. Isso dificulta a tipificação de erros de julgamento administrativo. Crítica doutrinária: a exigência do elemento subjetivo especial foi vista como tentativa de blindar agentes públicos. STJ: a prova do dolo específico pode ser inferida das circunstâncias — dispensa confissão expressa.',
  },
  {
    id: 'pol_abu_002',
    materia: 'Abuso de Autoridade',
    dificuldade: 'Médio',
    frente: 'O que é prisão ilegal como abuso de autoridade (art. 9º)?',
    verso: 'Art. 9º: decretar medida de privação da liberdade em manifesta desconformidade com as hipóteses legais — detenção 1-4 anos + multa. §1º: incorre na mesma pena autoridade judiciária que, dentro de prazo razoável, não relaxa a prisão manifestamente ilegal, não promove a instrução com a diligência que o caso requer ou não limita às hipóteses previstas em lei a imposição de medidas cautelares diversas da prisão (cautelares). Aplicação prática: delegado que determina prisão fora de flagrante sem ordem judicial; juiz que mantém preventiva sem fundamentar. Distinção: não abrange erros escusáveis ou situações de boa-fé administrativa.',
  },
  {
    id: 'pol_abu_003',
    materia: 'Abuso de Autoridade',
    dificuldade: 'Médio',
    frente: 'O que é "conduzir à presença da autoridade" como abuso (art. 10)?',
    verso: 'Art. 10: decretar a condução coercitiva de testemunha ou investigado manifestamente cabível ou sem prévia intimação de comparecimento — detenção 1-4 anos + multa. Contexto: STF declarou inconstitucional a condução coercitiva do investigado para interrogatório (ADPF 395/444, 2018) — afrontaria direito ao silêncio e não configuraria hipótese legal de coercitividade. A testemunha pode, em hipóteses legais, ser conduzida após prévia intimação. Abuso: conduzir sem intimação prévia, ou conduzir investigado para interrogatório, ou de forma desnecessária ou desproporcional.',
  },
  {
    id: 'pol_abu_004',
    materia: 'Abuso de Autoridade',
    dificuldade: 'Médio',
    frente: 'Quais são as penas previstas na Lei de Abuso de Autoridade?',
    verso: 'As sanções são aplicadas isolada ou cumulativamente: detenção (1-4 anos em alguns crimes; outros com penas específicas), multa, interdição para o exercício de cargo ou função pública pelo dobro do prazo de pena privativa aplicada; perda do cargo, emprego ou função pública; proibição de sua ocorrência por período. Os crimes são apenados com detenção, em regra, o que impede regime inicial fechado e permite sursis. Ação penal pública incondicionada. Pena de detenção 6 meses a 2 anos: art. 22 (violação de domicílio por autoridade), art. 25 (intimidar vítima), art. 13 (submeter a condição degradante) — cada um com redação específica.',
  },
  {
    id: 'pol_abu_005',
    materia: 'Abuso de Autoridade',
    dificuldade: 'Médio',
    frente: 'O que configura violação de domicílio por agente público (art. 22)?',
    verso: 'Art. 22: invadir ou adentrar, clandestina ou astuciosamente, ou durante a noite, sem autorização judicial ou fora das hipóteses legais, domicílio alheio ou suas dependências — detenção 1-4 anos + multa. §1º: na mesma pena incorre quem ilegitimamente retém pessoa em lugar de caráter privado. Exceções (que não configuram o crime): flagrante delito, desastre, prestação de socorro (diurno e noturno), mandado judicial (diurno). Distinção do art. 150 CP (violação de domicílio por particular): pena de detenção 1-3 meses ou multa; a qualificada por autoridade (art. 150, §2º) tem pena de detenção 1-3 anos. A Lei 13.869 é norma especial em relação ao CP para crimes de agentes públicos.',
  },
  {
    id: 'pol_abu_006',
    materia: 'Abuso de Autoridade',
    dificuldade: 'Médio',
    frente: 'O que é "detenção para averiguação" como abuso de autoridade (art. 12)?',
    verso: 'Art. 12: deixar injustificadamente de comunicar prisão em flagrante à autoridade judiciária no prazo legal — detenção 6 meses a 2 anos + multa. Relacionado: o art. 304 CPP exige comunicação ao juiz em 24h. Contexto histórico: "vadiagem" e "averiguação policial" eram práticas que permitiam à polícia deter pessoas sem flagrante e sem ordem judicial. Com a CF/88 e a Lei 13.869/19, a detenção informal para averiguação sem flagrante ou mandado configura crime de abuso. Situação atual: delegado pode convocar pessoas para esclarecimentos voluntários, mas não pode coercitivamente privar a liberdade fora das hipóteses legais.',
  },
  {
    id: 'pol_abu_007',
    materia: 'Abuso de Autoridade',
    dificuldade: 'Médio',
    frente: 'O que é intimidar vítima ou testemunha (art. 25) na Lei de Abuso de Autoridade?',
    verso: 'Art. 25: proceder à obtenção de prova, assegurar o cumprimento de decisão ou simplesmente para satisfação pessoal, recorre à intimidação de vítima, testemunha, indiciado ou réu — detenção 1-4 anos + multa. §1º: na mesma pena incorre quem coage, intimida ou ameaça, direta ou indiretamente, testemunha, vítima ou peritos, para que não compareçam ao processo ou se retratem de depoimento/laudo prestado. Distinção: o art. 344 CP (coação no curso do processo) pune qualquer pessoa; a Lei 13.869 pune especificamente o agente público. Possível concurso formal com o 344 CP.',
  },
  {
    id: 'pol_abu_008',
    materia: 'Abuso de Autoridade',
    dificuldade: 'Médio',
    frente: 'O que é submeter preso a condição degradante (art. 13) e qual a pena?',
    verso: 'Art. 13: constranger o preso ou o detento, mediante violência, grave ameaça ou redução de sua capacidade de resistência, a exibir-se ou ter seu corpo ou parte dele exibido à curiosidade pública — detenção 1-4 anos + multa. Também abrange situações em que o agente submete a condições degradantes (ex.: exibição pública humilhante, uso de instrumentos de coação física sem autorização legal). Distinção com tortura: art. 1º, Lei 9.455/97, que pune o sofrimento físico ou mental intenso; o art. 13 da Lei 13.869 abrange humilhação e exposição pública sem necessariamente causar sofrimento intenso. Possível concurso se houver sofrimento físico/mental.',
  },

  // ══════════════════════════════════════════════════════
  //  CRIMES HEDIONDOS — Lei 8.072/1990
  // ══════════════════════════════════════════════════════

  {
    id: 'pol_hed_001',
    materia: 'Crimes Hediondos',
    dificuldade: 'Médio',
    frente: 'Qual é o rol dos crimes hediondos segundo a Lei 8.072/90?',
    verso: 'Art. 1º, Lei 8.072/90: homicídio doloso qualificado (incluindo feminicídio); latrocínio; extorsão qualificada pela morte; extorsão mediante sequestro com resultado lesão grave ou morte; estupro; estupro de vulnerável; epidemia com resultado morte; falsificação, corrupção, adulteração de produto destinado a fins terapêuticos; genocídio; posse ou porte de arma de fogo de uso proibido; comércio ilegal + tráfico internacional de armas; crime de milícia privada (art. 288-A CP); lesão corporal gravíssima e seguida de morte por milícia; terrorismo. Crimes equiparados (art. 2º §1º): tráfico de drogas, tortura, terrorismo.',
  },
  {
    id: 'pol_hed_002',
    materia: 'Crimes Hediondos',
    dificuldade: 'Médio',
    frente: 'Quais são as vedações específicas para crimes hediondos e equiparados?',
    verso: 'Art. 5º, XLIII CF + Lei 8.072/90: inafiançável e insuscetível de anistia e graça (indulto). Mas STF × STJ divergiram: STF (HC 101.832): a vedação de liberdade provisória sem fiança era inconstitucional por extensão — deve haver análise caso a caso dos fundamentos do art. 312 CPP. Penas: cumprimento inicial em regime fechado (antes obrigatório; STF: inconstitucional se não fundamentado individualmente — HC 111.840). Progressão: 2/5 da pena se primário; 3/5 se reincidente em crime hediondo ou equiparado. Livramento condicional: vedado para reincidente em crime hediondo; para primário: 2/3 da pena. Indulto natalino: vedado expressamente.',
  },
  {
    id: 'pol_hed_003',
    materia: 'Crimes Hediondos',
    dificuldade: 'Médio',
    frente: 'Como funciona a progressão de regime em crimes hediondos após o Pacote Anticrime?',
    verso: 'Lei 13.964/19 (Pacote Anticrime) alterou o art. 112 da LEP, criando sistema escalonado: 16% da pena (primário sem violência). 20% (primário com violência, não hediondo). 25% (reincidente não hediondo). 40% (primário em crime hediondo ou equiparado). 50% (primário em crime hediondo com resultado lesão grave). 60% (reincidente em crime hediondo). 70% (reincidente em crime hediondo com resultado morte, ou integrante de organização criminosa armada ou milícia). Os prazos são calculados sobre a pena total — incluindo remição por trabalho e estudo (lei fixa % separado do tempo para remição).',
  },
  {
    id: 'pol_hed_004',
    materia: 'Crimes Hediondos',
    dificuldade: 'Médio',
    frente: 'O que é o cumprimento em regime inicialmente fechado nos crimes hediondos e qual a posição do STF?',
    verso: 'A redação original da Lei 8.072/90 impunha regime integralmente fechado (sem progressão). STF (HC 82.959, 2006): declarou inconstitucional o regime integralmente fechado por violar a dignidade humana e o direito à individualização da pena (art. 5º, XLVI CF). Após a decisão, a lei passou a exigir apenas o regime inicialmente fechado. STF (HC 111.840, 2012): o regime inicialmente fechado obrigatório também é inconstitucional — o juiz deve analisar individualmente conforme o art. 59 CP e os critérios do art. 33 CP. Conclusão atual: o juiz pode impor regime semiaberto ou aberto para condenados por hediondo desde que fundamente individualmente.',
  },
  {
    id: 'pol_hed_005',
    materia: 'Crimes Hediondos',
    dificuldade: 'Médio',
    frente: 'Quais são os crimes hediondos contra a dignidade sexual?',
    verso: 'Estupro (art. 213 CP): constranger alguém mediante violência ou grave ameaça a ter conjunção carnal ou praticar outro ato libidinoso — reclusão 6-10 anos (todas as formas são hediondas após a Lei 12.015/09). Estupro de vulnerável (art. 217-A CP): praticar conjunção carnal ou ato libidinoso com menor de 14 anos, doente/deficiente mental sem discernimento ou que por outra causa não pôde oferecer resistência — reclusão 8-15 anos (hediondo incondicionalmente). Não se exige violência real — a vulnerabilidade é presumida. Súmula 593 STJ: o consentimento da vítima menor de 14 anos não afasta o crime. Causa de aumento: se resulta lesão grave (reclusão 10-20 anos) ou morte (12-30 anos).',
  },
  {
    id: 'pol_hed_006',
    materia: 'Crimes Hediondos',
    dificuldade: 'Médio',
    frente: 'O que é terrorismo como crime equiparado a hediondo (Lei 13.260/16)?',
    verso: 'Lei 13.260/16 (Lei Antiterrorismo): terrorismo é praticar atos por razões de xenofobia, discriminação, preconceito de raça, cor, etnia ou religião, com a finalidade de provocar terror social ou generalizado, expondo a perigo pessoa, patrimônio, a paz pública ou a incolumidade pública — reclusão 12-30 anos. Atos: usar explosivos, sabotagem de infraestrutura crítica, sequestro, sabotar serviços de segurança nacional. Não constitui terrorismo: conduta individual de motivação política, manifestações políticas e movimentos sociais, lutas de classe — art. 2º §2º. Financiamento do terrorismo: reclusão 15-30 anos. Equiparado a hediondo: vedações idênticas.',
  },
  {
    id: 'pol_hed_007',
    materia: 'Crimes Hediondos',
    dificuldade: 'Difícil',
    frente: 'Como o STF trata o livramento condicional para crimes hediondos?',
    verso: 'Art. 83, V CP (antes do Pacote Anticrime): vedava livramento para reincidente específico em crime hediondo. Após Lei 13.964/19, o art. 112 da LEP criou critérios para todos os crimes, inclusive hediondos: para condenado primário em crime hediondo sem resultado morte: 50% da pena. Reincidente em crime hediondo: 70% da pena. Condenado por terrorismo, crime de organização criminosa armada, membro de milícia: 70% da pena. STF (Plenário, 2022): a reincidência específica em crime hediondo pode ser considerada pelo juiz para negar o livramento, desde que fundamentado. O tempo de cumprimento é cumulativo considerando todas as penas do processo de execução.',
  },

  // ══════════════════════════════════════════════════════
  //  LEI MARIA DA PENHA — Lei 11.340/2006
  // ══════════════════════════════════════════════════════

  {
    id: 'pol_lmp_001',
    materia: 'Lei Maria da Penha',
    dificuldade: 'Fácil',
    frente: 'O que é violência doméstica e familiar segundo a Lei 11.340/06?',
    verso: 'Art. 5º: qualquer ação ou omissão baseada no gênero que lhe cause morte, lesão, sofrimento físico, sexual ou psicológico e dano moral ou patrimonial. Sujeito ativo: homem ou mulher (o sujeito passivo protegido é a mulher). Vínculo exigido: I — unidade doméstica (convívio com ou sem vínculo familiar); II — âmbito familiar (parentes por afinidade ou consanguinidade); III — relação íntima de afeto, independentemente de coabitação (ex-namorado, ex-cônjuge). STJ: aplica-se a relações homoafetivas femininas. Não exige coabitação: basta relação de afeto — Súmula 600 STJ: a ausência de lesões físicas não afasta a LMP.',
  },
  {
    id: 'pol_lmp_002',
    materia: 'Lei Maria da Penha',
    dificuldade: 'Fácil',
    frente: 'Quais são as formas de violência doméstica segundo o art. 7º da LMP?',
    verso: 'I — Violência física: ofensa à integridade ou saúde corporal. II — Violência psicológica: dano emocional, diminuição da autoestima, controle de ações, comportamentos, crenças; vigilância constante, perseguição. III — Violência sexual: constranger a presenciar, manter ou participar de relação sexual não desejada, mediante intimidação, ameaça, coação ou uso da força. IV — Violência patrimonial: subtração, destruição parcial ou total de objetos, instrumentos de trabalho, documentos pessoais, bens, valores e direitos econômicos. V — Violência moral: calúnia, difamação ou injúria. Qualquer forma é suficiente para aplicar a LMP; não precisa haver lesão corporal.',
  },
  {
    id: 'pol_lmp_003',
    materia: 'Lei Maria da Penha',
    dificuldade: 'Médio',
    frente: 'Quais são as medidas protetivas de urgência da LMP e como são deferidas?',
    verso: 'Art. 22 (obrigações do agressor): afastamento do lar; distância mínima da ofendida, filhos e testemunhas; proibição de comunicação; suspensão da posse de armas; suspensão de visitas aos filhos; prestação de alimentos provisionais. Art. 23 (para ofendida): encaminhamento a programa de proteção; reclusão com filhos. Deferimento: a requerimento do MP ou da própria vítima; pelo juiz no prazo de 48h. STJ: o juiz pode decretar de ofício as medidas em caso de violência doméstica — Súmula 536. O descumprimento: configura crime de desobediência (art. 330 CP) e pode fundamentar prisão preventiva (art. 313, III CPP). EC 114/21: DEAM (delegacia especializada) pode conceder medida protetiva de urgência provisoriamente.',
  },
  {
    id: 'pol_lmp_004',
    materia: 'Lei Maria da Penha',
    dificuldade: 'Médio',
    frente: 'Como funciona a ação penal nos crimes de violência doméstica?',
    verso: 'STF (ADI 4.424, 2012): a ação penal por lesão corporal leve em violência doméstica é pública incondicionada — a vítima não precisa representar e não pode retratar após a representação. Diferença: o art. 41 LMP veda a aplicação da Lei 9.099/95 (Juizados Especiais) para crimes de violência doméstica — não cabe transação penal, suspensão condicional do processo nem composição civil que extinga punibilidade. Retratação da vítima: não extingue a punibilidade para crimes de ação pública. Súmula 542 STJ: a ação penal relativa ao crime de lesão corporal leve é pública incondicionada. STJ: o MP pode oferecer denúncia apenas com o registro de ocorrência e laudos médicos, sem oitiva prévia da vítima.',
  },
  {
    id: 'pol_lmp_005',
    materia: 'Lei Maria da Penha',
    dificuldade: 'Médio',
    frente: 'Qual é a competência para julgamento dos crimes de violência doméstica?',
    verso: 'Art. 14: varas criminais especializadas de violência doméstica e familiar contra a mulher (JVD/JVDFM) — onde criadas por lei estadual. Onde não houver: a vara criminal comum acumula a competência. A lei criou competência híbrida: os JVD julgam tanto os crimes (esfera criminal) quanto as medidas protetivas, ações cíveis relacionadas (divórcio, guarda, alimentos — quando desvinculadas da violência doméstica há divergência). STJ: Súmula 600 — "Para a configuração da violência doméstica e familiar prevista no artigo 5° da Lei n. 11.340/2006 (Lei Maria da Penha) não se exige a coabitação entre autor e vítima." Competência é do local em que ocorreu a violência (art. 15).',
  },
  {
    id: 'pol_lmp_006',
    materia: 'Lei Maria da Penha',
    dificuldade: 'Médio',
    frente: 'Quais são as vedações específicas da LMP ao tratamento de crimes de violência doméstica?',
    verso: 'Art. 17: é vedada nas hipóteses previstas na LMP a aplicação, nos casos de violência doméstica e familiar contra a mulher, de penas de cesta básica ou outras de prestação pecuniária, bem como a substituição de pena que implique o pagamento isolado de multa. Art. 41: não se aplica a Lei 9.099/95 — vedados: JECRIM, transação penal, sursis processual, lavra de TCO (Termo Circunstanciado de Ocorrência — deve-se lavrar boletim de ocorrência comum). STJ: mesmo que o crime isolado caberia no JECRIM (como ameaça ou lesão leve), se praticado em contexto de violência doméstica, é julgado pelo JVD.',
  },
  {
    id: 'pol_lmp_007',
    materia: 'Lei Maria da Penha',
    dificuldade: 'Médio',
    frente: 'O que é prisão preventiva na Lei Maria da Penha e em que hipótese é cabível?',
    verso: 'Art. 20 LMP + art. 313, III CPP: cabe prisão preventiva para garantir a execução de medidas protetivas de urgência quando descumpridas. Hipóteses: risco de reiteração de violência; ameaça direta à vítima após descumprimento de medida protetiva; quando necessário para garantir a instrução. STJ (REsp 1.815.973): o descumprimento de medida protetiva, por si só, não autoriza a prisão preventiva automática — precisa de fundamentação idônea. EC 114/21: delegados de plantão das DEAMs podem representar pela preventiva ou conceder medidas protetivas provisórias em 24h. §único art. 20 LMP: o juiz pode revogar a preventiva a qualquer tempo se cessada a situação de risco.',
  },
  {
    id: 'pol_lmp_008',
    materia: 'Lei Maria da Penha',
    dificuldade: 'Médio',
    frente: 'O que é violência psicológica e como foi tipificada após a Lei 14.188/21?',
    verso: 'Lei 14.188/21 inseriu o art. 147-B no CP: causar dano emocional à mulher que a prejudique e perturbe seu pleno desenvolvimento ou que vise a degradar ou a controlar suas ações, comportamentos, crenças e decisões, mediante ameaça, constrangimento, humilhação, manipulação, isolamento, chantagem, ridicularização, limitação do direito de ir e vir ou qualquer outro meio que cause prejuízo à sua saúde psicológica e autodeterminação — reclusão 6 meses a 2 anos + multa, se não constitui crime mais grave. Elementos: conduta contra mulher em contexto de violência doméstica. Independe de lesão física. Importante: a violência psicológica já existia como forma de violência doméstica no art. 7º, II LMP, mas agora tem tipo penal autônomo.',
  },

  // ══════════════════════════════════════════════════════
  //  TORTURA — Lei 9.455/1997
  // ══════════════════════════════════════════════════════

  {
    id: 'pol_tor_001',
    materia: 'Tortura',
    dificuldade: 'Médio',
    frente: 'Quais são as modalidades de tortura previstas na Lei 9.455/97?',
    verso: 'Art. 1º, I: constranger alguém com emprego de violência ou grave ameaça, causando sofrimento físico ou mental: a) com fim de obter informação, declaração ou confissão da vítima ou de terceiro; b) para provocar ação ou omissão de natureza criminosa; c) em razão de discriminação racial ou religiosa. Art. 1º, II: submeter alguém, sob sua guarda, poder ou autoridade, com emprego de violência ou grave ameaça, a intenso sofrimento físico ou mental, como forma de aplicar castigo pessoal ou medida de caráter preventivo. §1º: omissão — quem tem guarda/poder e não impede a tortura. Penas: reclusão 2-8 anos (modalidades do inciso I e II).',
  },
  {
    id: 'pol_tor_002',
    materia: 'Tortura',
    dificuldade: 'Médio',
    frente: 'Qual é a pena da tortura e quais são as causas de aumento?',
    verso: 'Pena base: reclusão 2-8 anos. Causas de aumento (§4º): pena aumentada de 1/6 a 1/3 se: I — o crime é cometido por agente público; II — contra criança, gestante, portador de deficiência, adolescente ou maior de 60 anos; III — se o crime é cometido mediante sequestro. Resultados qualificadores: §3º — se a tortura resulta em lesão corporal grave ou gravíssima: reclusão 4-10 anos; se resulta em morte: reclusão 8-16 anos. §2º: condenado por tortura não pode exercer cargo, função ou emprego público pelo dobro do prazo da pena aplicada após cumprida a pena. Lei define tortura como crime hediondo equiparado (art. 5º, XLIII CF).',
  },
  {
    id: 'pol_tor_003',
    materia: 'Tortura',
    dificuldade: 'Médio',
    frente: 'O que é tortura omissiva e quem pode ser sujeito ativo?',
    verso: 'Art. 1º, §2º: aquele que se omite em face dessas condutas, quando tinha o dever de evitá-las ou apurá-las, incorre na pena de detenção 1-4 anos. Crime especial de omissão: o agente não pratica a tortura, mas tem dever e possibilidade de impedir e não o faz (ex.: comandante policial que presencia subordinado torturando). Sujeito ativo: qualquer pessoa (crime comum), mas tipicamente agentes públicos com posição de garante. Distinção: a tortura própria (§1º) pode ser praticada por qualquer pessoa; quando por agente público há causa de aumento. Crime omissivo próprio — a simples não-evitação configura o tipo quando há dever.',
  },
  {
    id: 'pol_tor_004',
    materia: 'Tortura',
    dificuldade: 'Difícil',
    frente: 'Como distinguir tortura de lesão corporal, maus-tratos e abuso de autoridade?',
    verso: 'Lesão corporal (art. 129 CP): resultado físico; sem exigência de sofrimento psicológico; não exige propósito especial. Maus-tratos (art. 136 CP): sujeição de pessoa sob cuidado/guarda a trabalho excessivo, privações ou condições antinaturais — sem exigir sofrimento intenso; pena de detenção 2 meses a 1 ano. Abuso de autoridade (Lei 13.869/19): requere dolo específico de prejudicar + conduta de agente público; penas de detenção. Tortura: requere sofrimento físico ou mental **intenso** + finalidade específica (informação, castigo, discriminação) ou guarda/poder do agente; crime hediondo equiparado; pena de reclusão. Distinção chave: a intensidade do sofrimento e a finalidade especial são elementos tipificadores da tortura.',
  },
  {
    id: 'pol_tor_005',
    materia: 'Tortura',
    dificuldade: 'Médio',
    frente: 'Quais são as consequências específicas da condenação por tortura?',
    verso: '§5º da Lei 9.455/97: a condenação por tortura acarreta a perda do cargo, função ou emprego público e a interdição para seu exercício pelo dobro do prazo da pena aplicada; sem préjuízo das penas civis e administrativas. §6º: o crime de tortura é insuscetível de graça ou anistia — art. 5º, XLIII CF. §7º: o condenado por tortura iniciará o cumprimento da pena em regime fechado. STF (HC 97.052): o regime inicial fechado para tortura é compatível com a CF — é a própria lei que determina. Distinção: para crimes hediondos próprios, o regime inicial fechado obrigatório foi declarado inconstitucional (HC 111.840), mas para tortura a lei é específica e o STF não estendeu a inconstitucionalidade da mesma forma.',
  },
  {
    id: 'pol_tor_006',
    materia: 'Tortura',
    dificuldade: 'Médio',
    frente: 'Como funciona a tortura para obtenção de confissão na atividade policial?',
    verso: 'Uma das modalidades mais relevantes para concursos policiais: art. 1º, I, a — constranger alguém para obter informação, declaração ou confissão. Historicamente: práticas de "interrogatório coercitivo" usadas por policiais são tipificadas aqui. Efeitos processuais: confissão obtida mediante tortura é prova ilícita (art. 5º, LVI CF) e deve ser desentranhada dos autos. O agente que torture: crime de tortura (reclusão 2-8 anos + causa de aumento de 1/6 a 1/3 por ser agente público) + crime de abuso de autoridade (concurso formal ou material, dependendo das circunstâncias). STJ: prova obtida por tortura contamina toda a cadeia probatória (teoria dos Frutos da Árvore Envenenada).',
  },
  {
    id: 'pol_tor_007',
    materia: 'Tortura',
    dificuldade: 'Médio',
    frente: 'A tortura no Brasil é imprescritível? E como a CF e a jurisprudência tratam isso?',
    verso: 'A CF/88 não tornou a tortura imprescritível — apenas declarou-a inafiançável e insuscetível de graça e anistia (art. 5º, XLIII). Em comparação, o art. 5º, XLII CF tornou o racismo imprescritível e inafiançável. Os crimes de tortura praticados durante a ditadura militar: STF (ADPF 153, 2010) — afirmou que a Lei de Anistia (6.683/79) abrange os crimes conexos praticados por agentes do Estado, impedindo a punição penal. STF não entende que esses crimes são imprescritíveis. Corte IDH (caso Gomes Lund, 2010): condenou o Brasil e declarou a Lei de Anistia incompatível com a CADH em relação a crimes contra a humanidade — há tensão irresolvida.',
  },

];

export default cards;
