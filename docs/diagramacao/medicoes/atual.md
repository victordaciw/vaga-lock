# Diagramação medida: site local (python3 -m http.server dentro de site/)

Medido em 2026-12-22 19:24 UTC, nas larguras 360, 390, 430, 820, 1024, 1440 px. Regras e fontes: `docs/diagramacao/regras.md`. Já com as duas faixas refletivas de segurança, o passo 3 sem a primeira frase e as fotos novas dos passos 3 e 4 e da história (22/12/2026, à noite). Na medição anterior, do mesmo dia, eram 1 erro e 31 atenções; agora são 3 erros e 27 atenções. Os 3 erros estão todos em 1440 px, nos 4 passos lado a lado, que são uma exceção consciente (linha de cerca de 30 letras): com os textos novos, os passos 2 e 3 ficaram com 28 e 30 letras por linha e passaram de atenção para erro. As fotos (`tela-`, `pagina-`, `marcado-<largura>.png`) não estão no repositório; rode a régua para gerá-las.

## Resumo

| Regra | 360 px | 390 px | 430 px | 820 px | 1024 px | 1440 px |
|---|---|---|---|---|---|---|
| D01 Medida da linha | ok | ok | ok | ok | 2 atenção | **3 erros** + 1 |
| D02 Entrelinha do texto corrido | ok | ok | ok | ok | ok | ok |
| D03 Entrelinha dos títulos | ok | ok | ok | ok | ok | ok |
| D04 Tamanho mínimo da letra | ok | ok | ok | ok | ok | ok |
| D05 Escala de tamanhos | ok | ok | ok | ok | ok | ok |
| D06 Famílias de letra | 1 atenção | 1 atenção | 1 atenção | 1 atenção | 1 atenção | 1 atenção |
| D07 Pesos | ok | ok | ok | ok | ok | ok |
| D08 Caixa-alta | ok | ok | ok | ok | ok | ok |
| D09 Espacejamento entre letras | ok | ok | ok | ok | ok | ok |
| D10 Viúvas | ok | ok | 1 atenção | 1 atenção | ok | 1 atenção |
| D11 Alinhamento do texto | ok | ok | ok | ok | ok | ok |
| D12 Contraste | ok | ok | ok | ok | ok | ok |
| D13 Alvos de toque | ok | ok | ok | ok | ok | ok |
| D14 Vazamento lateral | ok | ok | ok | ok | ok | ok |
| D15 Escala de espaçamento | 1 atenção | 1 atenção | 1 atenção | 1 atenção | 1 atenção | 1 atenção |
| D16 Ritmo entre seções | ok | ok | ok | ok | ok | ok |
| D17 Proximidade dos títulos | ok | ok | ok | ok | ok | ok |
| D18 Sobretítulos | 1 atenção | 1 atenção | 1 atenção | 1 atenção | 1 atenção | 1 atenção |
| D19 Alinhamentos e colunas | ok | ok | ok | ok | ok | 1 atenção |
| D20 Raio dentro de raio | ok | ok | ok | ok | ok | ok |
| D21 Legendas | ok | ok | ok | ok | ok | ok |
| D22 Imagens | ok | ok | ok | ok | ok | ok |
| D23 Preços | ok | ok | ok | ok | ok | ok |
| D24 Logo | ok | ok | ok | ok | ok | ok |
| D25 Hierarquia dos botões | ok | ok | ok | ok | ok | ok |
| D26 Parágrafos | ok | ok | ok | ok | ok | ok |
| D27 Hierarquia dos títulos | ok | ok | ok | ok | 1 atenção | 1 atenção |
| D28 Idioma | ok | ok | ok | ok | ok | ok |
| D29 Raios de canto | ok | ok | ok | ok | ok | ok |
| D30 Mesma classe, estilos diferentes | ok | ok | ok | ok | ok | ok |

Total: 360 px: 0 erros, 3 atenções · 390 px: 0 erros, 3 atenções · 430 px: 0 erros, 4 atenções · 820 px: 0 erros, 4 atenções · 1024 px: 0 erros, 6 atenções · 1440 px: 3 erros, 7 atenções

## Números

### 360 px (celular)

