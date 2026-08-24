export const metadata = {
  title: "O que deu certo e o que deu errado",
  description:
    "Quatro cidades já tentaram construir um hub logístico. Duas acertaram, duas custaram caro — e a diferença foi a ordem das decisões.",
};

export default function Evidencia() {
  return (
    <>
      <section className="capa">
        <div className="wrap">
          <div className="eyebrow">Aprendendo com os outros</div>
          <h1>Quatro cidades já tentaram isto antes</h1>
          <p>
            Duas acertaram e duas gastaram muito sem entregar. O que separou umas
            das outras não foi tamanho, lugar nem dinheiro público — foi a ordem
            em que decidiram as coisas. Este projeto copia quem acertou e evita o
            que derrubou as outras.
          </p>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="cases">
            <div className="kase win">
              <div className="v">Funcionou</div>
              <div className="big"><small>US$ </small>22,3<small> bi</small></div>
              <h3>Porto Seco Centro-Oeste</h3>
              <div className="place">Anápolis · Goiás</div>
              <p>Movimentados entre 2020 e 2024 em apenas 500 mil m² — o equivalente a 70 campos de futebol. Responde por 53% de tudo que Goiás importa. E veio <b>depois</b> do distrito industrial, não antes.</p>
            </div>
            <div className="kase fail">
              <div className="v">Nunca saiu</div>
              <div className="big">726<small> ha</small></div>
              <h3>Plataforma Multimodal de Goiás</h3>
              <div className="place">Anápolis · Goiás</div>
              <p>Projetada bem ao lado do porto seco que dava certo. O aeroporto de cargas que justificava tudo consumiu centenas de milhões e nunca funcionou direito. Em 2020 a área virou simples expansão de distrito industrial.</p>
            </div>
            <div className="kase fail">
              <div className="v">Custou caro</div>
              <div className="big"><small>€ </small>397<small> mi</small></div>
              <h3>PLAZA</h3>
              <div className="place">Zaragoza · Espanha</div>
              <p>Orçada em €146 milhões e entregue por 397. Está 90% ocupada, com 550 empresas dentro — e mesmo assim a empresa que administra passou quatro anos à beira da falência. <b>Encher não é o mesmo que se pagar.</b></p>
            </div>
            <div className="kase win">
              <div className="v">Modelo a copiar</div>
              <div className="big">16<small> mil trens/ano</small></div>
              <h3>Quadrante Europa</h3>
              <div className="place">Verona · Itália</div>
              <p>Em 250 hectares. E o segredo não é a localização: quem opera a entrada do trem é uma sociedade meio a meio entre o dono do terreno e a empresa da ferrovia. <b>Sociedade, não vizinhança.</b></p>
            </div>
          </div>

          <div className="pull">
            <q>
              Na Holanda, dos cinco centros logísticos planejados pelo governo,{" "}
              <span>três nunca fecharam a conta</span> — e os dois que deram certo
              já funcionavam antes de o governo entrar.
            </q>
            <div className="attr">
              Banco Mundial, 2022 — um polo logístico não se cria por decreto. Ele
              se reconhece onde a carga já passa.
            </div>
          </div>
        </div>
      </section>

      <section className="sec alt">
        <div className="wrap">
          <div className="kick">O que aprendemos</div>
          <h2>Três regras que saíram daí</h2>
          <div className="grid">
            <div className="card">
              <div className="ic">📏</div>
              <h3>Começar pequeno</h3>
              <p>Em Anápolis, quem deu resultado foi a área alfandegada de 500 mil m² — não a plataforma gigante ao lado. Aqui, a primeira etapa tem 8 a 12 hectares.</p>
            </div>
            <div className="card">
              <div className="ic">🤝</div>
              <h3>Com o trem, é sociedade</h3>
              <p>Ter trilho passando ao lado não é a mesma coisa que ter contrato com quem opera o trilho. Verona resolveu com sociedade meio a meio — é o arranjo que Santa Maria deve buscar na nova concessão.</p>
            </div>
            <div className="card">
              <div className="ic">🛑</div>
              <h3>Encher não é se pagar</h3>
              <p>Zaragoza está 90% cheia e mesmo assim quebrou quem administrava. Por isso, aqui, a régua para avançar conta <b>quantas empresas diferentes</b> se instalaram — não só quantos metros foram vendidos.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
