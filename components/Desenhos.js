// Os nove desenhos do site.
// Regra do traço: linha simples, roxo e amarelo da Prefeitura, legível impresso
// em preto e branco e num projetor. Texto explicativo vai na legenda, não dentro
// do desenho. Todo desenho tem role="img" e aria-label com a mesma afirmação.

const F = { fontWeight: 800 };

/* ── 1. A carga passa reto vs. para aqui ─────────────────────── */
export function DesFluxo() {
  return (
    <figure>
      <svg viewBox="0 0 900 300" role="img"
        aria-label="Comparação: hoje a carga das cidades produtoras atravessa Santa Maria sem parar e segue direto ao Porto de Rio Grande; com o hub, a carga para em Santa Maria para armazenagem e despacho antes de seguir ao porto.">
        <defs>
          <marker id="pt" markerWidth="9" markerHeight="9" refX="8" refY="4.5" orient="auto"><polygon points="0,0 9,4.5 0,9" fill="#8A8397" /></marker>
          <marker id="pr" markerWidth="9" markerHeight="9" refX="8" refY="4.5" orient="auto"><polygon points="0,0 9,4.5 0,9" fill="#7d2a93" /></marker>
          <marker id="pa" markerWidth="9" markerHeight="9" refX="8" refY="4.5" orient="auto"><polygon points="0,0 9,4.5 0,9" fill="#F9B000" /></marker>
        </defs>
        <text x="20" y="24" style={{ fontSize: 12, ...F, letterSpacing: ".12em" }} fill="#A79FB2">HOJE</text>
        <g style={{ fontSize: 11.5, fontWeight: 600 }} fill="#6b6b72">
          <text x="20" y="60">Tupanciretã</text><text x="20" y="88">Cruz Alta</text><text x="20" y="116">J. de Castilhos</text>
        </g>
        <line x1="112" y1="56" x2="196" y2="86" stroke="#B9B4C2" strokeWidth="2.5" markerEnd="url(#pt)" />
        <line x1="92" y1="84" x2="196" y2="86" stroke="#B9B4C2" strokeWidth="2.5" markerEnd="url(#pt)" />
        <line x1="124" y1="112" x2="196" y2="90" stroke="#B9B4C2" strokeWidth="2.5" markerEnd="url(#pt)" />
        <circle cx="212" cy="88" r="9" fill="none" stroke="#B9B4C2" strokeWidth="2.5" />
        <text x="212" y="118" textAnchor="middle" style={{ fontSize: 11.5, fontWeight: 700 }} fill="#8A8397">Santa Maria</text>
        <text x="212" y="134" textAnchor="middle" style={{ fontSize: 10.5, fontWeight: 600 }} fill="#B9B4C2">a carga não para</text>
        <line x1="228" y1="88" x2="372" y2="88" stroke="#B9B4C2" strokeWidth="3" markerEnd="url(#pt)" />
        <rect x="382" y="68" width="46" height="40" rx="7" fill="none" stroke="#B9B4C2" strokeWidth="2.5" />
        <text x="405" y="94" textAnchor="middle" style={{ fontSize: 15 }}>⚓</text>
        <text x="405" y="126" textAnchor="middle" style={{ fontSize: 11, fontWeight: 700 }} fill="#8A8397">Rio Grande</text>
        <line x1="466" y1="16" x2="466" y2="284" stroke="#E4DFEA" strokeWidth="1.5" />
        <text x="500" y="24" style={{ fontSize: 12, ...F, letterSpacing: ".12em" }} fill="#662382">COM O HUB</text>
        <g style={{ fontSize: 11.5, fontWeight: 600 }} fill="#231F20">
          <text x="500" y="60">Tupanciretã</text><text x="500" y="88">Cruz Alta</text><text x="500" y="116">J. de Castilhos</text>
        </g>
        <line x1="592" y1="56" x2="668" y2="84" stroke="#7d2a93" strokeWidth="2.5" markerEnd="url(#pr)" />
        <line x1="572" y1="84" x2="668" y2="88" stroke="#7d2a93" strokeWidth="2.5" markerEnd="url(#pr)" />
        <line x1="604" y1="112" x2="668" y2="92" stroke="#7d2a93" strokeWidth="2.5" markerEnd="url(#pr)" />
        <rect x="676" y="58" width="72" height="62" rx="10" fill="#F9B000" />
        <text x="712" y="87" textAnchor="middle" style={{ fontSize: 18 }}>🏭</text>
        <text x="712" y="108" textAnchor="middle" style={{ fontSize: 9.5, ...F, letterSpacing: ".06em" }} fill="#5A4200">PARA AQUI</text>
        <text x="712" y="140" textAnchor="middle" style={{ fontSize: 11.5, ...F }} fill="#662382">Santa Maria</text>
        <text x="712" y="156" textAnchor="middle" style={{ fontSize: 10.5, fontWeight: 600 }} fill="#6b6b72">armazena e despacha</text>
        <line x1="754" y1="89" x2="824" y2="89" stroke="#F9B000" strokeWidth="4" markerEnd="url(#pa)" />
        <rect x="834" y="69" width="46" height="40" rx="7" fill="none" stroke="#662382" strokeWidth="2.5" />
        <text x="857" y="95" textAnchor="middle" style={{ fontSize: 15 }}>⚓</text>
        <text x="857" y="127" textAnchor="middle" style={{ fontSize: 11, fontWeight: 700 }} fill="#662382">Rio Grande</text>
        <line x1="20" y1="206" x2="880" y2="206" stroke="#E4DFEA" strokeWidth="1.5" />
        <text x="20" y="238" style={{ fontSize: 15, ...F }} fill="#231F20">A carga já existe. Já passa. Hoje ela só não para.</text>
        <text x="20" y="264" style={{ fontSize: 13, fontWeight: 600 }} fill="#6b6b72">O hub não inventa fluxo novo — ele guarda na região parte do valor de um fluxo que já cruza a cidade.</text>
      </svg>
      <figcaption>Armazenar, embalar e despachar aqui, em vez de 352 km adiante. É o que cria emprego e arrecadação no caminho.</figcaption>
    </figure>
  );
}

