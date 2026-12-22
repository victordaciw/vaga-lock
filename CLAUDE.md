# Para o Claude que abrir este repositório

Aqui está o site da **Vaga Lock**, a trava de vaga em aço, que o Victor Daciw está fazendo. Começou na sessão "Vaga Lock" de 28 e 29/11/2026.

Comece pelo `README.md` e por `docs/vaga-lock-a-peca.md`, que explica a peça.

## Regras

- O repositório é **público** (decisão do Victor em 29/11/2026). Não suba aqui senha, chave, dado de cliente nem endereço.
- O domínio vagalock.com.br, impresso na peça, está na conta da Hostinger do Victor (confirmado em 08/12/2026) e passa a apontar para este site. O site antigo da peça nunca respondeu. Por isso medidas, preço, instalação, garantia e contatos continuam "a confirmar" no documento. Não invente esses dados.
- O fundo do site é **branco**. Em 29/11 o Victor testou um fundo animado vermelho (ShaderGradient) e não gostou. Desde 22/12/2026, só a seção do vídeo e o rodapé são escuros (ver "Visual").
- O logo foi feito à mão em SVG (`logo/`), com a fonte Anton convertida em curvas. O ícone é a própria peça.
- A terceira linha do hero era "PRA VOCÊ"; virou "TODO DIA" porque o acento do Ê batia no "LIVRE" de cima.
- O Victor escreve em português, direto e sem jargão. Mostre resultado com print ou vídeo.

## Como o hero funciona

- `site/vaga-lock-3d.js`: a peça inteira em código (arco, faixas refletivas, bases com dobradiça, garfo, haste telescópica, ponteira de borracha, cadeado). As medidas estão no topo do arquivo, estimadas pelos vídeos.
- A rolagem vai de 0 a 1 dentro de `.vl-track` (320 vh); o hero fica preso no topo. Fases: 0–0,08 deitada; 0,08–0,66 o arco levanta e a haste vem junto; 0,66–0,85 em pé; 0,85–0,97 o cadeado entra.
- A haste nunca sai do garfo (corrigido em 22/12/2026, como nas fotos da peça):
  - a base dela fica atrás das bases do arco, e o arco tomba para a frente;
  - o tubo grosso, com a ponteira, fica em cima, preso no pino do garfo, e corre sobre o fino, que sai da base;
  - o cadeado entra perto do topo da haste.
- three.js r160 e as fontes estão dentro de `site/vendor/` e `site/fonts/`: o site não depende de CDN.

## O vídeo

- `previas/vaga-lock-cinematico.mp4` (25,5 s, 16:9): 5 planos do Higgsfield, trilha composta em código (sem direito autoral) e o logo no fim. Os clipes ficam em `previas/higgsfield/clipes/`.
- Para remontar, rode `python3 ferramentas/video/montar.py`.
  - Ele compõe a trilha, junta os planos e grava o vídeo do site e o quadrado do celular, com as capas (`site/media/`).
  - Os trechos de cada plano e o momento do estalo do cadeado ficam no topo do script.
- Corrigido em duas rodadas em 22/12/2026 (detalhes e créditos em `previas/higgsfield/roteiro.md`):
  - o cadeado só aparece com a trava armada;
  - a haste vem presa no garfo pelo pino, de fábrica ("já vem chumbada", nas palavras do Victor), e nunca sobe sozinha nem encaixa;
  - o plano 3 mostra o garfo com a haste já presa, parado: só a câmera anda;
  - o cadeado passa pelo furo da haste, como nas fotos IMG_1863, IMG_1864 e IMG_1870: o corpo fica de um lado da haste e a curva do arco sai do outro;
  - o cadeado fecha na mão;
  - o endereço na barra é ".com.br".