- Página: 360 × 9128 px (na foto, a trilha de rolagem vl-track foi encolhida).
- Tamanhos de letra (12): 13, 14, 16, 18, 22, 28, 36, 43.2, 46.8, 62.8, 76.2, 98.8 px.
- Famílias: Inter (2314 letras), Anton (256 letras), Fraunces (332 letras). Pesos: Inter 600, Anton 400, Inter 700, Inter 400, Inter 500, Fraunces 400.
- Espaços (20 medidas): 2, 3, 4, 6, 8, 10, 12, 16, 18, 20, 24, 28, 32, 40, 44, 48, 64, 70, 80, 118 px.
- Raios (6): 4, 8, 12, 16, 20, 24 px.
- Seções (respiro topo/base · início do texto): section#topo 10/1260 · x=16; section#como-funciona 64/64 · x=16; section#historia 64/64 · x=16; section#solicitar 64/64 · x=16; section#parceiros 64/64 · x=16; footer#contato 64/32 · x=16.
- Medida da linha (média de caracteres): section#como-funciona > ul.vl-film__points > li 32; section#como-funciona > ul.vl-film__points > li 34; div.ed__wrap > header.ed__head > p.ed__lead 35; li.ed-card > div.ed-card__txt > p 38; li.ed-card > div.ed-card__txt > p 36; li.ed-card > div.ed-card__txt > p 39; li.ed-card > div.ed-card__txt > p 36; article.ed__historia > div.ed__texto > p.ed__serif 31; article.ed__historia > div.ed__texto > p 39; article.ed__historia > div.ed__texto > p 38; article.ed__historia > div.ed__texto > p.ed__nota 32; div.ed-azul > ul.ed-azul__lista > li 31; div.ed-azul > ul.ed-azul__lista > li 33; div.vl-sol__wrap > div.vl-sol__head > p.vl-sol__lead 34; div.vl-sol__wrap > form.vl-sol__form > p.vl-sol__nota 33; div.vl-sol__wrap > div.vl-sol__head > p.vl-sol__lead 35; ul.vl-parc__tipos > li.vl-parc__tipo > p 34; ul.vl-parc__tipos > li.vl-parc__tipo > p 31; form#cadastro > p.vl-sol__nota 33.
- Entrelinha do texto corrido: section#como-funciona > ul.vl-film__points > li 1.5; section#como-funciona > ul.vl-film__points > li 1.5; div.ed__wrap > header.ed__head > p.ed__lead 1.5; li.ed-card > div.ed-card__txt > p 1.5; li.ed-card > div.ed-card__txt > p 1.5; li.ed-card > div.ed-card__txt > p 1.5; li.ed-card > div.ed-card__txt > p 1.5; article.ed__historia > div.ed__texto > p.ed__serif 1.4; article.ed__historia > div.ed__texto > p 1.5; article.ed__historia > div.ed__texto > p 1.5; article.ed__historia > div.ed__texto > p.ed__nota 1.5; div.ed-azul > ul.ed-azul__lista > li 1.5; div.ed-azul > ul.ed-azul__lista > li 1.5; div.vl-sol__wrap > div.vl-sol__head > p.vl-sol__lead 1.5; div.vl-sol__wrap > form.vl-sol__form > p.vl-sol__nota 1.45; div.vl-sol__wrap > div.vl-sol__head > p.vl-sol__lead 1.5; ul.vl-parc__tipos > li.vl-parc__tipo > p 1.5; ul.vl-parc__tipos > li.vl-parc__tipo > p 1.5; form#cadastro > p.vl-sol__nota 1.45.
- Sobretítulos: section#como-funciona > div.vl-film__head > p.vl-film__kicker.vl-film__kicker--escuro 13px uppercase → 12px até o título; div.ed__wrap > header.ed__head > p.ed__kicker 14px none → 12px até o título; li.ed-card > div.ed-card__txt > span.ed-card__n 14px none → 12px até o título; li.ed-card > div.ed-card__txt > span.ed-card__n 14px none → 12px até o título; li.ed-card > div.ed-card__txt > span.ed-card__n 14px none → 12px até o título; li.ed-card > div.ed-card__txt > span.ed-card__n 14px none → 12px até o título; article.ed__historia > div.ed__texto > p.ed__kicker 14px none → 12px até o título; div.vl-sol__wrap > div.vl-sol__head > p.vl-film__kicker 13px uppercase → 12px até o título; div.vl-sol__wrap > div.vl-sol__head > p.vl-film__kicker 13px uppercase → 12px até o título.
- Botões: “QUERO A MINHA” cheio 157×44; “ROLE E VEJA ARMAR ↓” vidro 210×48; “LIGAR O SOM” vidro 128×44; “Quero a minha →” claro 280×48; “ENVIAR SOLICITAÇÃO →” cheio 294×52; “QUERO SER REPRESENTANTE →” claro 296×48; “QUERO SER INSTALADOR →” claro 296×48; “ENVIAR CADASTRO →” cheio 294×52.
- Alvos de toque menores que 44 px: 8.

### 390 px (celular)