/* ── 2. 402 carretas por dia ─────────────────────────────────── */
const LINHAS = [44, 80, 116, 152];
const COLS = [0, 86, 172, 258, 344, 430, 516, 602, 688, 774];

export function DesCarretas() {
  return (
    <figure>
      <svg viewBox="0 0 900 250" role="img"
        aria-label="Quarenta caminhões desenhados, cada um valendo dez, representam as 402 carretas por dia equivalentes à carga da região — uma a cada três minutos e meio.">
        <defs>
          <g id="cam">
            <rect x="0" y="0" width="24" height="13" rx="2.5" />
            <rect x="25" y="4" width="11" height="9" rx="2" />
            <circle cx="7" cy="16" r="2.6" /><circle cx="19" cy="16" r="2.6" /><circle cx="31" cy="16" r="2.6" />
          </g>
        </defs>
        <text x="20" y="26" style={{ fontSize: 13, fontWeight: 700 }} fill="#6b6b72">Cada caminhão do desenho vale 10 carretas de verdade</text>
        <g fill="#662382">
          {LINHAS.map((y) => (
            <g key={y} transform={`translate(20,${y})`}>
              {COLS.map((x) => <use key={x} href="#cam" x={x} />)}
            </g>
          ))}
        </g>
        <line x1="20" y1="192" x2="880" y2="192" stroke="#E4DFEA" strokeWidth="1.5" />
        <text x="20" y="222" style={{ fontSize: 26, ...F, letterSpacing: "-.03em" }} fill="#231F20">402 carretas por dia</text>
        <text x="272" y="222" style={{ fontSize: 15, fontWeight: 700 }} fill="#E5006D">uma a cada 3 minutos e meio, o ano inteiro</text>
      </svg>
      <figcaption>Quem dirige pela BR-158 já viu essa fila. <b>4,4 milhões de toneladas ÷ 365 dias ÷ 30 toneladas por carreta.</b></figcaption>
    </figure>
  );
}

/* ── 3. A ferrovia roda pela metade ──────────────────────────── */
const VAGOES = [20, 86, 152, 218, 284, 350, 416, 482, 548, 614, 680, 746];

