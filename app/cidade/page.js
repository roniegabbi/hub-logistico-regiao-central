import Link from "next/link";
import { ganhosCidade } from "@/data/conteudo";

export const metadata = {
  title: "O que muda para a cidade",
  description:
    "O que Santa Maria ganha com o hub logístico, o que vai custar ao município e o que ainda não dá para prometer.",
};

export default function Cidade() {
  return (
    <>
      <section className="capa">
        <div className="wrap">
          <div className="eyebrow">Para quem mora aqui</div>
          <h1>O que muda para Santa Maria</h1>
          <p>
            Sem tabela e sem termo técnico. O que a cidade ganha, o que vai
            custar, e o que ainda não dá para prometer.
          </p>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="kick">O problema de fundo</div>
          <h2>A cidade vive de serviço e quase não produz</h2>
          <p className="sub">
            Santa Maria tem <b>83% da sua economia em serviços e apenas 12% em
            indústria</b>. Isso significa uma cidade que depende de universidade,
            comércio e repartição pública — e que sente muito qualquer aperto
            nesses três. O hub existe para criar a atividade que hoje falta.
          </p>

          <div className="grid">
            {ganhosCidade.map((g) => (
              <div className="card" key={g.h}>
                <h3>{g.h}</h3>
                <p>{g.p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec alt">
        <div className="wrap">
          <div className="kick">Falando claro</div>
          <h2>O que ainda não dá para prometer</h2>
          <p className="sub">
            Projetos assim costumam anunciar número de empregos antes de ter
            estudo. É a principal fonte de frustração depois. Aqui a regra é
            outra.
          </p>

          <div className="dest at">
            <h3>Não divulgamos estimativa de emprego nesta etapa</h3>
            <p>
              E isso é de propósito. O número honesto só existe depois do estudo
              de demanda completo, na terceira fase do cronograma.{" "}
              <b>Prometer agora seria chutar</b> — e a conta chega depois.
            </p>
            <p>
              O que dá para dizer com segurança: a atividade não existe hoje na
              cidade, existe carga suficiente para justificá-la, e cada etapa só
              avança se a anterior encher.
            </p>
          </div>

          <div className="dest">
            <h3>E o dinheiro público?</h3>
            <p>
              Nas duas primeiras fases, o município gasta entre{" "}
              <b>R$ 400 e 600 mil</b> em custeio e entre <b>R$ 1,5 e 4 milhões</b>{" "}
              para garantir a área. Da terceira fase em diante, a modelagem é paga
              por fundo de estruturação ou ressarcida por quem vencer a licitação
              — e a obra é investimento privado.
            </p>
            <p>
              Nenhum recurso foi comprometido até agora. Nenhuma área foi
              escolhida. Nenhuma decisão administrativa foi tomada.
            </p>
          </div>

          <h3 className="sh">Como apoiar</h3>
          <p className="sub">
            Um projeto de oito anos atravessa duas eleições. Não se sustenta em
            gestão — se sustenta em coalizão. O registro de apoio abre junto com a
            instalação do Comitê Gestor, nos primeiros quinze dias do cronograma.
            Instituições que queiram integrar desde já podem procurar a
            Secretaria.
          </p>

          <div className="cta">
            <Link href="/apoio" className="btn roxo">Ver o manifesto e apoiar →</Link>
            <Link href="/passa" className="btn linha">O que passa por aqui</Link>
          </div>
        </div>
      </section>
    </>
  );
}
