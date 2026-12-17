/* =====================================================================
   Vaga Lock · preços e regras da loja (fonte única: site e servidor usam este arquivo)
   Mudou um preço? Mude aqui, e só aqui.
   ===================================================================== */

export const CONFIG = {
  peca: {
    nome: "Vaga Lock",
    preco: 100, // R$ por unidade
    // desconto por quantidade de peças no pedido
    faixas: [
      { min: 1, max: 5, desconto: 0 },
      { min: 6, max: 50, desconto: 0.10 },
      { min: 51, max: Infinity, desconto: 0.15 },
    ],
  },
  cadeado: {
    nome: "Cadeado",
    solo: 35,      // R$ sozinho
    comPeca: 20,   // R$ cada cadeado que acompanha uma peça (1 por peça)
  },
  instalacao: {
    nome: "Instalação",
    porVaga: 320,        // R$ por vaga
    loteAPartirDe: 5,    // a partir de quantas vagas vira "lote, valor a consultar"
  },
  frete: {
    margem: 0.10,            // ganhamos 10% em cima do valor dos Correios
    raioGratisKm: 50,        // frete grátis até 50 km do ponto principal...
    dddGratis: "19",         // ...e só no DDD 019
    origem: { nome: "Cambuí, Campinas-SP", cep: "13024-000", lat: -22.8955, lon: -47.0505 }, // CEP: confirmar
    // embalagem estimada (corrigir quando tiver a medida real)
    caixaPeca: { pesoKg: 6, cm: [80, 15, 10] },
    caixaCadeado: { pesoKg: 0.3, cm: [10, 8, 4] },
  },
  whatsapp: "5519986039773", // WhatsApp da Vaga Lock desde 17/12/2026
};

const r2 = (n) => Math.round(n * 100) / 100;
const int = (n) => Math.max(0, Math.min(9999, Math.floor(Number(n) || 0)));

export function faixaDaPeca(qtd) {
  return CONFIG.peca.faixas.find((f) => qtd >= f.min && qtd <= f.max) || CONFIG.peca.faixas[0];
}

/** Calcula o pedido. Entrada: { pecas, cadeados, vagas } (quantidades). */
export function calcularPedido(entrada) {
  const pecas = int(entrada.pecas), cadeados = int(entrada.cadeados), vagas = int(entrada.vagas);
  const linhas = [];

  if (pecas > 0) {
    const f = faixaDaPeca(pecas);
    const unit = r2(CONFIG.peca.preco * (1 - f.desconto));
    linhas.push({
      id: "peca", qtd: pecas, unit, total: r2(unit * pecas),
      descricao: `${CONFIG.peca.nome}${f.desconto ? ` (${Math.round(f.desconto * 100)}% de desconto)` : ""}`,
    });
  }
  if (cadeados > 0) {
    const comPeca = Math.min(cadeados, pecas);
    const soltos = cadeados - comPeca;
    if (comPeca) linhas.push({ id: "cadeado-com-peca", qtd: comPeca, unit: CONFIG.cadeado.comPeca, total: r2(comPeca * CONFIG.cadeado.comPeca), descricao: "Cadeado (junto com a peça)" });
    if (soltos) linhas.push({ id: "cadeado", qtd: soltos, unit: CONFIG.cadeado.solo, total: r2(soltos * CONFIG.cadeado.solo), descricao: "Cadeado avulso" });
  }
  const instalacaoConsultar = vagas >= CONFIG.instalacao.loteAPartirDe;
  if (vagas > 0 && !instalacaoConsultar) {
    linhas.push({ id: "instalacao", qtd: vagas, unit: CONFIG.instalacao.porVaga, total: r2(vagas * CONFIG.instalacao.porVaga), descricao: "Instalação por vaga" });
  }
  const subtotal = r2(linhas.reduce((s, l) => s + l.total, 0));
  return { pecas, cadeados, vagas, linhas, subtotal, instalacaoConsultar, precisaEnvio: pecas + cadeados > 0 };
}

/** Pacotes para cotar o frete. */
export function pacotes(pecas, cadeados) {
  const out = [];
  const { caixaPeca: p, caixaCadeado: c } = CONFIG.frete;
  if (pecas > 0) out.push({ id: "peca", width: p.cm[1], height: p.cm[2], length: p.cm[0], weight: p.pesoKg, insurance_value: CONFIG.peca.preco, quantity: pecas });
  const soltos = Math.max(0, cadeados - pecas); // cadeado com peça vai dentro da caixa da peça
  if (soltos > 0) out.push({ id: "cadeado", width: c.cm[1], height: c.cm[2], length: c.cm[0], weight: c.pesoKg, insurance_value: CONFIG.cadeado.solo, quantity: soltos });
  return out;
}

export const comMargem = (valorCorreios) => r2(valorCorreios * (1 + CONFIG.frete.margem));

export const brl = (n) => n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

/** Texto do pedido para o WhatsApp. */
export function mensagemWhatsApp(pedido, frete, cep) {
  const l = ["Olá! Quero fazer um pedido da Vaga Lock:", ""];
  for (const x of pedido.linhas) l.push(`• ${x.qtd}× ${x.descricao}: ${brl(x.total)}`);
  if (pedido.instalacaoConsultar) l.push(`• Instalação em lote: ${pedido.vagas} vagas (valor a consultar)`);
  if (pedido.precisaEnvio) l.push(frete ? `• Frete (${frete.nome}): ${frete.valor ? brl(frete.valor) : "grátis"}` : "• Frete: a calcular");
  if (cep) l.push(`• CEP: ${cep}`);
  l.push("", `Total: ${brl(pedido.subtotal + (frete?.valor || 0))}${pedido.instalacaoConsultar ? " + instalação a consultar" : ""}`);
  return l.join("\n");
}
export const linkWhatsApp = (texto) => `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(texto)}`;
