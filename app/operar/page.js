import Link from "next/link";
import { prontos, responsabilidades, contato } from "@/data/conteudo";

export const metadata = {
  title: "Para quem quer operar",
  description:
    "Quanto de carga existe, o que já está construído, o que o município assume, os riscos declarados e o contato direto da Secretaria.",
};

export default function Operar() {
  return (
    <>
      <section className="capa">
        <div className="wrap">
          <div className="eyebrow">Para empresas e investidores</div>
          <h1>Para quem quer operar aqui</h1>
          <p>
            Quanto de carga existe, o que já está construído, o que o município
            assume, qual o risco declarado e com quem falar.
          </p>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="kick">O que você não vai precisar construir</div>
          <h2>O que já está pronto</h2>

          <div className="nums">
            {prontos.map((p) => (
              <div className="num" key={p.u}>
                <div className="n">{p.n}<span className="u">{p.u}</span></div>
                <p>{p.p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec alt">
        <div className="wrap">
          <div className="kick">A divisão de responsabilidade</div>
          <h2>Quem faz o quê</h2>

          <div className="board"><div className="scroll">
            <table>
              <thead><tr><th>Item</th><th>De quem é</th><th>Situação</th></tr></thead>
              <tbody>
                {responsabilidades.map((r) => (
                  <tr key={r[0]}>
                    <td><b>{r[0]}</b></td><td>{r[1]}</td><td>{r[2]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div></div>

          <div className="dest">
            <h3>O que se espera de um parceiro</h3>
            <p>
              Nesta etapa, nada além de uma conversa e, se fizer sentido, uma{" "}
              <b>carta de intenção não vinculante</b> dizendo que volume a empresa
              moveria daqui e a que preço. Não compromete nada, e é o que destrava
              o portão da primeira fase.
            </p>
            <p>
              O projeto precisa de cinco cartas somando 300 mil toneladas por ano
              para seguir adiante. É o critério numérico da Fase 1 — abaixo disso,
              o projeto volta para articulação e não gasta em engenharia.
            </p>
          </div>

          <div className="dest at">
            <h3>Os riscos, declarados</h3>
            <p>
              <b>A ferrovia não é premissa.</b> Ela roda a 12 km/h e depende de
              decisão federal fora do controle do município. As duas primeiras
              etapas funcionam só com rodovia.
            </p>
            <p>
              <b>Não existe preço de referência de galpão no interior gaúcho</b>,
              porque não existe estoque comparável. A média nacional de R$ 29,79
              por m² ao mês deve ser lida como teto, não como expectativa.
            </p>
            <p>
              <b>A distância até o porto é de 352 km</b> — abaixo do patamar em
              que a literatura aponta vantagem clara do trem sobre o caminhão. A
              tese se apoia em volume concentrado e em posição, não em distância.
            </p>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="kick">Próximo passo</div>
          <h2>Com quem falar</h2>
          <p className="sub">
            Sem formulário e sem intermediário. A Secretaria atende diretamente
            empresas interessadas em conhecer o projeto.
          </p>

          <div className="contato">
            <h3>{contato.orgao}</h3>
            <div className="cg">
              <div>
                <div className="cl">E-mail</div>
                <div className="cv"><a href={`mailto:${contato.email}`}>{contato.email}</a></div>
              </div>
              <div>
                <div className="cl">Telefone</div>
                <div className="cv">{contato.telefone}</div>
              </div>
              <div>
                <div className="cl">Endereço</div>
                <div className="cv">
                  {contato.endereco.map((l, i) => <span key={i}>{l}<br /></span>)}
                </div>
              </div>
              <div>
                <div className="cl">Sala do Empreendedor</div>
                <div className="cv">
                  {contato.sala.map((l, i) => <span key={i}>{l}<br /></span>)}
                </div>
              </div>
            </div>
            <div className="obs">{contato.obs}</div>
          </div>

          <div className="cta">
            <Link href="/numeros" className="btn roxo">De onde vêm os números →</Link>
            <Link href="/fases" className="btn linha">O cronograma completo</Link>
          </div>
        </div>
      </section>
    </>
  );
}
