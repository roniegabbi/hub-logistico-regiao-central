import MapaSVG from "@/components/MapaSVG";

export const metadata = {
  title: "O projeto e o mapa",
  description:
    "Onde Santa Maria está nos corredores de carga do Rio Grande do Sul, e as três etapas que se propõe construir — em sequência, nunca de uma vez.",
};

export default function Projeto() {
  return (
    <>
      <section className="capa">
        <div className="wrap">
          <div className="eyebrow">A posição e o plano</div>
          <h1>Onde a cidade está, e o que se propõe construir</h1>
          <p>
            A vantagem de Santa Maria é o lugar onde ela fica. A carga da região
            já existe e já passa — só não para aqui.
          </p>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="kick">O mapa</div>
          <h2>A cidade no meio dos caminhos</h2>
          <p className="sub">
            Distâncias reais por estrada: 291 km de Porto Alegre, 352 do Porto de
            Rio Grande, 243 de Sant&apos;Ana do Livramento e 365 de Uruguaiana.
            Nenhuma outra cidade do Estado está a essa distância de todos eles.
          </p>
          <MapaSVG />
        </div>
      </section>

      <section className="sec alt">
        <div className="wrap">
          <div className="kick">As três etapas</div>
          <h2>O que construir, e em que ordem</h2>
          <p className="sub">
            Três etapas em sequência, cada uma capaz de se pagar sozinha. Nenhuma
            começa antes de a anterior estar 70% cheia. No fim de oito anos, se
            tudo der certo: 60 a 80 hectares.
          </p>

          <div className="grid">
            <div className="card">
              <span className="tag">Etapa 1 · 8 a 12 hectares</span>
              <h3>O pátio de grãos com alfândega</h3>
              <p>Uma autorização da Receita Federal para despachar exportação, pátio de caminhões, balança, armazém de grãos e área para juntar carga. É a menor coisa que já dá receita e já prova que existe volume — R$ 60 a 100 milhões, e sem precisar de licitação de concessão.</p>
            </div>
            <div className="card">
              <span className="tag">Etapa 2 · 20 a 30 hectares</span>
              <h3>Os galpões de distribuição</h3>
              <p>Galpões modernos para transportadoras e lojas da internet atenderem a metade oeste do Estado e a fronteira. O primeiro galpão, de 30 mil m², custa entre R$ 65 e 85 milhões.</p>
            </div>
            <div className="card">
              <span className="tag">Etapa 3 · 25 a 40 hectares</span>
              <h3>O pátio do trem</h3>
              <p>Um desvio de trilho até o terreno, o pátio onde a carga passa do caminhão para o trem, e a área alfandegada completa. Só faz sentido com contrato assinado com quem opera a ferrovia — por isso é a última etapa, e não a primeira.</p>
            </div>
          </div>

          <div className="warn good">
            <h3>A regra de ouro</h3>
            <p>
              <strong>Nenhuma máquina entra no terreno antes de haver carta
              assinada por uma empresa.</strong> Foi em terraplenagem que Zaragoza
              perdeu €30 milhões em erro de medição — e ela sozinha custa de 15% a
              25% do valor de um galpão. É o gasto que não volta atrás e o mais
              fácil de fazer cedo demais.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
