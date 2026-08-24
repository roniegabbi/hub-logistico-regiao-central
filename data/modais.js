export const modais = {
  rodoviario: {
    slug: "rodoviario",
    icon: "🚛",
    nome: "Modal rodoviário",
    estado: "Operacional",
    cor: "verde",
    titulo: "O ativo que já está pronto",
    lede:
      "É o único modal que hoje não trava nada. Três rodovias federais se cruzam dentro de Santa Maria, e a travessia urbana foi entregue com padrão de capital.",
    numeros: [
      ["14,7 km", "duplicados na travessia urbana"],
      ["16", "viadutos e trincheiras construídos"],
      ["R$ 450 mi", "investidos pelo DNIT na obra"],
      ["3", "rodovias federais cruzando a cidade"],
    ],
    blocos: [
      {
        h: "O que existe hoje",
        p: "A BR-158 corta a cidade no sentido norte-sul, ligando Cruz Alta ao sul do Estado. A BR-287 corre no sentido leste-oeste, conectando a fronteira com a Argentina, em Uruguaiana, ao eixo da RSC-287 rumo a Porto Alegre. A BR-392 desce para o Porto de Rio Grande. A travessia urbana que costura as três foi concluída e entregue.",
      },
      {
        h: "O que o hub precisa deste modal",
        p: "Acesso pesado ao sítio escolhido, sem passar pelo tecido urbano. Esse é o critério que mais pesa no estudo locacional da Fase 2: proximidade da BR-392 no sentido Rio Grande, porque é por ela que sai a carga de exportação. Nos Etapas 1 e 2, o hub é inteiramente rodoviário — funciona sem depender de nenhum outro modal.",
      },
      {
        h: "O que ainda pode mudar",
        p: "A concessão federal Rota Integração do Sul prevê 674 km e R$ 9,5 bilhões com cobrança em free-flow, mas não foi leiloada em 2025 e foi reclassificada para o programa FR2026 — sem data firme. A RSC-287 já tem concessionária, com 204,5 km e R$ 2,7 bilhões previstos em 30 anos e 57 km de duplicação até abril de 2028, mas o trecho urbano de Santa Maria foi despriorizado no cronograma.",
      },
    ],
    decide: [
      ["Travessia urbana e BRs", "DNIT", "Concluída"],
      ["Rota Integração do Sul", "Ministério dos Transportes · PPI", "Sem data"],
      ["RSC-287", "Concessionária Via Central · DAER", "2027–2028"],
    ],
    ligacao:
      "É o modal que alimenta todos os outros: a carga chega e sai de caminhão em qualquer cenário. Ferrovia e porto só recebem o que a rodovia entregar no pátio.",
  },

  ferroviario: {
    slug: "ferroviario",
    icon: "🚂",
    nome: "Modal ferroviário",
    estado: "Crítico",
    cor: "coral",
    titulo: "A maior oportunidade e o maior risco",
    lede:
      "Santa Maria integra a única rota ferroviária em operação do Rio Grande do Sul. E essa rota, hoje, é comercialmente irrelevante.",
    numeros: [
      ["12 km/h", "velocidade média praticada"],
      ["6", "trens por semana"],
      ["921 km", "de malha ativa no RS, contra 1.650 antes de 2024"],
      ["mar/2027", "vencimento do contrato da Malha Sul"],
    ],
    blocos: [
      {
        h: "O que existe hoje",
        p: "O trecho que passa por Santa Maria conecta Cruz Alta ao Porto de Rio Grande e é o único em operação no Estado. Mas a velocidade média e a frequência tornam o trem incapaz de competir com o caminhão numa distância de 350 km. O Rio Grande do Sul segue desconectado da malha ferroviária do restante do país.",
      },
      {
        h: "A janela que se abre",
        p: "O contrato de concessão da Malha Sul vence em março de 2027, e o Ministério dos Transportes apresentou plano de relicitar em três lotes em vez de renovar com a atual concessionária. Dois desses lotes passam pela região. É a chance de inserir pátio de transbordo e ramal de acesso de Santa Maria como obrigação do edital — e ela não se repete.",
      },
      {
        h: "As variantes estudadas",
        p: "O LAMOT avaliou três traçados de ligação: São Gabriel, com 112 km e cerca de R$ 1,4 bilhão; Bagé, com 213 km e cerca de R$ 3,1 bilhões; e Capão do Leão, com 339 km e cerca de R$ 4,3 bilhões. O Plano Nacional de Logística 2050 ainda indica uma ferrovia ligando o futuro Porto Meridional, em Arroio do Sal, a Santa Maria. Todos são cenários de longo prazo.",
      },
      {
        h: "Por que a ferrovia não é premissa",
        p: "O Etapa 3 — pátio e ramal — é o último do cronograma justamente porque depende de uma decisão federal fora do controle do município. Se a relicitação atrasar, os Etapas 1 e 2 seguem funcionando só com rodovia. Ter trilho ao lado não é o mesmo que ter contrato com quem opera o trilho: em Verona, a integração que funciona é societária, com sociedade 50/50 entre a gestora do solo e a gestora da malha nacional.",
      },
    ],
    decide: [
      ["Relicitação da Malha Sul", "ANTT · Ministério dos Transportes", "Editais 2026"],
      ["Pátio e ramal no edital", "ANTT", "Pleito a protocolar"],
      ["Ferrovia Arroio do Sal–SM", "PNL 2050", "Longo prazo"],
    ],
    ligacao:
      "É o modal que transformaria o hub de centro de distribuição regional em corredor de exportação. Sem ele o projeto funciona; com ele, muda de escala.",
  },

  aeroviario: {
    slug: "aeroviario",
    icon: "✈️",
    nome: "Modal aeroviário",
    estado: "Em projeto",
    cor: "amarelo",
    titulo: "Hoje não opera carga — e há um projeto para mudar isso",
    lede:
      "A pista atual tem 2.700 metros, mas resistência de pavimento que só admite turboélice. O novo aeroporto regional é um projeto em curso, com cronograma público próprio.",
    numeros: [
      ["2.700 m", "de pista, compartilhada com a Ala 4"],
      ["0", "operações de carga aérea hoje"],
      ["75 meses", "de cronograma do novo aeroporto"],
      ["36 → 6", "áreas mapeadas e priorizadas pelo ITA"],
    ],
    blocos: [
      {
        h: "O limite técnico atual",
        p: "O aeroporto de Santa Maria divide a pista com a Base Aérea. A extensão não é o problema: a resistência do pavimento é. Ela restringe a operação a aeronaves turboélice, o que inviabiliza tanto jato de passageiros quanto operação regular de carga aérea. Por isso a perna aérea não entra no escopo dos primeiros módulos do hub.",
      },
      {
        h: "O projeto do novo aeroporto",
        p: "Existe um projeto próprio, com painel de transparência público, para um novo aeroporto regional dimensionado para Boeing 737-8 MAX. O ITA, em parceria com a Secretaria de Aviação Civil e a Prefeitura, avaliou um raio de busca de 45 km, selecionou tecnicamente 36 áreas e levou 6 a campo. O cronograma vai de novembro de 2025 a janeiro de 2032.",
        link: {
          href: "https://www.novoaeroportodesantamaria.com.br",
          label: "Acompanhar o painel do Novo Aeroporto Regional →",
        },
      },
      {
        h: "Como os dois projetos se encaixam",
        p: "São projetos distintos, com cronogramas e responsáveis diferentes, mas que se reforçam. O hub logístico entrega, ao novo aeroporto, base de carga e operadores instalados. O aeroporto entrega, ao hub, a perna aérea para carga de alto valor e urgência — a única que rodovia e ferrovia não atendem. Nenhum dos dois depende do outro para existir.",
      },
    ],
    decide: [
      ["Reforço da pista atual", "COMAER · SAC", "Obra ≥ 2 anos"],
      ["Escolha do novo sítio", "Município, a partir do estudo do ITA", "out/2026"],
      ["Execução da obra", "SAC e Município", "2029–2032"],
    ],
    ligacao:
      "É o modal de menor volume e maior valor por tonelada. Entra no escopo do hub apenas depois de resolvida a limitação de pista — e o projeto do novo aeroporto é o caminho para isso.",
  },

  aquaviario: {
    slug: "aquaviario",
    icon: "🚢",
    nome: "Modal aquaviário",
    estado: "Indireto",
    cor: "azul",
    titulo: "Santa Maria não tem porto — e é isso que a torna útil",
    lede:
      "Não há hidrovia navegável na Região Central. A perna aquaviária do hub é o acesso ao Porto de Rio Grande, a 352 quilômetros, e é aí que está o valor.",
    numeros: [
      ["352 km", "até o Porto de Rio Grande"],
      ["40,9 mi t", "movimentadas nos portos públicos do RS em 2025"],
      ["6", "portos secos no Estado — nenhum na Região Central"],
      ["R$ 6,5 bi", "previstos no projeto do Porto Meridional"],
    ],
    blocos: [
      {
        h: "Por que a distância é o argumento",
        p: "Toda a soja e o arroz da região precisam chegar a Rio Grande. Hoje a carga sai da lavoura e vai direto ao porto, onde é armazenada e despachada. Um área alfandegada em Santa Maria muda o ponto onde o despacho acontece: a carga chega ao porto já desembaraçada, reduzindo tempo de porto e retendo o serviço aduaneiro na região.",
      },
      {
        h: "O que é o REDEX",
        p: "Recinto Especial para Despacho Aduaneiro de Exportação. É autorização administrativa da Receita Federal, concedida por Ato Declaratório — não exige licitação federal nem concessão. É por isso que ele abre o Etapa 1: é a peça de comércio exterior que depende principalmente de iniciativa local e de um operador privado habilitado.",
      },
      {
        h: "O Porto Meridional",
        p: "Há um projeto de porto privado em Arroio do Sal, no litoral norte, com investimento previsto de R$ 6,5 bilhões e capacidade de até 53 milhões de toneladas por ano. O Plano Nacional de Logística 2050 sugere uma ferrovia ligando esse porto a Santa Maria. É cenário de longo prazo, acompanhado pelo projeto — nunca tratado como premissa.",
      },
    ],
    decide: [
      ["Porto de Rio Grande", "Portos RS", "Em operação"],
      ["Habilitação do REDEX", "Receita Federal", "6 a 12 meses"],
      ["Porto Meridional", "Iniciativa privada", "Longo prazo"],
    ],
    ligacao:
      "É o destino final da carga de exportação. O hub existe para colocar a etapa aduaneira antes dessa viagem, e não depois dela.",
  },
};

export const ordem = ["rodoviario", "ferroviario", "aeroviario", "aquaviario"];