export function DesTrens() {
  return (
    <figure>
      <svg viewBox="0 0 900 240" role="img"
        aria-label="Doze vagões representam os trens por semana que a carga da região encheria; apenas seis aparecem preenchidos, mostrando que a ferrovia roda metade do possível.">
        <text x="20" y="30" style={{ fontSize: 14, ...F }} fill="#231F20">A carga da região encheria 12 trens por semana</text>
        <g fill="#662382">
          {VAGOES.map((x) => <rect key={x} x={x} y="46" width="58" height="30" rx="5" />)}
        </g>
        <line x1="20" y1="82" x2="804" y2="82" stroke="#7d2a93" strokeWidth="2.5" />
        <text x="20" y="132" style={{ fontSize: 14, ...F }} fill="#E5006D">A ferrovia que passa dentro da cidade roda 6</text>
        <g fill="#E5006D">
          {VAGOES.slice(0, 6).map((x) => <rect key={x} x={x} y="148" width="58" height="30" rx="5" />)}
        </g>
        <g fill="none" stroke="#E8DFEE" strokeWidth="2" strokeDasharray="5 5">
          {VAGOES.slice(6).map((x) => <rect key={x} x={x} y="148" width="58" height="30" rx="5" />)}
        </g>
        <line x1="20" y1="184" x2="804" y2="184" stroke="#D9D2E2" strokeWidth="2.5" />
        <text x="828" y="169" style={{ fontSize: 12, fontWeight: 700 }} fill="#B9B4C2">vazio</text>
        <text x="20" y="222" style={{ fontSize: 15, ...F }} fill="#231F20">Não falta carga. Falta onde ela parar para entrar no trilho.</text>
      </svg>
      <figcaption>É o argumento mais direto do estudo, e o que vai à audiência pública da ANTT.</figcaption>
    </figure>
  );
}

/* ── 4. O calendário da safra ────────────────────────────────── */
const MESES = ["JAN", "FEV", "MAR", "ABR", "MAI", "JUN", "JUL", "AGO", "SET", "OUT", "NOV", "DEZ"];

export function DesSafra() {
  return (
    <figure>
      <svg viewBox="0 0 900 200" role="img"
        aria-label="Calendário de doze meses mostrando que soja, arroz e milho são colhidos entre dezembro e março, e o trigo entre outubro e dezembro, concentrando a demanda em poucos meses.">
        <g style={{ fontSize: 11.5, fontWeight: 700 }} fill="#8A8397">
          {MESES.map((m, i) => <text key={m} x={150 + i * 60} y="24">{m}</text>)}
        </g>
        <g style={{ fontSize: 12.5, fontWeight: 700 }} fill="#231F20">
          <text x="20" y="54">Soja</text><text x="20" y="90">Arroz</text>
          <text x="20" y="126">Milho</text><text x="20" y="162">Trigo</text>
        </g>
        <g fill="#EFEAF4">
          {[40, 76, 112, 148].map((y) => <rect key={y} x="140" y={y} width="740" height="20" rx="4" />)}
        </g>
        <g fill="#F9B000">
          {[40, 76, 112].map((y) => (
            <g key={y}>
              <rect x="140" y={y} width="185" height="20" rx="4" />
              <rect x="800" y={y} width="80" height="20" rx="4" />
            </g>
          ))}
        </g>
        <rect x="680" y="148" width="200" height="20" rx="4" fill="#51AE32" />
        <text x="150" y="192" style={{ fontSize: 13.5, ...F }} fill="#231F20">Três das quatro culturas chegam na mesma janela: dezembro a março.</text>
      </svg>
      <figcaption>Por isso o hub precisa de <b>giro, não só de silo</b> — capacidade de receber e despachar rápido. Um terminal que só guarda fica vazio de abril a novembro.</figcaption>
    </figure>
  );
}

/* ── 5. Já temos / falta ─────────────────────────────────────── */
const TEM = [
  "Três rodovias federais se cruzando",
  "A única ferrovia em operação do Estado",
  "Terreno acima da cota de inundação",
  "1 milhão de hectares de lavoura em volta",
  "Universidade com laboratório de logística",
];
const FALTA = [
  "Pátio onde a carga para e troca de modal",
  "Alfândega para despachar a exportação",
  "Galpão moderno para distribuição",
];

