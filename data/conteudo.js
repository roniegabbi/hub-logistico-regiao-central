// Conteúdo do site. Texto e números ficam aqui para poderem ser editados sem
// mexer em código. Todo número traz fonte e ano no próprio campo.

export const nav = [
  { href: "/", label: "Início" },
  { href: "/passa", label: "O que passa por aqui" },
  { href: "/falta", label: "O que falta na região" },
  { href: "/tamanho", label: "O tamanho certo" },
  { href: "/prazo", label: "O prazo de setembro" },
  { href: "/cidade", label: "O que muda para a cidade" },
  { href: "/operar", label: "Para quem quer operar" },
  { href: "/numeros", label: "De onde vêm os números" },
];

export const capa = {
  total: "4,4",
  unidade: "milhões de toneladas por ano",
  frase: "já passam por Santa Maria",
  lede: "Soja, arroz, comida de supermercado e cimento. Essa carga já cruza a cidade todo dia, a caminho do porto. Hoje ela passa reto. O projeto é fazer ela parar aqui.",
};

export const resumo = [
  { n: "402", u: "carretas por dia", p: "Uma a cada três minutos e meio, o ano inteiro. E muito mais que isso na safra, de dezembro a março." },
  { n: "12", u: "trens por semana", p: "É o que a carga daqui encheria. A ferrovia que passa dentro da cidade hoje roda seis." },
  { n: "0", u: "alfândegas na região", p: "A mais perto fica em Canoas, a 275 km. Toda a burocracia de exportação acontece longe daqui.", zero: true },
  { n: "0", u: "galpões grandes no interior", p: "Todo o espaço de armazenagem moderno do Estado está na região de Porto Alegre.", zero: true },
];

export const origens = [
  {
    h: "🌾 Soja e arroz — 3,97 milhões de t",
    p: "É a maior parte, de longe. Vem da lavoura dos 35 municípios em volta e segue para o Porto de Rio Grande. São 1 milhão de hectares de soja e 124 mil de arroz.",
    f: "Emater regional de Santa Maria, safra 2025/26 · não inclui milho nem trigo, então o número real é maior",
  },
  {
    h: "🛒 Comida de supermercado — 224 mil t",
    p: "O que os 649 mil moradores da região comem e usam em casa. Cerca de 600 toneladas por dia chegando de fora — hoje quase tudo saindo de Porto Alegre.",
    f: "IBGE, Pesquisa de Orçamentos Familiares · conta nossa, à vista: 300,6 kg por pessoa por ano",
  },
  {
    h: "🧱 Cimento e construção — 204 mil t",
    p: "Material de obra para a região inteira. Carga pesada, que precisa de pátio próprio e não se mistura com o resto.",
    f: "SNIC/ABCP · conta nossa, à vista: 314 kg por pessoa por ano",
  },
  {
    h: "📦 Compras pela internet — 1,24 milhão de pedidos",
    p: "Cerca de 3.400 encomendas por dia com destino na região. Esse é o que mais cresce — e o que hoje demora mais, porque sai tudo de longe.",
    f: "ABComm e IBGE · em toneladas ainda não dá para medir: ninguém publica o peso médio de uma encomenda no Brasil",
  },
];

export const vazios = [
  {
    n: "0", u: "alfândegas na Região Central", zero: true,
    p: "O Brasil tem 26 portos secos e seis estão no Rio Grande do Sul. Nenhum aqui. Uma região que planta 1,16 milhão de hectares não tem um metro quadrado alfandegado.",
    f: "Receita Federal, março de 2025",
  },
  {
    n: "0", u: "m² de galpão moderno no interior", zero: true,
    p: "Todo o espaço logístico mapeado do Estado está na região de Porto Alegre. Nenhuma cidade gaúcha aparece entre as dez maiores do país.",
    f: "Newmark Brasil, 2024",
  },
  {
    n: "6,5%", u: "de vagas em galpão no Brasil",
    p: "É o menor número já registrado. E 77% do que se constrói já sai alugado. Falta espaço no país inteiro — e aqui não há nem oferta.",
    f: "JLL, primeiro trimestre de 2026",
  },
];

