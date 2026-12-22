/* Vaga Lock · formulários do site: solicitação (#solicitar) e cadastro de parceiro (#parceiros)
   As respostas vão por e-mail para a Vaga Lock pelo FormSubmit (formsubmit.co), sem servidor nosso.
   O endereço de destino não aparece na página: fica só aqui, codificado (base64).
   Na primeira solicitação, o FormSubmit manda ao endereço um e-mail de ativação: alguém precisa clicar
   uma vez em "Activate Form". Esse e-mail traz também um código que substitui o endereço; com ele em
   DESTINO, o e-mail some de vez do código. Até a ativação, quem envia vê o atalho para o WhatsApp. */

const DESTINO = atob("bHVtYW9uZS5lbXByZWVuZGltZW50b3NAZ21haWwuY29t");
const WHATS = "5519986039773";

// máscara do telefone: (19) 98603-9773
function mascara(campo) {
  campo.addEventListener("input", () => {
    const d = campo.value.replace(/\D/g, "").replace(/^55(?=\d{10,11}$)/, "").slice(0, 11);
    campo.value =
      d.length === 0 ? "" :
      d.length <= 2 ? "(" + d :
      d.length <= 6 ? `(${d.slice(0, 2)}) ${d.slice(2)}` :
      d.length <= 10 ? `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}` :
      `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
  });
}

// se o envio falhar ou demorar, nada se perde: a mensagem vai pronta para o WhatsApp
function botaoWhats(linhas) {
  const a = document.createElement("a");
  a.href = `https://wa.me/${WHATS}?text=${encodeURIComponent(linhas.join("\n"))}`;
  a.target = "_blank";
  a.rel = "noopener";
  a.textContent = "Enviar pelo WhatsApp";
  return a;
}

/* Liga um formulário ao FormSubmit.
   regras: cada campo obrigatório, com o nome dele no formulário, o elemento que fica vermelho e o aviso.
   dados(f): o que vai no e-mail · assunto(d) · whats(d): as linhas da mensagem do WhatsApp · ok / falhou: os avisos */
function ligar(form, { regras, dados, assunto, whats, ok, falhou }) {
  if (!form) return;
  const status = form.querySelector(".vl-sol__status");
  const botao = form.querySelector(".vl-sol__enviar");
  const valor = (r) => String(new FormData(form).get(r.nome) || "").trim();
  form.querySelectorAll('input[type="tel"]').forEach(mascara);

  // o vermelho do campo some assim que ele fica certo
  const conferir = (e) => {
    const r = regras.find((r) => r.el.contains(e.target));
    if (r && r.el.getAttribute("aria-invalid") === "true" && r.ok(valor(r))) r.el.setAttribute("aria-invalid", "false");
  };
  form.addEventListener("input", conferir);
  form.addEventListener("change", conferir);

  const avisar = (tipo, ...partes) => {
    status.className = "vl-sol__status" + (tipo ? " is-" + tipo : "");
    status.replaceChildren(...partes);
  };

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const f = new FormData(form);
    if (f.get("_honey")) return; // a isca foi preenchida: é robô

    let primeiro = null;
    for (const r of regras) {
      const certo = r.ok(valor(r));
      r.el.setAttribute("aria-invalid", String(!certo));
      if (!certo && !primeiro) primeiro = r;
    }
    if (primeiro) {
      avisar("erro", primeiro.aviso);
      (primeiro.el.matches("fieldset") ? primeiro.el.querySelector("input") : primeiro.el).focus();
      return;
    }

    const d = dados(f);
    botao.disabled = true;
    avisar("", "Enviando…");
    // o FormSubmit às vezes leva mais de 1 minuto (21/12/2026): depois de 15 s a pessoa já ganha o atalho
    // do WhatsApp, e o envio continua por trás; quando ele responder, o aviso troca sozinho
    const demora = setTimeout(() => avisar("", "Está demorando mais que o normal. Pode esperar aqui ou mandar agora pelo WhatsApp: ", botaoWhats(whats(d))), 15000);
    try {
      const r = await fetch("https://formsubmit.co/ajax/" + DESTINO, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...d, _subject: assunto(d), _template: "table", _captcha: "false" }),
      });
      const j = await r.json().catch(() => ({}));
      if (!r.ok || String(j.success) !== "true") throw new Error(j.message || "HTTP " + r.status);
      form.reset();
      avisar("ok", ok);
    } catch (err) {
      console.warn("Vaga Lock · o formulário não enviou:", err.message); // ex.: ainda falta clicar em "Activate Form"
      avisar("erro", falhou, botaoWhats(whats(d)));
    } finally {
      clearTimeout(demora);
      botao.disabled = false;
    }
  });
}

