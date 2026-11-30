# Vaga Lock no celular: o que foi feito e por quê

Passada de usabilidade de 30/11/2026, medida em iPhone (390 × 844), Android pequeno (360 × 780) e iPhone grande (430 × 932). Comparação visual em `previas/celular-antes-e-depois.jpg`.

## Resultado medido

| | Antes | Depois |
|---|---|---|
| Página escorregando para o lado | sim (loja 29 px mais larga que a tela) | não |
| Altura total da página | 10.216 px | 7.791 px (−24%) |
| Botões menores que 44 px | 16 | 1 (o rótulo do CEP, que não precisa de toque) |
| Lighthouse · acessibilidade | 96 | **100** |
| Lighthouse · boas práticas / SEO | 100 / 100 | 100 / 100 |
| Vídeo baixado ao abrir a página | sim (2,2 MB) | não: só quando aparece; no celular, versão quadrada de 1,4 MB |

## As regras aplicadas (e de onde vêm)

1. **Zona do polegar.** Quase metade das pessoas usa o celular com uma mão só, e o polegar alcança melhor a parte de baixo da tela (Steven Hoober, 2013). Por isso: o botão "Role e veja armar", a barra de passos e a barra fixa "Total · Ver pedido" da loja ficam embaixo.
2. **Alvos de toque de 44 px ou mais.** Apple pede 44 pt; o Google, 48 dp; a WCAG 2.2 (2.5.8) exige no mínimo 24 px. Os botões de quantidade passaram de 40 para 48 px, os de compra para 52 px, e todo link tem área de 44 px.
3. **Lei de Fitts.** Quanto maior e mais perto o alvo, mais rápido e certeiro o toque. Os botões principais ocupam a largura toda no celular.
4. **Texto e campos de 16 px ou mais.** Abaixo disso o iPhone dá zoom sozinho ao tocar num campo. O CEP abre o teclado numérico (`inputmode`), preenche sozinho (`autocomplete`) e o Enter vira "Ir".
5. **Contraste AA (WCAG 2.2, 1.4.3: 4,5 para 1).** Ajustados: o azul do bloco (#0081c0 → #0079b5), o verde do WhatsApp (#1fa855 → #128541), os números dos passos (azul virou borda, o texto ficou grafite), o botão de pagamento desligado e os rótulos das faixas de preço.
6. **Escaneabilidade.** No celular as pessoas passam os olhos e abandonam páginas longas (Nielsen Norman Group). Os 4 passos e os 3 produtos viraram cartões compactos (foto pequena ao lado do título), em vez de fotos de tela inteira. Sem carrossel: conteúdo escondido em carrossel costuma ser ignorado (NN/g).
7. **Lei de Hick.** Menos opções, decisão mais rápida: no celular o menu do topo tem um botão só ("Quero a minha").
8. **Efeito do gradiente de objetivo.** Ver o progresso motiva a ir até o fim (Kivetz, Urminsky e Zheng, 2006). No hero, as 5 bolinhas mostram em que passo a trava está enquanto a pessoa rola.
9. **Total sempre à vista na loja.** Pesquisas de checkout do Baymard Institute mostram que esconder o total e o caminho para o carrinho no celular aumenta o abandono. A barra fixa mostra o total e leva ao pedido com um toque; ela some quando o resumo já está na tela.
10. **Velocidade.** Mais da metade das visitas no celular é abandonada quando a página demora mais de 3 segundos (Google, 2016). O vídeo só baixa quando aparece e pausa fora da tela; a cena 3D usa menos pixels e sombra mais leve no celular; o balanço automático da peça desenha no máximo 25 quadros por segundo; as bolhas grandes e o desfoque saem no celular.
11. **Primeira impressão.** A opinião sobre a aparência se forma em cerca de 50 milissegundos (Lindgaard et al., 2006). O título do topo virou um bloco de 3 linhas que ocupam a largura toda ("A SUA VAGA / SEMPRE LIVRE / TODO DIA"), e a peça 3D ganhou todo o espaço que sobra.
12. **iPhone com entalhe.** `viewport-fit=cover` e `env(safe-area-inset-*)` mantêm topo e barras longe do entalhe e da barra de gestos.
13. **Acessibilidade de movimento.** Quem pede menos animação no sistema (`prefers-reduced-motion`) não vê rolagem suave, balanço nem vídeo tocando sozinho.

## Onde está no código

- `site/vaga-lock.css`: o bloco "CELULAR — passada de usabilidade" no fim do arquivo.
- `site/vaga-lock-3d.js`: `fitWall()` (título que preenche a largura), `fitDist()` (a peça cabe no palco) e a economia de bateria.
- `site/loja/loja.js`: a barra fixa (`.vl-barra`).
- `site/index.html`: o vídeo que escolhe a versão quadrada no celular e só carrega quando aparece.
