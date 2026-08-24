import Link from "next/link";
import HubDiagrama from "@/components/HubDiagrama";
import { modais, ordem } from "@/data/modais";

export const metadata = {
  title: "Os quatro modais",
  description:
    "Rodovia, trem, avião e navio: como cada meio de transporte chega a Santa Maria, quem decide sobre ele e o que o projeto precisa de cada um.",
};

export default function Modais() {
  return (
    <>
      <section className="capa">
        <div className="wrap">
          <div className="eyebrow">Meios de transporte</div>
          <h1>Os quatro caminhos da carga</h1>
          <p>
            Rodovia, trem, avião e navio. Um hub não é nenhum deles — é o lugar
            onde a carga troca de um para o outro. Cada um chega a Santa Maria
            numa situação diferente, e com gente diferente decidindo.
          </p>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="kick">Como se conectam</div>
          <h2>Santa Maria no centro dos quatro</h2>
          <p className="sub">
            Clique em cada um para ver como está hoje, quem manda nele e o que o
            projeto precisa dali.
          </p>
          <HubDiagrama />
        </div>
      </section>

      <section className="sec alt">
        <div className="wrap">
          <div className="kick">Lado a lado</div>
          <h2>O que cada um entrega, e o que está travado</h2>
          <div className="board">
            <div className="scroll">
              <table>
                <thead>
                  <tr><th>Modal</th><th>Estado</th><th>O que entrega</th><th>Quem decide</th></tr>
                </thead>
                <tbody>
                  <tr>
                    <td><b>🚛 Rodoviário</b></td>
                    <td><span className="sig g">Operacional</span></td>
                    <td>Chega a qualquer lugar, porta a porta. Sozinho já sustenta as duas primeiras etapas.</td>
                    <td>DNIT · DAER · concessionárias</td>
                  </tr>
                  <tr>
                    <td><b>🚂 Ferroviário</b></td>
                    <td><span className="sig r">Crítico</span></td>
                    <td>Muito volume por viagem e custo baixo na distância longa. Mudaria o tamanho do projeto.</td>
                    <td>ANTT · Ministério dos Transportes</td>
                  </tr>
                  <tr>
                    <td><b>✈️ Aeroviário</b></td>
                    <td><span className="sig a">Em projeto</span></td>
                    <td>Carga com pressa e de valor alto. Depende do aeroporto novo.</td>
                    <td>COMAER · SAC · Município</td>
                  </tr>
                  <tr>
                    <td><b>🚢 Aquaviário</b></td>
                    <td><span className="sig b">Indireto</span></td>
                    <td>A saída para o exterior, pelo Porto de Rio Grande — já com a papelada pronta.</td>
                    <td>Portos RS · Receita Federal</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="warn good">
            <h3>A regra que protege o projeto</h3>
            <p>
              <strong>Nenhuma etapa depende de algo que o município não
              controla.</strong> As duas primeiras funcionam só com caminhão. Trem
              e avião entram depois, como ganho extra, se e quando as decisões
              federais saírem — e nunca como condição para começar.
            </p>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="kick">Em detalhe</div>
          <h2>Uma página para cada um</h2>
          <div className="grid">
            {ordem.map((k) => {
              const m = modais[k];
              return (
                <Link key={k} href={"/modais/" + k} className="card nc">
                  <div className="ic">{m.icon}</div>
                  <h3>{m.nome}</h3>
                  <p>{m.titulo}</p>
                  <span className="go">Ver em detalhe →</span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