- Página: 390 × 9230 px (na foto, a trilha de rolagem vl-track foi encolhida).
- Tamanhos de letra (12): 13, 14, 16, 18, 22, 28, 36, 46.8, 50.7, 68.5, 83.2, 107.8 px.
- Famílias: Inter (2314 letras), Anton (256 letras), Fraunces (332 letras). Pesos: Inter 600, Anton 400, Inter 700, Inter 400, Inter 500, Fraunces 400.
- Espaços (20 medidas): 2, 3, 4, 6, 8, 10, 12, 16, 19.5, 20, 24, 28, 32, 40, 44, 48, 64, 70, 80, 118 px.
- Raios (6): 4, 8, 12, 16, 20, 24 px.
- Seções (respiro topo/base · início do texto): section#topo 10/1364 · x=16; section#como-funciona 64/64 · x=16; section#historia 64/64 · x=16; section#solicitar 64/64 · x=16; section#parceiros 64/64 · x=16; footer#contato 64/32 · x=16.
- Medida da linha (média de caracteres): section#como-funciona > ul.vl-film__points > li 36; section#como-funciona > ul.vl-film__points > li 40; div.ed__wrap > header.ed__head > p.ed__lead 35; li.ed-card > div.ed-card__txt > p 41; li.ed-card > div.ed-card__txt > p 38; li.ed-card > div.ed-card__txt > p 42; li.ed-card > div.ed-card__txt > p 39; article.ed__historia > div.ed__texto > p.ed__serif 32; article.ed__historia > div.ed__texto > p 43; article.ed__historia > div.ed__texto > p 44; article.ed__historia > div.ed__texto > p.ed__nota 38; div.ed-azul > ul.ed-azul__lista > li 31; div.ed-azul > ul.ed-azul__lista > li 33; div.vl-sol__wrap > div.vl-sol__head > p.vl-sol__lead 37; div.vl-sol__wrap > form.vl-sol__form > p.vl-sol__nota 33; div.vl-sol__wrap > div.vl-sol__head > p.vl-sol__lead 34; ul.vl-parc__tipos > li.vl-parc__tipo > p 39; ul.vl-parc__tipos > li.vl-parc__tipo > p 37; form#cadastro > p.vl-sol__nota 39.
- Entrelinha do texto corrido: section#como-funciona > ul.vl-film__points > li 1.5; section#como-funciona > ul.vl-film__points > li 1.5; div.ed__wrap > header.ed__head > p.ed__lead 1.5; li.ed-card > div.ed-card__txt > p 1.5; li.ed-card > div.ed-card__txt > p 1.5; li.ed-card > div.ed-card__txt > p 1.5; li.ed-card > div.ed-card__txt > p 1.5; article.ed__historia > div.ed__texto > p.ed__serif 1.4; article.ed__historia > div.ed__texto > p 1.5; article.ed__historia > div.ed__texto > p 1.5; article.ed__historia > div.ed__texto > p.ed__nota 1.5; div.ed-azul > ul.ed-azul__lista > li 1.5; div.ed-azul > ul.ed-azul__lista > li 1.5; div.vl-sol__wrap > div.vl-sol__head > p.vl-sol__lead 1.5; div.vl-sol__wrap > form.vl-sol__form > p.vl-sol__nota 1.45; div.vl-sol__wrap > div.vl-sol__head > p.vl-sol__lead 1.5; ul.vl-parc__tipos > li.vl-parc__tipo > p 1.5; ul.vl-parc__tipos > li.vl-parc__tipo > p 1.5; form#cadastro > p.vl-sol__nota 1.45.
- Sobretítulos: section#como-funciona > div.vl-film__head > p.vl-film__kicker.vl-film__kicker--escuro 13px uppercase → 12px até o título; div.ed__wrap > header.ed__head > p.ed__kicker 14px none → 12px até o título; li.ed-card > div.ed-card__txt > span.ed-card__n 14px none → 12px até o título; li.ed-card > div.ed-card__txt > span.ed-card__n 14px none → 12px até o título; li.ed-card > div.ed-card__txt > span.ed-card__n 14px none → 12px até o título; li.ed-card > div.ed-card__txt > span.ed-card__n 14px none → 12px até o título; article.ed__historia > div.ed__texto > p.ed__kicker 14px none → 12px até o título; div.vl-sol__wrap > div.vl-sol__head > p.vl-film__kicker 13px uppercase → 12px até o título; div.vl-sol__wrap > div.vl-sol__head > p.vl-film__kicker 13px uppercase → 12px até o título.
- Botões: “QUERO A MINHA” cheio 157×44; “ROLE E VEJA ARMAR ↓” vidro 210×48; “LIGAR O SOM” vidro 128×44; “Quero a minha →” claro 310×48; “ENVIAR SOLICITAÇÃO →” cheio 324×52; “QUERO SER REPRESENTANTE →” claro 326×48; “QUERO SER INSTALADOR →” claro 326×48; “ENVIAR CADASTRO →” cheio 324×52.
- Alvos de toque menores que 44 px: 8.

### 430 px (celular)