export function DesTemFalta() {
  return (
    <figure>
      <svg viewBox="0 0 900 300" role="img"
        aria-label="Duas colunas: à esquerda o que a região já tem — três rodovias federais, ferrovia em operação, terreno alto, produção agrícola e universidade; à direita o que falta — pátio de transbordo, alfândega e galpão moderno.">
        <text x="20" y="26" style={{ fontSize: 12.5, ...F, letterSpacing: ".1em" }} fill="#51AE32">JÁ TEMOS</text>
        {TEM.map((t, i) => {
          const y = 61 + i * 40;
          return (
            <g key={t}>
              <circle cx="34" cy={y} r="11" fill="#51AE32" />
              <polyline points={`29,${y} 32,${y + 4} 39,${y - 4}`} stroke="#fff" strokeWidth="2.5" fill="none" strokeLinecap="round" />
              <text x="58" y={y + 5} style={{ fontSize: 14, fontWeight: 700 }} fill="#231F20">{t}</text>
            </g>
          );
        })}
        <line x1="470" y1="14" x2="470" y2="250" stroke="#E4DFEA" strokeWidth="1.5" />
        <text x="500" y="26" style={{ fontSize: 12.5, ...F, letterSpacing: ".1em" }} fill="#E5006D">FALTA</text>
        {FALTA.map((t, i) => {
          const y = 61 + i * 40;
          return (
            <g key={t}>
              <circle cx="514" cy={y} r="11" fill="#E5006D" />
              <g stroke="#fff" strokeWidth="2.5" strokeLinecap="round">
                <line x1="510" y1={y - 4} x2="518" y2={y + 4} />
                <line x1="518" y1={y - 4} x2="510" y2={y + 4} />
              </g>
              <text x="538" y={y + 5} style={{ fontSize: 14, fontWeight: 700 }} fill="#231F20">{t}</text>
            </g>
          );
        })}
        <line x1="20" y1="256" x2="880" y2="256" stroke="#E4DFEA" strokeWidth="1.5" />
        <text x="20" y="286" style={{ fontSize: 15, ...F }} fill="#231F20">Cinco vantagens prontas. Três construções faltando. É uma conta boa.</text>
      </svg>
      <figcaption>As cinco da esquerda levariam décadas e bilhões para criar do zero. As três da direita cabem em oito a doze hectares.</figcaption>
    </figure>
  );
}

/* ── 6. Os 291 km até o estoque ──────────────────────────────── */
export function DesDistancia() {
  return (
    <figure>
      <svg viewBox="0 0 900 190" role="img"
        aria-label="Régua de distância mostrando que os centros de distribuição da Amazon, Mercado Livre, Shopee e Magazine Luiza ficam a 291 quilômetros de Santa Maria, todos na região de Porto Alegre.">
        <circle cx="70" cy="70" r="13" fill="#F9B000" />
        <text x="70" y="110" textAnchor="middle" style={{ fontSize: 14, ...F }} fill="#662382">Santa Maria</text>
        <text x="70" y="128" textAnchor="middle" style={{ fontSize: 11.5, fontWeight: 600 }} fill="#6b6b72">649 mil pessoas na região</text>
        <line x1="92" y1="70" x2="700" y2="70" stroke="#D9D2E2" strokeWidth="3" strokeDasharray="8 7" />
        <rect x="330" y="52" width="132" height="34" rx="17" fill="#fff" stroke="#E5006D" strokeWidth="2" />
        <text x="396" y="74" textAnchor="middle" style={{ fontSize: 15, ...F }} fill="#E5006D">291 km</text>
        <rect x="712" y="42" width="160" height="56" rx="10" fill="#EFEAF4" />
        <text x="792" y="66" textAnchor="middle" style={{ fontSize: 16 }}>📦</text>
        <text x="792" y="88" textAnchor="middle" style={{ fontSize: 11.5, ...F }} fill="#4a1a5e">Nova Santa Rita</text>
        <text x="792" y="122" textAnchor="middle" style={{ fontSize: 11.5, fontWeight: 700 }} fill="#6b6b72">Amazon · Mercado Livre</text>
        <text x="792" y="138" textAnchor="middle" style={{ fontSize: 11.5, fontWeight: 700 }} fill="#6b6b72">Shopee · Magazine Luiza</text>
        <line x1="20" y1="158" x2="880" y2="158" stroke="#E4DFEA" strokeWidth="1.5" />
        <text x="20" y="182" style={{ fontSize: 14.5, ...F }} fill="#231F20">Toda encomenda comprada aqui começa a viagem lá.</text>
      </svg>
      <figcaption>Não falta entrega em Santa Maria — Braspress, Jadlog, Rodonaves e Shopee já operam na cidade. <b>Falta estoque.</b> É diferente, e é uma oportunidade maior.</figcaption>
    </figure>
  );
}

