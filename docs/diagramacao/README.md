# O agente diagramador

Um agente do Claude Code que passa qualquer site pelo filtro de diagramação. Ele mede com uma régua, olha as fotos, separa o que é erro do que é escolha do projeto e, se você pedir, corrige e mostra o antes e depois.

## O que tem aqui

| Arquivo | O que é |
|---|---|
| `.claude/agents/diagramador.md` | O agente: o papel, o método e os números que ele sabe de cor. |
| `ferramentas/diagramacao/medir.mjs` | A régua. Abre o site no Chromium em 4 larguras de tela e mede 30 regras. |
| `ferramentas/diagramacao/instalar.sh` | Instala o agente no Claude Code do seu Mac, para valer em todos os projetos. |
| `docs/diagramacao/regras.md` | As regras, cada uma com o limite, a página do livro ou o link da fonte. |
| `docs/diagramacao/pesquisa-log.md` | O registro da pesquisa na internet, com a hora de cada bloco de buscas (10 min 6 s, 61 buscas). |
| `docs/diagramacao/vaga-lock-antes-e-depois.md` | A primeira passada do agente no site da Vaga Lock: o que estava errado e como ficou. |

## Como usar

Neste repositório o agente já está disponível. Basta pedir ao Claude Code:

> passa o site no diagramador

Para usar em qualquer projeto, rode uma vez no Terminal, de dentro da pasta deste repositório:

```bash
sh ferramentas/diagramacao/instalar.sh
```

O script copia o agente para `~/.claude/agents/`. A régua e as regras vão para `~/.claude/diagramador/`, e o Playwright é instalado se ainda não houver.

## A régua sozinha

```bash
node ferramentas/diagramacao/medir.mjs http://localhost:8000/ --saida /tmp/diagramacao --marcar
```

Ela grava na pasta de saída:

- `relatorio.md`: cada regra com ok, atenção ou erro, com exemplos;
- `medidas-<largura>.json`: os números;
- a primeira tela e a página inteira de cada largura;
- com `--marcar`, a página com os achados numerados.