- Página: 430 × 9372 px (na foto, a trilha de rolagem vl-track foi encolhida).
- Tamanhos de letra (12): 13, 14, 16, 18, 22, 28, 36, 51.6, 55.9, 76.1, 92.4, 119.7 px.
- Famílias: Inter (2314 letras), Anton (256 letras), Fraunces (332 letras). Pesos: Inter 600, Anton 400, Inter 700, Inter 400, Inter 500, Fraunces 400.
- Espaços (20 medidas): 2, 3, 4, 6, 8, 10, 12, 16, 20, 21.5, 24, 28, 32, 40, 44, 48, 64, 70, 80, 118 px.
- Raios (6): 4, 8, 12, 16, 20, 24 px.
- Seções (respiro topo/base · início do texto): section#topo 10/1504 · x=16; section#como-funciona 64/64 · x=16; section#historia 64/64 · x=16; section#solicitar 64/64 · x=16; section#parceiros 64/64 · x=16; footer#contato 64/32 · x=16.
- Medida da linha (média de caracteres): section#como-funciona > ul.vl-film__points > li 41; section#como-funciona > ul.vl-film__points > li 43; div.ed__wrap > header.ed__head > p.ed__lead 42; li.ed-card > div.ed-card__txt > p 44; li.ed-card > div.ed-card__txt > p 48; li.ed-card > div.ed-card__txt > p 45; li.ed-card > div.ed-card__txt > p 43; article.ed__historia > div.ed__texto > p.ed__serif 36; article.ed__historia > div.ed__texto > p 47; article.ed__historia > div.ed__texto > p 48; article.ed__historia > div.ed__texto > p.ed__nota 38; div.ed-azul > ul.ed-azul__lista > li 41; div.ed-azul > ul.ed-azul__lista > li 44; div.vl-sol__wrap > div.vl-sol__head > p.vl-sol__lead 42; div.vl-sol__wrap > form.vl-sol__form > p.vl-sol__nota 43; div.vl-sol__wrap > div.vl-sol__head > p.vl-sol__lead 44; ul.vl-parc__tipos > li.vl-parc__tipo > p 39; ul.vl-parc__tipos > li.vl-parc__tipo > p 46; form#cadastro > p.vl-sol__nota 43.
- Entrelinha do texto corrido: section#como-funciona > ul.vl-film__points > li 1.5; section#como-funciona > ul.vl-film__points > li 1.5; div.ed__wrap > header.ed__head > p.ed__lead 1.5; li.ed-card > div.ed-card__txt > p 1.5; li.ed-card > div.ed-card__txt > p 1.5; li.ed-card > div.ed-card__txt > p 1.5; li.ed-card > div.ed-card__txt > p 1.5; article.ed__historia > div.ed__texto > p.ed__serif 1.4; article.ed__historia > div.ed__texto > p 1.5; article.ed__historia > div.ed__texto > p 1.5; article.ed__historia > div.ed__texto > p.ed__nota 1.5; div.ed-azul > ul.ed-azul__lista > li 1.5; div.ed-azul > ul.ed-azul__lista > li 1.5; div.vl-sol__wrap > div.vl-sol__head > p.vl-sol__lead 1.5; div.vl-sol__wrap > form.vl-sol__form > p.vl-sol__nota 1.45; div.vl-sol__wrap > div.vl-sol__head > p.vl-sol__lead 1.5; ul.vl-parc__tipos > li.vl-parc__tipo > p 1.5; ul.vl-parc__tipos > li.vl-parc__tipo > p 1.5; form#cadastro > p.vl-sol__nota 1.45.
- Sobretítulos: section#como-funciona > div.vl-film__head > p.vl-film__kicker.vl-film__kicker--escuro 13px uppercase → 12px até o título; div.ed__wrap > header.ed__head > p.ed__kicker 14px none → 12px até o título; li.ed-card > div.ed-card__txt > span.ed-card__n 14px none → 12px até o título; li.ed-card > div.ed-card__txt > span.ed-card__n 14px none → 12px até o título; li.ed-card > div.ed-card__txt > span.ed-card__n 14px none → 12px até o título; li.ed-card > div.ed-card__txt > span.ed-card__n 14px none → 12px até o título; article.ed__historia > div.ed__texto > p.ed__kicker 14px none → 12px até o título; div.vl-sol__wrap > div.vl-sol__head > p.vl-film__kicker 13px uppercase → 12px até o título; div.vl-sol__wrap > div.vl-sol__head > p.vl-film__kicker 13px uppercase → 12px até o título.
- Botões: “QUERO A MINHA” cheio 157×44; “ROLE E VEJA ARMAR ↓” vidro 210×48; “LIGAR O SOM” vidro 128×44; “Quero a minha →” claro 350×48; “ENVIAR SOLICITAÇÃO →” cheio 364×52; “QUERO SER REPRESENTANTE →” claro 366×48; “QUERO SER INSTALADOR →” claro 366×48; “ENVIAR CADASTRO →” cheio 364×52.
- Alvos de toque menores que 44 px: 8.

### 820 px

- Página: 820 × 9407 px (na foto, a trilha de rolagem vl-track foi encolhida).
- Tamanhos de letra (12): 13, 14, 16, 18, 22, 28, 36, 56, 64, 89.8, 109, 141.2 px.
- Famílias: Inter (2314 letras), Anton (256 letras), Fraunces (332 letras). Pesos: Inter 600, Anton 400, Inter 700, Inter 400, Inter 500, Fraunces 400.
- Espaços (20 medidas): 2, 3, 4, 6, 8, 10, 12, 16, 20, 24, 25.5, 28, 32, 40, 44, 48, 64, 70, 80, 118 px.
- Raios (6): 4, 8, 12, 16, 20, 24 px.
- Seções (respiro topo/base · início do texto): section#topo 10/1454 · x=16; section#como-funciona 64/64 · x=16; section#historia 64/64 · x=16; section#solicitar 64/64 · x=16; section#parceiros 64/64 · x=16; footer#contato 48/32 · x=16.
- Medida da linha (média de caracteres): div.ed__wrap > header.ed__head > p.ed__lead 67; li.ed-card > div.ed-card__txt > p 44; li.ed-card > div.ed-card__txt > p 43; li.ed-card > div.ed-card__txt > p 42; li.ed-card > div.ed-card__txt > p 43; article.ed__historia > div.ed__texto > p.ed__serif 60; article.ed__historia > div.ed__texto > p 75; article.ed__historia > div.ed__texto > p 74; article.ed__historia > div.ed__texto > p.ed__nota 65; div.vl-sol__wrap > div.vl-sol__head > p.vl-sol__lead 48; div.vl-sol__wrap > div.vl-sol__head > p.vl-sol__lead 47; ul.vl-parc__tipos > li.vl-parc__tipo > p 53; ul.vl-parc__tipos > li.vl-parc__tipo > p 60.
- Entrelinha do texto corrido: div.ed__wrap > header.ed__head > p.ed__lead 1.5; li.ed-card > div.ed-card__txt > p 1.5; li.ed-card > div.ed-card__txt > p 1.5; li.ed-card > div.ed-card__txt > p 1.5; li.ed-card > div.ed-card__txt > p 1.5; article.ed__historia > div.ed__texto > p.ed__serif 1.4; article.ed__historia > div.ed__texto > p 1.5; article.ed__historia > div.ed__texto > p 1.5; article.ed__historia > div.ed__texto > p.ed__nota 1.5; div.vl-sol__wrap > div.vl-sol__head > p.vl-sol__lead 1.5; div.vl-sol__wrap > div.vl-sol__head > p.vl-sol__lead 1.5; ul.vl-parc__tipos > li.vl-parc__tipo > p 1.5; ul.vl-parc__tipos > li.vl-parc__tipo > p 1.5.
- Sobretítulos: section#como-funciona > div.vl-film__head > p.vl-film__kicker.vl-film__kicker--escuro 13px uppercase → 12px até o título; div.ed__wrap > header.ed__head > p.ed__kicker 14px none → 12px até o título; li.ed-card > div.ed-card__txt > span.ed-card__n 14px none → 8px até o título; li.ed-card > div.ed-card__txt > span.ed-card__n 14px none → 8px até o título; li.ed-card > div.ed-card__txt > span.ed-card__n 14px none → 8px até o título; li.ed-card > div.ed-card__txt > span.ed-card__n 14px none → 8px até o título; article.ed__historia > div.ed__texto > p.ed__kicker 14px none → 12px até o título; div.vl-sol__wrap > div.vl-sol__head > p.vl-film__kicker 13px uppercase → 12px até o título; div.vl-sol__wrap > div.vl-sol__head > p.vl-film__kicker 13px uppercase → 12px até o título.
- Botões: “QUERO A MINHA” cheio 157×44; “ROLE E VEJA ARMAR ↓” vidro 210×48; “LIGAR O SOM” vidro 128×44; “Quero a minha →” claro 740×48; “ENVIAR SOLICITAÇÃO →” cheio 754×52; “QUERO SER REPRESENTANTE →” claro 488×48; “QUERO SER INSTALADOR →” claro 488×48; “ENVIAR CADASTRO →” cheio 754×52.

