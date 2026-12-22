# Vídeo cinematográfico da Vaga Lock: roteiro para o Higgsfield

Formato: **16:9** para a seção do site (e, se quiser, 9:16 para o Instagram). Cada plano é um clipe de 5 s, gerado a partir de uma foto de referência (Image to Video). Depois juntamos os clipes, com música e o logo no fim.

Use o prompt em inglês: os modelos de vídeo entendem melhor.

---

## Plano 1 · Abertura (garagem vazia, a trava deitada)
**Foto de referência:** `4-deitada-vista-de-cima.jpg`
**Movimento de câmera:** Crane Down / Dolly In

> Cinematic slow dolly-in over a clean underground parking garage at night, a glossy red steel parking space barrier lying folded flat on grey concrete, reflective silver and red tape catching a passing headlight, moody cool fluorescent light, shallow depth of field, anamorphic lens flare, 35mm film grain, ultra realistic, product commercial.

## Plano 2 · O arco levanta
**Foto de referência:** `1-render-3d-armada.png`
**Movimento:** Low angle / Arc right

> Low-angle cinematic shot of a red powder-coated steel U-shaped parking barrier rising from the floor and locking upright, slow motion, crisp reflections on the glossy red paint, white text "www.vagalock.com.br" on the top bar, dust particles in the light, dark garage background with soft bokeh, high-end automotive commercial look.

## Plano 3 · A haste encaixa no garfo (macro)
**Foto de referência:** `2-estacionamento-armada.jpg`
**Movimento:** Macro / Rack focus

> Extreme macro shot of a red steel telescopic support bar sliding up into a red metal bracket under the top bar, black rubber cap clicking into place, rack focus from the bracket to the white lettering "vagalock.com.br", glossy paint highlights, cinematic shallow depth of field, slow motion.

## Plano 4 · O cadeado fecha
**Foto de referência:** `3-cadeado-de-perto.jpg`
**Movimento:** Macro / Dolly In

> Macro close-up of a brass padlock shackle snapping shut through the hole of a red steel bar, brushed brass texture, chrome shackle reflections, satisfying lock moment, slow motion, warm key light, dark background, premium product commercial.

## Plano 5 · Fechamento (a vaga guardada)
**Foto de referência:** `2-estacionamento-armada.jpg` (ou uma foto da garagem)
**Movimento:** Dolly Out / Crane Up

> Slow cinematic pull-back revealing a red Vaga Lock parking barrier standing locked in the middle of an empty marked parking space, other cars parked around, yellow floor lines, calm evening light, reflective tape glowing, sense of security, ultra realistic, 35mm.

---

**Fim:** tela branca com o logo `logo/vaga-lock-horizontal.png` e "www.vagalock.com.br". Eu monto essa parte aqui.

**Dicas no Higgsfield:**
- Modelo de vídeo com Image to Video (o mais novo que tiver na sua conta), 5 s, 1080p.
- Se a peça deformar (o arco entortar, letra errada), gere de novo ou corte o trecho; letra pequena costuma sair errada, por isso o close do texto vem da foto real.
- Baixe os clipes e me mande aqui pelo clipe do chat: eu junto, corrijo a cor para bater com o site e ponho a trilha e o logo.

---

## Correções de 22/12/2026

Na revisão de 21/12/2026, o vídeo tinha quatro erros sobre a peça:

1. O cadeado aparecia com a trava deitada e levantando (planos 1 e 2). Na peça real, ele só entra depois que ela está armada.
2. No plano 3, a haste subia e entrava no garfo por baixo. Na peça real, a haste fica sempre presa no garfo e acompanha o arco quando ele levanta e abaixa.
3. O plano 4 mostrava o cadeado já fechado. Faltava mostrar o cadeado entrando para travar.
4. No plano 5, o cadeado estava torto, e a barra dizia ".com.jr".

O que foi feito, com 50 créditos:

