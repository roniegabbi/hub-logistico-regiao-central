export default function MapaSVG({ bare = false }) {
  const svg = (
    <>
      <svg
        viewBox="0 0 900 560"
        role="img"
        aria-label="Mapa esquemático: Santa Maria no cruzamento das BR-158, BR-287 e BR-392, com a ferrovia em operação ligando Cruz Alta ao Porto de Rio Grande, e as distâncias rodoviárias aos principais destinos."
      >
        {/* rodovias */}
        <g stroke="#B9B4C2" strokeWidth="3" fill="none">
          <polyline points="437,73 416,202 361,284 384,407" />
          <polyline points="64,211 203,215 306,227 416,202" />
          <polyline points="416,202 462,220 514,247 692,246" />
          <polyline points="416,202 441,262 558,461 599,494" />
          <polyline points="437,73 566,26" />
          <polyline points="361,284 231,353" />
        </g>

        {/* ferrovia */}
        <g fill="none" stroke="#662382" strokeWidth="3.5">
          <polyline points="437,73 416,202 306,227" />
          <polyline points="416,202 441,262 384,407 558,461 599,494" />
        </g>
        <g fill="none" stroke="#662382" strokeWidth="10" strokeDasharray="1.5 12">
          <polyline points="437,73 416,202 306,227" />
          <polyline points="416,202 441,262 384,407 558,461 599,494" />
        </g>

        {/* rótulos de via — afastados dos pontos */}
        <g className="fsm" fill="#8A8397">
          <text x="452" y="128">BR-158</text>
          <text x="150" y="200">BR-287</text>
          <text x="628" y="270">RSC-287</text>
          <text x="470" y="345">BR-392</text>
        </g>

        {/* cidades produtoras */}
        <g fill="#B9B4C2">
          <circle cx="412" cy="128" r="4" />
          <circle cx="430" cy="146" r="4" />
          <circle cx="514" cy="247" r="4" />
          <circle cx="441" cy="262" r="4" />
          <circle cx="437" cy="73" r="4" />
          <circle cx="566" cy="26" r="4" />
          <circle cx="361" cy="284" r="4" />
        </g>
        <g className="fsm" fill="#6b6b72">
          <text x="402" y="124" textAnchor="end">Tupanciretã</text>
          <text x="420" y="160" textAnchor="end">J. de Castilhos</text>
          <text x="524" y="244">Cachoeira do Sul</text>
          <text x="451" y="278">São Sepé</text>
          <text x="427" y="64" textAnchor="end">Cruz Alta</text>
          <text x="576" y="22">Passo Fundo</text>
          <text x="351" y="282" textAnchor="end">São Gabriel</text>
        </g>

        {/* destinos */}
        <g fill="#231F20">
          <circle cx="231" cy="353" r="6" fill="#E5006D" />
          <circle cx="64" cy="211" r="6" fill="#E5006D" />
          <circle cx="692" cy="246" r="6" fill="#E5006D" />
          <circle cx="599" cy="494" r="8" fill="#E5006D" />
        </g>
        <g fill="#231F20">
          <text className="flbl" x="221" y="350" textAnchor="end">Livramento</text>
          <text className="fsm" x="221" y="367" textAnchor="end" fill="#6b6b72">243 km · fronteira Uruguai</text>
          <text className="flbl" x="74" y="196">Uruguaiana</text>
          <text className="fsm" x="74" y="180" fill="#6b6b72">365 km · fronteira Argentina</text>
          <text className="flbl" x="704" y="243">Porto Alegre</text>
          <text className="fsm" x="704" y="260" fill="#6b6b72">291 km</text>
          <text className="flbl" x="609" y="491">Porto de Rio Grande</text>
          <text className="fsm" x="609" y="508" fill="#6b6b72">352 km · 40,9 mi t em 2025</text>
        </g>

        {/* Santa Maria */}
        <circle cx="416" cy="202" r="21" fill="none" stroke="#F9B000" strokeWidth="2.5" />
        <circle cx="416" cy="202" r="10" fill="#F9B000" />
        <text className="flbl" x="416" y="178" textAnchor="middle" fill="#662382" style={{ fontSize: 16, fontWeight: 800 }}>
          SANTA MARIA
        </text>

        {/* legenda */}
        <g transform="translate(30,530)">
          <line x1="0" y1="0" x2="28" y2="0" stroke="#B9B4C2" strokeWidth="3" />
          <text className="fsm" x="36" y="4" fill="#6b6b72">Rodovia federal / estadual</text>
          <line x1="230" y1="0" x2="258" y2="0" stroke="#662382" strokeWidth="3.5" />
          <line x1="230" y1="0" x2="258" y2="0" stroke="#662382" strokeWidth="10" strokeDasharray="1.5 12" />
          <text className="fsm" x="266" y="4" fill="#6b6b72">Ferrovia em operação — traçado esquemático</text>
        </g>
      </svg>
      <p className={bare ? "cap" : "figcap"}>
        Esquema de posição, não carta cartográfica: as cidades estão nas
        coordenadas reais projetadas, mas os traçados são simplificados.
        Distâncias em quilômetros rodoviários. A ferrovia desenhada é a única
        rota em operação do Estado, hoje limitada a cerca de 12 km/h e seis
        trens por semana.
      </p>
    </>
  );

  if (bare) return svg;
  return <figure>{svg}</figure>;
}