const nomeOk = (v) => v.length >= 2;
const whatsOk = (v) => v.replace(/\D/g, "").length >= 10;

// ---------- solicitação: quem quer a peça ----------
const sol = document.querySelector("#solicitar form");
ligar(sol, {
  regras: sol ? [
    { nome: "nome", el: sol.querySelector("#f-nome"), ok: nomeOk, aviso: "Escreva o seu nome." },
    { nome: "whatsapp", el: sol.querySelector("#f-whats"), ok: whatsOk, aviso: "Confira o WhatsApp, com o DDD." },
  ] : [],
  dados: (f) => ({
    Nome: String(f.get("nome")).trim(),
    WhatsApp: String(f.get("whatsapp")).trim(),
    Cidade: String(f.get("cidade") || "").trim() || "(não disse)",
    Vagas: String(f.get("vagas") || "") || "(não disse)",
    Mensagem: String(f.get("mensagem") || "").trim() || "(sem mensagem)",
  }),
  assunto: (d) => "Nova solicitação pelo site Vaga Lock: " + d.Nome,
  whats: (d) => ["Olá! Quero a Vaga Lock.", "Nome: " + d.Nome, "WhatsApp: " + d.WhatsApp, "Cidade: " + d.Cidade, "Vagas: " + d.Vagas, "Mensagem: " + d.Mensagem],
  ok: "Recebemos a sua solicitação! A gente responde pelo WhatsApp em breve.",
  falhou: "Não deu para enviar agora. A sua solicitação já está pronta para mandar pelo WhatsApp: ",
});

// ---------- parceiros: quem quer ser representante ou instalador (22/12/2026) ----------
const parc = document.querySelector("#parceiros form");
ligar(parc, {
  regras: parc ? [
    { nome: "tipo", el: parc.querySelector("fieldset"), ok: (v) => v !== "", aviso: "Escolha: representante ou instalador." },
    { nome: "nome", el: parc.querySelector("#p-nome"), ok: nomeOk, aviso: "Escreva o seu nome completo." },
    { nome: "whatsapp", el: parc.querySelector("#p-whats"), ok: whatsOk, aviso: "Confira o WhatsApp, com o DDD." },
    { nome: "cidade", el: parc.querySelector("#p-cidade"), ok: nomeOk, aviso: "Escreva a sua cidade." },
    { nome: "estado", el: parc.querySelector("#p-uf"), ok: (v) => v !== "", aviso: "Escolha o estado." },
  ] : [],
  dados: (f) => {
    const uf = parc.querySelector("#p-uf");
    return {
      Cadastro: String(f.get("tipo")),
      Nome: String(f.get("nome")).trim(),
      WhatsApp: String(f.get("whatsapp")).trim(),
      Cidade: String(f.get("cidade")).trim(),
      Estado: `${uf.selectedOptions[0].text} (${uf.value})`,
    };
  },
  assunto: (d) => `Novo ${d.Cadastro.toLowerCase()} pelo site Vaga Lock: ${d.Nome}`,
  whats: (d) => [`Olá! Quero ser ${d.Cadastro.toLowerCase()} da Vaga Lock.`, "Nome: " + d.Nome, "WhatsApp: " + d.WhatsApp, "Cidade: " + d.Cidade, "Estado: " + d.Estado],
  ok: "Recebemos o seu cadastro! A gente chama você no WhatsApp.",
  falhou: "Não deu para enviar agora. O seu cadastro já está pronto para mandar pelo WhatsApp: ",
});

// os botões "Quero ser representante" e "Quero ser instalador" já marcam a opção no formulário
document.querySelectorAll("#parceiros [data-tipo]").forEach((b) => b.addEventListener("click", (e) => {
  const opcao = parc && parc.querySelector(`input[name="tipo"][value="${b.dataset.tipo}"]`);
  if (!opcao) return;
  e.preventDefault();
  opcao.checked = true;
  opcao.dispatchEvent(new Event("change", { bubbles: true }));
  const topo = parc.getBoundingClientRect().top;
  if (topo < 0 || topo > innerHeight * 0.6) {
    parc.scrollIntoView({ block: "start", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  }
  opcao.focus({ preventScroll: true });
}));
