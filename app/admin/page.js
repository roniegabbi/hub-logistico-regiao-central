export const metadata = { title: "Área administrativa" };

export default function Admin() {
  return (
    <>
      <section className="capa">
        <div className="wrap">
          <div className="eyebrow">Acesso restrito</div>
          <h1>Área administrativa</h1>
          <p>
            Painel de conteúdo do projeto e acompanhamento do Comitê Gestor.
          </p>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="empty">
            <div className="ic">🔐</div>
            <h3>Painel em construção</h3>
            <p>
              O banco de dados já está criado, com as tabelas dos cinco portões,
              das nove entregas dos 100 dias, dos membros do Comitê e da trilha de
              auditoria. Falta a camada de autenticação e as telas de edição.
            </p>
            <p>
              Quando estiver no ar, esta área permitirá editar textos e números do
              site, marcar entregas concluídas, mudar o status dos portões e
              publicar os logos das instituições apoiadoras.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
