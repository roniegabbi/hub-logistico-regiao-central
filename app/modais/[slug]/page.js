import Link from "next/link";
import { notFound } from "next/navigation";
import { modais, ordem } from "@/data/modais";

export function generateStaticParams() {
  return ordem.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const m = modais[slug];
  return { title: m ? m.nome : "Modal" };
}

const sigClass = { verde: "g", coral: "r", amarelo: "a", azul: "b" };

export default async function Modal({ params }) {
  const { slug } = await params;
  const m = modais[slug];
  if (!m) notFound();

  const outros = ordem.filter((k) => k !== slug);

  return (
    <>
      <section className="capa">
        <div className="wrap">
          <div className="eyebrow">{m.icon} {m.nome}</div>
          <h1>{m.titulo}</h1>
          <p>{m.lede}</p>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="stats" style={{ marginTop: 0 }}>
            {m.numeros.map(([n, l]) => (
              <div className="stat" key={l}>
                <div className="n">{n}</div>
                <div className="l">{l}</div>
              </div>
            ))}
          </div>

          {m.blocos.map((b) => (
            <div className="bloco" key={b.h}>
              <h3>{b.h}</h3>
              <p>{b.p}</p>
              {b.link ? (
                <a className="btn roxo" href={b.link.href} rel="noopener" target="_blank">
                  {b.link.label}
                </a>
              ) : null}
            </div>
          ))}
        </div>
      </section>

      <section className="sec alt">
        <div className="wrap">
          <div className="kick">Quem decide</div>
          <h2>O que não está sob controle do município</h2>
          <div className="board">
            <div className="scroll">
              <table>
                <thead><tr><th>Peça</th><th>Decisor</th><th>Janela</th></tr></thead>
                <tbody>
                  {m.decide.map(([p, d, j]) => (
                    <tr key={p}><td><b>{p}</b></td><td>{d}</td><td>{j}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="warn good">
            <h3>Como este modal se liga ao hub</h3>
            <p>{m.ligacao}</p>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="kick">Continue</div>
          <h2>Os outros modais</h2>
          <div className="grid">
            {outros.map((k) => {
              const o = modais[k];
              return (
                <Link key={k} href={"/modais/" + k} className="card nc">
                  <div className="ic">{o.icon}</div>
                  <h3>{o.nome}</h3>
                  <p>
                    <span className={"sig " + sigClass[o.cor]} style={{ marginBottom: 8 }}>{o.estado}</span>
                    <br />
                    {o.titulo}
                  </p>
                  <span className="go">Ver em detalhe →</span>
                </Link>
              );
            })}
            <Link href="/modais" className="card nc">
              <div className="ic">🔗</div>
              <h3>O desenho do hub</h3>
              <p>Como os quatro modais se conectam em Santa Maria, e qual regra impede que um trave o outro.</p>
              <span className="go">Ver o diagrama →</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
