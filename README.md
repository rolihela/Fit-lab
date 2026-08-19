<p align="center">
  <img src="logo.png" width="300" alt="FitLab">
</p>

<p align="center"><strong>Comida de verdade. Treino de verdade.</strong></p>

<p align="center">
  Receitas fit e treinos em vídeo, direto ao ponto — sem anúncio no meio e sem curso caro.
</p>

---

## O que é

FitLab é um app de página única com catálogo de treinos e receitas em vídeo,
calculadora de IMC e acompanhamento de progresso. Projeto de Empreendedorismo
da escola Senac Lapa Tito.

Não tem build, não tem dependência para instalar: são três arquivos que o
navegador abre direto.

## Como rodar

Baixe o repositório e abra o `index.html` no navegador. É isso.

Se quiser servir por HTTP (recomendado, porque alguns navegadores restringem
recursos em `file://`):

```bash
npx http-server -p 8080
```

E abra <http://localhost:8080>.

> O cadastro e o login precisam de internet — o `index.html` carrega o SDK do
> Supabase por CDN. Sem conexão, o app entra em modo local e continua
> funcionando.

## O que tem dentro

| Tela | O que faz |
|------|-----------|
| **Login** | Entrar, criar conta ou seguir como visitante |
| **Início** | Destaques da semana e atalhos para treinos e receitas |
| **Treinos** | 6 treinos filtráveis por local (casa / academia), com séries e repetições |
| **Receitas** | 6 receitas filtráveis por tipo, com ingredientes e modo de preparo |
| **Equipe** | Quem criou o app e as professoras orientadoras |
| **Perfil** | Progresso da semana, favoritos e vídeos liberados |

Ainda na tela de login há uma **calculadora de IMC** que aceita altura em
metros (`1,75`) ou centímetros (`175`) e classifica pela faixa da OMS.

## Estrutura

```
index.html    estrutura das telas
style.css     visual: cores da logo, cards, animações
script.js     dados (treinos, receitas, equipe) e todo o funcionamento
logo.png      a logo
videos/       arquivos .mp4 dos vídeos
fotos/        fotos da equipe
```

Os arquivos precisam ficar juntos na mesma pasta.

## Tecnologias

HTML, CSS e JavaScript puros — sem framework e sem etapa de build.
Ícones são SVG inline; as fontes vêm do Google Fonts.

O cadastro usa **Supabase** (Postgres + Auth): a conta fica no servidor, com
uma tabela `profiles` protegida por RLS onde cada pessoa só enxerga o próprio
perfil. Favoritos, treinos concluídos e vídeos liberados continuam guardados no
aparelho, via `localStorage`.

A chave do Supabase que aparece no `script.js` é a **publicável** — ela é feita
para ficar à vista no código do cliente. Quem protege os dados são as regras de
acesso do banco.

## Estado do projeto

Funciona ponta a ponta, com duas ressalvas honestas:

- **Pagamento não está conectado.** Dois vídeos são gratuitos e os demais
  custam R$ 2,00 cada, mas hoje o botão libera o vídeo direto, para dar para
  testar. O ponto de integração é a função `pagarItem()`.
- **Vídeos ainda não foram publicados.** Os campos `video` estão vazios e o app
  mostra o espaço reservado no lugar do player.

## Equipe

| Pessoa | Função |
|--------|--------|
| Lara Fernandes | Desenvolvimento do aplicativo |
| Filipi Bazani | Desenvolvimento do aplicativo |
| Yan Souza | Criação dos vídeos |
| Gabriel Merlos | Edição dos vídeos |
| Taynara Silva | Pesquisas e apresentações |
| Emanuella da Silva | Pesquisas e apresentações |

**Orientadoras:** Domenica Ferreira (Português) e Juliana Macario (Química),
docentes do Senac Lapa Tito.

## Documentação

O [LEIA-ME.md](LEIA-ME.md) explica o dia a dia do projeto: onde colar os links
dos vídeos, como trocar as fotos da equipe, como mexer no preço, como funciona
o banco no Supabase e como publicar o site.
