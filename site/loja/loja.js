/* Vaga Lock · loja no navegador: carrinho, frete e saída para Stripe ou WhatsApp */
import { CONFIG, calcularPedido, brl, mensagemWhatsApp, linkWhatsApp } from "./precos.js";
import { lerCep, zonaGratis } from "./regiao.js";
import { API } from "./config.js";

const $ = (s, r = document) => r.querySelector(s);
const root = $("#loja");
if (root) iniciar();

function iniciar() {
  const KEY = "vl-carrinho";
  const salvo = JSON.parse(localStorage.getItem(KEY) || "{}");
  const st = { pecas: salvo.pecas ?? 1, cadeados: salvo.cadeados ?? 1, vagas: salvo.vagas ?? 0, cep: salvo.cep || "", frete: null, opcoes: [], end: null };

  const out = {
    linhas: $(".vl-cart__linhas", root), total: $(".vl-cart__total b", root), freteMsg: $(".vl-frete__msg", root),
    freteOps: $(".vl-frete__ops", root), pagar: $(".vl-pagar", root), zap: $(".vl-zap", root), aviso: $(".vl-cart__aviso", root),
    cep: $("#vl-cep", root),
    barra: $(".vl-barra", root), barraTotal: $(".vl-barra__total b", root),
  };

  // barra fixa (celular): aparece enquanto a pessoa vê os produtos e some quando o resumo do pedido está na tela
  if (out.barra && "IntersectionObserver" in window) {
    let veProdutos = false, vePedido = false;
    const atualizar = () => out.barra.classList.toggle("is-on", veProdutos && !vePedido);
    new IntersectionObserver(([e]) => { veProdutos = e.isIntersecting; atualizar(); }, { rootMargin: "0px 0px -30% 0px" }).observe($(".vl-produtos", root));
    new IntersectionObserver(([e]) => { vePedido = e.isIntersecting; atualizar(); }, { threshold: 0.15 }).observe($(".vl-cart", root));
  }
  out.cep.value = st.cep;

  // aviso de volta do Stripe
  const q = new URLSearchParams(location.search).get("pedido");
  if (q === "ok") out.aviso.textContent = "Pagamento recebido! Vamos falar com você no WhatsApp para combinar a entrega.";
  if (q === "cancelado") out.aviso.textContent = "Pagamento cancelado. O carrinho continua aqui.";

  // botões de quantidade
  root.querySelectorAll("[data-qtd]").forEach((box) => {
    const campo = box.dataset.qtd, input = $("input", box);
    input.value = st[campo];
    const set = (v) => { st[campo] = Math.max(0, Math.min(999, Math.floor(Number(v) || 0))); input.value = st[campo]; mudou(); };
    $("[data-menos]", box).addEventListener("click", () => set(st[campo] - 1));
    $("[data-mais]", box).addEventListener("click", () => set(st[campo] + 1));
    input.addEventListener("change", () => set(input.value));
  });

  $(".vl-frete__btn", root).addEventListener("click", calcularFrete);
  out.cep.addEventListener("keydown", (e) => { if (e.key === "Enter") calcularFrete(); });
  out.cep.addEventListener("input", () => { out.cep.value = out.cep.value.replace(/\D/g, "").replace(/^(\d{5})(\d)/, "$1-$2").slice(0, 9); });

  out.pagar.addEventListener("click", pagar);

  function mudou() {
    st.frete = null; st.opcoes = []; out.freteOps.innerHTML = "";
    if (st.end) out.freteMsg.textContent = "Quantidade mudou: calcule o frete de novo.";
    render();
  }

  function render() {
    localStorage.setItem(KEY, JSON.stringify({ pecas: st.pecas, cadeados: st.cadeados, vagas: st.vagas, cep: st.cep }));
    const p = calcularPedido(st);
    // preço da peça na faixa atual
    root.querySelectorAll("[data-faixa]").forEach((el) => {
      const [min, max] = el.dataset.faixa.split("-").map(Number);
      el.classList.toggle("is-on", st.pecas >= min && st.pecas <= (max || Infinity));
    });
    const cad = $("[data-preco-cadeado]", root);
    if (cad) cad.textContent = st.pecas > 0 ? `${brl(CONFIG.cadeado.comPeca)} com a peça` : `${brl(CONFIG.cadeado.solo)} avulso`;
    $(".vl-lote", root).hidden = !p.instalacaoConsultar;

    out.linhas.innerHTML = p.linhas.map((l) => `<li><span>${l.qtd}× ${l.descricao}</span><b>${brl(l.total)}</b></li>`).join("")
      + (p.instalacaoConsultar ? `<li class="is-consultar"><span>Instalação em lote (${p.vagas} vagas)</span><b>a consultar</b></li>` : "")
      + (p.precisaEnvio ? `<li class="is-frete"><span>Frete${st.frete ? ` · ${st.frete.nome}` : ""}</span><b>${st.frete ? (st.frete.valor ? brl(st.frete.valor) : "grátis") : "calcule abaixo"}</b></li>` : "");
    if (!p.linhas.length && !p.instalacaoConsultar) out.linhas.innerHTML = `<li class="is-vazio"><span>Seu carrinho está vazio.</span></li>`;
    out.total.textContent = brl(p.subtotal + (st.frete?.valor || 0)) + (p.instalacaoConsultar ? " + instalação" : "");
    if (out.barraTotal) out.barraTotal.textContent = brl(p.subtotal + (st.frete?.valor || 0));

    const precisaFrete = p.precisaEnvio && !st.frete;
    const podeStripe = !!API && p.linhas.length && !p.instalacaoConsultar && !precisaFrete;
    out.pagar.disabled = !podeStripe;
    out.pagar.title = !API ? "Pagamento com cartão e Pix em breve" : p.instalacaoConsultar ? "Instalação em lote é combinada no WhatsApp" : precisaFrete ? "Calcule o frete primeiro" : "";
    out.pagar.querySelector("span").textContent = API ? "Pagar com cartão ou Pix" : "Pagamento online em breve";
    out.zap.href = linkWhatsApp(mensagemWhatsApp(p, st.frete, st.end ? `${st.cep} (${st.end.cidade}-${st.end.uf})` : st.cep));
    out.zap.querySelector("span").textContent = p.instalacaoConsultar ? "Consultar instalação no WhatsApp" : "Fechar pelo WhatsApp";
  }

  async function calcularFrete() {
    st.cep = out.cep.value; out.freteOps.innerHTML = ""; st.frete = null; st.opcoes = [];
    const p = calcularPedido(st);
    if (!p.precisaEnvio) { out.freteMsg.textContent = "Sem peça nem cadeado no carrinho: não tem frete."; return render(); }
    out.freteMsg.textContent = "Calculando…";
    try {
      if (API) {
        const r = await fetch(`${API}/frete?cep=${encodeURIComponent(st.cep)}&pecas=${p.pecas}&cadeados=${p.cadeados}`);
        const j = await r.json();
        if (!r.ok) throw new Error(j.erro || "Erro no frete.");
        st.end = j.endereco; st.opcoes = j.opcoes;
      } else {
        st.end = await lerCep(st.cep);
        const z = zonaGratis(st.end);
        st.opcoes = z.gratis ? [{ id: "gratis", nome: `Entrega grátis (${z.motivo})`, valor: 0 }] : [];
        if (!z.gratis) { out.freteMsg.textContent = `${st.end.cidade}-${st.end.uf}: frete pelos Correios + 10%, calculado no WhatsApp.`; return render(); }
      }
      out.freteMsg.textContent = `${st.end.cidade}-${st.end.uf}`;
      out.freteOps.innerHTML = st.opcoes.map((o, i) => `<label><input type="radio" name="vl-frete" value="${i}" ${i ? "" : "checked"}><span>${o.nome}${o.prazo ? ` · ${o.prazo} dias úteis` : ""}</span><b>${o.valor ? brl(o.valor) : "grátis"}</b></label>`).join("");
      out.freteOps.querySelectorAll("input").forEach((r) => r.addEventListener("change", () => { st.frete = st.opcoes[r.value]; render(); }));
      st.frete = st.opcoes[0] || null;
    } catch (e) {
      out.freteMsg.textContent = e.message;
    }
    render();
  }

  async function pagar() {
    if (out.pagar.disabled) return;
    out.pagar.disabled = true; out.pagar.querySelector("span").textContent = "Abrindo o pagamento…";
    try {
      const r = await fetch(`${API}/checkout`, { method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pecas: st.pecas, cadeados: st.cadeados, vagas: st.vagas, cep: st.cep, servico: st.frete?.id }) });
      const j = await r.json();
      if (!r.ok || !j.url) throw new Error(j.erro || "Não deu para abrir o pagamento.");
      location.href = j.url;
    } catch (e) {
      out.aviso.textContent = e.message + " Se preferir, feche pelo WhatsApp.";
      render();
    }
  }

  render();
}
