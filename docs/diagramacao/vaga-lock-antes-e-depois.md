# A primeira passada do diagramador no site da Vaga Lock

Feita entre 30/11 e 01/12/2026, em duas etapas:

1. **O diagnóstico.** O agente recebeu só as instruções dele e o site, mediu, olhou as fotos e entregou 20 problemas com regra, fonte e correção, sem editar nada. O texto dele está em `medicoes/diagnostico-do-agente.md`.
2. **A correção.** A régua mediu de novo, antes e depois, com as mesmas 30 regras e em 6 larguras de tela. Os relatórios estão em `medicoes/antes.md` e `medicoes/depois.md`.

As fotos estão em `previas/diagramacao-antes-e-depois.jpg` e na apresentação do claude.ai.

## O placar

| Medido pela régua | 360 px | 390 px | 430 px | 820 px | 1024 px | 1440 px | Total |
|---|---|---|---|---|---|---|---|
| Erros antes | 10 | 4 | 2 | 3 | 13 | 9 | 41 |
| **Erros depois** | **0** | **0** | **0** | **0** | **0** | **1** | **1** |
| Atenções antes | 33 | 38 | 35 | 33 | 29 | 34 | 202 |
| **Atenções depois** | **4** | **3** | **4** | **5** | **9** | **11** | **36** |

- 360, 390 e 430 px são celulares;
- 820 px é tablet em pé;
- 1024 px é notebook pequeno ou tablet deitado;
- 1440 px é computador.

## O que estava errado e como ficou

| # | O que estava errado | Regra e fonte | Como ficou |
|---|---|---|---|
| 1 | **Escala de tamanhos.** No computador havia 12 tamanhos de texto abaixo de 40 px (11, 12, 13, 14, 15, 16, 17, 18, 20, 27, 28, 34), seis deles colados de 1 em 1 px. O mesmo papel tinha tamanhos diferentes, como o texto dos cartões em 15 px e o da história em 16 px. | D05 · escala modular (Tim Brown); níveis precisam diferir de verdade (Smashing) | 7 tamanhos com nome, em variáveis CSS: rótulo 12, nota 14, texto 16, abertura 18, subtítulo 22, título de cartão 28 e número 36. |
| 2 | **Entrelinha apertada.** Todo texto sem regra própria herdava `line-height: normal` (cerca de 1,2), por exemplo a frase de abertura da loja e o aviso do frete. | D02 · WCAG 1.4.8 (1,5); Manual do IBC, p. 15 | `line-height: 1,5` no corpo da página. Botões e pílulas ganharam entrelinha própria, para não crescerem. |
| 3 | **Sobretítulo atropelado.** “Uma história de garagem” saía com 16 px, como texto comum, porque a regra `.ed__texto p` ganhava da `.ed__kicker`. | D30, D17 · repetição (Aula 05, p. 52) | `.ed .ed__kicker`: o rótulo voltou a ter 14 px, cinza e mais perto do título. |
| 4 | **Passos no celular espremidos.** Texto numa coluna de 22 a 29 letras ao lado da foto, em 15 px, e cada foto num formato. | D01, D04, D22 · Baymard, Bringhurst | Foto e título lado a lado, texto na largura do cartão (cerca de 44 letras, 16 px), fotos de 88 × 88 px. |
| 5 | **Cartões da loja no celular.** A descrição ficava na coluna estreita ao lado da foto, com cerca de 24 letras por linha. | D01 | A foto fica ao lado do nome, e a descrição, as faixas de preço e a quantidade ocupam a largura toda. |
| 6 | **Botão desligado em cima.** “Pagamento online em breve” ocupava o lugar principal, acima do WhatsApp, que é o que funciona. | D25 · um principal por tela (IBM Carbon, Visa) | Enquanto estiver desligado, vira um aviso discreto embaixo do WhatsApp. Quando o Stripe entrar no ar, volta para cima sozinho. |
| 7 | **Dois botões fortes no pedido.** O “Calcular”, preto e cheio, disputava com o WhatsApp. | D25 | O “Calcular” virou botão de contorno. |
| 8 | **Chamada fraca no bloco azul.** “Quero a minha”, a única ação do bloco, era só contorno: o tipo mais fraco de botão. | D25 · Carbon, Adobe | Botão branco e cheio. |
| 9 | **Três títulos quase iguais na seção editorial**, de 54, 48 e 40 px. No celular havia quatro tamanhos entre 31 e 35 px. | D05, D27 · contraste: “se não são iguais, que sejam muito diferentes” (Aula 05, p. 54) | A frase do bloco azul ficou com 40 px, o mesmo do título da história. No celular os dois títulos da seção têm 36 px, a frase 28 e a abertura 22. |
| 10 | **Rodapé fora da coluna.** No computador, o logo encostava na borda da tela, enquanto todo o resto começa a 120 px. No celular, o rodapé era o único bloco centralizado. | D19, V13 · Aula 05, p. 45 e 49 | O rodapé segue a coluna de 1200 px; no celular, alinhado à esquerda. |
| 11 | **Vídeo quase alinhado.** No celular o vídeo passava 4 px para cada lado da coluna do título: perto demais para parecer intenção. | D19 | Na mesma coluna. |
| 12 | **Ritmo entre seções.** Respiro de 120/110, 96/96 e 110/120 px nas três seções do computador. | D16 · repetição | Uma variável só (`--secao`): 112 px no computador e 64 px no celular, em todas. |
| 13 | **Canto “gordo”.** A foto do produto tinha canto de 16 px dentro de um cartão de 24 px com 16 px de folga. | D20 · raio de dentro = raio de fora − folga | Canto de 8 px. Os raios do site caíram de 8 valores para 5. |
| 14 | **Preços sem prumo.** Algarismos de larguras diferentes nas faixas e no pedido, e o desconto ora na mesma linha, ora na de baixo. | D23 · Guia UEMG, p. 24; MDN | `font-variant-numeric: tabular-nums` e o desconto sempre na própria linha. |
| 15 | **Botões − e + em Arial.** Botão não herda a fonte da página. | D06 | `button, input { font: inherit }`. |
| 16 | **Letras apertadas demais** nos títulos dos cartões e na abertura da história (−0,04 em em letra de 27 px). | D09 · Dynamic Metrics da Inter, Google Fonts | −0,02 em. |
| 17 | **Letra de 11 px** na barra de passos do hero, abaixo do mínimo legível. | D04 | 12 px. A legenda em caixa-alta do canto passou a aparecer só em telas de 1560 px ou mais, porque não cabia mais ao lado da barra. |
| 18 | **Viúvas** no fim de parágrafos: “(DDD 19).”, “por ele.”, “quem era.” e “seja você.” sozinhos numa linha curta. | D10 · Guia UEMG, p. 21 | Espaço que não quebra nas últimas palavras, só onde ajuda em todas as larguras. |
| 19 | **Menu com o nome errado.** “Como funciona” levava à seção do vídeo, que se chama “A peça em ação”; a seção chamada “Como funciona” era a seguinte. *(achado do agente)* | V14 · rótulos coerentes | O menu leva a `#historia`. Os `id` ficaram como estavam. |
| 20 | **Tablet e notebook pequeno.** A 1024 px os 4 passos ficavam lado a lado com 23 a 28 letras por linha (13 erros). No tablet em pé valia o celular esticado, e a história chegava a 101 letras por linha. *(achado do agente)* | D01 · Bringhurst; WCAG 1.4.8 | Abaixo de 1280 px os passos ficam 2 por linha. O cartão compacto ficou só para celular, abaixo de 600 px. O texto da história tem largura máxima de 600 px. |
| 21 | **Três jeitos de mostrar preço.** A peça usava faixas, o cadeado tinha negrito no meio da frase e linha vermelha, e a instalação, negrito no fim da frase. *(achado do agente)* | Repetição (Aula 05, p. 52) · Baymard | Os três usam a mesma linha vermelha de preço; a frase ficou só descrição. |
| 22 | **Foto do passo 3 cortando o endereço** escrito na peça (“ww.vagalock.com.”). *(achado do agente)* | D22 · imagens | Foto recortada em 4:3 abaixo da escrita, mostrando a ponteira entrando no garfo. |
| 23 | **Legenda do hero com linha começando em “·”.** *(achado do agente)* | Tipografia: o separador fica com a palavra de antes | Espaço que não quebra antes de cada “·”. |

