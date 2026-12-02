---
name: estetica-control
description: Use ao criar ou editar páginas web (HTML/CSS) no estilo HUD inspirado no jogo Control: caixas escuras sobre fundo cinza, menu de jogo, rótulos condensados em caixa alta.
---

# Estética Control (HUD)

Visual de interface de jogo, inspirado no menu e no HUD de *Control* (Remedy): caixas escuras e retas flutuando sobre um fundo cinza neutro, rótulos em caixa alta condensada e poucas cores de destaque, cada uma com um significado fixo.

**Nunca** use o logo, o nome do jogo nem nomes de lugares ou organizações dele. É uma estética *inspirada*: os nomes e textos são sempre originais.

## Princípios

1. **Minimalismo de HUD.** Pouca coisa na tela, e cada elemento com função. Nada de formas decorativas, degradês ou ilustrações de fundo.
2. **Tudo reto.** Cantos sempre quadrados (sem `border-radius`). A única exceção são os botões de prompt redondos.
3. **Cor tem significado.** As cores de destaque não são decoração: cada uma quer dizer uma coisa (veja a paleta).
4. **Caixas flutuam no fundo.** Conteúdo fica em painéis escuros. O fundo cinza só aparece entre eles.
5. **Texto de interface é condensado e em caixa alta. Texto de leitura é normal.**

## Paleta (tokens)

Sempre declare como variáveis no `:root` e use `var(--nome)`:

```css
:root {
  --fundo: #55585a;                  /* cinza chapado, sem degradê */

  --caixa: rgba(22, 22, 22, 0.82);   /* menu, cartões, itens de lista */
  --painel: rgba(20, 21, 22, 0.88);  /* seções de conteúdo */
  --borda: rgba(255, 255, 255, 0.14);
  --selecionado: #d6d6d4;            /* item ativo: fundo claro, texto #1a1a1a */

  --texto: #e8e8e6;
  --texto-fraco: #9aa3a5;            /* rótulos DENTRO de painéis escuros */
  --texto-sobre-fundo: #d4d8d9;      /* textos soltos sobre o --fundo */

  --amarelo: #f4c21c;   /* objetivo, status, destaque do mais recente */
  --vermelho: #e3262d;  /* categoria / tipo ("MATERIAL", "SITE", "APP") */
  --ciano: #19b8dc;     /* progresso, nível, estado positivo, foco do teclado */
}
```

Regras de cor:
- Amarelo, vermelho e ciano nunca trocam de papel e nunca viram cor de fundo de áreas grandes.
- Texto fora dos painéis usa `--texto-sobre-fundo`, nunca `--texto-fraco` (contraste baixo no cinza).
- Para trocar o tom do site inteiro, mude só `--fundo`. Tons testados: `#3a3c3e` (médio) e `#55585a` (claro, padrão). Fundos mais claros que isso exigem inverter os textos de fora dos painéis.

## Tipografia

```html
<link href="https://fonts.googleapis.com/css2?family=Archivo+Black&family=Barlow+Condensed:wght@500;700&family=Inter:wght@400;500;600&display=swap" rel="stylesheet">
```

| Papel | Fonte | Estilo |
|---|---|---|
| Nome / logo | Archivo Black | `clamp(2.2rem, 5vw, 3.2rem)`, `letter-spacing: -0.02em`, caixa alta |
| Rótulos de HUD | Barlow Condensed 700 | caixa alta, `letter-spacing: 0.04–0.1em`, 0.85–1.1rem |
| Títulos de seção (h2) | Inter 600 | `clamp(1.6rem, 3vw, 2.2rem)`, caixa normal |
| Texto corrido e menu | Inter 400/500 | `line-height: 1.6`, `max-width: 60ch` |

Rótulos de HUD: "ARQUIVO PESSOAL", "STATUS", "PORTFÓLIO / SOBRE", tipos de projeto, cabeçalhos de tabela, legendas.

## Layout

- Margem das bordas da tela: `--margem: 44px` (20px no celular).
- Desktop: grade de 2 colunas, `grid-template-columns: 255px minmax(0, 760px); gap: 3rem`.
  - Coluna esquerda (`position: sticky; top: var(--margem)`): bloco de objetivo + menu.
  - Coluna direita: painéis empilhados com `gap: 1.5rem`.
- Nome grande acima de tudo, no canto superior esquerdo.
- Página única com seções. O menu acompanha a rolagem e acende a seção visível (IntersectionObserver).
- Celular (`max-width: 860px`): uma coluna; o menu vira uma fileira horizontal grudada no topo (`.lateral { display: contents }` + `.menu { position: sticky; top: 0; flex-direction: row; overflow-x: auto }`).

## Componentes

