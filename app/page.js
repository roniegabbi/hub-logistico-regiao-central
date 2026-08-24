import Link from "next/link";
import MapaFundo from "@/components/MapaFundo";
import { DesFluxo } from "@/components/Desenhos";
import { capa, resumo } from "@/data/conteudo";

export default function Home() {
  return (
    <>
      <section className="capa inicio">
        <MapaFundo />
        <div className="wrap">
          <div className="eyebrow">Região Central do Rio Grande do Sul</div>
          <div className="bignum">
            <span className="bn">{capa.total}</span>
            <span className="bu">{capa.unidade}</span>
          </div>
          <h1>{capa.frase}</h1>
          <p>{capa.lede}</p>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="kick">A ideia, em um desenho</div>
          <h2>A carga já existe. Só não para.</h2>
          <DesFluxo />
        </div>
      </section>

      <section className="sec alt">
        <div className="wrap">
          <div className="kick">Por onde começar</div>
          <h2>O que você quer saber?</h2>
          <p className="sub">
            O projeto interessa a duas pessoas diferentes, e cada uma tem
            perguntas diferentes. Escolha a sua porta.
          </p>

          <div className="portas">
            <Link href="/cidade" className="porta soc">
              <div className="pi" aria-hidden="true">🏘️</div>
              <h3>Moro aqui</h3>
              <p>O que muda na cidade, quantos empregos, o que a Prefeitura vai gastar e como apoiar o projeto.</p>
              <span className="go">Ver o que muda para Santa Maria →</span>
            </Link>
            <Link href="/operar" className="porta inv">
              <div className="pi" aria-hidden="true">🏗️</div>
              <h3>Quero operar ou investir</h3>
              <p>Quanto de carga tem, o que já está pronto, o que o município assume, qual o prazo e com quem falar.</p>
              <span className="go">Ver as condições e o contato →</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="kick">Os quatro números que resumem tudo</div>
          <h2>De um jeito que dá para imaginar</h2>

          <div className="nums">
            {resumo.map((r) => (
              <div className={`num${r.zero ? " zero" : ""}`} key={r.u}>
                <div className="n">{r.n}<span className="u">{r.u}</span></div>
                <p>{r.p}</p>
              </div>
            ))}
          </div>

          <div className="cta">
            <Link href="/passa" className="btn roxo">Ver o que passa por aqui →</Link>
            <Link href="/prazo" className="btn linha">O prazo de setembro</Link>
          </div>
        </div>
      </section>
    </>
  );
}
