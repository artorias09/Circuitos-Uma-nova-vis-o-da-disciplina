# Circuitos Elétricos

Landing page de apoio à disciplina de Circuitos Elétricos da EEL–USP. Os nove módulos seguem o índice da turma de 2026 e apresentam problemas de autoria própria. A proposta didática combina previsão, cálculo, simulação ou medição e discussão dos desvios.

## Quer fazer um igual? 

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