### Menu de caixas (o elemento-assinatura)
- Caixas empilhadas com `gap: 4px`, altura 64px (44px no celular), `padding: 0 1rem`, fundo `--caixa`, borda 1px `--borda`.
- Item ativo: fundo `--selecionado`, texto `#1a1a1a`. Hover: fundo um pouco mais claro.
- Foco do teclado: `outline: 2px solid var(--ciano); outline-offset: 2px`.
- Setas ↑ ↓ navegam quando o foco está no menu (sem sequestrar a rolagem da página).
- Links reais (`<a href="#secao">`) para funcionar sem JavaScript.

### Bloco de objetivo
Três linhas, acima do menu:
1. Título em amarelo, Barlow Condensed 700, caixa alta ("DISPONÍVEL PARA PROJETOS").
2. Subtítulo em Inter 600, branco.
3. Caminho em caixa alta, `--texto-sobre-fundo` ("PORTFÓLIO / PROJETOS"), atualizado pelo script.

### Painel
`padding: 2.2rem 2.4rem`, fundo `--painel`, borda 1px `--borda`, `backdrop-filter: blur(6px)`. Começa com rótulo de HUD em `--texto-fraco`, depois o h2.

### Ficha (`<dl>`)
Linhas com termo à esquerda (rótulo de HUD) e valor à direita, separadas por borda inferior 1px `--borda`. Para dados pessoais, status e "agora".

### Cartão de item / projeto
Fundo `--caixa`, borda `--borda`, `padding: 1.2rem`. Tipo em vermelho (rótulo de HUD), título em Inter 500, descrição curta, ação no rodapé (`margin-top: auto`). Hover: borda mais clara + `translateY(-3px)`. Item bloqueado: `opacity: 0.5; border-style: dashed`.

### Botão de prompt
Círculo de 26px, borda 2px `#ccc`, letra de tecla dentro (E, Q, G...), seguido do texto da ação em caixa alta condensada ("ABRIR ARQUIVO"). Hover: círculo preenchido claro.

### Níveis de habilidade (legível para RH)
- Nunca usar porcentagem.
- Escala de 4 níveis com legenda: Básico, Intermediário, Avançado, Especialista, cada um com uma frase de definição.
- Tabela: Habilidade | Nível (4 quadradinhos 14px + nome do nível) | Tempo de uso | Onde usei.
- Quadradinhos acesos em ciano via `data-nivel` + `:nth-child(-n+N)`.
- No celular, a tabela vira cartões com `td::before { content: attr(data-rotulo) }`.

### Foto / avatar
Dentro do painel "Sobre", à esquerda do texto, coluna de 200px. Cantos retos, borda 1px `--borda`, `object-fit: cover`. Filtro suave que sai no hover (`filter: grayscale(0.3) brightness(0.85)` → `none`, `transition: 0.4s`). Legenda em rótulo de HUD ("ID · 0001" + status em ciano).

### Janela (modal)
`<dialog>` nativo com `showModal()`. Largura `min(420px, calc(100vw - 2rem))`, `margin: auto` (o reset apaga isso), fundo grafite quase opaco, cabeçalho com rótulo de HUD e botão ✕ quadrado. `::backdrop` escuro com blur leve. Fecha por ✕, Esc e clique fora (padding numa div interna).

### Registro / changelog
Lista `<ol>` com data (`<time>`, Barlow Condensed, ciano) numa coluna de 110px e texto ao lado. O item mais recente com data em amarelo.

## Elementos opcionais (usar com moderação, desligados por padrão)
- Losango amarelo antes do título do objetivo.
- HUDs fixos nos cantos: barra de vida ciano (inferior esquerdo) e "MATERIAL" em vermelho + nome do item (inferior direito). Esconder abaixo de 1300px.
- Ícone de labirinto (quadrados concêntricos com `box-shadow: inset` alternado).

## Movimento
- Transições curtas: 0.15–0.25s para hover, até 0.4s para filtros.
- Nada pisca, gira ou se move sozinho.
- Sempre incluir `@media (prefers-reduced-motion: reduce)` zerando animações e `scroll-behavior`.

## Não fazer
- Cantos arredondados, sombras suaves e grandes, degradês e formas decorativas no fundo.
- Cores de destaque fora do papel definido, ou novas cores de destaque.
- Barras de habilidade em porcentagem.
- Fotos grandes tipo banner, ou foto redonda.
- Logo, nomes ou textos do jogo original.

## Código para iniciantes
Se o usuário está aprendendo: separar `index.html`, `style.css` e `script.js`; comentar cada bloco explicando o porquê; marcar textos pessoais com `[EDITE]`; preferir HTML nativo (`<a href="#id">`, `<dialog>`, `<dl>`, `<table>`) antes de JavaScript. Páginas do mesmo site compartilham o CSS base e adicionam só um CSS próprio, carregado depois.