### 1024 px

- Página: 1024 × 9180 px (na foto, a trilha de rolagem vl-track foi encolhida).
- Tamanhos de letra (12): 12, 14, 16, 18, 22, 28, 36, 40, 54, 71.7, 81.9, 153.6 px.
- Famílias: Inter (2369 letras), Anton (256 letras), Fraunces (332 letras). Pesos: Inter 600, Anton 400, Inter 700, Inter 400, Inter 500, Fraunces 400.
- Espaços (21 medidas): 4, 8, 10, 11, 12, 16, 20, 24, 25.5, 28, 32, 36, 40, 44, 48, 64, 80, 88, 96, 100, 112 px.
- Raios (6): 4, 8, 12, 16, 20, 24 px.
- Seções (respiro topo/base · início do texto): section#topo 16/2004 · x=16; section#como-funciona 112/112 · x=16; section#historia 112/112 · x=16; section#solicitar 112/112 · x=16; section#parceiros 112/112 · x=16; footer#contato 44/40 · x=16.
- Medida da linha (média de caracteres): section#como-funciona > ul.vl-film__points > li 32; section#como-funciona > ul.vl-film__points > li 34; div.ed__wrap > header.ed__head > p.ed__lead 67; li.ed-card > div.ed-card__txt > p 59; li.ed-card > div.ed-card__txt > p 54; li.ed-card > div.ed-card__txt > p 55; li.ed-card > div.ed-card__txt > p 56; article.ed__historia > div.ed__texto > p 61; article.ed__historia > div.ed__texto > p 61; article.ed__historia > div.ed__texto > p.ed__nota 43; div.ed-azul > ul.ed-azul__lista > li 41; div.ed-azul > ul.ed-azul__lista > li 44; div.vl-sol__wrap > div.vl-sol__head > p.vl-sol__lead 48; div.vl-sol__wrap > form.vl-sol__form > p.vl-sol__nota 45; div.vl-sol__wrap > div.vl-sol__head > p.vl-sol__lead 47; ul.vl-parc__tipos > li.vl-parc__tipo > p 48; ul.vl-parc__tipos > li.vl-parc__tipo > p 51; form#cadastro > p.vl-sol__nota 54.
- Entrelinha do texto corrido: section#como-funciona > ul.vl-film__points > li 1.5; section#como-funciona > ul.vl-film__points > li 1.5; div.ed__wrap > header.ed__head > p.ed__lead 1.5; li.ed-card > div.ed-card__txt > p 1.5; li.ed-card > div.ed-card__txt > p 1.5; li.ed-card > div.ed-card__txt > p 1.5; li.ed-card > div.ed-card__txt > p 1.5; article.ed__historia > div.ed__texto > p 1.5; article.ed__historia > div.ed__texto > p 1.5; article.ed__historia > div.ed__texto > p.ed__nota 1.5; div.ed-azul > ul.ed-azul__lista > li 1.5; div.ed-azul > ul.ed-azul__lista > li 1.5; div.vl-sol__wrap > div.vl-sol__head > p.vl-sol__lead 1.5; div.vl-sol__wrap > form.vl-sol__form > p.vl-sol__nota 1.45; div.vl-sol__wrap > div.vl-sol__head > p.vl-sol__lead 1.5; ul.vl-parc__tipos > li.vl-parc__tipo > p 1.5; ul.vl-parc__tipos > li.vl-parc__tipo > p 1.5; form#cadastro > p.vl-sol__nota 1.45.
- Sobretítulos: section#como-funciona > div.vl-film__head > p.vl-film__kicker.vl-film__kicker--escuro 12px uppercase → 12px até o título; div.ed__wrap > header.ed__head > p.ed__kicker 14px none → 12px até o título; li.ed-card > div.ed-card__txt > span.ed-card__n 14px none → 8px até o título; li.ed-card > div.ed-card__txt > span.ed-card__n 14px none → 8px até o título; li.ed-card > div.ed-card__txt > span.ed-card__n 14px none → 8px até o título; li.ed-card > div.ed-card__txt > span.ed-card__n 14px none → 8px até o título; article.ed__historia > div.ed__texto > p.ed__kicker 14px none → 12px até o título; div.vl-sol__wrap > div.vl-sol__head > p.vl-film__kicker 12px uppercase → 12px até o título; div.vl-sol__wrap > div.vl-sol__head > p.vl-film__kicker 12px uppercase → 12px até o título.
- Botões: “QUERO A MINHA” cheio 140×31; “ROLE E VEJA ARMAR ↓” vidro 190×37; “LIGAR O SOM” vidro 121×36; “Quero a minha →” claro 175×42; “ENVIAR SOLICITAÇÃO →” cheio 406×52; “QUERO SER REPRESENTANTE →” claro 284×48; “QUERO SER INSTALADOR →” claro 253×48; “ENVIAR CADASTRO →” cheio 406×52.

