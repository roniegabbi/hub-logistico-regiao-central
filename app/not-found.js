import Link from "next/link";

export const metadata = { title: "Página não encontrada" };

export default function NaoEncontrada() {
  return (
    <>
      <section className="capa">
        <div className="wrap">
          <div className="eyebrow">Erro 404</div>
          <h1>Esta página não existe</h1>
          <p>
            O endereço está errado ou a página mudou de lugar. Abaixo estão os
            caminhos mais procurados.
          </p>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="kick">Para onde ir</div>
          <h2>Os quatro caminhos mais usados</h2>

          <div className="grid">
            <Link href="/" className="card nc">
              <h3>Início</h3>
              <p>Quanta carga passa por Santa Maria e o que o projeto propõe fazer com ela.</p>
              <span className="go">Ir para o início →</span>
            </Link>
            <Link href="/cidade" className="card nc">
              <h3>O que muda para a cidade</h3>
              <p>Emprego, arrecadação e o que ainda não dá para prometer.</p>
              <span className="go">Ver →</span>
            </Link>
            <Link href="/operar" className="card nc">
              <h3>Para quem quer operar</h3>
              <p>O que já está pronto, quem faz o quê, e o contato da Secretaria.</p>
              <span className="go">Ver →</span>
            </Link>
            <Link href="/prazo" className="card nc">
              <h3>O prazo de setembro</h3>
              <p>A audiência da ANTT e o que precisa ser feito antes de 30/09/2026.</p>
              <span className="go">Ver →</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
