import Link from "next/link";
import { DesPrazo } from "@/components/Desenhos";
import { corredores, acoes } from "@/data/conteudo";

export const metadata = {
  title: "O prazo de setembro",
  description:
    "A audiência pública da ANTT sobre a nova concessão da ferrovia Malha Sul recebe contribuições até 30 de setembro de 2026. A próxima chance equivalente é em 2057.",
};

export default function Prazo() {
  return (
    <>
      <section className="capa">
        <div className="wrap">
          <div className="eyebrow">Ação com data</div>
          <h1>O prazo de setembro</h1>
          <p>
            Quase tudo neste estudo descreve estruturas. Esta página descreve uma
            data — e ela está perto.
          </p>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="prazo">
            <div>
              <span className="pl">Prazo</span>
              <span className="pv">30 de setembro de 2026</span>
            </div>
            <div className="pt">
              <h3>Audiência Pública nº 11/2026 da ANTT — nova concessão da ferrovia Malha Sul</h3>
              <p>
                O pedido: incluir no edital, como obrigação, um pátio de
                transbordo e um ramal de acesso em Santa Maria — com projeto
                anexo, não com ofício de intenção.
              </p>
            </div>
          </div>

          <DesPrazo />

          <div className="dest at">
            <h3>Um detalhe que muda a negociação</h3>
            <p>
              No desenho proposto pela ANTT, <b>Santa Maria fica num trecho e a
              soja da região fica no outro</b>. Cruz Alta, Cacequi e Santiago
              estão no trecho “Rio Grande”; a cidade está no trecho “Mercosul”.
              Cacequi é onde os dois se cruzam — dentro do raio do projeto.
            </p>
            <p>
              Na prática, um terminal aqui vai negociar com <b>duas empresas
              diferentes</b>. Isso muda o contrato de acesso e o desenho do ramal
              — e é exatamente por isso que o pedido precisa levar projeto técnico
              anexo.
            </p>
          </div>

          <div className="corredores">
            {corredores.map((c) => (
              <div className={`cdr${c.sm ? " sm" : ""}`} key={c.nome}>
                <h4>
                  {c.nome}
                  {c.sm && <span className="tagsm">Santa Maria está aqui</span>}
                </h4>
                <div className="cnum"><b>{c.km}</b> · {c.capex} · {c.carga}</div>
                {c.det && <p>{c.det}</p>}
              </div>
            ))}
          </div>

          <h3 className="sh">E o planejamento federal já cita a cidade</h3>
          <p className="sub">
            O Plano Nacional de Logística 2050, lançado em agosto, registra uma{" "}
            <b>ferrovia ligando Arroio do Sal a Santa Maria</b> como eixo para
            estudos futuros, conectada ao Porto Meridional — R$ 6 bilhões e
            capacidade de até 53 milhões de toneladas por ano, contra os 41
            milhões que Rio Grande movimenta hoje. Ainda é indicativo, sem
            cronograma. Mas é a referência federal mais recente que existe, e ela
            menciona a cidade pelo nome.
          </p>
        </div>
      </section>

      <section className="sec alt">
        <div className="wrap">
          <div className="kick">O que fazer</div>
          <h2>Cinco coisas, uma com data</h2>

          <div className="acoes">
            {acoes.map((a) => (
              <div className={`acao${a[4] ? " fatal" : ""}`} key={a[0]}>
                <span className="an">{a[0]}</span>
                <div className="ab">
                  <h3>{a[1]}</h3>
                  <div className="am">
                    <span className={`aprazo${a[4] ? " f" : ""}`}>{a[2]}</span>
                    <span className="aresp">{a[3]}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="cta">
            <Link href="/fases" className="btn roxo">Ver o cronograma completo →</Link>
            <Link href="/apoio" className="btn linha">Apoiar o projeto</Link>
          </div>
        </div>
      </section>
    </>
  );
}
