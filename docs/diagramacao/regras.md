# Regras de diagramação para sites

Esta é a base do agente **diagramador** (`.claude/agents/diagramador.md`). Ela junta o que está nos três PDFs que o Victor mandou em 30/11/2026 com 10 minutos de pesquisa na internet (o registro com horário está em `pesquisa-log.md`).

Há dois tipos de regra:

- **D01 a D30: regras que a régua mede.** A régua é o `ferramentas/diagramacao/medir.mjs`, que abre o site num navegador e mede tudo com números. Cada regra tem o limite que a régua usa.
- **V01 a V14: regras que pedem olho.** A régua não decide se uma composição tem foco ou se o alinhamento centralizado tem motivo. Essas regras são conferidas nas fotos da página.

Os PDFs aparecem assim:

- **[Aula 05]**: *Aula 05: Diagramação*, 62 páginas. Trata de composição, centro ótico, terços e dos quatro princípios de Robin Williams.
- **[UEMG]**: *Guia de produção gráfica* da Editora UEMG, 29 páginas.
- **[IBC]**: *Manual de diagramação de textos para produção de livros ampliados*, vários autores, 22 páginas.

Os números de página são os do arquivo PDF.

---

## 1. Os quatro princípios (base de tudo)

São de Robin Williams (*Design para quem não é designer*), como a [Aula 05] apresenta nas páginas 44 a 57.

| Princípio | O que diz | O que evitar |
|---|---|---|
| **Proximidade** | Itens relacionados ficam perto e viram um grupo. Itens sem relação ficam longe. A distância é o que diz o que pertence a quê. | Espaço igual em todo lugar, porque aí nada pertence a nada. Também evitar itens soltos pelos cantos. |
| **Alinhamento** | "Nada deve ser colocado arbitrariamente na página": cada item tem uma ligação visual com outro (p. 49). Uma borda forte, de foto ou de coluna, vira a linha-guia. | Vários alinhamentos de texto na mesma página, e centralizar sem motivo, porque o centralizado é "formal e pacato" (p. 50). Se centralizar o texto, algum outro objeto precisa justificar isso (p. 45). |
| **Repetição** | Repetir fonte, cor, forma e espaçamento dá unidade. "Algum aspecto do design deve repetir-se no material inteiro" (p. 52). | Repetir em excesso, ou deixar o elemento repetido mais importante que o texto (p. 53). |
| **Contraste** | Se dois elementos não são iguais, devem ser **muito** diferentes. Contraste tímido vira conflito (p. 54 a 56). Use o contraste para criar um ponto focal. | Título, foto e texto com o mesmo peso visual (p. 45). |

Mais regras da [Aula 05]:

- O **centro ótico** fica um pouco acima do centro geométrico, e é o primeiro ponto que o olho pega (p. 20 e 21).
- **Regra dos terços** para posicionar o foco (p. 21 a 24).
- O olho ocidental lê da esquerda para a direita e de cima para baixo.
- **Assimetria** é dinâmica e **simetria** é estática e formal (p. 27 a 29).
- Não deixe o logotipo perdido: **alinhe-o com algum outro objeto** (p. 45).
- **Cor:** combine com a imagem principal; na dúvida, branco (p. 45).

---

## 2. Texto

### D01 · Medida da linha (caracteres por linha)

- **Limite da régua:**
  - Computador: 40 a 80 caracteres está bom; 30 a 39 ou 81 a 95 pede atenção; fora disso é erro.
  - Celular: 30 a 60 está bom; 25 a 29 ou 61 a 75 pede atenção; fora disso é erro.
  - Só conta texto corrido, ou seja, frases de 60 letras ou mais.
