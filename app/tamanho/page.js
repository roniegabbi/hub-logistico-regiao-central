import Link from "next/link";
import { DesCampos, DesEtapas } from "@/components/Desenhos";

export const metadata = {
  title: "O tamanho certo",
  description:
    "Dois cálculos independentes chegam à mesma resposta: uma primeira etapa de 8 a 12 hectares, e não os 726 que nunca saíram do papel em Anápolis.",
};

export default function Tamanho() {
  return (
    <>
      <section className="capa">
        <div className="wrap">
          <div className="eyebrow">Dimensionamento</div>
          <h1>O tamanho certo</h1>
          <p>
            A pergunta que separa um projeto que funciona de um que vira prédio
            vazio. Dois cálculos diferentes chegaram à mesma resposta.
          </p>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="kick">Em campos de futebol</div>
          <h2>Começar pequeno é a decisão, não a limitação</h2>
          <DesCampos />

          <h3 className="sh">E cresce só quando enche</h3>
          <DesEtapas />

          <div className="dest">
            <h3>Dois cálculos, a mesma resposta</h3>
            <p>
              O primeiro parte da população: para chegar à média brasileira de
              galpão por habitante, a região precisaria de cerca de{" "}
              <b>108 mil m²</b>. O segundo parte do número de lojas a abastecer,
              usando como régua um centro de distribuição real do Rio Grande do
              Sul: dá entre <b>57 mil e 100 mil m²</b>.
            </p>
            <p>
              Nenhum dos dois compartilha premissa com o outro. Chegarem perto é o
              que dá confiança na faixa.
            </p>
          </div>

          <div className="cta">
            <Link href="/evidencia" className="btn roxo">Ver os casos de Anápolis, Zaragoza e Verona →</Link>
            <Link href="/fases" className="btn linha">As cinco fases em detalhe</Link>
          </div>
        </div>
      </section>
    </>
  );
}