- Ficou uma diferença da peça real, que o Victor decidiu deixar em 22/12/2026. Não ofereça refazer: no plano 2, a base da haste aparece na frente do arco (na peça, ela fica atrás).
- No site, a seção `#como-funciona` mostra a versão leve (`site/media/`), muda, com botão para ligar o som.
  - Ao trocar o vídeo, mude o `?v=` dos quatro endereços dele no `index.html`. Senão, quem já viu o site pode continuar vendo o antigo.
- As fotos dos passos 1 a 4 e a da história (`site/img/`) são quadros dos planos 1 a 5. A do passo 4 é o último quadro do plano 4, com o cadeado fechado pelo furo. Se refizer um plano, corte de novo a foto dele e mude o `?v=` dela no `index.html`.

## As seções depois do vídeo

- `#historia` (Como funciona + A história): estilo editorial do guia "General Intelligence Company" que o Victor mandou em 30/11 (tokens em `.ed` no CSS). As fontes exclusivas do guia (ppmondwest, af) foram trocadas pelas substitutas que o próprio guia indica: Fraunces e Inter.
- A história do "Ricardo, vaga 6" é **ficção** pedida pelo Victor e está marcada no site como personagem. Não transformar em depoimento real.
  - Até 21/12/2026 o personagem se chamava Marcelo. O nome foi trocado a pedido: não volte a usar "Marcelo".
- Textos da peça pedidos em 21/12/2026 (bloco azul):
  - são "duas faixas refletivas de segurança" (pedido de 22/12/2026, no passo 2, na lista do vídeo e no bloco azul), "com aprovação dos órgãos regulamentadores". O site não cita a marca da fita (Avery Dennison) nem o Senatran, embora os dois apareçam impressos na faixa (`docs/vaga-lock-a-peca.md`);
  - as três bases ficam "presas no chão, com dobradiça e parafusos".
- O plano 5 antigo do Higgsfield (até 21/12/2026) escrevia ".com.jr" na barra. O de agora já diz ".com.br", mas confira o texto antes de usar quadros de qualquer plano gerado.
- **A loja está fora do ar desde 15/12/2026**, a pedido do Victor. Ele vai vender as primeiras peças por conta própria e ainda não tem CNPJ.
  - O site não mostra preço, montagem, cadeado nem carrinho, nem no celular nem no computador.
  - O trecho tirado e o passo a passo para voltar estão em `guardado/loja.html`.
  - `pages.yml` não publica `site/loja/` (a linha `rm -rf _publicado/loja`).
  - Não ponha a loja de volta sem o Victor pedir.
- **Solicitação e WhatsApp (desde 17/12/2026).** No lugar da loja, o site pede contato.
  - O WhatsApp da Vaga Lock é (19) 98603-9773: botão verde flutuante em todas as telas, link no rodapé e atalho no formulário.
  - "Quero a minha" (menu e bloco azul) leva ao formulário `#solicitar`: nome, WhatsApp, cidade, quantas vagas e mensagem.
  - As respostas vão por e-mail pelo FormSubmit (formsubmit.co: grátis, sem servidor nosso), para o e-mail que o Victor passou em 17/12.
  - O Victor pediu que o envio fosse secreto. Por isso o e-mail não aparece na página e não deve ser escrito em lugar nenhum deste repositório: ele fica só em `site/solicitar.js`, em base64. Como o repositório é público, quem ler o código consegue decodificar. Dava para trocá-lo pelo código que o FormSubmit manda no e-mail de ativação, mas em 17/12 o Victor escolheu deixar como está: não ofereça a troca de novo.
  - Ativação: a de 19/12/2026 não valeu (em 21/12 o FormSubmit respondia "This form needs Activation"). O Victor ativou de novo em 21/12, e o teste do Claude das 17h30, feito no site no ar, foi aceito ("The form was submitted successfully") e chegou no e-mail, segundo o Victor. Se o endereço de destino mudar, o FormSubmit pede a ativação de novo.
  - Para testar daqui, o ambiente da sessão precisa liberar o formsubmit.co (o Victor liberou em 21/12).
  - Em 21/12 o FormSubmit estava lento e instável: de 40 a 100 segundos para responder, às vezes com erro 500 ou 522. Por isso, depois de 15 s de espera, o formulário já mostra o botão do WhatsApp; o envio continua e o aviso troca sozinho quando ele responde.
  - Se o envio falhar, a pessoa vê um botão com a solicitação pronta para mandar pelo WhatsApp.
  - Enquanto a pessoa digita no formulário, o botão flutuante sai da frente.