- **De onde vem:**
  - [Baymard Institute](https://baymard.com/blog/line-length-readability): 50 a 75.
  - Bringhurst, *The Elements of Typographic Style*: 45 a 75, com 66 como ideal.
  - [Butterick](https://practicaltypography.com/line-length.html): 45 a 90.
  - [WCAG 1.4.8](https://www.w3.org/WAI/WCAG22/Understanding/visual-presentation.html): até 80.
  - No celular, 30 a 50 é o normal.
- **Como corrigir:**
  - Use `max-width` em `ch`, por exemplo `max-width: 62ch`.
  - Se a coluna estiver estreita demais, mude o arranjo (por exemplo, texto embaixo da foto em vez de ao lado). Diminuir a letra não é a saída.

### D02 · Entrelinha do texto corrido

- **Limite da régua:**
  - 1,35 a 1,7 da altura da letra.
  - Abaixo de 1,25 ou acima de 1,85 é erro.
  - Vale também para texto de apoio com 2 linhas ou mais.
- **De onde vem:**
  - [WCAG 1.4.8](https://www.w3.org/WAI/WCAG22/Understanding/visual-presentation.html): 1,5.
  - [Butterick](https://practicaltypography.com/line-spacing.html): 120 a 145%.
  - [IBC] p. 15: entrelinha 25 a 30% maior que o corpo, no impresso.
  - `line-height: normal` dá cerca de 1,2: é **apertado** para texto de 2 linhas ou mais.
- **Como corrigir:** defina `line-height` no `body`, por exemplo 1,5, e nunca deixe texto corrido herdar `normal`.

### D03 · Entrelinha dos títulos e das letras grandes

- **Limite da régua:**
  - Letra de 22 a 31 px: até 1,4.
  - Letra de 32 px ou mais: até 1,3.
  - Abaixo de 0,8 as linhas se tocam.
- **De onde vem:** quanto maior a letra, menor a entrelinha. Gov.sg, USWDS e CMS usam 1,1 a 1,2 nos títulos.

### D04 · Tamanho mínimo

- **Limite da régua:**
  - Menos de 12 px é erro em qualquer lugar.
  - No celular, texto corrido abaixo de 16 px pede atenção, e abaixo de 14 px é erro.
- **De onde vem:**
  - [Butterick](https://practicaltypography.com/point-size.html): 15 a 25 px na web.
  - health.gov: 16 px ou mais.
  - Campo de formulário abaixo de 16 px faz o iPhone dar zoom sozinho.
  - [IBC] p. 15: no livro ampliado, 18 a 22 pt de corpo e títulos com 2 pt a mais.
- **Exceção:** rótulo e legenda de uma linha podem ter 12 a 14 px.

### D05 · Escala de tamanhos

- **Limite da régua:**
  - Até 8 tamanhos abaixo de 40 px está bom; 9 a 11 pede atenção; 12 ou mais é erro.
  - Dois tamanhos com menos de 10% de diferença (12 e 13, 15 e 16) não se distinguem como níveis.
  - Tamanhos de vitrine, de 40 px para cima, ficam fora da conta.
- **De onde vem:**
  - Escala modular ([Tim Brown, A List Apart](https://alistapart.com/article/more-meaningful-typography/)).
  - Na prática, 3 a 5 tamanhos para o texto.
  - Diferença de 1 ou 2 pontos não registra como nível. O título fica perto de 2 vezes o texto (Smashing, *Typographic Hierarchies*, 2022).
  - [IBC] p. 16 recomenda +2 pt no impresso; na tela, o salto tem que ser maior.
- **Como corrigir:**
  - Defina a escala em variáveis CSS (`--t-1`, `--t0`, `--t1` …) e troque todo `font-size` solto por uma delas.
  - Mesmo papel, mesmo tamanho.

### D06 · Famílias de letra

- **Limite da régua:** 1 ou 2 está bom; 3 pede atenção; 4 ou mais é erro.
- **De onde vem:** [UEMG] p. 15 pede para evitar muitas fontes distintas. MyFonts e A List Apart chegam à mesma conclusão.
- **Atenção:**
  - `button`, `input` e `select` **não herdam** a fonte da página. Sem `font: inherit`, aparecem em Arial ou na fonte do sistema.
  - Três famílias só servem se cada uma tiver um papel nítido, por exemplo vitrine, texto e editorial.

### D07 · Pesos

- **Limite da régua:** 2 a 4 pesos por família.
- **Detalhe:** `<b>` dentro de um texto que já é 600 ou 700 pede 900. Se a fonte não tem 900, o navegador usa o mais próximo. A régua conta o peso que aparece de verdade.

### D08 · Caixa-alta

- **Limite da régua:**
  - Caixa-alta até 20 px precisa de espacejamento de pelo menos +0,03 em; o comum é +0,04 a +0,12 em.
  - Texto corrido inteiro em caixa-alta pede atenção.
- **De onde vem:**
  - [Google Fonts Knowledge](https://fonts.google.com/knowledge/glossary/all_caps) e [Stanford](https://uit.stanford.edu/accessibility/learn-about/typography/all-caps): caixa-alta só em rótulos curtos e com mais espaço entre as letras.
  - [IBC] p. 15: evitar caixa-alta, manter caixa alta e baixa.
  - [UEMG] p. 24: versalete nas siglas.

### D09 · Espacejamento entre letras

- **Limite da régua:**
  - Letra abaixo de 20 px não aperta além de −0,02 em.
  - Letra de 20 a 39 px vai até −0,03 em.
  - Título de 48 px ou mais, em caixa baixa, pede −0,01 a −0,03 em.
- **De onde vem:**
  - [Dynamic Metrics da Inter](https://rsms.me/inter/dynmetrics/): cerca de −0,011 em a 16 px, cada vez mais apertado conforme cresce.
  - Google Fonts e Gov.sg: títulos grandes ganham espacejamento negativo.

### D10 · Viúvas

- **Limite da régua:**
  - Parágrafo ou título cuja última linha tem uma palavra só.
  - Parágrafo de 3 linhas ou mais cuja última linha ocupa menos de 25% da coluna.
- **De onde vem:** [UEMG] p. 21: viúvas, órfãs e forcas "devem ser removidas"; viúva é a última linha com menos de 25% da coluna.
- **Como corrigir:**
  - `text-wrap: pretty` nos parágrafos e `text-wrap: balance` nos títulos ([Chrome](https://developer.chrome.com/blog/css-text-wrap-pretty), [MDN](https://developer.mozilla.org/docs/Web/CSS/text-wrap)).
  - Ou um espaço que não quebra (`&nbsp;`) entre as duas últimas palavras.

### D11 · Alinhamento do texto

- **Limite da régua:**
  - Centralizado com 4 linhas ou mais pede atenção.
  - Justificado sem hifenização é erro, porque abre "rios".
- **De onde vem:**
  - [Aula 05] p. 50.
  - [UEMG] p. 18 e 20: a justificação sem hífen abre "rios".
  - Web Style Guide e JMU: na web, alinhado à esquerda.

### Hifenização (conferir no código)

- A página precisa dizer o idioma: `<html lang="pt-BR">` (**D28**).
- Para usar `hyphens: auto`:
  - Hifenizar só o texto corrido.
  - Palavras de 6 letras ou mais, com 3 letras antes e 3 depois do hífen.
  - No máximo 2 hífens seguidos.
  - **Nunca** hifenizar títulos.
  - Fonte: [UEMG] p. 20 e 21; [MDN](https://developer.mozilla.org/docs/Web/CSS/hyphens).

### D26 · Parágrafos

- **Limite da régua:**
  - O espaço entre parágrafos é de pelo menos meia linha.
  - Recuo de primeira linha **ou** espaço entre parágrafos, nunca os dois (Tschichold; W3C Style Examples).
  - WCAG 1.4.8 pede espaço entre parágrafos de 1,5 vez a entrelinha.

---

## 3. Espaço

### D15 · Escala de espaçamento

- **Limite da régua:**
  - Medidas fora da grade de 4 px (6, 10, 14, 18, 22 …) pedem atenção quando são mais de 6.
  - Mais de 20 medidas diferentes pede atenção.
- **De onde vem:**
  - Grade de 4 e 8 px (Material Design: base de 8 dp, margem de 16 dp no celular e 24 dp a partir de 600 dp).
  - Refactoring UI: escala 4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 96 · 128. Cada passo tem pelo menos 25% de diferença do anterior.
- **Regra de ouro:** o espaço **de dentro** de um grupo é menor que o espaço **entre** grupos. É a proximidade.

### D16 · Ritmo entre seções

- **Limite da régua:** seções do mesmo nível com respiro de topo, ou de base, variando mais de 10% em relação à mediana.
- **De onde vem:**
  - Espaço entre seções maior que o espaço dentro da seção (Unbounce, Columbia).
  - Repetição ([Aula 05] p. 52).
- **Como corrigir:** uma variável só, por exemplo `--secao: 96px` no computador e `64px` no celular, para todas as seções.

### D17 · Proximidade dos títulos

- **Limite da régua:** o espaço acima do título tem que ser **maior** que o espaço abaixo. Se não for, o título flutua em vez de "apresentar" o texto que vem depois.
- **De onde vem:** [Butterick, space above and below](https://practicaltypography.com/space-above-and-below.html), CMS Design System e Gestalt (proximidade, [NN/g](https://www.nngroup.com/articles/gestalt-proximity/)).

### D18 · Sobretítulos (o rótulo pequeno acima do título)

- **Limite da régua:**
  - O sobretítulo fica **mais perto do título** que do bloco de cima.
  - Os sobretítulos do mesmo nível têm o mesmo estilo.
- **De onde vem:** [REI Cedar](https://cedar.rei.com/guidelines/typography/eyebrow), [Primer/GitHub](https://primer.style/product/components/heading/accessibility) e Uxcel. São 2 a 5 palavras, de 12 a 16 px até o título. Espaço igual em cima e embaixo faz o sobretítulo não pertencer a nenhum dos dois.

### Margens laterais (conferir nas fotos)

- Celular: 16 px de cada lado, no mínimo.
- Computador: uma coluna de conteúdo com largura máxima, por exemplo 1200 px, e **todas** as seções alinhadas a ela, o rodapé inclusive.

---

## 4. Grade e alinhamento

### D19 · Alinhamentos e colunas

- **Limite da régua:**
  - A seção cujo conteúdo começa fora da coluna das outras pede atenção.
  - Elementos **quase** alinhados, com 2 a 4 px de diferença, pedem atenção. A diferença pequena parece erro, não intenção: "ou alinha, ou afasta de propósito".
- **De onde vem:**
  - [Aula 05] p. 49: "cada item deve ter uma conexão visual com algo"; ache uma linha e guie-se por ela.
  - Grade de Müller-Brockmann (Smashing, IxDF).
- **Exceção:** um hero de ponta a ponta pode ser de propósito, como no estilo do DFC. A régua avisa e quem decide é o olho.

### Padrões de leitura (V01)

Para onde o olho vai:

- **F e bolo em camadas:**
  - As pessoas passam os olhos pelos títulos e pelo começo das linhas ([NN/g F](https://www.nngroup.com/articles/f-shaped-pattern-reading-web-content/), [NN/g layer-cake](https://www.nngroup.com/articles/layer-cake-pattern-scanning/)).
  - O título tem que dizer o assunto.
  - A primeira palavra de cada item tem que carregar a informação.
- **Gutenberg e Z:** em telas de pouco texto, o olhar vai do canto de cima à esquerda até o de baixo à direita, e a ação fica no fim desse caminho.
- **Primeira tela:** 57% do tempo de atenção fica na primeira tela, 17% na segunda e 7% na terceira ([NN/g 2018](https://www.nngroup.com/articles/scrolling-and-attention/)).

### Centro ótico e terços (V02)

O foco da composição fica perto do centro ótico, cerca de 5% acima do centro geométrico, ou num cruzamento dos terços ([Aula 05] p. 20 a 26).

---

## 5. Imagens, legendas e logo

### D21 · Legendas

- **Limite da régua:**
  - A legenda fica a 4 a 12 px da imagem.
  - Mais de 16 px pede atenção.
  - Todas as legendas têm a mesma distância.
- **De onde vem:** [UEMG] p. 22: "Não separe as figuras de suas respectivas legendas. Padronize a distância entre a imagem e a legenda".

### D22 · Imagens

- **Limite da régua:**
  - Imagem esticada (proporção da tela diferente da do arquivo, sem `object-fit`) é erro.
  - Imagens do mesmo grupo com proporções diferentes pedem atenção.
- **Como corrigir:** `aspect-ratio` fixo com `object-fit: cover` e `object-position` (web.dev, Smashing).

### D24 · Logo

- **Limite da régua:**
  - Logo esticado é erro.
  - Respiro menor que metade da altura do logo pede atenção.
- **De onde vem:**
  - [UEMG] p. 7: "sob nenhuma hipótese" deformar a marca.
  - [UEMG] p. 9: no impresso, a distância da marca às bordas é **no mínimo a sua altura**.
  - Logo no canto de cima à esquerda: logo centralizado faz quase 6 vezes mais gente errar ao tentar voltar para o início ([NN/g](https://www.nngroup.com/articles/centered-logos/)).

### Texto sobre foto (V03)

- Gradiente escuro ou claro **só onde está o texto**, ou caixa sólida.
- Conferir o contraste na foto real ([NN/g](https://www.nngroup.com/articles/text-over-images/), Smashing 2023).

---

## 6. Cor e contraste

### D12 · Contraste

- **Limite da régua:** 4,5:1 no texto normal; 3:1 no texto grande (24 px, ou 18,66 px em negrito).
- **De onde vem:** [WCAG 2.2, 1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html), e [IBC] p. 17 e 18.
- **Exceção:** controle desligado (`disabled`) não precisa passar.

### Cinzas para hierarquia (V04)

- Rebaixar o secundário em cinza é melhor que gritar o principal ([UEMG] p. 24; Refactoring UI).
- Só cinzas que passam no contraste.

---

## 7. Componentes

### D25 · Hierarquia dos botões

- **Limite da régua:**
  - Mais de um botão "cheio" (cor forte) na mesma tela pede atenção.
  - Botão desligado ocupando o lugar de cima, antes do que funciona, pede atenção.
  - A única chamada de uma seção em botão só de contorno pede atenção.
- **De onde vem:**
  - [IBM Carbon](https://carbondesignsystem.com/components/button/usage): um botão principal por tela.
  - [Visa Design](https://design.visa.com/components/button/usage/): mais de um principal confunde.
  - Botão fantasma, só de contorno, é o mais fraco e serve para ação secundária ou terciária (Adobe).

### D20 · Raio dentro de raio

- **Limite da régua:** quando um elemento arredondado está no canto de um cartão arredondado, o raio de dentro é o **raio de fora menos a folga** entre os dois. Se o de dentro for maior, o canto fica "gordo" e não acompanha a curva de fora.
- **De onde vem:** Cloud Four, CSS-Tricks e Frontend Masters.

### D29 · Raios de canto

- **Limite da régua:** mais de 6 raios diferentes pede atenção. 3 ou 4 bastam, por exemplo 8, 16, 24 e pílula.

### D23 · Preços

- **Limite da régua:**
  - Três rótulos de preço ou mais na mesma seção (lista, coluna, total) sem algarismos tabulares (`font-variant-numeric: tabular-nums`) pedem atenção. Preço no meio de uma frase usa algarismo normal.
  - "R$" numa linha e o valor na outra é erro.
  - Espaço comum entre "R$" e o número pede atenção.
- **De onde vem:**
  - [MDN font-variant-numeric](https://developer.mozilla.org/docs/Web/CSS/font-variant-numeric).
  - [UEMG] p. 24: algarismos tabulares.
  - [Microsoft Typography](https://www.microsoft.com/typography/developers/fdsspec/monetary.aspx).
  - [Baymard](https://baymard.com/blog/list-item-design-ecommerce): preço sempre visível. Título e preço com pesos diferentes, sempre na mesma ordem: foto, título, preço, botão.

### Formulário (V05)

- Rótulo em cima do campo (Luke Wroblewski; Penzo, 2006).
- Campo de 16 px ou mais no celular.

### Barra fixa no celular (V06)

- Botão fixo com espaço em volta, sem colar na borda ([Baymard](https://baymard.com/), pesquisa de checkout no celular).
- Não tampar conteúdo nem o que a pessoa precisa clicar.

### D30 · Mesma classe, estilos diferentes

- **Limite da régua:** a mesma classe CSS aparece com tamanho, peso ou cor diferentes em lugares diferentes.
- **O que costuma ser:** uma regra mais específica (`.secao p`) passando por cima da classe (`.rotulo`). Quase sempre é defeito, não intenção. É o contrário da repetição.

### D27 · Hierarquia dos títulos

- **Limite da régua:**
  - Um h1 por página.
  - Sem pular nível (h2 → h4).
  - O mesmo nível em mais de 2 estilos pede atenção.

---

## 8. Celular

- **D13 · Alvos de toque:**
  - 44 px (Apple) ou 48 px (Google).
  - O mínimo da [WCAG 2.2, 2.5.8](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html) é 24 px, ou um círculo de 24 px sem encostar no vizinho.
  - Link dentro de frase não conta.
- **D14 · Vazamento lateral:** a página não pode ser mais larga que a tela.
- **Zona do polegar** ([Hoober, 2013](https://www.uxmatters.com/mt/archives/2013/02/how-do-users-really-hold-mobile-devices.php)): a ação principal fica embaixo.
- **No celular a escala encolhe.** O que segura a hierarquia passa a ser o peso e o espaço, não só o tamanho (Smashing 2022).
- **Pontuação pendurada:**
  - `hanging-punctuation` só funciona no Safari ([MDN](https://developer.mozilla.org/docs/Web/CSS/hanging-punctuation), [Chris Coyier](https://chriscoyier.net/2023/11/27/the-hanging-punctuation-property-in-css/)).
  - Para as aspas de abertura num bloco de citação, use `text-indent` negativo dentro de `@supports`.

---

## 9. Regras de olho (V07 a V14)

- **V07 · Foco:** cada tela tem **um** ponto focal. Se tudo grita, nada é ouvido ([Aula 05] p. 45 e 57).
- **V08 · Teste de apertar os olhos:** desfoque a foto da página em 5 a 10 px. Se a hierarquia continua lendo (título, depois texto, depois botão), está bom (NN/g, *Squint Test*).
- **V09 · Peso visual e equilíbrio:** a composição assimétrica equilibra peso com espaço (Smashing, *Visual Weight and Direction*).
- **V10 · Menos bordas:** separe com espaço, fundo ou sombra antes de pôr borda ([Refactoring UI](https://medium.com/refactoring-ui/7-practical-tips-for-cheating-at-design-40c736799886)).
- **V11 · Identidade sem poluição:** nem excesso de enfeite nem ausência total de recursos gráficos, porque o livro, ou o site, fica sem personalidade ([UEMG] p. 15 e 16).
- **V12 · Legibilidade × leiturabilidade:**
  - Legibilidade é a clareza de cada letra; leiturabilidade é o conforto de ler o texto.
  - Evitar fonte condensada ou expandida em texto corrido.
  - Negrito em vez de itálico para destacar ([IBC] p. 13 a 15).
- **V13 · Rodapé:** agrupado, previsível, com contato e alinhado à coluna do resto ([Orbit Media](https://www.orbitmedia.com/blog/website-footer-design-best-practices/), LogRocket, Uxcel).
- **V14 · Rótulos coerentes:** o mesmo nome leva ao mesmo lugar. O menu "Como funciona" tem que cair na seção que se chama "Como funciona".

---

## 10. Como a régua mede (resumo técnico)

- O Chromium abre a página nas larguras de 360, 390, 430 e 1440 px, carrega as imagens, rola até o fim e volta ao topo.
- **Linhas de texto:** cada palavra é medida com `Range.getClientRects()`. Palavras na mesma altura formam uma linha, e assim saem os caracteres por linha, as viúvas e a entrelinha real (a distância entre linhas, que funciona mesmo com `line-height: normal`).
- **Pesos:** o peso que conta é o da face carregada de verdade, pela regra de correspondência de fontes do CSS.
- **Contraste:** compõe o fundo efetivo, somando camadas semitransparentes e gradientes lineares, e confere a cor da letra contra ele.
- **Fotos:** a "trilha de rolagem" de um hero fixo (`position: sticky`) é encolhida só para a foto da página inteira, para não aparecer um vão em branco.
- **O que ela não faz:** a régua não julga intenção. Hero de ponta a ponta, estilo editorial diferente pedido pelo dono e cor de marca são decisões do projeto: quem decide é o agente, lendo o CLAUDE.md e olhando as fotos.
