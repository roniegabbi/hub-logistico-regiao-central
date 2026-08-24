export const fases = [
  {
    n: 1,
    prazo: "6 meses",
    janela: "M0–M6",
    titulo: "Base institucional e evidência de demanda",
    quando: "Meses 0 a 6 · custo municipal estimado: R$ 400 a 600 mil",
    resumo:
      "Antes de qualquer engenharia, a Secretaria precisa de duas coisas que hoje não existem: um instrumento jurídico para contratar parceria e um número defensável de carga capturável.",
    passos: [
      "Criar por decreto o <b>Comitê Gestor do Hub Logístico</b>, com assento da Secretaria, Procuradoria, Urbanismo, ADESM, UFSM/LAMOT, entidades empresariais e cooperativas do entorno.",
      "Encaminhar à Câmara o <b>projeto de lei do Programa Municipal de PPP</b> e editar decreto de <b>PMI/MIP</b>, espelhando o Decreto federal 8.428/2015 e o art. 81 da Lei 14.133/2021.",
      "Concluir a <b>Fase 2 do Projeto Titan</b> com a UFSM: matriz origem-destino, tipologia de carga e capacidade por modal. É o insumo do termo de referência.",
      "Realizar <b>sondagem formal de mercado</b> com 15 a 20 empresas — operadores, cooperativas, frigoríficos, marketplaces — com uma pergunta única: que volume você moveria daqui, e a que preço?",
      "Submeter proposta ao <b>BNDES FEP</b> e ao <b>FEP CAIXA</b> para custear a modelagem da Fase 3 sem recurso do Tesouro municipal.",
    ],
    portao:
      "<b>Ao menos 5 cartas de intenção não vinculantes</b> somando <b>300 mil toneladas por ano</b> de carga potencial, <b>e</b> lei de PPP aprovada. Sem os dois, o projeto volta para articulação e não gasta em engenharia.",
    portaoLbl: "Portão 1 — seguir apenas se",
  },
  {
    n: 2,
    prazo: "6 meses",
    janela: "M6–M12",
    titulo: "Área, zoneamento e reserva territorial",
    quando: "Meses 6 a 12 · custo estimado: R$ 1,5 a 4 milhões",
    resumo:
      "A escolha do sítio é a decisão mais irreversível do projeto. Deve ser feita por critério técnico documentado, não por disponibilidade de terreno público.",
    passos: [
      "<b>Comparar terrenos por critério técnico</b> com 4 a 6 sítios candidatos, pontuando acesso à BR-392 sentido Rio Grande, proximidade do ramal ferroviário ativo, cota de inundação, energia e água, custo fundiário e passivo ambiental.",
      "Enquadrar o sítio vencedor na <b>LC 117/2018</b> e, se necessário, propor alteração de zoneamento à Câmara com Estudo de Viabilidade Urbana e Estudo de Impacto de Vizinhança.",
      "Assegurar a área por <b>opção de compra</b>, doação com encargo ou declaração de utilidade pública por decreto — atenção à caducidade de cinco anos.",
      "Consultar a <b>FEPAM</b> sobre enquadramento na Resolução CONSEMA 372/2018 e iniciar o pedido de <b>Licença Prévia</b>, exigência legal da modelagem de PPP.",
      "Protocolar junto à <b>ANTT e ao Ministério dos Transportes</b> o pleito de inclusão de pátio e ramal de Santa Maria no edital da Malha Sul — com projeto conceitual anexo, não com ofício.",
    ],
    portao:
      "<b>Área juridicamente assegurada</b>, zoneamento compatível e <b>manifestação da FEPAM sem impedimento</b>. Havendo passivo ambiental relevante ou litígio fundiário: trocar de sítio, não negociar prazo.",
    portaoLbl: "Portão 2 — seguir apenas se",
  },
  {
    n: 3,
    prazo: "12 meses",
    janela: "M12–M24",
    titulo: "Modelagem, chamamento público e licitação",
    quando:
      "Meses 12 a 24 · custo idealmente zero para o Município (FEP ou ressarcimento pelo vencedor)",
    resumo:
      "Aqui o projeto sai do papel público e entra no mercado. O chamamento transfere o custo dos estudos ao setor privado; o vencedor da licitação ressarce, limitado a 2,5% do investimento estimado.",
    passos: [
      "Publicar <b>edital de chamamento público (PMI)</b> com termo de referência dos estudos de viabilidade: demanda, engenharia conceitual, modelagem econômico-financeira, jurídica e ambiental.",
      "Autorizar os interessados — sem exclusividade e sem preferência na licitação futura.",
      "Avaliar e consolidar os estudos e definir o modelo: <b>concessão de uso onerosa</b> com encargo de implantação, ou <b>PPP patrocinada</b> se houver necessidade de contraprestação pública.",
      "Verificar o teto da <b>Lei de Responsabilidade Fiscal</b> — 5% da receita corrente líquida — e a compatibilidade com PPA, LDO e LOA.",
      "Realizar <b>consulta pública</b> obrigatória e audiência pública; ajustar minuta de edital e contrato com matriz de riscos explícita.",
      "Licitar por <b>concorrência</b> ou <b>diálogo competitivo</b>, com inversão de fases.",
    ],
    portao:
      "<b>Ao menos 2 propostas válidas.</b> Licitação deserta ou com proposta única não é motivo para adjudicar — é sinal de que a modelagem superestimou a demanda. Reformular escopo e relicitar.",
    portaoLbl: "Portão 3 — seguir apenas se",
  },
  {
    n: 4,
    prazo: "24 meses",
    janela: "M24–M48",
    titulo: "Etapa 1 em operação: o terminal aduaneiro",
    quando: "Meses 24 a 48 · investimento privado estimado: R$ 60 a 100 milhões",
    resumo:
      "A primeira operação real. É deliberadamente pequena, porque é ela que produz a evidência que os módulos seguintes exigem — e porque o REDEX é o único regime que não depende de licitação federal.",
    passos: [
      "Licenciamento de instalação na FEPAM, terraplenagem e implantação de acessos, energia, água e fibra.",
      "O concessionário requer o <b>REDEX</b> à unidade local da Receita Federal: vistoria, sistema de vigilância, integração ao Siscomex e Ato Declaratório publicado no Diário Oficial.",
      "Habilitar o operador como <b>Operador de Transporte Multimodal (habilitação que permite emitir um único conhecimento de carga para trechos em meios diferentes)</b> junto à ANTT, inclusive na modalidade internacional para o Mercosul.",
      "Negociar com a Receita Estadual o <b>crédito presumido de ICMS</b> na importação e regime especial para os operadores instalados.",
      "Estruturar pleito de <b>FUNDOPEM/INTEGRAR-RS</b> para as operações com componente agroindustrial — o benefício não alcança logística pura.",
      "Instalar o <b>Observatório do Hub</b>: medição mensal de toneladas, empregos e tempo médio de despacho, publicada abertamente.",
    ],
    portao:
      "<b>Ocupação de ao menos 70%</b> do Etapa 1 após 24 meses de operação <b>e</b> ao menos <b>3 operadores distintos</b> instalados. Um único operador âncora não é um hub — é um armazém, e não justifica a Fase 5.",
    portaoLbl: "Portão 4 — expandir apenas se",
  },
  {
    n: 5,
    prazo: "contínuo",
    janela: "M48+",
    titulo: "Expansão modular e integração ferroviária",
    quando: "Mês 48 em diante · condicionada ao Portão 4 e à Malha Sul",
    resumo:
      "A fase que a maioria dos projetos coloca em primeiro lugar. Aqui ela é a última, e cada elemento tem gatilho próprio.",
    passos: [
      "<b>Etapa 2</b> — condomínio logístico, liberado por gatilho de vacância: só inicia com pré-locação de metade do primeiro galpão.",
      "<b>Etapa 3</b> — pátio e ramal, condicionados a contrato firmado com o concessionário da Malha Sul. O arranjo-alvo é o de Verona: sociedade entre a gestora do solo e o operador da malha.",
      "Migrar do REDEX para <b>porto seco</b> por concessão quando o volume de importação justificar — é regime mais completo e mais caro.",
      "Avaliar candidatura a <b>Zona de Processamento de Exportação</b> com empresa âncora exportadora, observados os critérios federais de elegibilidade.",
      "Acompanhar a <b>ferrovia Arroio do Sal–Santa Maria</b> e as variantes estudadas pelo LAMOT — São Gabriel (112 km), Bagé (213 km) e Capão do Leão (339 km) — como cenário de longo prazo, nunca como premissa.",
      "Pleitear o reforço da pista do aeroporto junto ao COMAER e à SAC; a carga aérea entra no escopo só depois de resolvida a resistência de pavimento.",
    ],
    portao:
      "<b>Nenhum módulo novo começa com o anterior abaixo de 70% de ocupação.</b> É a única salvaguarda contra o modo de falha que destruiu Anápolis e a gestora de Zaragoza.",
    portaoLbl: "Regra permanente",
  },
];
