/* =====================================================================
   Frete grátis: até 50 km do Cambuí (Campinas) e só no DDD 019.
   O CEP é lido no ViaCEP (cidade e DDD); a distância usa o centro da cidade.
   Cidade fora da lista = frete pago. Para incluir uma cidade, ponha aqui o
   nome igual ao do ViaCEP e as coordenadas do centro.
   ===================================================================== */
import { CONFIG } from "./precos.js";

// [nome, lat, lon] — centros aproximados das cidades em volta de Campinas
export const CIDADES = [
  ["Campinas", -22.9056, -47.0608], ["Valinhos", -22.9706, -46.9958], ["Vinhedo", -23.0297, -46.9750],
  ["Sumaré", -22.8219, -47.2669], ["Hortolândia", -22.8583, -47.2200], ["Paulínia", -22.7611, -47.1542],
  ["Monte Mor", -22.9450, -47.3158], ["Indaiatuba", -23.0903, -47.2181], ["Jaguariúna", -22.7056, -46.9858],
  ["Pedreira", -22.7417, -46.9014], ["Louveira", -23.0864, -46.9506], ["Nova Odessa", -22.7797, -47.2958],
  ["Americana", -22.7392, -47.3314], ["Santa Bárbara d'Oeste", -22.7539, -47.4142], ["Cosmópolis", -22.6458, -47.1961],
  ["Holambra", -22.6328, -47.0481], ["Artur Nogueira", -22.5731, -47.1725], ["Santo Antônio de Posse", -22.6061, -46.9192],
  ["Amparo", -22.7011, -46.7642], ["Elias Fausto", -23.0428, -47.3736], ["Capivari", -22.9950, -47.5078],
  ["Rafard", -23.0106, -47.5317], ["Engenheiro Coelho", -22.4883, -47.2153], ["Serra Negra", -22.6122, -46.7006],
  ["Monte Alegre do Sul", -22.6817, -46.6811], ["Mogi Mirim", -22.4319, -46.9578], ["Limeira", -22.5647, -47.4017],
  ["Itatiba", -23.0058, -46.8389], ["Morungaba", -22.8806, -46.7917],
];

const norm = (s) => String(s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z]/g, "");

export function distanciaKm(a, b) {
  const R = 6371, rad = Math.PI / 180;
  const dLat = (b.lat - a.lat) * rad, dLon = (b.lon - a.lon) * rad;
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(a.lat * rad) * Math.cos(b.lat * rad) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

/** Lê o CEP no ViaCEP. Devolve { cep, cidade, uf, ddd } ou lança erro. */
export async function lerCep(cep, fetchFn = fetch) {
  const so = String(cep || "").replace(/\D/g, "");
  if (so.length !== 8) throw new Error("CEP precisa ter 8 números.");
  const r = await fetchFn(`https://viacep.com.br/ws/${so}/json/`);
  if (!r.ok) throw new Error("Não consegui consultar o CEP agora.");
  const j = await r.json();
  if (j.erro) throw new Error("CEP não encontrado.");
  return { cep: so, cidade: j.localidade, uf: j.uf, ddd: j.ddd, bairro: j.bairro };
}

/** Frete grátis? Devolve { gratis, km, motivo }. */
export function zonaGratis(end) {
  const { origem, raioGratisKm, dddGratis } = CONFIG.frete;
  if (end.uf !== "SP" || String(end.ddd) !== dddGratis) return { gratis: false, km: null, motivo: "fora do DDD 019" };
  const c = CIDADES.find(([n]) => norm(n) === norm(end.cidade));
  if (!c) return { gratis: false, km: null, motivo: "fora do raio de 50 km" };
  const km = Math.round(distanciaKm(origem, { lat: c[1], lon: c[2] }));
  return km <= raioGratisKm ? { gratis: true, km, motivo: `${km} km do Cambuí` } : { gratis: false, km, motivo: `${km} km do Cambuí` };
}
