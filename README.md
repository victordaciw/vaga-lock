# Vaga Lock

Site da Vaga Lock, a trava de vaga em aço: **www.vagalock.com.br**. Os passos para ligar o domínio estão em [`docs/dominio.md`](docs/dominio.md). Repositório público. Guia para o Claude em [`CLAUDE.md`](CLAUDE.md).

| Pasta | O que tem |
|---|---|
| `site/` | O site. Abra o `index.html` por um servidor local (`python3 -m http.server` dentro de `site/`). É só esta pasta que vai ao ar no domínio. |
| `.github/workflows/` | `pages.yml`, que publica a pasta `site/` no GitHub Pages a cada envio para a `main`. |
| `logo/` | O logo em SVG e PNG: horizontal, sobre vermelho, sobre fundo escuro, branco, empilhado e só o ícone. |
| `docs/` | `vaga-lock-a-peca.md`: o que é a peça e como ela funciona. `celular.md`: a passada de usabilidade no celular. `diagramacao/`: o agente diagramador, as regras com fontes, o registro da pesquisa e o antes e depois do site. |
| `.claude/agents/` | `diagramador.md`, o agente que confere a diagramação de qualquer site. Para instalar no seu Mac: `sh ferramentas/diagramacao/instalar.sh`. |
| `ferramentas/` | `diagramacao/medir.mjs`, a régua do diagramador (Playwright). `video/montar.py`, que monta o vídeo da seção "A peça em ação" (planos, trilha e cartão do logo). |
| `guardado/` | A loja (preços, cadeado, instalação e carrinho) tirada do ar em 15/12/2026, com o passo a passo para voltar. |
| `previas/` | Vídeo e print do hero, e as comparações de antes e depois (celular e diagramação), para mostrar sem abrir o site. |
| `tratado/` | Os 18 vídeos tratados (MP4) e 81 quadros em foto. |

Os vídeos originais (`.MOV`, 112 MB) não estão aqui, por tamanho; ficam no Mac do Victor, em `~/Downloads`.

## O hero

Igual ao do DFC: texto gigante em Anton, logo no canto superior esquerdo e, no vão do meio, a trava em 3D (three.js, modelada em código a partir dos vídeos). Rolando para baixo ela sai deitada, o arco levanta com a haste sempre presa no garfo e o cadeado fecha; rolando para cima, faz o contrário.

## Solicitação e WhatsApp

Enquanto a loja está fora do ar, o site pede contato. O botão verde do WhatsApp, (19) 98603-9773, fica em todas as telas, e "Quero a minha" leva ao formulário (`site/solicitar.js`). As respostas chegam por e-mail pelo FormSubmit, e o endereço não aparece na página. Os detalhes estão no `CLAUDE.md`. Print do site no ar: `previas/formulario-e-whatsapp.jpg`.

Depois da solicitação vem "Seja parceiro" (`#parceiros`), o cadastro de quem quer ser representante ou instalador: nome completo, WhatsApp, cidade e estado. Chega pelo mesmo caminho, por e-mail.

## Cores

| | |
|---|---|
| Vermelho Vaga Lock | `#D7141D` |
| Vermelho escuro | `#8E0710` |
| Vermelho-coral | `#FF4A3F` |
| Amarelo | `#FFC400` |
| Tinta | `#141414` |
| Fundo | branco, com bolhas de sabão no topo |
| Garagem (vídeo e rodapé) | `#0D0D0E` |
| Faixa refletiva (listras) | vermelho `#D7141D` e prata `#EEF0F3` |
