# FitLab

App de receitas fit e treinos em vídeo. Não precisa instalar nada nem compilar:
abra o `index.html` no navegador e o app roda.

## Arquivos da pasta

| Arquivo      | O que tem dentro                                                        |
|--------------|-------------------------------------------------------------------------|
| `index.html` | A estrutura das telas: login, início, treinos, receitas, equipe, perfil |
| `style.css`  | Todo o visual: cores, fontes, cards, animações de hover                 |
| `script.js`  | Os dados e o funcionamento: vídeos, pagamento, progresso, IMC           |
| `logo.png`   | A logo, usada no login e no início                                      |
| `videos/`    | Coloque aqui os arquivos `.mp4` dos vídeos                              |
| `fotos/`     | Coloque aqui as fotos da equipe                                         |

**Importante:** os quatro arquivos precisam ficar juntos na mesma pasta. Se você
mover só o `index.html`, o app abre sem estilo e sem funcionar.

O cadastro e o login usam a internet: o `index.html` carrega o SDK do Supabase
por um link no fim do arquivo. Sem conexão, o app cai no modo local (veja
"Sem internet", mais abaixo).

## Onde colocar os vídeos

Abra o `script.js`. Logo no começo está o `const DATA`, com todos os treinos e
receitas. Cada item tem o campo `video: ''` — cole o link entre as aspas:

```js
video: 'https://youtu.be/SEU_ID'      // YouTube (funciona com Shorts também)
video: 'https://vimeo.com/123456789'  // Vimeo
video: 'videos/agachamento.mp4'       // arquivo dentro da pasta videos/
```

Enquanto o campo estiver vazio, o app mostra o espaço reservado do vídeo.

## Onde colocar as fotos da equipe

No mesmo `script.js`, mais abaixo, estão as listas `criadores` e `mentoras`.
Preencha o campo `foto: ''`:

```js
foto: 'fotos/ana.jpg'
```

Sem foto, aparece um círculo com as iniciais do nome.

## Vídeos grátis e vídeos pagos

Dois vídeos são gratuitos: eles têm `gratis: true` no `DATA`. Para trocar quais
são liberados, mova esse campo para outro item.

O preço dos demais fica no começo do `script.js`:

```js
const TAXA = { valor: 2, texto: 'R$ 2,00' };
```

Mude os dois valores juntos (o número é usado nas contas, o texto aparece na tela).

## Ligar o pagamento de verdade

Hoje o botão de liberar já abre o vídeo, para você conseguir testar. Quando
contratar Mercado Pago, Stripe ou outro, o ponto de entrada é a função
`pagarItem()` no `script.js`: chame o pagamento ali e só rode as linhas
seguintes quando ele voltar aprovado.

## Contas: cadastro e login no Supabase

A conta da pessoa fica no Supabase; o resto continua no aparelho.

| Onde mora | O que guarda |
|-----------|--------------|
| Supabase  | e-mail, senha e nome de quem se cadastrou |
| Aparelho  | favoritos, treinos concluídos, vídeos liberados |

Projeto: **fitlab** · região São Paulo · `conahswkenkqbowepehe`
Painel: <https://supabase.com/dashboard/project/conahswkenkqbowepehe>

O endereço e a chave ficam no começo do `script.js`, na constante `SUPABASE`.
Essa chave é a **publicável** — ela pode ficar à vista no código, é para isso que
existe. Quem protege os dados é a regra de acesso do banco (RLS), não o segredo
da chave. A chave `service_role` do painel é outra história: essa nunca entra
no site.

### O banco

Uma tabela só, `profiles`, com uma linha por pessoa cadastrada:

| Coluna | Para quê |
|--------|----------|
| `id` | o mesmo id do login (apagou a conta, apaga o perfil junto) |
| `nome` | o nome que aparece no "Bora, Fulano?" e no perfil |
| `email` | cópia do e-mail do cadastro |
| `criado_em`, `atualizado_em` | datas, preenchidas sozinhas |

A linha nasce sozinha: um gatilho no banco cria o perfil no instante do
cadastro. E cada pessoa só enxerga o próprio perfil — está no RLS.

### Confirmação de e-mail

Hoje o projeto **exige confirmar o e-mail** antes do primeiro acesso: quem se
cadastra recebe uma mensagem e só entra depois de clicar no link. O app já
avisa isso na tela.

Para uma apresentação isso atrapalha, porque o e-mail embutido do Supabase
manda **poucas mensagens por hora** — a turma inteira não consegue se cadastrar
na hora. Para desligar:

> Painel → Authentication → Sign In / Providers → Email → desmarque
> **Confirm email** → Save

Com isso o cadastro já entra direto no app, sem e-mail nenhum. Para valer de
verdade depois, o caminho é ligar um serviço de e-mail próprio em
Authentication → Emails → SMTP Settings.

### Sem internet

Se o SDK do Supabase não carregar, o app não trava: ele entra no modo local, do
jeito que funcionava antes. Bom para testar com o `index.html` aberto direto do
computador.

## Onde o progresso fica salvo

Favoritos, treinos concluídos e vídeos liberados são gravados no próprio
aparelho (`localStorage`). Se a pessoa trocar de celular, isso não vai junto.
Para sincronizar também esses dados, o caminho é criar as tabelas
correspondentes no mesmo projeto Supabase e trocar `Store.load` e `Store.save`
por chamadas a elas — o resto do código continua igual.

## Publicar

1. **Netlify ou Vercel** — arraste a pasta inteira na página de deploy e pronto.
2. **GitHub Pages** — suba a pasta num repositório e ligue o Pages nas configurações.
3. **Cloudflare Pages** — aponte para o repositório, sem comando de build.

Para virar app instalável (PWA), falta só um `manifest.json` e um service worker.
