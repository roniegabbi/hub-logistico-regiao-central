import Link from "next/link";
import { contato } from "@/data/conteudo";

export default function SiteFooter() {
  return (
    <footer className="foot">
      <div className="wrap">
        <div className="fgrid">
          <div>
            <h4>O estudo</h4>
            <Link href="/">Início</Link>
            <Link href="/passa">O que passa por aqui</Link>
            <Link href="/falta">O que falta na região</Link>
            <Link href="/tamanho">O tamanho certo</Link>
            <Link href="/prazo">O prazo de setembro</Link>
            <Link href="/numeros">De onde vêm os números</Link>
          </div>
          <div>
            <h4>Participe</h4>
            <Link href="/cidade">O que muda para a cidade</Link>
            <Link href="/operar">Para quem quer operar</Link>
            <Link href="/apoio">Apoio institucional</Link>
            <Link href="/apoio#manifesto">Manifesto</Link>
          </div>
          <div>
            <h4>Aprofundar</h4>
            <Link href="/projeto">O projeto e o mapa</Link>
            <Link href="/modais">Os quatro modais</Link>
            <Link href="/fases">Fases e portões</Link>
            <Link href="/evidencia">Casos estudados</Link>
            <Link href="/imprensa">Sala de imprensa</Link>
          </div>
          <div>
            <h4>Fale com a Secretaria</h4>
            <a href={`mailto:${contato.email}`}>{contato.email}</a>
            <a href="tel:+555531741563">{contato.telefone}</a>
            <span className="fend">
              Rua Venâncio Aires, 2277 — 5º andar<br />
              Santa Maria/RS
            </span>
          </div>
          <div>
            <h4>Base técnica</h4>
            <a href="https://www.adesm.org.br" rel="noopener">ADESM</a>
            <a href="https://www.ufsm.br" rel="noopener">UFSM · LAMOT</a>
            <a href="https://www.ibge.gov.br/cidades-e-estados/rs/santa-maria.html" rel="noopener">IBGE — Santa Maria</a>
          </div>
        </div>
        <div className="fbase">
          <b>Hub Logístico da Região Central — proposta de trabalho, 2026.</b>
          <br />
          Incorpora o Projeto Titan (ADESM · UFSM · LAMOT). Valores de investimento
          são ordens de grandeza para decisão preliminar e não substituem EVTEA.
          <br />
          Este site não é publicação oficial da Prefeitura Municipal de Santa Maria
          e não representa decisão administrativa.
        </div>
      </div>
    </footer>
  );
}
