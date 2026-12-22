// Prévia do visual (22/12/2026). Só roda com ?visual=a, b ou c no endereço:
// a · Faixa, b · Garagem, c · Marca forte. Sem o parâmetro, a página não muda.
// Quando o Victor escolher, a opção vai para o vaga-lock.css e o index.html, e esta pasta sai.
(() => {
  const op = document.currentScript && document.currentScript.dataset.opcao;
  const css = { a: ["base"], b: ["base", "garagem"], c: ["base", "garagem", "forte"] }[op];
  if (!css) return;
  for (const f of css) {
    const l = document.createElement("link");
    l.rel = "stylesheet"; l.href = `visual/${f}.css?v=1`;
    document.head.appendChild(l);
  }
  const frases = ["Sua vaga sempre livre", "Todo dia", "Sem motor", "Sem bateria", "Sem controle remoto", "Levanta, trava e pronto"];
  const faixa = (lista) => {
    const d = document.createElement("div");
    d.className = "vl-faixa"; d.setAttribute("aria-hidden", "true");
    const meio = lista.map((f) => `<span>${f}</span><i></i>`).join("");
    d.innerHTML = `<div class="vl-faixa__trilho">${meio}${meio}</div>`;
    return d;
  };
  const montar = () => {
    const trilha = document.querySelector(".vl-track");
    if (op === "c") {
      const box = document.createElement("div");
      box.className = "vl-fitas"; box.setAttribute("aria-hidden", "true");
      box.append(faixa(frases), faixa(["Levanta, trava e pronto", "Aço e cadeado", "Sua vaga sempre livre", "Todo dia"]));
      trilha.after(box);
    } else trilha.after(faixa(frases));
    const rod = document.querySelector(".vl-rodape");
    const fr = document.createElement("p");
    fr.className = "vl-rodape__frase";
    fr.innerHTML = "Sua vaga sempre <em>livre</em>,<br>todo dia.";
    rod.prepend(fr);
    if (op !== "a") rod.querySelector("img").src = "img/vaga-lock-horizontal-sobre-escuro.svg";
    // contato: um item por pedaço, sem o ponto solto quando a linha quebra
    const p = rod.querySelector("p:last-child");
    p.innerHTML = p.innerHTML.split(" · ").map((x) => `<span>${x}</span>`).join("");
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", montar);
  else montar();
})();