- **Parceiros (desde 22/12/2026).** A seção `#parceiros`, depois da solicitação, cadastra quem quer ser representante ou instalador.
  - Os botões "Quero ser representante" e "Quero ser instalador" marcam a opção no formulário `#cadastro`.
  - O formulário pede o tipo, o nome completo, o WhatsApp, a cidade e o estado, e nada mais (pedido de 21/12).
  - Vai pelo mesmo FormSubmit e para o mesmo e-mail da solicitação, com o assunto "Novo representante (ou instalador) pelo site Vaga Lock". O código dos dois formulários é o mesmo, em `site/solicitar.js`.
  - O representante recebe uma tabela de preço própria e o instalador, dicas de como mexer na peça. Isso é feito pelo WhatsApp, fora do site: o site não mostra preço.
  - O rodapé tem o link "Seja parceiro".
  - Teste de 22/12/2026, feito pelo Claude no site no ar: o FormSubmit aceitou em 2 s, sem pedir nova ativação, e o e-mail chegou, segundo o Victor.
- Quando a loja voltar:
  - preços em `site/loja/precos.js` (fonte única, usada também pelo servidor em `worker/`);
  - frete grátis em `site/loja/regiao.js`;
  - sem `API` em `site/loja/config.js`, o pedido fecha no WhatsApp.

## Visual (escolhido em 22/12/2026)

- Na revisão de 21/12/2026 o site foi chamado de "muito branco" e "muito simples". O Victor viu três versões no ar e escolheu a B, "Garagem":
  - logo depois do topo corre uma faixa vermelha com frases que já estão no site. Ela é enfeite (`aria-hidden`), para com o mouse em cima e fica parada para quem pede menos movimento;
  - a seção do vídeo é escura (`--vl-escuro`), com brilho vermelho atrás do vídeo e as linhas amarelas da vaga no chão;
  - os cartões do vídeo e o rodapé levam as listras da faixa refletiva (`--vl-listra`);
  - o rodapé é escuro e fecha com "Sua vaga sempre livre, todo dia", com o logo para fundo escuro (`logo/vaga-lock-horizontal-sobre-escuro.svg`).
- Ficaram de fora a A (só a faixa, com o resto branco) e a C (fitas cruzadas e o bloco azul em vermelho).
- O sobretítulo e o título do vídeo usam as classes `--escuro`. "Peça a sua" e "Seja parceiro" usam as mesmas classes no fundo claro: não mude a cor delas sem o `--escuro`, senão o título some no claro.

## Celular

- Passada de usabilidade em 30/11/2026: regras, fontes e números em `docs/celular.md`. Antes de mexer no layout do celular, leia esse arquivo e confira em 360, 390 e 430 px de largura (nada pode vazar para o lado; toque ≥ 44 px; texto ≥ 16 px).

## Diagramação

- O agente `diagramador` (`.claude/agents/diagramador.md`) passa o site pelo filtro de diagramação.
  - A régua dele é `ferramentas/diagramacao/medir.mjs`.
  - As regras, com a fonte de cada uma, estão em `docs/diagramacao/regras.md`.
  - Antes de mexer no layout, rode a régua e compare com `docs/diagramacao/medicoes/atual.md`: 3 erros e 27 atenções em 6 larguras, em 22/12/2026 à noite, já com a seção de parceiros, o visual B (Garagem) e os textos das duas faixas e da haste. Os 3 erros são dos 4 passos lado a lado em 1440 px, a exceção consciente listada abaixo. A medição de 01/12 (1 erro e 36 atenções) está em `depois.md`.
  - A régua não conta como seção o que é `position: fixed`, como o botão do WhatsApp, nem o enfeite com `aria-hidden`, como a faixa vermelha.