### 1440 px

- Página: 1440 × 8647 px (na foto, a trilha de rolagem vl-track foi encolhida).
- Tamanhos de letra (12): 12, 14, 16, 18, 22, 28, 36, 40, 54, 100.8, 115.2, 216 px.
- Famílias: Inter (2369 letras), Anton (256 letras), Fraunces (332 letras). Pesos: Inter 600, Anton 400, Inter 700, Inter 400, Inter 500, Fraunces 400.
- Espaços (22 medidas): 4, 8, 10, 11, 12, 16, 20, 24, 28, 32, 36, 40, 44, 48, 50.5, 64, 80, 88, 96, 104, 112, 120 px.
- Raios (6): 4, 8, 12, 16, 20, 24 px.
- Seções (respiro topo/base · início do texto): section#topo 16/2004 · x=16; section#como-funciona 106/112 · x=120; section#historia 112/112 · x=120; section#solicitar 106/112 · x=120; section#parceiros 112/112 · x=120; footer#contato 35/40 · x=120.
- Medida da linha (média de caracteres): section#como-funciona > ul.vl-film__points > li 41; section#como-funciona > ul.vl-film__points > li 40; div.ed__wrap > header.ed__head > p.ed__lead 67; li.ed-card > div.ed-card__txt > p 29; li.ed-card > div.ed-card__txt > p 28; li.ed-card > div.ed-card__txt > p 30; li.ed-card > div.ed-card__txt > p 31; article.ed__historia > div.ed__texto > p 75; article.ed__historia > div.ed__texto > p 74; article.ed__historia > div.ed__texto > p.ed__nota 65; div.ed-azul > ul.ed-azul__lista > li 55; div.ed-azul > ul.ed-azul__lista > li 49; div.vl-sol__wrap > div.vl-sol__head > p.vl-sol__lead 48; div.vl-sol__wrap > div.vl-sol__head > p.vl-sol__lead 47; ul.vl-parc__tipos > li.vl-parc__tipo > p 53; ul.vl-parc__tipos > li.vl-parc__tipo > p 60.
- Entrelinha do texto corrido: section#como-funciona > ul.vl-film__points > li 1.5; section#como-funciona > ul.vl-film__points > li 1.5; div.ed__wrap > header.ed__head > p.ed__lead 1.5; li.ed-card > div.ed-card__txt > p 1.5; li.ed-card > div.ed-card__txt > p 1.5; li.ed-card > div.ed-card__txt > p 1.5; li.ed-card > div.ed-card__txt > p 1.5; article.ed__historia > div.ed__texto > p 1.5; article.ed__historia > div.ed__texto > p 1.5; article.ed__historia > div.ed__texto > p.ed__nota 1.5; div.ed-azul > ul.ed-azul__lista > li 1.5; div.ed-azul > ul.ed-azul__lista > li 1.5; div.vl-sol__wrap > div.vl-sol__head > p.vl-sol__lead 1.5; div.vl-sol__wrap > div.vl-sol__head > p.vl-sol__lead 1.5; ul.vl-parc__tipos > li.vl-parc__tipo > p 1.5; ul.vl-parc__tipos > li.vl-parc__tipo > p 1.5.
- Sobretítulos: section#como-funciona > div.vl-film__head > p.vl-film__kicker.vl-film__kicker--escuro 12px uppercase → 12px até o título; div.ed__wrap > header.ed__head > p.ed__kicker 14px none → 12px até o título; li.ed-card > div.ed-card__txt > span.ed-card__n 14px none → 8px até o título; li.ed-card > div.ed-card__txt > span.ed-card__n 14px none → 8px até o título; li.ed-card > div.ed-card__txt > span.ed-card__n 14px none → 8px até o título; li.ed-card > div.ed-card__txt > span.ed-card__n 14px none → 8px até o título; article.ed__historia > div.ed__texto > p.ed__kicker 14px none → 12px até o título; div.vl-sol__wrap > div.vl-sol__head > p.vl-film__kicker 12px uppercase → 12px até o título; div.vl-sol__wrap > div.vl-sol__head > p.vl-film__kicker 12px uppercase → 12px até o título.
- Botões: “QUERO A MINHA” cheio 140×31; “ROLE E VEJA ARMAR ↓” vidro 190×37; “LIGAR O SOM” vidro 121×36; “Quero a minha →” claro 175×42; “ENVIAR SOLICITAÇÃO →” cheio 510×52; “QUERO SER REPRESENTANTE →” claro 284×48; “QUERO SER INSTALADOR →” claro 253×48; “ENVIAR CADASTRO →” cheio 510×52.

## Achados

Cada achado tem um número (E = erro, A = atenção). Os mesmos números aparecem em `marcado-<largura>.png`.

### 360 px

