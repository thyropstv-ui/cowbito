# Cowbas® Hub

Site estático (HTML, CSS e JavaScript puro, sem backend) que reúne em um só lugar:

- Comandos da live e Comando de Voz (com busca, filtros e botão de copiar)
- Perfil no [RetroAchievements](https://retroachievements.org/user/Cowbas)
- Perfil no [Hall dos Conquistadores](https://halldosconquistadores.wpcomstaging.com/cowbas/)
- Canal do YouTube e links úteis

## Estrutura

```
index.html      estrutura da página
css/style.css   visual (tema escuro, destaques amarelo retrô)
js/data.js      TODOS os dados editáveis (comandos, RA, Hall, links)
js/app.js       renderização, busca, filtros, copiar
README.md
```

## Publicar no GitHub Pages

1. Crie um repositório no GitHub (ex.: `cowbas-hub`) e envie todos os arquivos na raiz.
2. No repositório, abra **Settings → Pages**.
3. Em **Build and deployment**, escolha **Deploy from a branch**.
4. Selecione a branch **main** e a pasta **/ (root)**, depois clique em **Save**.
5. Em alguns minutos o site fica em `https://SEU-USUARIO.github.io/cowbas-hub/`.

Para testar localmente, basta abrir o `index.html` no navegador.

## Como editar o conteúdo (`js/data.js`)

Você não precisa mexer no HTML. Tudo fica em `js/data.js`.

### Comandos

Dentro de `commands`, cada comando é um bloco:

```js
{ id: "meu-comando", command: "!meucomando", desc: "O que ele faz.", category: "chat" }
```

- `category` pode ser `voz`, `audio`, `chat` ou `info` (as categorias ficam em `categories`).
- Para remover um comando, apague o bloco. Para editar, altere o texto.
- Os comandos que vieram preenchidos são **exemplos**: troque pelos reais da sua live.

### RetroAchievements

Em `retroachievements`:

- `summary`: pontos, masteries e jogos zerados (hoje com "—" para você preencher).
- `featured`: jogos em destaque. Copie o bloco do Hellfire para adicionar outros. `cover` aceita a URL da capa (opcional).
- `updated`: data da última atualização (formato `AAAA-MM-DD`).

### Hall dos Conquistadores e links

Edite `hall.milestones`, `links` e `playlists` no mesmo formato dos exemplos. Os links de Facebook e das playlists são provisórios: ajuste para os seus.

## Automatizar o RetroAchievements (opcional)

A API oficial do RetroAchievements exige uma **Web API Key** (gerada nas configurações da sua conta no site). Nunca coloque essa chave no código do site: use um **GitHub Secret**.

Ideia geral:

1. Em **Settings → Secrets and variables → Actions**, crie o secret `RA_API_KEY`.
2. Crie `.github/workflows/ra.yml` que roda todo dia, consulta a API (por exemplo `API_GetUserProfile` e `API_GetUserCompletedGames`), grava o resultado em `js/ra.json` e faz commit.
3. No `js/app.js`, faça um `fetch('js/ra.json')` e use o resultado no lugar de `D.retroachievements.summary` e `featured`.

Exemplo mínimo do workflow:

```yaml
name: Atualizar RA
on:
  schedule: [{ cron: "0 9 * * *" }]
  workflow_dispatch:
permissions:
  contents: write
jobs:
  update:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - name: Buscar perfil
        run: |
          curl -s "https://retroachievements.org/API/API_GetUserProfile.php?u=Cowbas&y=${{ secrets.RA_API_KEY }}" -o js/ra.json
      - name: Commit
        run: |
          git config user.name "github-actions"
          git config user.email "actions@github.com"
          git add js/ra.json
          git diff --cached --quiet || git commit -m "Atualiza dados do RA" && git push
```

Confira a documentação da API do RetroAchievements para os nomes exatos dos endpoints e dos campos antes de ligar isso ao `app.js`.

## Acessibilidade e desempenho

- Navegação por teclado, foco visível, link "pular para o conteúdo" e `aria-live` na contagem de comandos.
- Respeita `prefers-reduced-motion`.
- Sem frameworks: apenas três fontes do Google Fonts (pode remover o `<link>` no `index.html` e o site usa fontes do sistema).
