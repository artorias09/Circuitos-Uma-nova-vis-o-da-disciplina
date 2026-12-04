# Circuitos Elétricos

Landing page de apoio à disciplina de Circuitos Elétricos da EEL–USP. Os nove módulos seguem o índice da turma de 2026 e apresentam problemas de autoria própria. A proposta didática combina previsão, cálculo, simulação ou medição e discussão dos desvios.

## Executar e editar

1. Clone este repositório ou extraia o ZIP do projeto.
2. Abra a pasta no VS Code.
3. Abra `index.html` diretamente no navegador. O projeto funciona offline, sem dependências.
4. Edite a estrutura em `index.html`, a identidade visual em `css/style.css` e o simulador em `js/main.js`.

## Conferir o laboratório

O modelo é um RC série ideal, com degrau de tensão e capacitor inicialmente descarregado. Os valores iniciais de 10 kΩ, 100 µF e 5 V devem produzir τ = 1 s, V(τ) ≈ 3,161 V e t₉₀ ≈ 2,303 s. Dobre a resistência e compare os tempos no eixo horizontal. O botão de restauração recupera a configuração inicial.

## Versionar mudanças

```bash
git status
git diff
git add index.html css/style.css js/main.js README.md
git commit -m "content: atualiza laboratório de circuitos"
git push origin main
```

## Publicar no GitHub Pages

Quando decidir publicar, abra **Settings → Pages → Build and deployment**. Selecione **Deploy from a branch**, configure **main** e **/(root)** e clique em **Save**. No GitHub Free, o repositório precisa ser público para usar Pages. Confira a implantação em **Actions** e abra a URL exibida em **Settings → Pages**.

[Documentação do GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

Se o CSS ou o simulador falharem após o deploy, confira os caminhos relativos e o console do navegador. Para um 404, verifique a branch, a pasta e a presença de `index.html` na raiz.

## Evolução didática

A trilha pode receber roteiros de bancada com tabelas de previsão e medida, simuladores RL e RLC, atividades de fasores e exercícios de autoavaliação com feedback. O seminário já oferece um ponto de partida para um projeto com critérios de desempenho e validação experimental.