- As escalas ficam no `:root` de `site/vaga-lock.css`. Não use tamanho solto: escolha um degrau.
  - Letra: `--t-rotulo` 12 (13 no celular), `--t-nota` 14, `--t-texto` 16, `--t-lead` 18, `--t-sub` 22, `--t-h3` 28 e `--t-num` 36. Os títulos de vitrine em Anton ficam fora da escala.
  - Respiro de seção: `--secao`, com 112 px no computador e 64 no celular.
  - Raios: `--r-p` 8, `--r-m` 12 e `--r-g` 24.
- O `body` tem entrelinha 1,5. Pílula e botão têm entrelinha própria.
- O cartão compacto (foto pequena ao lado do título) vale só abaixo de 600 px. De 600 a 1279 px os passos ficam 2 por linha, e de 1280 px para cima, 4.
- O menu "Como funciona" leva a `#historia`, a seção que tem esse nome. O vídeo continua em `#como-funciona`.
- Enquanto o Stripe não entra, o botão "Pagamento online" fica desligado e desce para baixo do WhatsApp (CSS `order`). Quando ligar, volta para cima sozinho.
- Exceções conscientes, que a régua aponta e ficam como estão:
  - o hero de ponta a ponta;
  - 3 famílias de letra;
  - 2 estilos de sobretítulo, o da marca e o editorial;
  - os 4 passos lado a lado a partir de 1280 px, com linha de cerca de 30 letras.

## Domínio e publicação

- O site vai ao ar por `.github/workflows/pages.yml`.
  - A rotina pega só a pasta `site/` e a coloca na raiz de **www.vagalock.com.br**.
  - A fonte do Pages ainda é "Deploy from a branch". Por isso, a cada envio o GitHub também publica a raiz do repositório. A rotina espera essa publicação e sai por último, e é a versão dela que fica no ar.
  - Se um dia a fonte virar "GitHub Actions", só a rotina publica.
  - Documentos, vídeos tratados e ferramentas não ficam no domínio.
- O `index.html` da raiz do repositório só leva para `site/`: é o que aparece se a publicação automática ganhar a corrida.
- O domínio está no ar desde 08/12/2026 e vale até 08/12/2027. Ele é ligado pelo arquivo `CNAME` na raiz do repositório. Não apague esse arquivo.
- DNS na Hostinger, histórico e passo a passo: `docs/dominio.md`.
- Os links absolutos do site (canonical, imagem de prévia `img/compartilhar.jpg`) usam `https://www.vagalock.com.br/`.
- O servidor da loja (`worker/wrangler.toml`) aceita pedidos do domínio, com e sem www, e do endereço do GitHub.

## O que falta

- Voltar com a loja quando o Victor tiver o CNPJ (`guardado/loja.html`). O WhatsApp da empresa já existe: (19) 98603-9773.
- Ideia de 21/12/2026: um mapa no site com os representantes e os instaladores mais próximos, com o WhatsApp de cada um.
- Rastrear o que o visitante faz no site (para os anúncios) quando as contas de anúncio existirem.

- Opcional: marcar "Enforce HTTPS" em Settings → Pages. O site já manda para https sozinho.
- Publicar o servidor da loja (Cloudflare) e cadastrar as chaves do Stripe e do Melhor Envio; depois pôr o endereço em `site/loja/config.js`.
- Confirmar o CEP de saída no Cambuí e o peso e as medidas reais da caixa (hoje estimados).
- As fotos que ele tirou (garagem, cadeado, peça armada) nunca chegaram como arquivo, só como imagem no chat.