## O que ficou de propósito

- **O hero de ponta a ponta** (o texto começa a 16 px, fora da coluna de 1200). É o estilo do DFC, pedido pelo Victor.
- **Três famílias de letra.** Anton para a vitrine, Inter para o texto e Fraunces para a seção editorial, pedida no estilo do guia "General Intelligence Company". Cada uma tem um papel nítido.
- **Dois estilos de sobretítulo.** O vermelho em caixa-alta é da marca. O cinza é da seção editorial.
- **Os 4 passos lado a lado no computador.** Só a partir de 1280 px, com linhas de cerca de 30 letras: é o único erro que sobrou. Para chegar a 40 letras, os cartões teriam que virar 2 × 2 também no computador, o que muda o desenho que o Victor aprovou. Fica registrado como exceção consciente.
- **O que o agente apontou como atrito e ficou como estava:**
  - o azul do bloco é a única cor fora do vermelho, amarelo e preto da marca, e no teste de apertar os olhos chama mais atenção que o título da seção;
  - no celular, "SEMPRE LIVRE" sai como a menor das três linhas do título.
  
  As duas coisas vêm de decisões do Victor e foram mantidas.

## Onde está no código

- `site/vaga-lock.css`:
  - as escalas ficam no `:root` (`--t-rotulo` … `--t-num`, `--secao`, `--r-p`, `--r-m`, `--r-g`);
  - cada correção tem um comentário curto no próprio lugar.
- `site/index.html`:
  - os espaços que não quebram (viúvas e a legenda do hero);
  - o link do menu;
  - a linha de preço do cadeado e da instalação.
- `site/img/passo-3.jpg`: o novo recorte.
