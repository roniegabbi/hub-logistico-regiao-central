// Versão decorativa do mapa, usada como fundo do hero.
// Geometria idêntica à do MapaSVG; cores rebaixadas para leitura sobre roxo.
// aria-hidden: o mapa legível, com todos os rótulos, vive em /projeto.
// O viewBox é recortado para mostrar só a metade que importa — Santa Maria e os
// dois destinos portuários — encostada à direita, deixando a coluna de texto livre.

export default function MapaFundo() {
  return (
    <div className="hero-bg" aria-hidden="true">
      <svg viewBox="185 -18 745 596" preserveAspectRatio="xMidYMid meet">
        {/* rodovias */}
        <g stroke="#ffffff" strokeWidth="3" fill="none" opacity=".42">
          <polyline points="437,73 416,202 361,284 384,407" />
          <polyline points="64,211 203,215 306,227 416,202" />
          <polyline points="416,202 462,220 514,247 692,246" />
          <polyline points="416,202 441,262 558,461 599,494" />
          <polyline points="437,73 566,26" />
          <polyline points="361,284 231,353" />
        </g>

        {/* ferrovia */}
        <g fill="none" stroke="#F9B000" strokeWidth="3.5" opacity=".95">
          <polyline points="437,73 416,202 306,227" />
          <polyline points="416,202 441,262 384,407 558,461 599,494" />
        </g>
        <g fill="none" stroke="#F9B000" strokeWidth="10" strokeDasharray="1.5 12" opacity=".9">
          <polyline points="437,73 416,202 306,227" />
          <polyline points="416,202 441,262 384,407 558,461 599,494" />
        </g>

        {/* cidades do entorno */}
        <g fill="#ffffff" opacity=".5">
          <circle cx="412" cy="128" r="4" />
          <circle cx="430" cy="146" r="4" />
          <circle cx="514" cy="247" r="4" />
          <circle cx="441" cy="262" r="4" />
          <circle cx="437" cy="73" r="4" />
          <circle cx="566" cy="26" r="4" />
          <circle cx="361" cy="284" r="4" />
        </g>

        {/* destinos */}
        <g fill="#FF3D8F" opacity="1">
          <circle cx="231" cy="353" r="6" />
          <circle cx="64" cy="211" r="6" />
          <circle cx="692" cy="246" r="7" />
          <circle cx="599" cy="494" r="8" />
        </g>
        <g fill="#ffffff" opacity=".92" style={{ fontSize: 13.5, fontWeight: 700 }}>
          <text x="706" y="243">Porto Alegre</text>
          <text x="613" y="491">Porto de Rio Grande</text>
        </g>
        <g fill="#ffffff" opacity=".62" style={{ fontSize: 11.5, fontWeight: 600 }}>
          <text x="706" y="261">291 km</text>
          <text x="613" y="509">352 km</text>
          <text x="576" y="22">Passo Fundo</text>
          <text x="524" y="244">Cachoeira do Sul</text>
        </g>

        {/* Santa Maria */}
        <circle cx="416" cy="202" r="60" fill="#F9B000" opacity=".14" />
        <circle cx="416" cy="202" r="34" fill="#F9B000" opacity=".28" />
        <circle cx="416" cy="202" r="23" fill="none" stroke="#F9B000" strokeWidth="2.5" opacity="1" />
        <circle cx="416" cy="202" r="12" fill="#FFC22E" />
        <text x="416" y="174" textAnchor="middle" fill="#F9B000"
          style={{ fontSize: 17, fontWeight: 800, letterSpacing: ".05em" }}>
          SANTA MARIA
        </text>
      </svg>
      <div className="hero-scrim" />
    </div>
  );
}