| Plano | Correção | Ferramenta |
|---|---|---|
| 1 e 2 | O cadeado foi apagado, e o resto ficou igual. | FLUX 3 Video Edit, 5 créditos cada |
| 3 | O mesmo clipe, usado só a partir de 1,5 s, quando a haste já está no garfo. | Corte na montagem |
| 4 | Refeito: uma mão fecha o cadeado. O plano termina no primeiro quadro do plano 5, então a câmera fecha o cadeado e se afasta sem corte. | Seedance 2.6, 720p, 35 créditos |
| 5 | O cadeado ficou reto, e a barra passou a dizer ".com.br". | FLUX 3 Video Edit, 5 créditos |

- Os clipes em `clipes/` são os novos. Os antigos continuam no histórico do git.
- A montagem é feita por `ferramentas/video/montar.py`. Ele refaz a trilha com um impacto em cada corte e com o estalo no momento em que o cadeado fecha.
- Nos planos 4 e 5, o arco do cadeado abraça a haste pela frente, como no plano 4 antigo, que foi aprovado na revisão. Na peça real, ele passa pelo furo da haste. Corrigido na segunda rodada, abaixo.
- No plano 2, a base da haste aparece na frente do arco. Na peça real ela fica atrás, do lado contrário ao letreiro: o arco tomba para a frente e a haste deita dentro do U (fotos IMG_1853 a IMG_1857 e IMG_1869). A revisão não apontou isso, e em 22/12/2026 o Victor decidiu deixar o plano como está. O hero 3D do site já segue a peça real.

## Segunda rodada de 22/12/2026, à noite

Na revisão da noite, com prints do site, o Victor apontou dois erros:

1. O cadeado passa pelo furo no meio da haste. A foto do passo 4 e os planos 4 e 5 mostravam o arco do cadeado abraçando a haste por fora.
2. O plano 3 ainda mostrava a haste se encaixando no garfo. Na peça real, ela já vem presa no garfo ("ela já vem chumbada").

O que foi feito, com 107,25 créditos:

| Plano | Correção | Ferramenta |
|---|---|---|
| 3 | Novo. Começa no quadro do plano 3 antigo em que a haste já está presa pelo pino e termina num quadro mais de perto. Nada se mexe, só a câmera se aproxima. | Seedance 2.6, 720p, primeiro e último quadro, 35 créditos |
| 4 | Novo. A mão segura o cadeado aberto, com o arco já passando pelo furo da haste, e fecha. O estalo cai em 1,65 s do plano. | Nano Banana 3 para os dois quadros, 0,75 crédito cada, e Seedance 2.6, 35 créditos |
| 5 | Novo. Sai do cadeado fechado pelo furo e abre até a peça armada. O último quadro é o do plano 5 antigo, só com o cadeado corrigido. | Nano Banana 3 com máscara, 0,75 crédito, e Seedance 2.6, 35 créditos |

- Os quadros foram feitos a partir das fotos reais IMG_1863, IMG_1864 e IMG_1870, que mostram o cadeado passando pelo furo: o corpo fica pendurado de um lado da haste e a curva do arco sai do outro.
- No quadro final do plano 5, a máscara deixou o resto da imagem igual, inclusive o ".com.br" da barra.
- O último quadro do plano 4 é o primeiro do plano 5, então a montagem não precisa mais do zoom de 3% no plano 4.
- As fotos do passo 3, do passo 4 e da história, no site, saíram dos planos novos.
- O plano 2 continua como estava (a base da haste aparece na frente do arco), por decisão do Victor.

Pedidos usados (resumidos):

- Plano 3: "The post is permanently bolted in place: nothing moves at all, no part slides, rises, rotates or fits into place. Only the camera moves: a slow, smooth, steady push-in toward the pin and the rubber cap."
- Plano 4: "The steel shackle already passes through a hole drilled sideways through the red steel post. The hand pushes the brass body up and to the right until the shackle tip goes into the body and the padlock clicks shut. Then the fingers let go. The post never moves."
- Plano 5: "It starts on a close-up of a brass padlock whose steel shackle passes through a hole drilled sideways through a red steel post. The camera smoothly pulls back and rises a little, revealing the whole barrier. The padlock stays through the hole the whole time."
