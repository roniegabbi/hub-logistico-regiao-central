import Link from "next/link";
import { DesTemFalta, DesDistancia } from "@/components/Desenhos";
import { vazios } from "@/data/conteudo";

export const metadata = {
  title: "O que falta na região",
  description:
    "A cidade já tem quase tudo o que um hub logístico precisa. Falta pátio de transbordo, alfândega e galpão moderno — e é justamente o que ninguém construiu.",
};

export default function Falta() {
  return (
    <>
      <section className="capa">
        <div className="wrap">
          <div className="eyebrow">A oportunidade</div>
          <h1>O que falta na região</h1>
          <p>
            A cidade já tem quase tudo o que um hub precisa. Falta pouco — e o
            pouco que falta é justamente o que ninguém construiu ainda.
          </p>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="kick">Em uma imagem</div>
          <h2>A lista de compras da região</h2>
          <DesTemFalta />
        </div>
      </section>

      <section className="sec alt">
        <div className="wrap">
          <div className="kick">O vazio que mais custa</div>
          <h2>O estoque está a 291 quilômetros</h2>
          <DesDistancia />

          <div className="nums">
            {vazios.map((v) => (
              <div className={`num${v.zero ? " zero" : ""}`} key={v.u}>
                <div className="n">{v.n}<span className="u">{v.u}</span></div>
                <p>{v.p}</p>
                <p className="src">{v.f}</p>
              </div>
            ))}
          </div>

          <div className="dest">
            <h3>O caminho mais curto se chama REDEX</h3>
            <p>
              Para exportar, não é preciso construir um porto seco com licitação
              federal. Existe um regime mais simples: o <b>REDEX</b>, autorizado
              pela Receita Federal por um ato administrativo, sem licitação. Serve
              só para exportação — que é justamente o que a região faz.
            </p>
            <p>
              É por isso que ele abre a primeira etapa do projeto:{" "}
              <b>depende principalmente de iniciativa local</b>, e não de decisão
              em Brasília.
            </p>
          </div>

          <div className="cta">
            <Link href="/tamanho" className="btn roxo">Ver o tamanho certo →</Link>
            <Link href="/operar" className="btn linha">Para quem quer operar</Link>
          </div>
        </div>
      </section>
    </>
  );
}
