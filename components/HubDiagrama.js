const NODES = [
  {
    href: "/modais/rodoviario",
    x: 450, y: 96, icon: "🚛", nome: "Rodoviário",
    estado: "Operacional", cor: "#51AE32",
    linha: "3 federais · travessia entregue",
  },
  {
    href: "/modais/aeroviario",
    x: 742, y: 312, icon: "✈️", nome: "Aeroviário",
    estado: "Em projeto", cor: "#F9B000",
    linha: "novo aeroporto até 2032",
  },
  {
    href: "/modais/aquaviario",
    x: 450, y: 528, icon: "🚢", nome: "Aquaviário",
    estado: "Indireto", cor: "#2581C4",
    linha: "Rio Grande a 352 km",
  },
  {
    href: "/modais/ferroviario",
    x: 158, y: 312, icon: "🚂", nome: "Ferroviário",
    estado: "Crítico", cor: "#E5006D",
    linha: "12 km/h · 6 trens/semana",
  },
];

const CX = 450;
const CY = 312;

export default function HubDiagrama() {
  return (
    <div className="hubdiag">
      <svg
        viewBox="0 0 900 624"
        role="img"
        aria-label="Diagrama do hub: Santa Maria ao centro, conectada aos quatro modais — rodoviário operacional, aeroviário em projeto, aquaviário indireto via Porto de Rio Grande e ferroviário em estado crítico."
      >
        {NODES.map((n) => (
          <line
            key={"l" + n.href}
            x1={CX} y1={CY} x2={n.x} y2={n.y}
            stroke={n.cor} strokeWidth="3" opacity=".45"
            strokeDasharray={n.estado === "Operacional" ? "none" : "9 7"}
          />
        ))}

        <circle cx={CX} cy={CY} r="92" fill="#662382" opacity=".08" />
        <circle cx={CX} cy={CY} r="70" fill="#662382" />
        <text x={CX} y={CY - 10} textAnchor="middle" fill="#F9B000"
          style={{ fontSize: 11, fontWeight: 800, letterSpacing: ".14em" }}>HUB</text>
        <text x={CX} y={CY + 12} textAnchor="middle" fill="#fff"
          style={{ fontSize: 15, fontWeight: 800 }}>SANTA</text>
        <text x={CX} y={CY + 32} textAnchor="middle" fill="#fff"
          style={{ fontSize: 15, fontWeight: 800 }}>MARIA</text>

        {NODES.map((n) => (
          <a key={n.href} href={n.href} className="hubnode">
            <rect x={n.x - 108} y={n.y - 56} width="216" height="112"
              rx="18" fill="#fff" stroke={n.cor} strokeWidth="2.5" />
            <text x={n.x} y={n.y - 22} textAnchor="middle" style={{ fontSize: 24 }}>{n.icon}</text>
            <text x={n.x} y={n.y + 4} textAnchor="middle" fill="#231F20"
              style={{ fontSize: 16, fontWeight: 800 }}>{n.nome}</text>
            <text x={n.x} y={n.y + 24} textAnchor="middle" fill={n.cor}
              style={{ fontSize: 10, fontWeight: 800, letterSpacing: ".12em" }}>
              {n.estado.toUpperCase()}
            </text>
            <text x={n.x} y={n.y + 42} textAnchor="middle" fill="#6b6b72"
              style={{ fontSize: 11, fontWeight: 600 }}>{n.linha}</text>
          </a>
        ))}
      </svg>
      <p className="figcap">
        O hub não é um modal — é o ponto onde eles se encontram. Linha cheia
        indica modal já operacional; linha tracejada, dependência ainda não
        resolvida. Clique em cada modal para ver a situação real, quem decide e o
        que o projeto precisa dele.
      </p>
    </div>
  );
}
