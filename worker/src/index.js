/* =====================================================================
   Vaga Lock · servidor da loja (Cloudflare Worker)
   GET  /frete?cep=00000000&pecas=1&cadeados=1  → opções de frete
   POST /checkout {pecas,cadeados,vagas,cep,servico} → { url } do Stripe Checkout
   Os preços são recalculados aqui (o navegador não decide preço).

   Segredos (Cloudflare → Workers → vaga-lock-loja → Settings → Variables):
   STRIPE_SECRET_KEY    chave secreta do Stripe (sk_live_... ou sk_test_...)
   MELHOR_ENVIO_TOKEN   token do Melhor Envio (cota PAC e SEDEX dos Correios)
   Variáveis comuns (wrangler.toml): SITE_URL, ALLOWED_ORIGINS
   ===================================================================== */
import { CONFIG, calcularPedido, pacotes, comMargem } from "../../site/loja/precos.js";
import { lerCep, zonaGratis } from "../../site/loja/regiao.js";

const SERVICOS = { 1: "Correios PAC", 2: "Correios SEDEX" };

function cors(req, env) {
  const origin = req.headers.get("Origin") || "";
  const ok = (env.ALLOWED_ORIGINS || "").split(",").map((s) => s.trim()).filter(Boolean);
  const allow = ok.includes(origin) || origin.startsWith("http://localhost") ? origin : ok[0] || "*";
  return { "Access-Control-Allow-Origin": allow, "Access-Control-Allow-Methods": "GET,POST,OPTIONS", "Access-Control-Allow-Headers": "Content-Type", "Vary": "Origin" };
}
const json = (data, status, headers) => new Response(JSON.stringify(data), { status, headers: { "Content-Type": "application/json; charset=utf-8", ...headers } });

/** Opções de frete para um CEP e um pedido. */
async function cotarFrete(env, cep, pecas, cadeados) {
  const end = await lerCep(cep);
  const zona = zonaGratis(end);
  if (pecas + cadeados === 0) return { endereco: end, opcoes: [] };
  if (zona.gratis) return { endereco: end, zona, opcoes: [{ id: "gratis", nome: `Entrega grátis (${zona.motivo})`, valor: 0, prazo: null }] };
  if (!env.MELHOR_ENVIO_TOKEN) throw new Error("Cálculo de frete ainda não configurado.");
  const r = await fetch("https://www.melhorenvio.com.br/api/v2/me/shipment/calculate", {
    method: "POST",
    headers: { Authorization: `Bearer ${env.MELHOR_ENVIO_TOKEN}`, "Content-Type": "application/json", Accept: "application/json", "User-Agent": "Vaga Lock loja" },
    body: JSON.stringify({
      from: { postal_code: CONFIG.frete.origem.cep.replace(/\D/g, "") },
      to: { postal_code: end.cep },
      products: pacotes(pecas, cadeados),
      services: "1,2",
    }),
  });
  if (!r.ok) throw new Error("Os Correios não responderam. Tente de novo ou feche pelo WhatsApp.");
  const lista = await r.json();
  const opcoes = (Array.isArray(lista) ? lista : [])
    .filter((o) => !o.error && o.price)
    .map((o) => ({ id: String(o.id), nome: SERVICOS[o.id] || `Correios ${o.name}`, valor: comMargem(Number(o.custom_price || o.price)), prazo: o.custom_delivery_time || o.delivery_time || null }))
    .sort((a, b) => a.valor - b.valor);
  if (!opcoes.length) throw new Error("Nenhuma opção de frete para esse CEP.");
  return { endereco: end, zona, opcoes };
}

/** Cria a sessão do Stripe Checkout. */
async function checkout(env, body) {
  if (!env.STRIPE_SECRET_KEY) throw new Error("Pagamento ainda não configurado.");
  const pedido = calcularPedido(body);
  if (!pedido.linhas.length) throw new Error("Carrinho vazio.");
  if (pedido.instalacaoConsultar) throw new Error("Instalação em lote é combinada no WhatsApp.");

  let frete = null;
  if (pedido.precisaEnvio) {
    const f = await cotarFrete(env, body.cep, pedido.pecas, pedido.cadeados);
    frete = f.opcoes.find((o) => o.id === String(body.servico)) || f.opcoes[0];
  }

  const p = new URLSearchParams();
  const site = env.SITE_URL || "https://victordaciw.github.io/vaga-lock/site/";
  p.set("mode", "payment");
  p.set("locale", "pt-BR");
  p.set("success_url", `${site}?pedido=ok#loja`);
  p.set("cancel_url", `${site}?pedido=cancelado#loja`);
  p.set("phone_number_collection[enabled]", "true");
  p.set("billing_address_collection", "required");
  if (pedido.precisaEnvio) p.set("shipping_address_collection[allowed_countries][0]", "BR");
  pedido.linhas.forEach((l, i) => {
    p.set(`line_items[${i}][quantity]`, String(l.qtd));
    p.set(`line_items[${i}][price_data][currency]`, "brl");
    p.set(`line_items[${i}][price_data][unit_amount]`, String(Math.round(l.unit * 100)));
    p.set(`line_items[${i}][price_data][product_data][name]`, l.descricao);
  });
  if (frete) {
    p.set("shipping_options[0][shipping_rate_data][type]", "fixed_amount");
    p.set("shipping_options[0][shipping_rate_data][display_name]", frete.nome);
    p.set("shipping_options[0][shipping_rate_data][fixed_amount][amount]", String(Math.round(frete.valor * 100)));
    p.set("shipping_options[0][shipping_rate_data][fixed_amount][currency]", "brl");
  }
  p.set("metadata[pecas]", String(pedido.pecas));
  p.set("metadata[cadeados]", String(pedido.cadeados));
  p.set("metadata[vagas]", String(pedido.vagas));
  p.set("metadata[cep_cotado]", String(body.cep || ""));
  if (frete) p.set("metadata[frete]", `${frete.nome} ${frete.valor}`);

  const r = await fetch("https://api.stripe.com/v1/checkout/sessions", {
    method: "POST",
    headers: { Authorization: `Bearer ${env.STRIPE_SECRET_KEY}`, "Content-Type": "application/x-www-form-urlencoded" },
    body: p,
  });
  const j = await r.json();
  if (!r.ok) throw new Error(j?.error?.message || "O Stripe recusou o pedido.");
  return { url: j.url };
}

export default {
  async fetch(req, env) {
    const h = cors(req, env);
    if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: h });
    const url = new URL(req.url);
    try {
      if (url.pathname === "/frete" && req.method === "GET") {
        const q = url.searchParams;
        return json(await cotarFrete(env, q.get("cep"), Number(q.get("pecas")) || 0, Number(q.get("cadeados")) || 0), 200, h);
      }
      if (url.pathname === "/checkout" && req.method === "POST") {
        return json(await checkout(env, await req.json()), 200, h);
      }
      if (url.pathname === "/") return json({ ok: true, servico: "Vaga Lock loja" }, 200, h);
      return json({ erro: "Não encontrado" }, 404, h);
    } catch (e) {
      return json({ erro: e.message || "Erro" }, 400, h);
    }
  },
};