/* ── 7. O tamanho em campos de futebol ───────────────────────── */
export function DesCampos() {
  return (
    <figure>
      <svg viewBox="0 0 900 262" role="img"
        aria-label="Comparação de área: o primeiro módulo proposto equivale a quatro a oito campos de futebol, enquanto a plataforma de Anápolis que nunca saiu do papel equivalia a cerca de 980 campos.">
        <text x="20" y="28" style={{ fontSize: 13, ...F, letterSpacing: ".08em" }} fill="#51AE32">O QUE SE PROPÕE AQUI — primeira etapa</text>
        <g fill="#51AE32">
          {[20, 64, 108, 152].map((x) => <rect key={x} x={x} y="42" width="38" height="26" rx="3" />)}
        </g>
        <g fill="none" stroke="#B6DFA6" strokeWidth="2" strokeDasharray="4 4">
          {[196, 240, 284, 328].map((x) => <rect key={x} x={x} y="42" width="38" height="26" rx="3" />)}
        </g>
        <text x="382" y="58" style={{ fontSize: 15, ...F }} fill="#231F20">4 a 8 campos de futebol</text>
        <text x="382" y="78" style={{ fontSize: 12.5, fontWeight: 600 }} fill="#6b6b72">30.000 a 60.000 m² · 8 a 12 hectares</text>
        <line x1="20" y1="104" x2="880" y2="104" stroke="#E4DFEA" strokeWidth="1.5" />
        <text x="20" y="132" style={{ fontSize: 13, ...F, letterSpacing: ".08em" }} fill="#A79FB2">O QUE TENTARAM EM ANÁPOLIS — e nunca saiu do papel</text>
        <g fill="#DED7E6">
          <rect x="20" y="146" width="860" height="9" rx="2" /><rect x="20" y="158" width="860" height="9" rx="2" />
          <rect x="20" y="170" width="860" height="9" rx="2" /><rect x="20" y="182" width="700" height="9" rx="2" />
        </g>
        <text x="20" y="212" style={{ fontSize: 14, ...F }} fill="#8A8397">cerca de 980 campos de futebol · 726 hectares</text>
        <line x1="20" y1="228" x2="880" y2="228" stroke="#E4DFEA" strokeWidth="1.5" />
        <text x="20" y="252" style={{ fontSize: 15, ...F }} fill="#231F20">Cada campo verde só é construído depois que o anterior encher.</text>
      </svg>
      <figcaption>Em Anápolis, o que deu certo foi um recinto aduaneiro de 500 mil m² — não a plataforma gigante ao lado. Em Zaragoza, na Espanha, a gestora quebrou <b>mesmo com 90% de ocupação</b>, porque foi grande demais para se pagar.</figcaption>
    </figure>
  );
}

/* ── 8. As três etapas e os portões ──────────────────────────── */
export function DesEtapas() {
  return (
    <figure>
      <svg viewBox="0 0 900 220" role="img"
        aria-label="Três módulos em sequência crescente, com um portão de decisão entre cada um: nenhum começa antes de o anterior atingir setenta por cento de ocupação.">
        <rect x="20" y="60" width="200" height="96" rx="12" fill="#51AE32" />
        <text x="120" y="94" textAnchor="middle" style={{ fontSize: 12, ...F, letterSpacing: ".08em" }} fill="#fff">ETAPA 1</text>
        <text x="120" y="118" textAnchor="middle" style={{ fontSize: 14, ...F }} fill="#fff">8 a 12 hectares</text>
        <text x="120" y="138" textAnchor="middle" style={{ fontSize: 11.5, fontWeight: 600 }} fill="#DDF2D6">alfândega e granéis</text>
        <rect x="238" y="96" width="52" height="24" rx="12" fill="#E5006D" />
        <text x="264" y="112" textAnchor="middle" style={{ fontSize: 10, ...F }} fill="#fff">70%</text>
        <text x="264" y="140" textAnchor="middle" style={{ fontSize: 10.5, fontWeight: 700 }} fill="#E5006D">só passa se encher</text>
        <rect x="308" y="42" width="220" height="132" rx="12" fill="#2581C4" />
        <text x="418" y="86" textAnchor="middle" style={{ fontSize: 12, ...F, letterSpacing: ".08em" }} fill="#fff">ETAPA 2</text>
        <text x="418" y="110" textAnchor="middle" style={{ fontSize: 14, ...F }} fill="#fff">20 a 30 hectares</text>
        <text x="418" y="130" textAnchor="middle" style={{ fontSize: 11.5, fontWeight: 600 }} fill="#D3E8F7">galpões de distribuição</text>
        <rect x="546" y="96" width="52" height="24" rx="12" fill="#E5006D" />
        <text x="572" y="112" textAnchor="middle" style={{ fontSize: 10, ...F }} fill="#fff">70%</text>
        <text x="572" y="140" textAnchor="middle" style={{ fontSize: 10.5, fontWeight: 700 }} fill="#E5006D">só passa se encher</text>
        <rect x="616" y="24" width="264" height="168" rx="12" fill="#662382" />
        <text x="748" y="80" textAnchor="middle" style={{ fontSize: 12, ...F, letterSpacing: ".08em" }} fill="#fff">ETAPA 3</text>
        <text x="748" y="106" textAnchor="middle" style={{ fontSize: 14, ...F }} fill="#fff">25 a 40 hectares</text>
        <text x="748" y="126" textAnchor="middle" style={{ fontSize: 11.5, fontWeight: 600 }} fill="#E4D2EE">pátio de trem e porto seco</text>
        <text x="748" y="150" textAnchor="middle" style={{ fontSize: 11, fontWeight: 600 }} fill="#C4A8D6">depende de decisão federal</text>
        <text x="20" y="212" style={{ fontSize: 14, ...F }} fill="#231F20">Se a demanda não confirmar, o projeto para — e parar cedo é barato.</text>
      </svg>
      <figcaption>Nenhuma obra de terraplenagem começa sem carta de intenção assinada por operador. <b>É o gasto irreversível mais fácil de fazer cedo demais.</b></figcaption>
    </figure>
  );
}

