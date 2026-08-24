import { fontes } from "@/data/fontes";

export const metadata = {
  title: "Para jornalistas",
  description:
    "Os números que sustentam a proposta, as perguntas que sempre aparecem e a lista completa de fontes de tudo que está publicado.",
};

const faq = [
  ["O hub já está aprovado?", "Não. É uma proposta em elaboração. Nenhuma área foi escolhida, nenhum dinheiro foi comprometido e nenhuma decisão foi tomada. O primeiro passo formal seria criar o Comitê Gestor por decreto."],
  ["Quanto custa ao município?", "Nas duas primeiras fases, R$ 400 a 600 mil de custeio e R$ 1,5 a 4 milhões para garantir a área. Da terceira em diante, os estudos são pagos por fundo de apoio a projetos ou reembolsados por quem vencer a licitação — e a obra é dinheiro privado."],
  ["Onde ficaria?", "Ainda não há terreno definido. A escolha é o trabalho da Fase 2: quatro a seis áreas candidatas serão comparadas por acesso à rodovia, distância do trilho, altura em relação à cota de inundação, energia e água, e preço da terra."],
  ["Quantos empregos gera?", "O projeto não divulga estimativa de emprego nesta etapa, e isso é de propósito. Número chutado antes do estudo é a principal fonte de frustração em projetos assim. O número honesto vem na Fase 3."],
  ["E se não der certo?", "Cada fase termina com uma régua numérica. Não bateu a régua, o projeto para ali. O desenho existe exatamente para que o município descubra cedo — e barato — se a demanda não se confirmar."],
  ["Qual a relação com o Projeto Titan?", "O Titan é o estudo feito pela ADESM com a UFSM, já com a primeira fase concluída. Esta proposta parte dele e organiza o caminho em fases, com os instrumentos jurídicos de cada uma."],
];

export default function Imprensa() {
  return (
    <>
      <section className="capa">
        <div className="wrap">
          <div className="eyebrow">Sala de imprensa</div>
          <h1>Para jornalistas</h1>
          <p>
            Os números que sustentam a proposta, as perguntas que sempre aparecem
            e a lista completa das fontes de tudo que está publicado aqui.
          </p>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="kick">Resumo</div>
          <h2>Em três frases</h2>
          <div className="grid">
            <div className="card">
              <span className="tag">1 · A posição</span>
              <p>Santa Maria reúne condições raras no Estado: três rodovias federais se cruzando, a única ferrovia em operação e terreno alto, fora do alcance das cheias. Mas não tem nenhuma área alfandegada nem plataforma logística.</p>
            </div>
            <div className="card">
              <span className="tag">2 · O escopo</span>
              <p>A proposta é construir em três etapas, começando com 8 a 12 hectares e uma autorização simples para despachar exportação — e só crescer quando a etapa anterior encher.</p>
            </div>
            <div className="card">
              <span className="tag">3 · A salvaguarda</span>
              <p>São cinco fases, cada uma com uma régua numérica no fim. Parar, se a conta não fechar, é um resultado previsto no plano — não um fracasso.</p>
            </div>
          </div>

          <div className="stats">
            <div className="stat"><div className="n">271.735</div><div className="l">habitantes · Censo IBGE 2022</div></div>
            <div className="stat"><div className="n"><small>R$ </small>10,9<small> bi</small></div><div className="l">PIB municipal 2023 · 12º do RS</div></div>
            <div className="stat"><div className="n">83<small>%</small></div><div className="l">do valor adicionado em serviços</div></div>
            <div className="stat"><div className="n"><small>US$ </small>29<small> mi</small></div><div className="l">exportado de janeiro a abril de 2026</div></div>
          </div>
        </div>
      </section>

      <section className="sec alt">
        <div className="wrap">
          <div className="kick">Perguntas frequentes</div>
          <h2>O que sempre perguntam</h2>
          <div className="grid">
            {faq.map(([q, a]) => (
              <div className="card" key={q}>
                <h3>{q}</h3>
                <p>{a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="kick">Conferência</div>
          <h2>De onde vem cada número</h2>
          <p className="sub">
            Consultadas em agosto de 2026. Onde duas fontes discordaram, valeu o
            dado do IBGE.
          </p>
          <div className="board">
            <div className="scroll">
              <table>
                <thead><tr><th>Fonte</th></tr></thead>
                <tbody>
                  {fontes.map(([nome, url]) => (
                    <tr key={url}>
                      <td><a href={url} rel="noopener" target="_blank">{nome}</a></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
