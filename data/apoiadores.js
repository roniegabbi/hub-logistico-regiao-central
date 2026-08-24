// Instituições que já formalizaram apoio ao projeto.
//
// REGRA: só entra aqui quem assinou carta de apoio ou termo de adesão.
// Logo institucional em site público lê-se como endosso formal — listar antes
// da confirmação expõe a Secretaria e a própria instituição.
//
// Para adicionar uma instituição:
//   1. coloque o arquivo do logo em  /public/apoiadores/<slug>.svg  (ou .png)
//   2. acrescente uma entrada abaixo, com a data da carta de apoio
//
// Exemplo de entrada:
// {
//   slug: "adesm",
//   nome: "ADESM — Agência de Desenvolvimento de Santa Maria",
//   papel: "Articulação regional",
//   logo: "/apoiadores/adesm.svg",
//   desde: "2026-09-01",
//   site: "https://www.adesm.org.br",
// },

export const apoiadores = [];

// Instituições que participaram da construção técnica do diagnóstico.
// Não implica endosso ao projeto final — é crédito de autoria.
export const participantesTecnicos = [
  {
    nome: "ADESM — Agência de Desenvolvimento de Santa Maria",
    contribuicao: "Projeto Titan: concepção e articulação regional",
    site: "https://www.adesm.org.br",
  },
  {
    nome: "LAMOT / UFSM — Laboratório de Mobilidade e Logística",
    contribuicao: "Estudo de fluxos, capacidade modal e variantes ferroviárias",
    site: "https://www.ufsm.br",
  },
];