- **A1** · D06 Famílias de letra · atenção: 3 famílias de letra (Inter, Anton, Fraunces); só se cada uma tiver um papel claro
- **A2** · D15 Escala de espaçamento · atenção: 7 medidas de espaço fora da grade de 4 px: 2 (section#topo > div.vl-hero > div.vl-hero__stage (margin-top)); 3 (div.vl-hero > header.vl-hero__nav > nav.vl-nav-glass (padding-top)); 6 (section#topo > div.vl-hero > ol.vl-steps (padding-left)); 10 (section#topo > div.vl-hero > header.vl-hero__nav (padding-top)); 18 (div.vl-hero > h1.vl-hero__wall > span.l1 (row-gap)); 70 (section#topo > div.vl-hero (padding-top)); 118 (section#topo > div.vl-hero (padding-bottom))
- **A3** · D18 Sobretítulos · atenção: 3 estilos de sobretítulo acima de h2: section#como-funciona > div.vl-film__head > p.vl-film__kicker.vl-film__kicker--escuro (13px, caixa-alta, 12px até o título); div.ed__wrap > header.ed__head > p.ed__kicker (14px, caixa normal, 12px até o título); article.ed__historia > div.ed__texto > p.ed__kicker (14px, caixa normal, 12px até o título); div.vl-sol__wrap > div.vl-sol__head > p.vl-film__kicker (13px, caixa-alta, 12px até o título)

### 390 px

- **A1** · D06 Famílias de letra · atenção: 3 famílias de letra (Inter, Anton, Fraunces); só se cada uma tiver um papel claro
- **A2** · D15 Escala de espaçamento · atenção: 7 medidas de espaço fora da grade de 4 px: 2 (section#topo > div.vl-hero > div.vl-hero__stage (margin-top)); 3 (div.vl-hero > header.vl-hero__nav > nav.vl-nav-glass (padding-top)); 6 (section#topo > div.vl-hero > ol.vl-steps (padding-left)); 10 (section#topo > div.vl-hero > header.vl-hero__nav (padding-top)); 19.5 (div.vl-hero > h1.vl-hero__wall > span.l1 (row-gap)); 70 (section#topo > div.vl-hero (padding-top)); 118 (section#topo > div.vl-hero (padding-bottom))
- **A3** · D18 Sobretítulos · atenção: 3 estilos de sobretítulo acima de h2: section#como-funciona > div.vl-film__head > p.vl-film__kicker.vl-film__kicker--escuro (13px, caixa-alta, 12px até o título); div.ed__wrap > header.ed__head > p.ed__kicker (14px, caixa normal, 12px até o título); article.ed__historia > div.ed__texto > p.ed__kicker (14px, caixa normal, 12px até o título); div.vl-sol__wrap > div.vl-sol__head > p.vl-film__kicker (13px, caixa-alta, 12px até o título)

### 430 px

- **A2** · D06 Famílias de letra · atenção: 3 famílias de letra (Inter, Anton, Fraunces); só se cada uma tiver um papel claro
- **A1** · D10 Viúvas · atenção · `li.ed-card > div.ed-card__txt > p` “Quando você está na vaga, a trava fica rente ao chão, presa nas…”: parágrafo termina com “por cima.” sozinho na última linha (19% da coluna)
- **A3** · D15 Escala de espaçamento · atenção: 7 medidas de espaço fora da grade de 4 px: 2 (section#topo > div.vl-hero > div.vl-hero__stage (margin-top)); 3 (div.vl-hero > header.vl-hero__nav > nav.vl-nav-glass (padding-top)); 6 (section#topo > div.vl-hero > ol.vl-steps (padding-left)); 10 (section#topo > div.vl-hero > header.vl-hero__nav (padding-top)); 21.5 (div.vl-hero > h1.vl-hero__wall > span.l1 (row-gap)); 70 (section#topo > div.vl-hero (padding-top)); 118 (section#topo > div.vl-hero (padding-bottom))
- **A4** · D18 Sobretítulos · atenção: 3 estilos de sobretítulo acima de h2: section#como-funciona > div.vl-film__head > p.vl-film__kicker.vl-film__kicker--escuro (13px, caixa-alta, 12px até o título); div.ed__wrap > header.ed__head > p.ed__kicker (14px, caixa normal, 12px até o título); article.ed__historia > div.ed__texto > p.ed__kicker (14px, caixa normal, 12px até o título); div.vl-sol__wrap > div.vl-sol__head > p.vl-film__kicker (13px, caixa-alta, 12px até o título)

### 820 px

- **A2** · D06 Famílias de letra · atenção: 3 famílias de letra (Inter, Anton, Fraunces); só se cada uma tiver um papel claro
- **A1** · D10 Viúvas · atenção · `li.ed-card > div.ed-card__txt > p` “Quando você está na vaga, a trava fica rente ao chão, presa nas…”: parágrafo termina com “por cima.” sozinho na última linha (20% da coluna)
- **A3** · D15 Escala de espaçamento · atenção: 7 medidas de espaço fora da grade de 4 px: 2 (section#topo > div.vl-hero > div.vl-hero__stage (margin-top)); 3 (div.vl-hero > header.vl-hero__nav > nav.vl-nav-glass (padding-top)); 6 (section#topo > div.vl-hero > ol.vl-steps (padding-left)); 10 (section#topo > div.vl-hero > header.vl-hero__nav (padding-top)); 25.5 (div.vl-hero > h1.vl-hero__wall > span.l1 (row-gap)); 70 (section#topo > div.vl-hero (padding-top)); 118 (section#topo > div.vl-hero (padding-bottom))
- **A4** · D18 Sobretítulos · atenção: 3 estilos de sobretítulo acima de h2: section#como-funciona > div.vl-film__head > p.vl-film__kicker.vl-film__kicker--escuro (13px, caixa-alta, 12px até o título); div.ed__wrap > header.ed__head > p.ed__kicker (14px, caixa normal, 12px até o título); article.ed__historia > div.ed__texto > p.ed__kicker (14px, caixa normal, 12px até o título); div.vl-sol__wrap > div.vl-sol__head > p.vl-film__kicker (13px, caixa-alta, 12px até o título)

### 1024 px

- **A1** · D01 Medida da linha · atenção · `section#como-funciona > ul.vl-film__points > li` “Arco de aço com duas faixas refletivas de segurança, que brilha…”: linha com 32 caracteres em média (máx. 36); o confortável é 40 a 80
- **A2** · D01 Medida da linha · atenção · `section#como-funciona > ul.vl-film__points > li` “Haste telescópica presa no garfo embaixo da barra: sobe e desce…”: linha com 34 caracteres em média (máx. 36); o confortável é 40 a 80
- **A3** · D06 Famílias de letra · atenção: 3 famílias de letra (Inter, Anton, Fraunces); só se cada uma tiver um papel claro
- **i1** · D15 Escala de espaçamento · nota: 3 medidas de espaço fora da grade de 4 px: 10 (section#topo > div.vl-hero > a.vl-hero__cta (padding-top)); 11 (section#como-funciona > figure.vl-film__frame > button.vl-film__sound (padding-top)); 25.5 (div.vl-sol__wrap > div.vl-sol__head > p.vl-sol__lead (margin-top))
- **A4** · D15 Escala de espaçamento · atenção: 21 medidas de espaço diferentes; uma escala usa cerca de 10 (4, 8, 12, 16, 24, 32, 48, 64, 96…)
- **A5** · D18 Sobretítulos · atenção: 3 estilos de sobretítulo acima de h2: section#como-funciona > div.vl-film__head > p.vl-film__kicker.vl-film__kicker--escuro (12px, caixa-alta, 12px até o título); div.ed__wrap > header.ed__head > p.ed__kicker (14px, caixa normal, 12px até o título); article.ed__historia > div.ed__texto > p.ed__kicker (14px, caixa normal, 12px até o título); div.vl-sol__wrap > div.vl-sol__head > p.vl-film__kicker (12px, caixa-alta, 12px até o título)
- **A6** · D27 Hierarquia dos títulos · atenção: h2 aparece em 3 estilos diferentes (Anton 82px, Fraunces 54px, Fraunces 40px): o mesmo nível pede o mesmo estilo

### 1440 px

- **E3** · D01 Medida da linha · **erro** · `li.ed-card > div.ed-card__txt > p` “Quando o arco sobe, a haste sobe junto e o tubo de cima corre s…”: linha com 30 caracteres em média (máx. 33); o confortável é 40 a 80
- **E2** · D01 Medida da linha · **erro** · `li.ed-card > div.ed-card__txt > p` “Ao sair, puxe o arco pelas dobradiças até ele ficar em pé. As d…”: linha com 28 caracteres em média (máx. 34); o confortável é 40 a 80
- **E1** · D01 Medida da linha · **erro** · `li.ed-card > div.ed-card__txt > p` “Quando você está na vaga, a trava fica rente ao chão, presa nas…”: linha com 29 caracteres em média (máx. 31); o confortável é 40 a 80
- **A1** · D01 Medida da linha · atenção · `li.ed-card > div.ed-card__txt > p` “O cadeado passa pelo furo da haste e trava o comprimento dela. …”: linha com 31 caracteres em média (máx. 33); o confortável é 40 a 80
- **A3** · D06 Famílias de letra · atenção: 3 famílias de letra (Inter, Anton, Fraunces); só se cada uma tiver um papel claro
- **A2** · D10 Viúvas · atenção · `li.ed-card > div.ed-card__txt > p` “O cadeado passa pelo furo da haste e trava o comprimento dela. …”: parágrafo termina com “a trava.” sozinho na última linha (22% da coluna)
- **i1** · D15 Escala de espaçamento · nota: 3 medidas de espaço fora da grade de 4 px: 10 (section#topo > div.vl-hero > a.vl-hero__cta (padding-top)); 11 (section#como-funciona > figure.vl-film__frame > button.vl-film__sound (padding-top)); 50.5 (div.vl-hero > h1.vl-hero__wall > span.l1 (row-gap))
- **A4** · D15 Escala de espaçamento · atenção: 22 medidas de espaço diferentes; uma escala usa cerca de 10 (4, 8, 12, 16, 24, 32, 48, 64, 96…)
- **A6** · D18 Sobretítulos · atenção: 3 estilos de sobretítulo acima de h2: section#como-funciona > div.vl-film__head > p.vl-film__kicker.vl-film__kicker--escuro (12px, caixa-alta, 12px até o título); div.ed__wrap > header.ed__head > p.ed__kicker (14px, caixa normal, 12px até o título); article.ed__historia > div.ed__texto > p.ed__kicker (14px, caixa normal, 12px até o título); div.vl-sol__wrap > div.vl-sol__head > p.vl-film__kicker (12px, caixa-alta, 12px até o título)
- **A5** · D19 Alinhamentos e colunas · atenção · `section#topo` “COMO FUNCIONA QUERO A MINHA A SUA VAGA SEMPRE LIVRE TODO DIA DE…”: o conteúdo de section#topo (trilha de rolagem, talvez de propósito) começa em x=16 px; a coluna das outras seções começa em x=120 px
- **A7** · D27 Hierarquia dos títulos · atenção: h2 aparece em 3 estilos diferentes (Anton 115px, Fraunces 54px, Fraunces 40px): o mesmo nível pede o mesmo estilo
