import Link from "next/link";
import { checagens, levantamentos } from "@/data/conteudo";

export const metadata = {
  title: "De onde vêm os números",
  description:
    "Todo número deste site tem fonte e ano. Cinco foram checados duas vezes, porque na primeira não bateram — e é por isso que o resto se sustenta.",
};

export default function Numeros() {
  return (
    <>
      <section className="capa">
        <div className="wrap">
          <div className="eyebrow">Método</div>
          <h1>De onde vêm os números</h1>
          <p>
            Todo número deste site tem fonte e ano. Onde a conta é nossa, ela está
            à vista para qualquer um refazer. E cinco números foram checados duas
            vezes — porque na primeira não bateram.
          </p>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="kick">Checagem</div>
          <h2>Cinco números que checamos duas vezes</h2>
          <p className="sub">
            Antes de publicar, testamos os argumentos que o próprio projeto vinha
            usando. Cinco não se sustentaram na fonte primária e foram
            substituídos por outros, mais estreitos e mais difíceis de contestar.{" "}
            <b>É por isso que o resto se sustenta.</b>
          </p>

          <div className="checs">
            {checagens.map((c, i) => (
              <div className="chec" key={c.afirmacao}>
                <span className="cn">{i + 1}</span>
                <div>
                  <h3>{c.afirmacao}</h3>
                  <p className="an">{c.achado}</p>
                  <p className="src">{c.fonte}</p>
                  <div className="ag">
                    <span className="l">O que passou a valer</span>
                    <p>{c.vale}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec alt">
        <div className="wrap">
          <div className="kick">Transparência</div>
          <h2>Os próximos levantamentos</h2>
          <p className="sub">
            O que ainda não conseguimos medir, publicado para que ninguém confunda
            ausência de dado com ausência de problema — e para que a próxima
            rodada saiba onde buscar.
          </p>

          <div className="board"><div className="scroll">
            <table>
              <thead><tr><th>O que falta medir</th><th>Por quê</th><th>Onde buscar</th></tr></thead>
              <tbody>
                {levantamentos.map((l) => (
                  <tr key={l[0]}>
                    <td><b>{l[0]}</b></td><td>{l[1]}</td><td>{l[2]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div></div>

          <div className="dest">
            <h3>A regra que seguimos</h3>
            <p>
              Todo número traz fonte e ano. Onde a fonte não pôde ser aberta, o
              número não foi publicado — a falta foi registrada. Onde a conta é
              nossa, ela aparece por extenso, para qualquer pessoa refazer e
              discordar.
            </p>
            <p>
              Este é um <b>estudo preliminar</b>. Não substitui estudo de
              viabilidade técnica, econômica e ambiental, e não compromete recurso
              público.
            </p>
          </div>

          <div className="cta">
            <Link href="/imprensa" className="btn roxo">Ver a lista completa de fontes →</Link>
            <Link href="/evidencia" className="btn linha">Os casos que estudamos</Link>
          </div>
        </div>
      </section>
    </>
  );
}
