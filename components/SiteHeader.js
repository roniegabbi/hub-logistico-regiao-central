"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { nav } from "@/data/conteudo";

export default function SiteHeader() {
  const path = usePathname() || "/";
  const ativo = (href) =>
    href === "/" ? path === "/" : path === href || path.startsWith(href + "/");

  return (
    <>
      <div className="topbar">
        <div className="wrap">
          <span className="gov">Governo de Santa Maria · Painel do Projeto</span>
          <nav>
            <a href="https://www.santamaria.rs.gov.br" rel="noopener">Portal da Transparência</a>
            <a href="https://www.santamaria.rs.gov.br" rel="noopener">Acesso à Informação</a>
            <a href="https://www.santamaria.rs.gov.br" rel="noopener">Ouvidoria 156</a>
            <a href="https://www.adesm.org.br" rel="noopener">ADESM</a>
          </nav>
        </div>
      </div>

      <header className="head">
        <div className="wrap">
          <Link href="/" className="brand">
            <span className="logo" aria-hidden="true">HL</span>
            <span>
              <b>Hub Logístico da Região Central</b>
              <em>SMDEI · Secretaria de Desenvolvimento Econômico e Inovação</em>
            </span>
          </Link>
          <Link href="/admin" className="admin">Área administrativa</Link>
        </div>
      </header>

      <nav className="mainnav" aria-label="Seções do site">
        <div className="wrap">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} aria-current={ativo(n.href) ? "page" : undefined}>
              {n.label}
            </Link>
          ))}
        </div>
      </nav>

      <div className="aviso">
        <div className="wrap">
          <span aria-hidden="true">⚠</span>
          <span>
            <b>Proposta de trabalho em elaboração.</b> Estudo em andamento — não é
            publicação oficial nem decisão tomada pelo poder público.
          </span>
        </div>
      </div>
    </>
  );
}