/* ── 9. A linha do tempo do prazo ────────────────────────────── */
export function DesPrazo() {
  return (
    <figure>
      <svg viewBox="0 0 900 200" role="img"
        aria-label="Linha do tempo: hoje, o prazo de 30 de setembro de 2026, o vencimento da concessão em 2027, e a próxima oportunidade equivalente apenas em 2057.">
        <line x1="40" y1="90" x2="860" y2="90" stroke="#D9D2E2" strokeWidth="3" />
        <circle cx="60" cy="90" r="9" fill="#8A8397" />
        <text x="60" y="70" textAnchor="middle" style={{ fontSize: 12.5, ...F }} fill="#6b6b72">hoje</text>
        <circle cx="230" cy="90" r="15" fill="#E5006D" />
        <text x="230" y="62" textAnchor="middle" style={{ fontSize: 14, ...F }} fill="#E5006D">30 set 2026</text>
        <text x="230" y="126" textAnchor="middle" style={{ fontSize: 12, fontWeight: 700 }} fill="#231F20">prazo da audiência</text>
        <text x="230" y="144" textAnchor="middle" style={{ fontSize: 11.5, fontWeight: 600 }} fill="#6b6b72">o pedido precisa entrar aqui</text>
        <circle cx="420" cy="90" r="10" fill="#F9B000" />
        <text x="420" y="66" textAnchor="middle" style={{ fontSize: 12.5, ...F }} fill="#8A6100">2027</text>
        <text x="420" y="126" textAnchor="middle" style={{ fontSize: 11.5, fontWeight: 600 }} fill="#6b6b72">vence a concessão atual</text>
        <line x1="450" y1="90" x2="800" y2="90" stroke="#E4DFEA" strokeWidth="3" strokeDasharray="9 8" />
        <text x="625" y="76" textAnchor="middle" style={{ fontSize: 12, fontWeight: 700 }} fill="#B9B4C2">30 anos de contrato novo</text>
        <circle cx="830" cy="90" r="10" fill="#B9B4C2" />
        <text x="830" y="66" textAnchor="middle" style={{ fontSize: 12.5, ...F }} fill="#8A8397">2057</text>
        <text x="830" y="126" textAnchor="middle" style={{ fontSize: 11.5, fontWeight: 600 }} fill="#6b6b72">a próxima chance</text>
        <line x1="20" y1="164" x2="880" y2="164" stroke="#E4DFEA" strokeWidth="1.5" />
        <text x="20" y="190" style={{ fontSize: 15, ...F }} fill="#231F20">Se o pedido não entrar agora, a próxima oportunidade é daqui a trinta anos.</text>
      </svg>
      <figcaption>A ANTT propõe dividir a ferrovia do Sul em três trechos, com R$ 14,4 bilhões de investimento previsto e contrato de 30 anos.</figcaption>
    </figure>
  );
}
