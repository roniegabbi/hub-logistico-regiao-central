import Link from "next/link";
import { DesCarretas, DesTrens, DesSafra } from "@/components/Desenhos";
import { origens } from "@/data/conteudo";

export const metadata = {
  title: "O que passa por aqui",
  description:
    "Soja, arroz, comida de supermercado e cimento: 4,4 milhões de toneladas por ano cruzam a Região Central do Rio Grande do Sul.",
};

export default function Passa() {
  return (
    <>
      <section className="capa">
        <div className="wrap">
          <div className="eyebrow">A carga</div>
          <h1>O que passa por aqui</h1>
          <p>
            Quatro tipos de mercadoria cruzam a região todo ano. Duas saem — o que
            a lavoura produz. Duas entram — o que as pessoas compram.
          </p>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="kick">Em caminhões</div>
          <h2>4,4 milhões de toneladas é isto</h2>
          <DesCarretas />

          <h3 className="sh">De onde vem cada tonelada</h3>
          <div className="grid">
            {origens.map((o) => (
              <div className="card" key={o.h}>
                <h3>{o.h}</h3>
                <p>{o.p}</p>
                <p className="src">{o.f}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec alt">
        <div className="wrap">
          <div className="kick">O achado mais forte</div>
          <h2>A ferrovia roda pela metade</h2>
          <DesTrens />

          <h3 className="sh">E tudo chega junto</h3>
          <DesSafra />

          <div className="cta">
            <Link href="/modais" className="btn roxo">Ver os quatro modais em detalhe →</Link>
            <Link href="/falta" className="btn linha">O que falta na região</Link>
          </div>
        </div>
      </section>
    </>
  );
}