export const ganhosCidade = [
  { h: "💼 Emprego que hoje não existe aqui", p: "Operador de empilhadeira, conferente, despachante aduaneiro, motorista, manutenção, segurança, sistemas. São postos de trabalho que hoje simplesmente não são oferecidos na cidade, porque a atividade não existe." },
  { h: "💰 Arrecadação que fica na região", p: "Hoje a carga sai daqui e o serviço de armazenagem e despacho é pago em Rio Grande ou em Canoas. Trazer esse serviço para cá é trazer o imposto junto." },
  { h: "🎓 Emprego para quem se forma aqui", p: "A UFSM forma engenheiros e técnicos que saem da cidade porque não há onde trabalhar. Logística é uma das áreas em que a universidade já tem laboratório instalado." },
  { h: "📦 Entrega mais rápida no dia a dia", p: "Hoje toda encomenda comprada pela internet começa a viagem a 291 km daqui. Com estoque na região, o que hoje leva dias passa a levar horas." },
];

export const prontos = [
  { n: "R$ 450", u: "milhões já investidos pelo DNIT", p: "Travessia urbana concluída e entregue: 14,7 km duplicados e 16 viadutos e trincheiras." },
  { n: "3", u: "rodovias federais cruzando a cidade", p: "BR-158, BR-287 e BR-392. A 392 desce direto para o Porto de Rio Grande." },
  { n: "921", u: "km de ferrovia em operação", p: "O único trecho ativo do Estado passa dentro da cidade, ligando Cruz Alta a Rio Grande." },
  { n: "4,4", u: "milhões de t/ano no raio", p: "Carga que já circula, medida a partir de fonte pública. Não é projeção." },
];

export const responsabilidades = [
  ["Área e reserva territorial", "Município", "Fase 2 do cronograma — estudo de sítio em aberto"],
  ["Zoneamento e licença ambiental prévia", "Município e FEPAM", "Fase 2"],
  ["Lei de PPP e chamamento público", "Município e Câmara", "Fase 1 — minuta em elaboração"],
  ["Articulação com ANTT e Receita Federal", "Município", "Em curso"],
  ["Obra e operação do terminal", "Iniciativa privada", "Fase 4 em diante"],
  ["Habilitação do REDEX", "Operador privado, junto à Receita", "Após a instalação"],
];

export const contato = {
  orgao: "Secretaria de Desenvolvimento Econômico e Inovação",
  email: "economico@santamaria.rs.gov.br",
  telefone: "(55) 3174-1563",
  endereco: ["Centro Administrativo Municipal", "Rua Venâncio Aires, 2277 — 5º andar", "Santa Maria/RS · CEP 97010-005"],
  sala: ["WhatsApp (55) 99155-3086", "Atendimento de segunda a sexta,", "das 8h às 13h"],
  obs: "Contatos publicados no site oficial da Prefeitura Municipal de Santa Maria. Este painel é um estudo em elaboração e não constitui oferta, chamamento público nem compromisso da administração municipal.",
};

