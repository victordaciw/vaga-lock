/* Vaga Lock · formulário de solicitação (#solicitar)
   As respostas vão por e-mail para a Vaga Lock pelo FormSubmit (formsubmit.co), sem servidor nosso.
   O endereço de destino não aparece na página: fica só aqui, codificado (base64).
   Na primeira solicitação, o FormSubmit manda ao endereço um e-mail de ativação: alguém precisa clicar
   uma vez em "Activate Form". Esse e-mail traz também um código que substitui o endereço; com ele em
   DESTINO, o e-mail some de vez do código. Até a ativação, quem envia vê o atalho para o WhatsApp. */

const DESTINO = atob("bHVtYW9uZS5lbXByZWVuZGltZW50b3NAZ21haWwuY29t");
const WHATS = "5519986039773";

const form = document.querySelector(".vl-sol__form");
if (form) iniciar(form);

function iniciar(form) {
  const status = form.querySelector(".vl-sol__status");
  const botao = form.querySelector(".vl-sol__enviar");
  const nome = form.querySelector("#f-nome");
  const whats = form.querySelector("#f-whats");

  // máscara do telefone: (19) 98603-9773
  whats.addEventListener("input", () => {
    const d = whats.value.replace(/\D/g, "").replace(/^55(?=\d{10,11}$)/, "").slice(0, 11);
    whats.value =
      d.length === 0 ? "" :
      d.length <= 2 ? "(" + d :
      d.length <= 6 ? `(${d.slice(0, 2)}) ${d.slice(2)}` :
      d.length <= 10 ? `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}` :
      `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
    if (whats.getAttribute("aria-invalid") === "true" && d.length >= 10) whats.setAttribute("aria-invalid", "false");
  });
  nome.addEventListener("input", () => {
    if (nome.getAttribute("aria-invalid") === "true" && nome.value.trim().length >= 2) nome.setAttribute("aria-invalid", "false");
  });

  const avisar = (tipo, ...partes) => {
    status.className = "vl-sol__status" + (tipo ? " is-" + tipo : "");
    status.replaceChildren(...partes);
  };

  // se o envio falhar, a solicitação não se perde: vai pronta para o WhatsApp
  const linkWhats = (d) => {
    const linhas = [
      "Olá! Quero a Vaga Lock.",
      "Nome: " + d.Nome,
      "WhatsApp: " + d.WhatsApp,
      "Cidade: " + d.Cidade,
      "Vagas: " + d.Vagas,
      "Mensagem: " + d.Mensagem,
    ];
    const a = document.createElement("a");
    a.href = `https://wa.me/${WHATS}?text=${encodeURIComponent(linhas.join("\n"))}`;
    a.target = "_blank";
    a.rel = "noopener";
    a.textContent = "Enviar pelo WhatsApp";
    return a;
  };

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const f = new FormData(form);
    if (f.get("_honey")) return; // a isca foi preenchida: é robô

    const nomeOk = String(f.get("nome") || "").trim().length >= 2;
    const whatsOk = String(f.get("whatsapp") || "").replace(/\D/g, "").length >= 10;
    nome.setAttribute("aria-invalid", String(!nomeOk));
    whats.setAttribute("aria-invalid", String(!whatsOk));
    if (!nomeOk || !whatsOk) {
      avisar("erro", !nomeOk ? "Escreva o seu nome." : "Confira o WhatsApp, com o DDD.");
      (!nomeOk ? nome : whats).focus();
      return;
    }

    const d = {
      Nome: String(f.get("nome")).trim(),
      WhatsApp: String(f.get("whatsapp")).trim(),
      Cidade: String(f.get("cidade") || "").trim() || "(não disse)",
      Vagas: String(f.get("vagas") || "") || "(não disse)",
      Mensagem: String(f.get("mensagem") || "").trim() || "(sem mensagem)",
    };

    botao.disabled = true;
    avisar("", "Enviando…");
    // o FormSubmit às vezes leva mais de 1 minuto (21/12/2026): depois de 15 s a pessoa já ganha o atalho
    // do WhatsApp, e o envio continua por trás; quando ele responder, o aviso troca sozinho
    const demora = setTimeout(() => avisar("", "Está demorando mais que o normal. Pode esperar aqui ou mandar agora pelo WhatsApp: ", linkWhats(d)), 15000);
    try {
      const r = await fetch("https://formsubmit.co/ajax/" + DESTINO, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          ...d,
          _subject: "Nova solicitação pelo site Vaga Lock: " + d.Nome,
          _template: "table",
          _captcha: "false",
        }),
      });
      const j = await r.json().catch(() => ({}));
      if (!r.ok || String(j.success) !== "true") throw new Error(j.message || "HTTP " + r.status);
      form.reset();
      avisar("ok", "Recebemos a sua solicitação! A gente responde pelo WhatsApp em breve.");
    } catch (err) {
      console.warn("Vaga Lock · o formulário não enviou:", err.message); // ex.: ainda falta clicar em "Activate Form"
      avisar("erro", "Não deu para enviar agora. A sua solicitação já está pronta para mandar pelo WhatsApp: ", linkWhats(d));
    } finally {
      clearTimeout(demora);
      botao.disabled = false;
    }
  });
}
