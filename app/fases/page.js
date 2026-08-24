import { fases } from "@/data/fases";

export const metadata = {
  title: "As cinco fases",
  description:
    "Cinco fases, cada uma com uma régua numérica no fim. Não bateu a régua, o projeto para ali — e parar cedo é barato.",
};

const status = {
  1: ["EM ANDAMENTO", "and"],
  2: ["A INICIAR", "ini"],
  3: ["A INICIAR", "ini"],
  4: ["A INICIAR", "ini"],
  5: ["A INICIAR", "ini"],
};

export default function Fases() {
  return (
    <>
      <section className="capa">
        <div className="wrap">
          <div className="eyebrow">O caminho, passo a passo</div>
          <h1>Cinco fases, cinco réguas</h1>
          <p>
            Cada fase termina com um número a bater. Não bateu, o projeto para
            ali. E parar cedo, quando ainda custa pouco, é um resultado tão
            legítimo quanto seguir.
          </p>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="tl">
            {fases.map((f) => {
              const [txt, cls] = status[f.n];
              return (
                <article className="step" key={f.n}>
                  <div className="n">{f.n}</div>
                  <div className="b">
                    <h3>
                      {f.titulo}
                      <span className={"badge " + cls}>{txt}</span>
                    </h3>
                    <div className="meta">{f.quando}</div>
                    <p>{f.resumo}</p>
                    <ul>
                      {f.passos.map((p, i) => (
                        <li key={i}>
                          <i>{f.n}.{i + 1}</i>
                          <span dangerouslySetInnerHTML={{ __html: p }} />
                        </li>
                      ))}
                    </ul>
                    <div className="gate">
                      <span className="lbl">{f.portaoLbl}</span>
                      <span dangerouslySetInnerHTML={{ __html: f.portao }} />
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="sec alt">
        <div className="wrap">
          <div className="kick">Para começar já</div>
          <h2>Os primeiros 100 dias</h2>
          <p className="sub">
            Tudo o que está abaixo cabe no orçamento que a Secretaria já tem, e
            nada depende de decisão de fora.
          </p>

          <div className="board">
            <div className="scroll">
              <table>
                <thead>
                  <tr><th>Entrega</th><th>Responsável</th><th>Prazo</th></tr>
                </thead>
                <tbody>
                  <tr><td><b>Decreto de criação do Comitê Gestor</b>, com composição, competências e reunião quinzenal.</td><td>SMDEI · Gabinete</td><td>dias 1–15</td></tr>
                  <tr><td><b>Minuta do projeto de lei do Programa Municipal de PPP</b> e do decreto de chamamento público.</td><td>Procuradoria</td><td>dias 1–45</td></tr>
                  <tr><td><b>Convênio formal com a UFSM/LAMOT</b> para conclusão da Fase 2 do Projeto Titan.</td><td>SMDEI · UFSM</td><td>dias 15–30</td></tr>
                  <tr><td><b>Rodada de 20 entrevistas estruturadas</b> com operadores, cooperativas, frigoríficos e marketplaces.</td><td>SMDEI · ADESM</td><td>dias 15–75</td></tr>
                  <tr><td><b>Levantamento cartográfico de 6 sítios candidatos</b>, com cota de inundação e situação fundiária.</td><td>Urbanismo</td><td>dias 30–90</td></tr>
                  <tr><td><b>Ofício técnico à ANTT e ao Ministério dos Transportes</b> sobre pátio e ramal no edital da Malha Sul.</td><td>Gabinete · SMDEI</td><td>dias 30–60</td></tr>
                  <tr><td><b>Consulta prévia à Receita Federal</b> sobre requisitos de REDEX e à FEPAM sobre enquadramento ambiental.</td><td>SMDEI</td><td>dias 45–90</td></tr>
                  <tr><td><b>Submissão ao BNDES FEP e ao FEP CAIXA</b> para custeio da modelagem.</td><td>SMDEI · Fazenda</td><td>dias 60–100</td></tr>
                  <tr><td><b>Audiência pública de lançamento</b> na Câmara de Vereadores.</td><td>Secretário</td><td>dia 100</td></tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="warn">
            <h3>O prazo que não espera</h3>
            <p>
              O calendário de Brasília não espera o de Santa Maria. A audiência
              pública da nova concessão da ferrovia recebe contribuições até{" "}
              <strong>30 de setembro de 2026</strong> — e o pedido de pátio e
              ramal, com projeto anexo, precisa entrar antes disso.{" "}
              <strong>É o item que deve ser puxado à frente de todos os outros.</strong>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
