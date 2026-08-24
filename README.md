# Hub Logístico da Região Central — site do projeto

Site público do projeto de hub logístico da Região Central do Rio Grande do Sul.
Secretaria de Desenvolvimento Econômico e Inovação — Santa Maria/RS.

Next.js 15 (App Router, JavaScript). Sem banco de dados: todo o conteúdo vive em
`data/`, em arquivos simples de editar.

## Publicar na Vercel

O jeito que resolve de vez, e é o mesmo já usado no `portal-percepcao-santa-maria`:

1. Crie um repositório novo no GitHub — sugestão: `hub-logistico-regiao-central`
2. Suba estes arquivos:

   ```bash
   git init
   git add .
   git commit -m "Site do Hub Logístico da Região Central"
   git branch -M main
   git remote add origin https://github.com/roniegabbi/hub-logistico-regiao-central.git
   git push -u origin main
   ```

3. Na Vercel: **Add New → Project → Import Git Repository**.
   A Vercel detecta o Next.js sozinha — não mude nada na configuração de build.

Depois disso, todo `git push` publica automaticamente, sempre no mesmo endereço.

> **Antes de importar**, apague do painel da Vercel os projetos vazios criados em
> tentativas anteriores: `teste-permissao-claude`, `hub-logistico-regiao-central`,
> `hublogistico-central-rs` e `hub-central-sm`. O `hublogistico-sm-rs`, que está
> no ar com a versão antiga, pode ficar até o novo subir.

## Rodar na sua máquina

```bash
npm install
npm run dev
```

Abre em http://localhost:3000

## As páginas

O site fala com dois públicos — sociedade e investidor — usando as mesmas
páginas, com portas de entrada diferentes na home.

| Endereço | Título | Para quem |
|---|---|---|
| `/` | Início — 4,4 milhões de toneladas | os dois |
| `/passa` | O que passa por aqui | os dois |
| `/falta` | O que falta na região | os dois |
| `/tamanho` | O tamanho certo | investidor |
| `/prazo` | O prazo de setembro | gestor público |
| `/cidade` | O que muda para a cidade | **sociedade** |
| `/operar` | Para quem quer operar | **investidor** |
| `/numeros` | De onde vêm os números | investidor e imprensa |

Páginas de aprofundamento, ligadas pelo rodapé: `/projeto`, `/modais`,
`/modais/[slug]`, `/fases`, `/evidencia`, `/apoio`, `/imprensa`, `/admin`.

## Onde fica cada coisa

| Pasta | O que tem |
|---|---|
| `app/` | as páginas. Cada pasta é um endereço |
| `components/Desenhos.js` | **os nove desenhos do site**, em SVG |
| `components/` | cabeçalho, rodapé, mapa da região e diagrama dos modais |
| `data/conteudo.js` | **o conteúdo das oito páginas principais** |
| `data/` | conteúdo das páginas de aprofundamento |
| `app/globals.css` | o sistema visual inteiro |

### Os nove desenhos

Em `components/Desenhos.js`, todos em SVG puro — sem biblioteca, sem imagem
externa, legíveis impressos em preto e branco:

| Componente | O que mostra |
|---|---|
| `DesFluxo` | a carga passa reto hoje × para aqui com o hub |
| `DesCarretas` | 402 carretas por dia, em pictograma |
| `DesTrens` | 12 trens possíveis × 6 que a ferrovia roda |
| `DesSafra` | tudo chega entre dezembro e março |
| `DesTemFalta` | cinco vantagens prontas × três construções faltando |
| `DesDistancia` | os 291 km até o estoque mais próximo |
| `DesCampos` | o tamanho em campos de futebol |
| `DesEtapas` | as três etapas e o portão de 70% |
| `DesPrazo` | a linha do tempo até 2057 |

### Regra de escrita

Se um vereador ou um produtor rural não entende o nome em dois segundos, o nome
está errado. Sem metáfora, sem termo técnico. Todo número traz fonte e ano; onde
a conta é nossa, ela aparece por extenso.

## Antes de publicar: um endereço a trocar

Em `app/layout.js`, a constante `SITE` está com um endereço provisório:

```js
const SITE = "https://hub-logistico-regiao-central.vercel.app";
```

Troque pelo endereço definitivo assim que a Vercel gerar o seu. É ele que faz o
**cartão de compartilhamento** aparecer certo quando o link é colado no WhatsApp,
no Facebook ou no LinkedIn. O cartão em si é `app/opengraph-image.png` — para
refazê-lo, abra `ferramentas/cartao-compartilhamento.html` num navegador com a
fonte Montserrat instalada e capture 1200×630.

## Medição de visitas

O site usa **Vercel Web Analytics** (`@vercel/analytics`), que não usa cookie e
não coleta dado pessoal — mais simples de justificar sob a LGPD que um pixel de
rede social. Depois de publicar, ligue em **Project → Analytics** no painel da
Vercel; sem isso ele não registra nada.

Para remover: apague as duas linhas do `Analytics` em `app/layout.js` e a
dependência no `package.json`.

## Pendências conhecidas

- `/admin` é um esboço sem autenticação. O banco Neon já existe, com as tabelas
  `portoes`, `tarefas`, `membros` e `registros` — falta o login e as telas.
- O cabeçalho usa um marcador `HL` no lugar do brasão. Substituir pelo arquivo oficial.
- `data/apoiadores.js` está vazio por regra: só entra instituição que assinou.
- `data/swot.js` é **uso interno** e não é importado por nenhuma página pública.
- **Faltam fotos.** O site é ilustrado só por desenhos. Fotos reais que caberiam:
  a travessia urbana entregue, a BR-158, o trem passando na cidade, a lavoura da
  região. Não use banco de imagem genérico.
- **Falta o nome de quem responde** na página `/operar` — hoje há só o e-mail
  geral da Secretaria.