export const checagens = [
  {
    afirmacao: "“A região tem falta de armazenagem”",
    achado: "O Rio Grande do Sul tem 38,9 milhões de toneladas de capacidade em 2.444 armazéns — o maior número de unidades do país — contra 31,2 milhões de toneladas de safra. Sobra capacidade, não falta.",
    fonte: "IBGE, Pesquisa de Estoques, dezembro de 2025",
    vale: "O gargalo não é guardar, é escoar. Com três culturas chegando entre dezembro e março, o que falta é capacidade de receber e despachar rápido — giro, não silo.",
  },
  {
    afirmacao: "“Falta transportadora em Santa Maria”",
    achado: "Braspress, Jadlog, Rodonaves, Total Express e Shopee já operam na cidade. Entrega não falta.",
    fonte: "sites oficiais das transportadoras",
    vale: "O que falta é alfândega e estoque. Zero recintos alfandegados na região, e todo o estoque de marketplace do Estado a 291 km. Argumento mais estreito e muito mais forte.",
  },
  {
    afirmacao: "“Uruguaiana é o maior porto seco da América Latina”",
    achado: "Em número de caminhões, Foz do Iguaçu movimenta 46% mais. A própria empresa que opera os dois chama Uruguaiana de segundo maior.",
    fonte: "Multilog, 2024 e primeiro trimestre de 2026",
    vale: "Uruguaiana lidera em valor, não em volume. E o argumento melhor é outro: São Borja acaba de ser concedida com pátio novo e fica mais perto de Santa Maria.",
  },
  {
    afirmacao: "“Os portos secos do Brasil têm 35% a 40% de ociosidade”",
    achado: "A única fonte com esse número é de 2008 — tem dezoito anos.",
    fonte: "ABEPRA, via Logweb, 2008",
    vale: "O número saiu de todos os documentos do projeto até ser reconfirmado junto à ABEPRA ou por pedido de acesso à informação à Receita Federal.",
  },
  {
    afirmacao: "“A distância até o porto justifica a ferrovia”",
    achado: "Os 352 km até Rio Grande estão abaixo dos 500 km a partir dos quais a literatura aponta vantagem clara do trem. A economia estimada é largamente consumida pelo transbordo.",
    fonte: "literatura de viabilidade ferroviária; Índice de Preços do Frete, abril de 2026",
    vale: "A tese ferroviária se apoia em volume concentrado, no gargalo da BR-158 e na posição da cidade entre dois trechos da nova concessão — não em distância.",
  },
];

export const levantamentos = [
  ["Produção de cada município em toneladas", "o sistema do IBGE esteve fora do ar durante a pesquisa", "SIDRA/IBGE, tabela 5457"],
  ["Armazéns de cada município", "arquivo localizado, leitura incompleta", "cadastro de armazéns da CONAB"],
  ["Exportação da região em quilos", "o portal só entrega em dólares por consulta direta", "base municipal do Comex Stat"],
  ["Peso médio de uma encomenda", "ninguém publica no Brasil", "levantamento com transportadora local"],
  ["Quanto da carga do porto chega de trem", "nenhuma fonte aberta publica", "Plano Mestre do Porto; painel da ANTAQ"],
  ["Movimento diário nas BR-158, 287 e 392", "portal de contagem do DNIT fora do ar", "Plano Nacional de Contagem de Tráfego"],
  ["Custo e prazo do REDEX", "a Receita Federal não publica", "consulta formal à Alfândega em Porto Alegre"],
];

export const acoes = [
  ["1", "Entrar com o pedido de pátio e ramal na audiência da ANTT", "30/09/2026", "Gabinete, SMDEI e Procuradoria", true],
  ["2", "Consultar a Receita Federal em Porto Alegre sobre como habilitar o REDEX", "30 dias", "SMDEI", false],
  ["3", "Levantar a capacidade de armazenagem e as exportações de cada município", "15 dias", "SMDEI e UFSM/LAMOT", false],
  ["4", "Pedir à Emater os números de milho e trigo da regional", "30 dias", "SMDEI", false],
  ["5", "Conversar com operadores: que volume você moveria daqui, e a que preço?", "90 dias", "SMDEI, CACISM e ADESM", false],
];

export const corredores = [
  { nome: "Paraná–Santa Catarina", km: "1.502 km", capex: "R$ 6,9 bi", carga: "78% da carga", sm: false },
  { nome: "Rio Grande", km: "880 km", capex: "R$ 3,0 bi", carga: "16,6% da carga", sm: false, det: "Cruz Alta → Cacequi, ramal para Santiago, até o Porto de Rio Grande" },
  { nome: "Mercosul", km: "1.866 km", capex: "R$ 4,5 bi", carga: "cerca de 5% da carga", sm: true, det: "Passa por Passo Fundo, Porto Alegre, Santa Maria, Cacequi e Uruguaiana" },
];
