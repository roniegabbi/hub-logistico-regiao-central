import { apoiadores, participantesTecnicos } from "@/data/apoiadores";

export const metadata = {
  title: "Apoiar o projeto",
  description:
    "O manifesto, quem já assinou e como uma instituição soma apoio ao hub logístico da Região Central.",
};

export default function Apoio() {
  const tem = apoiadores.length > 0;

  return (
    <>
      <section className="capa">
        <div className="wrap">
          <div className="eyebrow">Some com a gente</div>
          <h1>Quem caminha junto</h1>
          <p>
            Um projeto de oito anos atravessa duas eleições. Não se sustenta numa
            gestão — se sustenta num grupo grande o bastante para não caber numa
            só. Esta página registra quem já assinou.
          </p>
        </div>
      </section>

      <section className="sec" id="manifesto">
        <div className="wrap">
          <div className="kick">Manifesto</div>
          <h2>O que se assina ao apoiar</h2>

          <div className="manifesto">
            <h3>Manifesto de apoio</h3>
            <p>
              Nós, entidades, agentes públicos e cidadãos da Região Central do Rio
              Grande do Sul, apoiamos a implantação de um hub logístico em Santa
              Maria: uma vocação que a geografia já entregou — o cruzamento de três
              rodovias federais, a única ferrovia em operação do Estado e terreno
              acima da cota de inundação —, uma resposta de resiliência comprovada
              nas enchentes de 2024, e um caminho para reter na região parte do
              valor de uma carga que hoje apenas a atravessa.
            </p>
            <p style={{ marginTop: 18 }}>
              Apoiamos, igualmente, o método: implantação modular, começando por
              8 a 12 hectares, com portões de decisão de critério numérico em cada
              fase — de modo que interromper o projeto, se a demanda não se
              confirmar, seja um resultado previsto e não um fracasso.
            </p>
          </div>

          <div className="sigcount">
            <div className="sc"><div className="n">0</div><div className="l">Apoios no total</div></div>
            <div className="sc"><div className="n">0</div><div className="l">Entidades</div></div>
            <div className="sc"><div className="n">0</div><div className="l">Agentes públicos</div></div>
            <div className="sc"><div className="n">0</div><div className="l">Sociedade civil</div></div>
          </div>

          <div className="warn">
            <h3>Por que ainda está tudo em zero</h3>
            <p>
              Porque ainda não há nenhuma assinatura — e inventar número seria
              enganar quem lê. O registro abre junto com a instalação do{" "}
              <strong>Comitê Gestor</strong>, prevista para os primeiros 15 dias
              do cronograma.
            </p>
            <p>
              Instituições que queiram integrar a coalizão desde já podem procurar
              a Secretaria de Desenvolvimento e Inovação.
            </p>
          </div>
        </div>
      </section>

      <section className="sec alt">
        <div className="wrap">
          <div className="kick">Quem já assinou</div>
          <h2>As instituições apoiadoras</h2>
          <p className="sub">
            Só entra aqui quem assinou carta de apoio. Logo de instituição em site
            público é lido como endosso formal — colocar antes da assinatura
            prejudicaria tanto a Secretaria quanto a própria instituição.
          </p>

          {tem ? (
            <div className="logos">
              {apoiadores.map((a) => (
                <div className="logo-c" key={a.slug}>
                  {a.logo ? <img src={a.logo} alt={"Logo — " + a.nome} /> : null}
                  <span className="nm">{a.nome}</span>
                  {a.papel ? <span className="rl">{a.papel}</span> : null}
                </div>
              ))}
            </div>
          ) : (
            <div className="empty">
              <div className="ic">🤝</div>
              <h3>Nenhuma assinatura registrada ainda</h3>
              <p>
                A rodada de adesão começa com o Comitê Gestor. Assim que uma carta
                de apoio for assinada, a instituição aparece aqui com seu logo
                oficial e a data da assinatura.
              </p>
            </div>
          )}

          <div className="warn good" style={{ marginTop: 34 }}>
            <h3>Como entrar nesta página</h3>
            <p>
              Assinar a carta de apoio, enviar o arquivo oficial do logo, e a
              instituição é publicada com a data da assinatura.{" "}
              <strong>Nenhum logo é reproduzido sem o arquivo vir da própria
              instituição.</strong>
            </p>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="kick">Quem fez o estudo</div>
          <h2>Quem construiu o diagnóstico</h2>
          <p className="sub">
            As instituições abaixo participaram da construção técnica do
            diagnóstico. É crédito de autoria — não significa que apoiem o projeto
            na forma em que ele está aqui.
          </p>
          <div className="grid">
            {participantesTecnicos.map((p) => (
              <div className="card" key={p.nome}>
                <span className="tag">Participação técnica</span>
                <h3>{p.nome}</h3>
                <p>{p.contribuicao}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
