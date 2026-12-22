#!/usr/bin/env node
/*
 * medir.mjs: a régua do agente diagramador.
 *
 * Abre um site no Chromium (Playwright) em várias larguras de tela e mede a
 * diagramação com números: medida da linha, entrelinha, escala de tamanhos,
 * caixa-alta, espacejamento, viúvas, alinhamentos, ritmo entre seções,
 * proximidade dos títulos, contraste, alvos de toque, raios, legendas,
 * imagens, preços e logo. As regras e as fontes estão em docs/diagramacao/regras.md.
 *
 * Uso:
 *   node ferramentas/diagramacao/medir.mjs <url> [opções]
 *     --larguras 360,390,430,1440   larguras de tela (padrão: essas quatro)
 *     --saida pasta                 onde gravar (padrão: ./diagramacao-saida)
 *     --marcar                      grava também a página com os problemas marcados
 *     --sem-fotos                   não tira fotos (mais rápido)
 *
 * Grava na pasta de saída:
 *   relatorio.md             o resumo legível: cada regra com ok, atenção ou erro, e exemplos
 *   medidas-<largura>.json   todos os números
 *   tela-<largura>.png       a primeira tela, como a pessoa vê ao abrir
 *   pagina-<largura>.png     a página inteira
 *   marcado-<largura>.png    a página inteira com os achados numerados (com --marcar)
 *
 * Precisa do Playwright: npm i -D playwright && npx playwright install chromium
 */
import { createRequire } from "node:module";
import fs from "node:fs";
import path from "node:path";

const require = createRequire(import.meta.url);
let chromium;
try { ({ chromium } = require("playwright")); }
catch {
  console.error("Falta o Playwright. Instale com:\n  npm i -D playwright && npx playwright install chromium");
  process.exit(1);
}

/* ---------------- argumentos ---------------- */
const args = process.argv.slice(2);
const url = args.find((a) => !a.startsWith("--") && !/^\d/.test(a) && args[args.indexOf(a) - 1] !== "--saida");
if (!url) {
  console.error("Uso: node medir.mjs <url> [--larguras 360,390,430,1440] [--saida pasta] [--marcar] [--sem-fotos]");
  process.exit(1);
}
const opt = (nome, padrao) => { const i = args.indexOf(nome); return i >= 0 ? args[i + 1] : padrao; };
const larguras = opt("--larguras", "360,390,430,1440").split(",").map(Number).filter(Boolean);
const saida = path.resolve(opt("--saida", "diagramacao-saida"));
const marcar = args.includes("--marcar");
const fotos = !args.includes("--sem-fotos");
fs.mkdirSync(saida, { recursive: true });

/* =====================================================================
   A análise roda dentro da página (no navegador).
   ===================================================================== */
function analisar(cfg) {
  const W = innerWidth, H = innerHeight, movel = cfg.movel;
  const SX = scrollX, SY = scrollY;
  const regs = [];
  const reg = (el) => { let i = regs.indexOf(el); if (i < 0) { i = regs.length; regs.push(el); } return i; };
  window.__diagEls = regs;

  const cache = new Map();
  const cs = (el) => { let s = cache.get(el); if (!s) { s = getComputedStyle(el); cache.set(el, s); } return s; };
  const n = (v) => parseFloat(v) || 0;
  const r1 = (v) => Math.round(v * 10) / 10;
  const r2 = (v) => Math.round(v * 100) / 100;
  const caixa = (el) => { let e = el; while (e && e !== document.body && cs(e).display === "contents") e = e.parentElement; return e; };
  const visivel = (el) => {
    el = caixa(el);
    if (!el || !el.getClientRects().length) return false;
    if (el.checkVisibility && !el.checkVisibility({ opacityProperty: true, visibilityProperty: true })) return false;
    const r = el.getBoundingClientRect();
    return r.width >= 1 && r.height >= 1;
  };
  const nome = (el) => {
    const t = el.tagName.toLowerCase();
    if (el.id) return t + "#" + el.id;
    const c = [...el.classList].filter((c) => !/^is-/.test(c)).slice(0, 2);
    return t + (c.length ? "." + c.join(".") : "");
  };
  const seletor = (el) => {
    const p = []; let e = el;
    while (e && e !== document.body && p.length < 3) { p.unshift(nome(e)); if (e.id) break; e = e.parentElement; }
    return p.join(" > ");
  };
  const trecho = (t, k = 64) => { t = (t || "").replace(/\s+/g, " ").trim(); return t.length > k ? t.slice(0, k - 1) + "…" : t; };
  const ret = (el) => { const r = caixa(el).getBoundingClientRect(); return { l: r.left + SX, t: r.top + SY, r: r.right + SX, b: r.bottom + SY, w: r.width, h: r.height }; };
  const contem = (a, b) => a !== b && a.contains(b);

  const achados = [];
  const achar = (regra, nivel, el, texto, extra = {}) => {
    achados.push({ regra, nivel, el: el ? reg(el) : null, onde: el ? seletor(el) : "", trecho: el ? trecho(el.innerText || el.getAttribute("alt") || el.getAttribute("aria-label") || "") : "", texto, ...extra });
  };

  /* ---------- seções de topo ---------- */
  const topo = [...document.body.children]
    .flatMap((e) => (e.tagName === "MAIN" ? [...e.children] : [e]))
    // botão flutuante, aviso de cookies e afins (position: fixed) não são seções da página,
    // nem faixa de enfeite escondida do leitor de tela (aria-hidden), como a faixa vermelha que corre
    .filter((e) => !/^(SCRIPT|STYLE|NOSCRIPT|TEMPLATE|LINK|META)$/.test(e.tagName) && visivel(e) && getComputedStyle(e).position !== "fixed" && e.getAttribute("aria-hidden") !== "true" && e.getBoundingClientRect().height > 40);
  const secaoDe = (el) => topo.find((s) => s === el || s.contains(el)) || null;
  const secaoNome = (el) => { const s = secaoDe(el); return s ? nome(s) : "(fora das seções)"; };

  /* ---------- cores e contraste ---------- */
  const parseCor = (s) => {
    const m = /rgba?\(([^)]+)\)/.exec(s || ""); if (!m) return null;
    const p = m[1].split(/[\s,\/]+/).filter(Boolean).map((x) => (x.endsWith("%") ? n(x) / 100 : Number(x)));
    return { r: p[0], g: p[1], b: p[2], a: p.length > 3 ? p[3] : 1 };
  };
  const paradas = (img) => {
    // só o primeiro gradiente linear; devolve cores amostradas a 35%, 50% e 65%
    const m = /^linear-gradient\((.*)\)$/.exec(img.split(/,\s*(?=(?:linear|radial|conic)-gradient|url\()/)[0].trim());
    if (!m) return null;
    const ps = [...m[1].matchAll(/rgba?\([^)]*\)\s*(-?[\d.]+%)?/g)].map((x, i, arr) => ({ c: parseCor(x[0]), p: x[1] != null ? n(x[1]) / 100 : i / Math.max(1, arr.length - 1) }));
    if (ps.length < 2) return null;
    const em = (t) => {
      let a = ps[0], b = ps[ps.length - 1];
      for (let i = 0; i < ps.length - 1; i++) if (t >= ps[i].p && t <= ps[i + 1].p) { a = ps[i]; b = ps[i + 1]; break; }
      const k = b.p === a.p ? 0 : (t - a.p) / (b.p - a.p);
      const L = (x, y) => x + (y - x) * Math.min(1, Math.max(0, k));
      return { r: L(a.c.r, b.c.r), g: L(a.c.g, b.c.g), b: L(a.c.b, b.c.b), a: L(a.c.a, b.c.a) };
    };
    return [em(0.35), em(0.5), em(0.65)];
  };
  const sobre = (c, base) => ({ r: c.r * c.a + base.r * (1 - c.a), g: c.g * c.a + base.g * (1 - c.a), b: c.b * c.a + base.b * (1 - c.a), a: 1 });
  // fundo efetivo: devolve 1 a 3 amostras de cor, ou null se houver foto, vídeo ou gradiente que não dá para ler
  const fundo = (el) => {
    const camadas = [];
    for (let e = caixa(el); e; e = e.parentElement) {
      const st = cs(e);
      const bi = st.backgroundImage;
      if (bi && bi !== "none") {
        if (/url\(|radial|conic/.test(bi.split(",")[0]) && !/^linear/.test(bi)) {
          const c = parseCor(st.backgroundColor);
          if (/url\(/.test(bi)) return null;
          // gradiente radial: usa a cor de fundo por baixo se houver; senão, não dá para saber
          if (c && c.a > 0) { camadas.push([c]); if (c.a >= 1) break; continue; }
          continue;
        }
        const ps = paradas(bi);
        if (ps) { camadas.push(ps); if (ps.every((c) => c.a >= 1)) break; }
      }
      const c = parseCor(st.backgroundColor);
      if (c && c.a > 0) { camadas.push([c]); if (c.a >= 1) break; }
    }
    let base = [{ r: 255, g: 255, b: 255, a: 1 }];
    for (let i = camadas.length - 1; i >= 0; i--) {
      const L = camadas[i];
      const k = Math.max(L.length, base.length);
      base = Array.from({ length: k }, (_, j) => sobre(L[Math.min(j, L.length - 1)], base[Math.min(j, base.length - 1)]));
    }
    return base;
  };
  const lum = (c) => { const f = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }; return 0.2126 * f(c.r) + 0.7152 * f(c.g) + 0.0722 * f(c.b); };
  const contraste = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };

  /* ---------- blocos de texto ---------- */
  const INLINE = new Set(["inline", "contents", "ruby"]);
  const blocoDe = (el) => { let e = el; while (e && e !== document.body && INLINE.has(cs(e).display)) e = e.parentElement; return e; };
  const blocos = new Map();
  const tw = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  const rg = document.createRange();
  while (tw.nextNode()) {
    const t = tw.currentNode;
    if (!t.nodeValue.trim()) continue;
    const p = t.parentElement;
    if (!p || /^(SCRIPT|STYLE|NOSCRIPT|TEMPLATE|TEXTAREA|OPTION|TITLE)$/.test(p.tagName)) continue;
    if (!visivel(p)) continue;
    rg.selectNodeContents(t);
    if (![...rg.getClientRects()].some((r) => r.width > 0.5 && r.height > 0.5)) continue; // ex.: font-size 0
    const b = blocoDe(p);
    if (!b || !visivel(b)) continue;
    if (!blocos.has(b)) blocos.set(b, []);
    blocos.get(b).push(t);
  }

  const linhasDe = (nodes) => {
    const ps = [];
    for (const t of nodes) {
      const s = t.nodeValue, re = /\S+/g; let m;
      while ((m = re.exec(s))) {
        rg.setStart(t, m.index); rg.setEnd(t, m.index + m[0].length);
        const rs = [...rg.getClientRects()].filter((r) => r.width > 0 && r.height > 0);
        if (!rs.length) continue;
        rs.forEach((r, k) => ps.push({ txt: k === 0 ? m[0] : "", len: rs.length > 1 ? Math.round(m[0].length / rs.length) : m[0].length, l: r.left + SX, r: r.right + SX, t: r.top + SY, b: r.bottom + SY }));
      }
    }
    const linhas = []; let cur = null;
    for (const p of ps) {
      const meio = (p.t + p.b) / 2;
      if (cur && meio > cur.t && meio < cur.b && p.l >= cur.r - 3) { cur.ps.push(p); cur.r = Math.max(cur.r, p.r); cur.t = Math.min(cur.t, p.t); cur.b = Math.max(cur.b, p.b); }
      else { cur = { ps: [p], l: p.l, r: p.r, t: p.t, b: p.b }; linhas.push(cur); }
    }
    return linhas.map((L) => ({ l: L.l, r: L.r, t: L.t, b: L.b, palavras: L.ps.filter((p) => p.txt).length, chars: L.ps.reduce((a, p) => a + p.len, 0) + Math.max(0, L.ps.length - 1), texto: L.ps.map((p) => p.txt).filter(Boolean).join(" ") }));
  };

  const ehCaixaAlta = (st, texto) => st.textTransform === "uppercase" || (/[A-ZÀ-Ý]{2}/.test(texto) && texto === texto.toUpperCase() && texto.replace(/[^A-Za-zÀ-ÿ]/g, "").length >= 3);
  const familia = (st) => st.fontFamily.split(",")[0].replace(/["']/g, "").trim();

  // peso que o navegador usa de fato: a face mais próxima entre as carregadas (regra de correspondência do CSS)
  const faces = {};
  document.fonts.forEach((f) => { const fam = f.family.replace(/["']/g, ""); (faces[fam] = faces[fam] || []).push(f.weight); });
  const pesoReal = (fam, w) => {
    const lista = faces[fam]; w = +w || 400;
    if (!lista || !lista.length || lista.some((x) => /\s/.test(x))) return w;
    const ws = [...new Set(lista.map(Number))].sort((a, b) => a - b);
    if (ws.includes(w)) return w;
    if (w > 500) return ws.filter((x) => x >= w)[0] ?? ws.filter((x) => x < w).pop();
    if (w < 400) return ws.filter((x) => x <= w).pop() ?? ws.filter((x) => x > w)[0];
    return ws.filter((x) => x >= w && x <= 500)[0] ?? ws.filter((x) => x < w).pop() ?? ws.filter((x) => x > 500)[0];
  };
  const textos = [];
  const usoFonte = new Map();   // "família|peso|tamanho" -> caracteres
  for (const [b, nodes] of blocos) {
    const st = cs(b);
    const fs = n(st.fontSize);
    const linhas = linhasDe(nodes);
    if (!linhas.length) continue;
    const texto = nodes.map((t) => t.nodeValue).join(" ").replace(/\s+/g, " ").trim();
    for (const t of nodes) {
      const s = cs(t.parentElement);
      const k = familia(s) + "|" + pesoReal(familia(s), s.fontWeight) + "|" + r1(n(s.fontSize));
      usoFonte.set(k, (usoFonte.get(k) || 0) + t.nodeValue.replace(/\s/g, "").length);
    }
    const R = ret(b);
    let lh = st.lineHeight === "normal" ? null : n(st.lineHeight);
    if (linhas.length > 1) {
      const d = []; for (let i = 1; i < linhas.length; i++) d.push(linhas[i].t - linhas[i - 1].t);
      d.sort((a, c) => a - c); lh = d[d.length >> 1];
    }
    const tag = b.tagName;
    const caps = ehCaixaAlta(st, texto);
    const titulo = /^H[1-6]$/.test(tag) || (fs >= 24 && texto.length <= 140);
    const naoCorre = /^(BUTTON|LABEL|A)$/.test(tag);
    // texto corrido: frase de verdade (60+ letras); "texto de apoio": 2+ linhas e 40+ letras (para a entrelinha)
    const corrido = !titulo && fs < 24 && texto.length >= 60 && (linhas.length >= 2 || texto.length >= 90) && !naoCorre;
    const apoio = !titulo && fs < 24 && texto.length >= 40 && linhas.length >= 2 && !naoCorre;
    const cT = R.t + n(st.paddingTop) + n(st.borderTopWidth), cB = R.b - n(st.paddingBottom) - n(st.borderBottomWidth);
    const ls = st.letterSpacing === "normal" ? 0 : n(st.letterSpacing) / fs;
    const conteudoL = R.l + n(st.paddingLeft) + n(st.borderLeftWidth), conteudoR = R.r - n(st.paddingRight) - n(st.borderRightWidth);
    textos.push({ el: b, i: reg(b), tag, sel: seletor(b), secao: secaoNome(b), texto: trecho(texto, 80), fs, lh, ratio: lh ? lh / fs : null, peso: pesoReal(familia(st), st.fontWeight), familia: familia(st), ls: r2(ls * 100) / 100, caps, titulo, corrido, apoio, cT, cB, classe: [...b.classList].filter((c) => !/^is-/.test(c)).sort().join("."), alinh: st.textAlign, linhas, R, conteudoL, conteudoR, hyphens: st.hyphens, cor: st.color });
  }

  /* ---------- D01 medida da linha · D02/D03 entrelinha · D04 tamanho · D08/D09 caixa-alta e espacejamento · D10 viúvas · D11 alinhamento ---------- */
  const medidas = [];
  for (const T of textos) {
    const { el, fs, linhas } = T;
    // D01
    if (T.corrido && linhas.length >= 2) {
      const cheias = linhas.slice(0, -1).map((l) => l.chars);
      const media = cheias.reduce((a, c) => a + c, 0) / cheias.length;
      const max = Math.max(...cheias);
      medidas.push({ sel: T.sel, media: Math.round(media), max, fs });
      const [okMin, okMax, atMin, atMax] = W < 600 ? [30, 60, 25, 75] : [40, 80, 30, 95];
      if (media < atMin || max > atMax) achar("D01", "erro", el, `linha com ${Math.round(media)} caracteres em média (máx. ${max}); o confortável é ${okMin} a ${okMax}`, { valor: Math.round(media) });
      else if (media < okMin || max > okMax) achar("D01", "atencao", el, `linha com ${Math.round(media)} caracteres em média (máx. ${max}); o confortável é ${okMin} a ${okMax}`, { valor: Math.round(media) });
    }
    // D02 entrelinha do texto corrido
    if ((T.corrido || T.apoio) && linhas.length >= 2 && T.ratio) {
      const x = T.ratio;
      if (fs <= 24) {
        if (x < 1.25 || x > 1.85) achar("D02", "erro", el, `entrelinha ${r2(x)} em texto de ${r1(fs)} px; o texto corrido pede 1,35 a 1,7`, { valor: r2(x) });
        else if (x < 1.35 || x > 1.7) achar("D02", "atencao", el, `entrelinha ${r2(x)} em texto de ${r1(fs)} px; o texto corrido pede 1,35 a 1,7`, { valor: r2(x) });
      }
    }
    // D03 entrelinha de títulos e textos grandes (2 linhas ou mais)
    if (fs >= 22 && linhas.length >= 2 && T.ratio) {
      const x = T.ratio;
      const [ok, at] = fs >= 32 ? [1.3, 1.45] : [1.4, 1.6];
      if (x > at) achar("D03", "erro", el, `entrelinha ${r2(x)} em letra de ${r1(fs)} px; quanto maior a letra, menor a entrelinha (até ${String(ok).replace(".", ",")} neste tamanho)`, { valor: r2(x) });
      else if (x > ok) achar("D03", "atencao", el, `entrelinha ${r2(x)} em letra de ${r1(fs)} px; quanto maior a letra, menor a entrelinha (até ${String(ok).replace(".", ",")} neste tamanho)`, { valor: r2(x) });
      else if (x < 0.8) achar("D03", "atencao", el, `entrelinha ${r2(x)}: as linhas do título podem se tocar`, { valor: r2(x) });
    }
    // D04 tamanho mínimo
    if (fs < 12) achar("D04", "erro", el, `letra de ${r1(fs)} px; o mínimo legível é 12 px`, { valor: r1(fs) });
    else if (movel && T.corrido && fs < 16) achar("D04", fs < 14 ? "erro" : "atencao", el, `texto corrido de ${r1(fs)} px no celular; o mínimo confortável é 16 px`, { valor: r1(fs) });
    // D08 caixa-alta
    if (T.caps && fs <= 20 && T.ls < 0.03) achar("D08", "atencao", el, `caixa-alta de ${r1(fs)} px com espacejamento ${T.ls} em; caixa-alta pequena pede +0,04 a +0,12 em`, { valor: T.ls });
    if (T.caps && T.corrido && fs < 20) achar("D08", "atencao", el, `texto corrido inteiro em caixa-alta (${linhas.length} linhas); caixa-alta fica para rótulos curtos`);
    // D09 espacejamento negativo
    if (!T.caps) {
      if (fs < 20 && T.ls < -0.02) achar("D09", "erro", el, `espacejamento ${T.ls} em em letra de ${r1(fs)} px; letra pequena não aperta além de −0,02 em`, { valor: T.ls });
      else if (fs >= 20 && fs < 40 && T.ls < -0.03) achar("D09", "atencao", el, `espacejamento ${T.ls} em em letra de ${r1(fs)} px; até 40 px o limite é −0,03 em`, { valor: T.ls });
      else if (fs >= 48 && T.ls > 0.005) achar("D09", "atencao", el, `título de ${r1(fs)} px com espacejamento positivo (${T.ls} em); título grande pede −0,01 a −0,03 em`, { valor: T.ls });
    }
    // D10 viúvas
    if (linhas.length >= 2 && (T.corrido || T.apoio || T.titulo) && T.texto.length >= 20) {
      const ult = linhas[linhas.length - 1];
      const coluna = Math.max(1, T.conteudoR - T.conteudoL);
      const frac = (ult.r - ult.l) / coluna;
      const umaPalavra = ult.palavras === 1 && ult.chars <= 14;
      if (umaPalavra || (T.corrido && linhas.length >= 3 && frac < 0.25)) {
        achar("D10", T.titulo ? "atencao" : "atencao", el, `${T.titulo ? "título" : "parágrafo"} termina com “${trecho(ult.texto, 24)}” sozinho na última linha (${Math.round(frac * 100)}% da coluna)`, { valor: Math.round(frac * 100) });
      }
    }
    // D11 alinhamento do texto
    if (/center/.test(T.alinh) && linhas.length >= 4 && T.corrido) achar("D11", "atencao", el, `texto centralizado com ${linhas.length} linhas; centralizado só para 1 a 3 linhas`);
    if (T.alinh === "justify" && linhas.length >= 2) achar("D11", T.hyphens === "auto" ? "atencao" : "erro", el, `texto justificado${T.hyphens === "auto" ? "" : " sem hifenização"}: abre "rios" de espaço na tela`);
  }

  /* ---------- D12 contraste ---------- */
  const midias = [...document.querySelectorAll("img,video,canvas,picture,svg")].filter((m) => visivel(m) && !(m.closest("a,button") && m.tagName === "svg" && m.getBoundingClientRect().width < 40));
  for (const T of textos) {
    const el = T.el, st = cs(el);
    const cor = parseCor(st.color);
    if (!cor) continue;
    if (cor.a === 0) continue; // texto pintado com gradiente (decorativo)
    if (el.closest("[disabled],[aria-disabled=true]")) continue; // WCAG não exige contraste de controle desligado
    const sobreMidia = midias.some((m) => !m.contains(el) && !el.contains(m) && (() => { const a = ret(m); return a.l < T.R.r && a.r > T.R.l && a.t < T.R.b && a.b > T.R.t; })() && !(() => { let e = caixa(el); for (; e && !e.contains(m); e = e.parentElement) { const c = parseCor(cs(e).backgroundColor); if (c && c.a >= 0.95) return true; } return false; })());
    const bgs = fundo(el);
    if (!bgs) continue;
    const pior = Math.min(...bgs.map((bg) => contraste(sobre(cor, bg), bg)));
    const grande = T.fs >= 24 || (T.fs >= 18.66 && n(T.peso) >= 700);
    const minimo = grande ? 3 : 4.5;
    if (pior < minimo) achar("D12", sobreMidia ? "atencao" : "erro", el, `contraste ${r2(pior)}:1${sobreMidia ? " (texto sobre imagem: conferir na foto)" : ""}; o mínimo é ${minimo}:1`, { valor: r2(pior) });
  }

  /* ---------- D05/D06/D07 tamanhos, famílias, pesos ---------- */
  const tamanhos = new Map(), familias = new Map(), pesos = new Map();
  for (const [k, c] of usoFonte) {
    const [f, w, s] = k.split("|");
    tamanhos.set(+s, (tamanhos.get(+s) || 0) + c);
    familias.set(f, (familias.get(f) || 0) + c);
    const kk = f + " " + w; pesos.set(kk, (pesos.get(kk) || 0) + c);
  }
  const listaT = [...tamanhos.keys()].sort((a, b) => a - b);
  const escala = listaT.filter((s) => s < 40), vitrine = listaT.filter((s) => s >= 40);
  const proximos = [];
  for (let i = 1; i < escala.length; i++) if (escala[i] / escala[i - 1] < 1.1) proximos.push(`${escala[i - 1]} e ${escala[i]}`);
  const txtEsc = `${escala.length} tamanhos de letra abaixo de 40 px (${escala.join(", ")})${vitrine.length ? `, fora os de vitrine (${vitrine.join(", ")})` : ""}; uma escala usa de 6 a 8`;
  if (escala.length > 11) achar("D05", "erro", null, txtEsc);
  else if (escala.length > 8) achar("D05", "atencao", null, txtEsc);
  if (proximos.length >= 2) achar("D05", "atencao", null, `tamanhos quase iguais, que não se distinguem como níveis: ${proximos.join("; ")} px`);
  const nf = familias.size;
  if (nf > 3) achar("D06", "erro", null, `${nf} famílias de letra (${[...familias.keys()].join(", ")}); o comum é 1 ou 2`);
  else if (nf === 3) achar("D06", "atencao", null, `3 famílias de letra (${[...familias.keys()].join(", ")}); só se cada uma tiver um papel claro`);
  const porFam = {};
  for (const k of pesos.keys()) { const [f, w] = [k.slice(0, k.lastIndexOf(" ")), k.slice(k.lastIndexOf(" ") + 1)]; (porFam[f] = porFam[f] || new Set()).add(w); }
  for (const [f, ws] of Object.entries(porFam)) if (ws.size > 4) achar("D07", "atencao", null, `${f} em ${ws.size} pesos (${[...ws].join(", ")}); 2 a 4 bastam`);

  /* ---------- caixas: componentes com fundo, borda ou sombra; mídias; botões ---------- */
  const todos = [...document.body.querySelectorAll("*")].filter((e) => !/^(SCRIPT|STYLE|NOSCRIPT|TEMPLATE|BR|WBR|SOURCE|TRACK|PATH|G|DEFS|STOP|LINEARGRADIENT|RADIALGRADIENT|USE|SYMBOL)$/i.test(e.tagName) && visivel(e));
  const temCaixa = (e) => { const st = cs(e); const c = parseCor(st.backgroundColor); return (c && c.a > 0.05) || st.backgroundImage !== "none" || n(st.borderTopWidth) > 0 || n(st.borderLeftWidth) > 0 || st.boxShadow !== "none"; };
  const interativos = todos.filter((e) => e.matches("a[href],button,input:not([type=hidden]),select,textarea,[role=button],summary,label[for]"));
  const itens = []; // para alinhamento e proximidade
  const enfeite = (e) => !!e.closest("[aria-hidden=true]") && !/^(IMG|VIDEO)$/.test(e.tagName);
  // texto: a borda que se vê é a da caixa quando o bloco tem fundo ou borda (pílula, cartão); senão, as linhas
  for (const T of textos) if (!enfeite(T.el)) {
    if (temCaixa(T.el)) { const R = ret(T.el); itens.push({ el: T.el, tipo: "texto", l: R.l, r: R.r, t: R.t, b: R.b, T }); }
    else itens.push({ el: T.el, tipo: "texto", l: Math.min(...T.linhas.map((x) => x.l)), r: Math.max(...T.linhas.map((x) => x.r)), t: T.cT, b: T.cB, T });
  }
  for (const e of todos) {
    if (blocos.has(e) || enfeite(e)) continue;
    const ehMidia = /^(IMG|VIDEO|CANVAS|PICTURE|SVG|IFRAME)$/i.test(e.tagName) && !e.closest("svg *");
    if (ehMidia || (temCaixa(e) && e.getBoundingClientRect().width < W * 0.98)) {
      const R = ret(e); itens.push({ el: e, tipo: ehMidia ? "midia" : "caixa", l: R.l, r: R.r, t: R.t, b: R.b });
    }
  }

  /* ---------- D13 alvos de toque · D14 vazamento lateral ---------- */
  if (movel) {
    for (const e of interativos) {
      const R = e.getBoundingClientRect();
      const bl = blocoDe(e.parentElement || e);
      const dentroDeTexto = e.tagName === "A" && bl && /^(P|LI|DD|TD|FIGCAPTION|SPAN)$/.test(bl.tagName) && (bl.innerText || "").trim().length > (e.innerText || "").trim().length + 8;
      if (dentroDeTexto || e.matches("label[for]") || e.disabled) continue; // controle desligado não é alvo de toque
      const m = Math.min(R.width, R.height);
      if (m < 24) achar("D13", "erro", e, `alvo de toque de ${Math.round(R.width)}×${Math.round(R.height)} px; o mínimo é 24 px e o recomendado 44 px`, { valor: Math.round(m) });
      else if (m < 44) achar("D13", "atencao", e, `alvo de toque de ${Math.round(R.width)}×${Math.round(R.height)} px; o recomendado é 44 px (Apple) ou 48 px (Google)`, { valor: Math.round(m) });
    }
  }
  const largDoc = document.documentElement.scrollWidth;
  if (largDoc > W + 1) {
    const corta = (e) => { for (let p = e.parentElement; p && p !== document.documentElement; p = p.parentElement) { const ox = cs(p).overflowX; if (ox === "hidden" || ox === "clip" || ox === "auto" || ox === "scroll") return true; } return false; };
    const culpados = todos.filter((e) => e.getBoundingClientRect().right > W + 1 && !corta(e)).slice(0, 3);
    achar("D14", "erro", culpados[0] || null, `a página é ${largDoc - W} px mais larga que a tela e escorrega para o lado (${culpados.map(seletor).join("; ")})`, { valor: largDoc - W });
  }

  /* ---------- D15 escala de espaçamento · D29 raios ---------- */
  const espac = new Map(), raios = new Map();
  const props = ["marginTop", "marginBottom", "marginLeft", "marginRight", "paddingTop", "paddingBottom", "paddingLeft", "paddingRight", "rowGap", "columnGap"];
  for (const e of todos) {
    const st = cs(e);
    for (const p of props) {
      const v = n(st[p]); if (v <= 0 || v > 400 || st[p] === "normal" || !/px$/.test(st[p])) continue;
      const k = Math.round(v * 2) / 2;
      if (!espac.has(k)) espac.set(k, { n: 0, ex: seletor(e) + " (" + p.replace(/[A-Z]/g, (c) => "-" + c.toLowerCase()) + ")" });
      espac.get(k).n++;
    }
    const rr = n(st.borderTopLeftRadius);
    if (rr > 0 && rr < 500 && !/%/.test(st.borderTopLeftRadius)) {
      const R = e.getBoundingClientRect();
      if (rr < Math.min(R.width, R.height) / 2 - 1) { const k = Math.round(rr); if (!raios.has(k)) raios.set(k, { n: 0, ex: seletor(e) }); raios.get(k).n++; }
    }
  }
  const fora = [...espac.entries()].filter(([v]) => Math.abs(v / 4 - Math.round(v / 4)) > 0.07).sort((a, b) => a[0] - b[0]);
  if (fora.length) achar("D15", fora.length > 6 ? "atencao" : "info", null, `${fora.length} medidas de espaço fora da grade de 4 px: ${fora.map(([v, o]) => `${v} (${o.ex})`).slice(0, 12).join("; ")}${fora.length > 12 ? "…" : ""}`);
  if (espac.size > 20) achar("D15", "atencao", null, `${espac.size} medidas de espaço diferentes; uma escala usa cerca de 10 (4, 8, 12, 16, 24, 32, 48, 64, 96…)`);
  if (raios.size > 6) achar("D29", "atencao", null, `${raios.size} raios de canto diferentes (${[...raios.keys()].sort((a, b) => a - b).join(", ")} px); 3 ou 4 bastam`);

  /* ---------- D20 raio aninhado ---------- */
  for (const e of todos) {
    const ro = n(cs(e).borderTopLeftRadius); if (ro <= 0 || ro >= 200) continue;
    const E = e.getBoundingClientRect();
    if (ro >= Math.min(E.width, E.height) / 2 - 1) continue; // pílula ou círculo
    for (const c of e.querySelectorAll("*")) {
      if (!visivel(c)) continue;
      const ri = n(cs(c).borderTopLeftRadius); if (ri <= 0) continue;
      const C = c.getBoundingClientRect();
      if (ri >= Math.min(C.width, C.height) / 2 - 1) continue;
      const dx = C.left - E.left, dy = C.top - E.top;
      if (dx < 1 || dy < 1 || dx > ro + 6 || dy > ro + 6 || Math.abs(dx - dy) > 6) continue;
      const d = (dx + dy) / 2, esperado = Math.max(0, ro - d);
      if (ri - esperado > 4) achar("D20", "atencao", c, `canto de ${Math.round(ri)} px dentro de um cartão de ${Math.round(ro)} px com ${Math.round(d)} px de folga; o canto de dentro pede ${Math.round(esperado)} px (raio de fora − folga)`, { valor: Math.round(ri) });
    }
  }

  /* ---------- D16 ritmo entre seções · D19 colunas e alinhamentos ---------- */
  const secoes = topo.map((s) => {
    const st = cs(s);
    const meus = itens.filter((it) => s.contains(it.el) && it.el !== s);
    const txt = meus.filter((it) => (it.tipo === "midia" || (it.tipo === "texto" && !/center/.test(it.T.alinh))) && it.r - it.l < W * 0.98);
    const R = ret(s);
    const borda = txt.length ? Math.round(Math.min(...txt.map((x) => x.l))) : null;
    const primeiro = meus.length ? Math.min(...meus.map((x) => x.t)) : R.t, ultimo = meus.length ? Math.max(...meus.map((x) => x.b)) : R.b;
    return { sel: nome(s), el: s, pt: n(st.paddingTop), pb: n(st.paddingBottom), respiroTopo: Math.round(primeiro - R.t), respiroBase: Math.round(R.b - ultimo), borda, altura: Math.round(R.h), fundo: st.backgroundColor };
  });
  const ehTrilha = (s) => { const f = [...s.children].filter((c) => c.getClientRects().length); return f.length === 1 && cs(f[0]).position === "sticky"; };
  secoes.forEach((s) => { s.trilha = ehTrilha(s.el); s.rodape = /^(FOOTER|HEADER|NAV)$/.test(s.el.tagName); });
  const internas = secoes.filter((s) => !s.trilha && !s.rodape && s.respiroTopo < H * 0.8);
  if (internas.length >= 3) {
    const vals = internas.map((s) => s.respiroTopo).sort((a, b) => a - b);
    const med = vals[vals.length >> 1];
    const fora16 = internas.filter((s) => Math.abs(s.respiroTopo - med) / med > 0.1);
    if (fora16.length) achar("D16", "atencao", null, `respiro no topo das seções varia: ${internas.map((s) => `${s.sel} ${s.respiroTopo}`).join(", ")} px; seções do mesmo nível pedem o mesmo respiro`);
    const vb = internas.map((s) => s.respiroBase).sort((a, b) => a - b), mb = vb[vb.length >> 1];
    if (internas.some((s) => Math.abs(s.respiroBase - mb) / Math.max(1, mb) > 0.1)) achar("D16", "atencao", null, `respiro na base das seções varia: ${internas.map((s) => `${s.sel} ${s.respiroBase}`).join(", ")} px`);
  }
  const bordas = secoes.filter((s) => s.borda != null).map((s) => s.borda);
  if (bordas.length >= 3) {
    const freq = {}; bordas.forEach((b) => { const k = Math.round(b / 2) * 2; freq[k] = (freq[k] || 0) + 1; });
    const dom = +Object.entries(freq).sort((a, b) => b[1] - a[1])[0][0];
    for (const s of secoes) if (s.borda != null && Math.abs(s.borda - dom) > 4) achar("D19", "atencao", s.el, `o conteúdo de ${s.sel}${s.trilha ? " (trilha de rolagem, talvez de propósito)" : ""} começa em x=${s.borda} px; a coluna das outras seções começa em x=${dom} px`, { valor: s.borda });
  }
  // quase alinhados: diferença de 1 a 4 px entre bordas que deviam coincidir
  const quase = [];
  const parentes = (a, b) => { let x = a; for (let i = 0; i < 4 && x; i++, x = x.parentElement) { if (x.contains(b)) { let y = b, k = 0; while (y && y !== x) { y = y.parentElement; k++; } return k <= 4; } } return false; };
  // centralizado no pai: a borda esquerda depende da largura, não de alinhamento (não compara)
  const centrado = (el) => { const p = el.parentElement; if (!p) return false; const a = el.getBoundingClientRect(), b = p.getBoundingClientRect(); return Math.abs((a.left + a.right) / 2 - (b.left + b.right) / 2) < 2 && a.width < b.width - 8; };
  // empilhados de verdade: nada entre os dois
  const entre = (A, B, lista) => lista.some((C) => C !== A && C !== B && !contem(C.el, A.el) && !contem(C.el, B.el) && !contem(A.el, C.el) && !contem(B.el, C.el) && C.t >= A.b - 2 && C.b <= B.t + 2 && C.r > Math.max(A.l, B.l) && C.l < Math.min(A.r, B.r));
  const linhaAlvo = (it) => (it.tipo === "texto" ? (/center|right|end/.test(it.T.alinh) ? null : it.l) : it.l);
  for (const s of topo) {
    const meus = itens.filter((it) => s.contains(it.el) && it.el !== s && it.r - it.l < W * 0.98);
    for (let i = 0; i < meus.length; i++) for (let j = 0; j < meus.length; j++) {
      if (i === j) continue;
      const A = meus[i], B = meus[j];
      if (contem(A.el, B.el) || contem(B.el, A.el) || !parentes(A.el, B.el)) continue;
      // empilhados (B logo abaixo de A): bordas esquerdas
      if (B.t >= A.b - 2 && B.t - A.b < 140 && !centrado(A.el) && !centrado(B.el) && !entre(A, B, meus)) {
        const la = linhaAlvo(A), lb = linhaAlvo(B);
        if (la != null && lb != null) { const d = Math.abs(la - lb); if (d > 1.5 && d <= 4) quase.push({ A, B, d: r1(d), eixo: "esquerda" }); }
      }
      // lado a lado (só irmãos, que dividem a mesma linha da grade): base, meio e topo
      if (j > i && A.el.parentElement === B.el.parentElement) {
        const sob = Math.min(A.b, B.b) - Math.max(A.t, B.t);
        if (sob > 0.5 * Math.min(A.b - A.t, B.b - B.t) && (A.r <= B.l || B.r <= A.l)) {
          const db = Math.abs(A.b - B.b), dt = Math.abs(A.t - B.t), dm = Math.abs((A.t + A.b) / 2 - (B.t + B.b) / 2);
          const algum = Math.min(db, dt, dm);
          if (algum > 1.5 && algum <= 4 && A.tipo !== "texto" && B.tipo !== "texto") quase.push({ A, B, d: r1(algum), eixo: db === algum ? "base" : dt === algum ? "topo" : "meio" });
        }
      }
    }
  }
  const vistos = new Set();
  for (const q of quase.sort((a, b) => b.d - a.d)) {
    const k = [reg(q.A.el), reg(q.B.el)].sort().join("-");
    if (vistos.has(k)) continue; vistos.add(k);
    if (vistos.size > 12) break;
    achar("D19", "atencao", q.B.el, `quase alinhado (${q.eixo}) com ${seletor(q.A.el)}: ${q.d} px de diferença; ou alinha, ou afasta de propósito`, { valor: q.d, par: reg(q.A.el) });
  }

  /* ---------- D17/D18 proximidade dos títulos e sobretítulos ---------- */
  const acima = (H0, lista) => lista.filter((it) => it.el !== H0.el && !contem(it.el, H0.el) && !contem(H0.el, it.el) && it.b <= H0.t + 1 && it.r > H0.l && it.l < H0.r && secaoDe(it.el) === secaoDe(H0.el)).sort((a, b) => b.b - a.b)[0];
  const abaixo = (H0, lista) => lista.filter((it) => it.el !== H0.el && !contem(it.el, H0.el) && !contem(H0.el, it.el) && it.t >= H0.b - 1 && it.r > H0.l && it.l < H0.r && secaoDe(it.el) === secaoDe(H0.el)).sort((a, b) => a.t - b.t)[0];
  const sobretitulos = [];
  for (const it of itens.filter((x) => x.tipo === "texto" && /^H[1-6]$/.test(x.T.tag))) {
    const prev = acima(it, itens), next = abaixo(it, itens);
    if (!next) continue;
    const gBaixo = Math.round(next.t - it.b);
    let grupo = it, gEyebrow = null;
    if (prev && prev.tipo === "texto" && prev.T.linhas.length === 1 && prev.T.fs <= 15 && prev.T.texto.length <= 40 && it.t - prev.b <= 28) {
      gEyebrow = Math.round(it.t - prev.b); grupo = prev;
      const st = cs(prev.el);
      sobretitulos.push({ sel: prev.T.sel, nivel: it.T.tag, fs: prev.T.fs, peso: st.fontWeight, caixa: st.textTransform, cor: st.color, ls: prev.T.ls, gap: gEyebrow });
    }
    const antes = acima(grupo, itens);
    if (!antes) continue;
    const gCima = Math.round(grupo.t - antes.b);
    if (gEyebrow != null && gEyebrow >= gCima) achar("D18", "erro", grupo.el, `o sobretítulo está ${gEyebrow} px do título e ${gCima} px do bloco de cima: tem que ficar mais perto do título`, { valor: gEyebrow });
    if (gCima <= gBaixo) achar("D17", "atencao", it.el, `título com ${gCima} px acima e ${gBaixo} px abaixo; o espaço acima do título deve ser maior que o de baixo, para ele "pertencer" ao texto que apresenta`, { valor: gCima - gBaixo });
  }
  for (const nv of new Set(sobretitulos.map((s) => s.nivel))) {
    const doNivel = sobretitulos.filter((s) => s.nivel === nv);
    const estilos = new Set(doNivel.map((s) => `${s.fs}px ${s.peso} ${s.caixa} ${s.cor} ${s.ls}em`));
    if (estilos.size > 1) achar("D18", "atencao", null, `${estilos.size} estilos de sobretítulo acima de ${nv.toLowerCase()}: ${[...new Set(doNivel.map((s) => `${s.sel} (${s.fs}px, ${s.caixa === "uppercase" ? "caixa-alta" : "caixa normal"}, ${s.gap}px até o título)`))].join("; ")}`);
  }

  /* ---------- D30 a mesma classe com aparências diferentes ---------- */
  const porClasse = new Map();
  for (const T of textos) {
    if (!T.classe) continue;
    const st = cs(T.el);
    const ass = `${r1(T.fs)}px ${T.peso} ${T.familia} ${st.textTransform === "uppercase" ? "caixa-alta" : ""} ${st.color}`.replace(/\s+/g, " ");
    if (!porClasse.has(T.classe)) porClasse.set(T.classe, new Map());
    const m = porClasse.get(T.classe); if (!m.has(ass)) m.set(ass, T.el);
  }
  for (const [c, m] of porClasse) if (m.size > 1) {
    const els = [...m.values()];
    achar("D30", "atencao", els[1], `a classe .${c.split(".").join(".")} aparece com ${m.size} estilos diferentes (${[...m.keys()].join(" | ")}): alguma regra de CSS está passando por cima da outra`);
  }

  /* ---------- D21 legendas · D22 imagens · D24 logo ---------- */
  const legendas = [];
  for (const fc of document.querySelectorAll("figcaption")) {
    if (!visivel(fc)) continue;
    const fig = fc.closest("figure"); const m = fig && [...fig.querySelectorAll("img,video,canvas,picture")].find(visivel);
    if (!m) continue;
    const A = fc.getBoundingClientRect(), B = m.getBoundingClientRect();
    const d = A.top >= B.bottom ? A.top - B.bottom : B.top - A.bottom;
    legendas.push(Math.round(d));
    if (d > 16) achar("D21", "atencao", fc, `legenda a ${Math.round(d)} px da imagem; legenda fica colada (4 a 12 px)`, { valor: Math.round(d) });
    if (d < 2) achar("D21", "atencao", fc, `legenda encostada na imagem (${Math.round(d)} px)`, { valor: Math.round(d) });
  }
  if (new Set(legendas).size > 1 && Math.max(...legendas) - Math.min(...legendas) > 4) achar("D21", "atencao", null, `legendas com distâncias diferentes da imagem: ${legendas.join(", ")} px`);
  const grupos = new Map();
  for (const img of document.querySelectorAll("img,video")) {
    if (!visivel(img)) continue;
    const R = img.getBoundingClientRect(), st = cs(img);
    if (img.tagName === "IMG" && img.naturalWidth && st.objectFit === "fill") {
      const nat = img.naturalWidth / img.naturalHeight, rend = R.width / R.height;
      if (Math.abs(rend / nat - 1) > 0.02) achar(/logo/i.test(img.alt + img.className + (img.closest("[class*=logo]") ? "logo" : "")) ? "D24" : "D22", /\.svg/i.test(img.currentSrc) ? "atencao" : "erro", img, `imagem esticada: proporção ${r2(rend)} na tela e ${r2(nat)} no arquivo${/\.svg/i.test(img.currentSrc) ? " (SVG: sobra espaço em volta)" : ""}`);
    }
    const k = secaoNome(img) + "|" + img.tagName + "." + [...img.classList].join(".") + "|" + nome(img.parentElement) + "|" + Math.round(R.width / 10);
    (grupos.get(k) || grupos.set(k, []).get(k)).push({ img, ar: R.width / R.height });
  }
  for (const [, g] of grupos) if (g.length >= 2) {
    const ars = g.map((x) => x.ar), mn = Math.min(...ars), mx = Math.max(...ars);
    if (mx / mn > 1.03) achar("D22", "atencao", g[0].img, `imagens do mesmo grupo com proporções diferentes (${ars.map(r2).join(", ")})`);
  }
  for (const lg of document.querySelectorAll("img[alt*=logo i],img[class*=logo i],[class*=logo i] img,[class*=logo i] svg,svg[class*=logo i]")) {
    if (!visivel(lg)) continue;
    const L = ret(lg);
    const vizinhos = itens.filter((it) => !it.el.contains(lg) && !lg.contains(it.el) && it.el !== lg && !(it.el.closest && it.el.closest("[class*=logo i]") === lg.closest("[class*=logo i]")));
    let min = Infinity, quem = null;
    for (const it of vizinhos) {
      const dx = Math.max(0, it.l - L.r, L.l - it.r), dy = Math.max(0, it.t - L.b, L.t - it.b);
      const d = Math.hypot(dx, dy); if (d < min) { min = d; quem = it; }
    }
    if (quem && min < L.h * 0.5) achar("D24", "atencao", lg, `logo com só ${Math.round(min)} px de respiro até ${seletor(quem.el)}; a área de proteção pede pelo menos metade da altura do logo (${Math.round(L.h / 2)} px)`, { valor: Math.round(min) });
  }

  /* ---------- D23 preços ---------- */
  // só rótulos de preço (lista, coluna, total); preço no meio de uma frase usa algarismo normal
  const precos = textos.filter((T) => /R\$\s?\d|\$\s?\d/.test(T.el.innerText || "") && (T.el.innerText || "").trim().length <= 40);
  const porSecao = {};
  for (const T of precos) {
    const alvo = [...T.el.querySelectorAll("*")].find((e) => /R\$\s?\d/.test(e.textContent) && !e.children.length) || T.el;
    const st = cs(alvo);
    const tab = /tabular-nums/.test(st.fontVariantNumeric) || /tnum/.test(st.fontFeatureSettings);
    (porSecao[T.secao] = porSecao[T.secao] || []).push({ T, tab, alvo });
    const t = T.el.innerText || "";
    if (/R\$ \d/.test(t.replace(/ | /g, "¤"))) achar("D23", "atencao", T.el, `espaço comum entre “R$” e o número: a linha pode quebrar entre os dois (use espaço que não quebra)`);
    for (let i = 1; i < T.linhas.length; i++) if (/R\$$/.test(T.linhas[i - 1].texto) && /^\d/.test(T.linhas[i].texto)) achar("D23", "erro", T.el, `“R$” numa linha e o valor na outra`);
  }
  for (const [sec, lista] of Object.entries(porSecao)) {
    const sem = lista.filter((x) => !x.tab);
    if (lista.length >= 3 && sem.length) achar("D23", "atencao", sem[0].T.el, `${sem.length} de ${lista.length} preços em ${sec} sem algarismos tabulares: em lista e coluna, os números devem ter a mesma largura para alinhar`);
  }

  /* ---------- D25 botões ---------- */
  const botoes = interativos.filter((e) => e.matches("a,button,[role=button]") && temCaixa(e) && (e.innerText || "").trim());
  const classe = (e) => {
    const st = cs(e), bi = st.backgroundImage, c = parseCor(st.backgroundColor);
    if (bi !== "none" && /linear|radial/.test(bi)) {
      const ps = paradas(bi); if (ps && ps.every((x) => x.a > 0.6 && lum(x) < 0.6)) return "cheio";
      return "vidro";
    }
    if (c && c.a > 0.6 && lum(c) < 0.6) return "cheio";
    if (n(st.borderTopWidth) > 0 && (!c || c.a < 0.1)) return "contorno";
    return "claro";
  };
  const listaBotoes = botoes.map((e) => ({ e, R: ret(e), tipo: classe(e), off: e.disabled || e.getAttribute("aria-disabled") === "true" }));
  const faixas = {};
  for (const b of listaBotoes) if (b.tipo === "cheio" && !b.off && b.R.t > 0) { const k = Math.floor(b.R.t / H); (faixas[k] = faixas[k] || []).push(b); }
  for (const [k, l] of Object.entries(faixas)) if (l.length > 1) achar("D25", "atencao", l[1].e, `${l.length} botões cheios disputando a mesma tela (${l.map((b) => trecho(b.e.innerText, 24)).join(" · ")}); um só deve ser o principal`);
  for (const b of listaBotoes) if (b.off) {
    const depois = listaBotoes.find((o) => !o.off && o.R.t > b.R.b - 2 && o.R.t - b.R.b < 60 && Math.abs(o.R.w - b.R.w) < 0.2 * b.R.w);
    if (depois) achar("D25", "atencao", b.e, `botão desligado (“${trecho(b.e.innerText, 30)}”) ocupa o lugar de cima, antes do botão que funciona (“${trecho(depois.e.innerText, 30)}”)`);
  }
  for (const s of topo) {
    const meus = listaBotoes.filter((b) => s.contains(b.e) && !b.off);
    if (meus.length === 1 && meus[0].tipo === "contorno") achar("D25", "atencao", meus[0].e, `a única chamada da seção ${nome(s)} é um botão só de contorno (o tipo mais fraco); a ação principal pede botão cheio`);
  }

  /* ---------- D26 parágrafos · D27 hierarquia · D28 idioma ---------- */
  for (const p of document.querySelectorAll("p")) {
    const q = p.nextElementSibling;
    if (!q || q.tagName !== "P" || !visivel(p) || !visivel(q)) continue;
    const g = q.getBoundingClientRect().top - p.getBoundingClientRect().bottom, fs = n(cs(p).fontSize);
    if (g < 0.5 * fs) achar("D26", "atencao", q, `parágrafos a ${Math.round(g)} px um do outro em letra de ${r1(fs)} px: grudam`);
    if (n(cs(q).textIndent) > 0 && g > 0.3 * fs) achar("D26", "atencao", q, `recuo de primeira linha e espaço entre parágrafos ao mesmo tempo: escolha um`);
  }
  const hs = [...document.querySelectorAll("h1,h2,h3,h4,h5,h6")].filter(visivel).map((h) => ({ nivel: +h.tagName[1], sel: seletor(h), fs: n(cs(h).fontSize), familia: familia(cs(h)), texto: trecho(h.innerText, 40) }));
  const h1s = hs.filter((h) => h.nivel === 1).length;
  if (h1s !== 1) achar("D27", "atencao", null, `${h1s} títulos h1 na página; o normal é 1`);
  for (let i = 1; i < hs.length; i++) if (hs[i].nivel > hs[i - 1].nivel + 1) achar("D27", "atencao", null, `nível de título pulado: ${hs[i - 1].sel} (h${hs[i - 1].nivel}) e depois ${hs[i].sel} (h${hs[i].nivel})`);
  const porNivel = {};
  for (const h of hs) (porNivel[h.nivel] = porNivel[h.nivel] || new Set()).add(`${h.familia} ${Math.round(h.fs)}px`);
  for (const [nv, set] of Object.entries(porNivel)) if (set.size > 2) achar("D27", "atencao", null, `h${nv} aparece em ${set.size} estilos diferentes (${[...set].join(", ")}): o mesmo nível pede o mesmo estilo`);
  const lang = document.documentElement.lang;
  if (!lang) achar("D28", "erro", null, `a página não diz o idioma (<html lang="pt-BR">): o navegador não hifeniza nem lê em voz alta direito`);

  return {
    largura: W, altura: H, movel, larguraDoc: largDoc, alturaDoc: document.documentElement.scrollHeight, lang,
    achados,
    numeros: {
      tamanhos: listaT.map((s) => ({ px: s, caracteres: tamanhos.get(s) })),
      familias: [...familias.entries()].map(([f, c]) => ({ familia: f, caracteres: c })),
      pesos: [...pesos.entries()].map(([k, c]) => ({ fonte: k, caracteres: c })),
      espacos: [...espac.entries()].sort((a, b) => a[0] - b[0]).map(([v, o]) => ({ px: v, usos: o.n, exemplo: o.ex })),
      raios: [...raios.entries()].sort((a, b) => a[0] - b[0]).map(([v, o]) => ({ px: v, usos: o.n, exemplo: o.ex })),
      medidaDaLinha: medidas,
      entrelinhas: textos.filter((T) => T.corrido && T.linhas.length >= 2 && T.ratio).map((T) => ({ sel: T.sel, fs: T.fs, entrelinha: r2(T.ratio) })),
      secoes: secoes.map(({ el, ...s }) => s),
      sobretitulos, legendas, titulos: hs,
      botoes: listaBotoes.map((b) => ({ sel: seletor(b.e), texto: trecho(b.e.innerText, 30), tipo: b.tipo, desligado: b.off, w: Math.round(b.R.w), h: Math.round(b.R.h) })),
      alvosPequenos: movel ? interativos.filter((e) => { const R = e.getBoundingClientRect(); return Math.min(R.width, R.height) < 44; }).length : null,
    },
  };
}

/* ---------- marcar na página ---------- */
function pintar(lista) {
  const box = document.createElement("div");
  box.id = "__diag"; box.style.cssText = "position:absolute;left:0;top:0;width:0;height:0;z-index:2147483647;pointer-events:none";
  document.body.appendChild(box);
  for (const a of lista) {
    const el = window.__diagEls[a.el]; if (!el) continue;
    const r = el.getBoundingClientRect(); if (!r.width && !r.height) continue;
    const cor = a.nivel === "erro" ? "#e0001b" : "#ff8a00";
    const q = document.createElement("div");
    q.style.cssText = `position:absolute;left:${r.left + scrollX - 3}px;top:${r.top + scrollY - 3}px;width:${r.width + 6}px;height:${r.height + 6}px;border:3px solid ${cor};border-radius:6px;box-sizing:border-box`;
    const t = document.createElement("div");
    t.textContent = a.id;
    t.style.cssText = `position:absolute;left:${r.left + scrollX - 3}px;top:${Math.max(0, r.top + scrollY - 24)}px;font:700 13px/20px system-ui,sans-serif;color:#fff;background:${cor};padding:0 6px;border-radius:4px`;
    box.append(q, t);
  }
}

/* ---------- trilhas de rolagem: encolhe só para a foto da página inteira ---------- */
function encolherTrilhas() {
  const feitas = [];
  for (const el of document.querySelectorAll("body *")) {
    if (getComputedStyle(el).position !== "sticky") continue;
    const p = el.parentElement; if (!p || p === document.body) continue;
    const filhos = [...p.children].filter((c) => c.getClientRects().length);
    const hp = p.getBoundingClientRect().height, he = el.getBoundingClientRect().height;
    if (filhos.length === 1 && hp > he * 1.5) { p.style.setProperty("height", he + "px", "important"); feitas.push(p.className || p.tagName); }
  }
  return feitas;
}

/* =====================================================================
   Execução
   ===================================================================== */
const NOMES = {
  D01: "Medida da linha", D02: "Entrelinha do texto corrido", D03: "Entrelinha dos títulos", D04: "Tamanho mínimo da letra",
  D05: "Escala de tamanhos", D06: "Famílias de letra", D07: "Pesos", D08: "Caixa-alta", D09: "Espacejamento entre letras",
  D10: "Viúvas", D11: "Alinhamento do texto", D12: "Contraste", D13: "Alvos de toque", D14: "Vazamento lateral",
  D15: "Escala de espaçamento", D16: "Ritmo entre seções", D17: "Proximidade dos títulos", D18: "Sobretítulos",
  D19: "Alinhamentos e colunas", D20: "Raio dentro de raio", D21: "Legendas", D22: "Imagens", D23: "Preços",
  D24: "Logo", D25: "Hierarquia dos botões", D26: "Parágrafos", D27: "Hierarquia dos títulos", D28: "Idioma", D29: "Raios de canto", D30: "Mesma classe, estilos diferentes",
};
const browser = await chromium.launch();
const resultados = [];
for (const w of larguras) {
  const movel = w < 820;
  const ctx = await browser.newContext({ viewport: { width: w, height: movel ? Math.round(w * 2.165) : 900 }, deviceScaleFactor: 1, isMobile: movel, hasTouch: movel, reducedMotion: "no-preference" });
  const page = await ctx.newPage();
  await page.goto(url, { waitUntil: "load", timeout: 60000 });
  await page.evaluate(() => document.fonts.ready);
  // carrega as imagens preguiçosas e rola a página inteira (dispara o que só aparece na rolagem); depois volta ao topo
  await page.evaluate(() => document.querySelectorAll('img[loading="lazy"]').forEach((i) => { i.loading = "eager"; }));
  await page.evaluate(async () => {
    const passo = innerHeight * 0.8;
    // "instant": sem isso, um site com scroll-behavior:smooth ainda estaria rolando na hora da medida e da foto
    for (let y = 0; y < document.documentElement.scrollHeight; y += passo) { scrollTo({ top: y, behavior: "instant" }); await new Promise((r) => setTimeout(r, 120)); }
    scrollTo({ top: 0, behavior: "instant" }); await new Promise((r) => setTimeout(r, 800));
  });
  await page.evaluate(() => Promise.race([
    Promise.all([...document.images].filter((i) => !i.complete).map((i) => new Promise((r) => { i.addEventListener("load", r, { once: true }); i.addEventListener("error", r, { once: true }); }))),
    new Promise((r) => setTimeout(r, 8000)),
  ]));
  const dados = await page.evaluate(analisar, { movel });
  let n = { erro: 0, atencao: 0, info: 0 };
  dados.achados.forEach((a) => { n[a.nivel]++; a.id = (a.nivel === "erro" ? "E" : a.nivel === "atencao" ? "A" : "i") + n[a.nivel]; });
  if (fotos) {
    await page.screenshot({ path: path.join(saida, `tela-${w}.png`) });
    dados.trilhas = await page.evaluate(encolherTrilhas);
    await page.waitForTimeout(400);
    await page.screenshot({ path: path.join(saida, `pagina-${w}.png`), fullPage: true });
    if (marcar) {
      await page.evaluate(pintar, dados.achados.filter((a) => a.el != null && a.nivel !== "info"));
      await page.screenshot({ path: path.join(saida, `marcado-${w}.png`), fullPage: true });
    }
  }
  fs.writeFileSync(path.join(saida, `medidas-${w}.json`), JSON.stringify(dados, null, 1));
  resultados.push(dados);
  await ctx.close();
  console.log(`${w} px: ${n.erro} erro(s), ${n.atencao} atenção, ${n.info} nota(s)`);
}
await browser.close();

/* ---------- relatório ---------- */
const L = [];
const data = new Date().toISOString().replace("T", " ").slice(0, 16);
L.push(`# Diagramação medida: ${url}`, "", `Medido em ${data} UTC, nas larguras ${larguras.join(", ")} px. Regras e fontes: \`docs/diagramacao/regras.md\`.`, "");
L.push("## Resumo", "", `| Regra | ${larguras.map((w) => w + " px").join(" | ")} |`, `|---|${larguras.map(() => "---").join("|")}|`);
for (const [id, nomeR] of Object.entries(NOMES)) {
  const cel = resultados.map((d) => {
    const a = d.achados.filter((x) => x.regra === id);
    const e = a.filter((x) => x.nivel === "erro").length, t = a.filter((x) => x.nivel === "atencao").length;
    return e ? `**${e} erro${e > 1 ? "s" : ""}**${t ? ` + ${t}` : ""}` : t ? `${t} atenção` : a.length ? "nota" : "ok";
  });
  L.push(`| ${id} ${nomeR} | ${cel.join(" | ")} |`);
}
const tot = resultados.map((d) => `${d.largura} px: ${d.achados.filter((a) => a.nivel === "erro").length} erros, ${d.achados.filter((a) => a.nivel === "atencao").length} atenções`);
L.push("", "Total: " + tot.join(" · "), "");
L.push("## Números", "");
for (const d of resultados) {
  const N = d.numeros;
  L.push(`### ${d.largura} px${d.movel ? " (celular)" : ""}`, "");
  L.push(`- Página: ${d.larguraDoc} × ${d.alturaDoc} px${d.trilhas && d.trilhas.length ? ` (na foto, a trilha de rolagem ${d.trilhas.join(", ")} foi encolhida)` : ""}.`);
  L.push(`- Tamanhos de letra (${N.tamanhos.length}): ${N.tamanhos.map((t) => t.px).join(", ")} px.`);
  L.push(`- Famílias: ${N.familias.map((f) => `${f.familia} (${f.caracteres} letras)`).join(", ")}. Pesos: ${N.pesos.map((p) => p.fonte).join(", ")}.`);
  L.push(`- Espaços (${N.espacos.length} medidas): ${N.espacos.map((e) => e.px).join(", ")} px.`);
  L.push(`- Raios (${N.raios.length}): ${N.raios.map((e) => e.px).join(", ")} px.`);
  L.push(`- Seções (respiro topo/base · início do texto): ${N.secoes.map((s) => `${s.sel} ${s.respiroTopo}/${s.respiroBase} · x=${s.borda ?? "–"}`).join("; ")}.`);
  if (N.medidaDaLinha.length) L.push(`- Medida da linha (média de caracteres): ${N.medidaDaLinha.map((m) => `${m.sel} ${m.media}`).join("; ")}.`);
  if (N.entrelinhas.length) L.push(`- Entrelinha do texto corrido: ${N.entrelinhas.map((m) => `${m.sel} ${m.entrelinha}`).join("; ")}.`);
  if (N.sobretitulos.length) L.push(`- Sobretítulos: ${N.sobretitulos.map((s) => `${s.sel} ${s.fs}px ${s.caixa} → ${s.gap}px até o título`).join("; ")}.`);
  L.push(`- Botões: ${N.botoes.map((b) => `“${b.texto}” ${b.tipo}${b.desligado ? " (desligado)" : ""} ${b.w}×${b.h}`).join("; ")}.`);
  if (N.alvosPequenos != null) L.push(`- Alvos de toque menores que 44 px: ${N.alvosPequenos}.`);
  L.push("");
}
L.push("## Achados", "", "Cada achado tem um número (E = erro, A = atenção). Os mesmos números aparecem em `marcado-<largura>.png`.", "");
for (const d of resultados) {
  L.push(`### ${d.largura} px`, "");
  const ord = [...d.achados].sort((a, b) => a.regra.localeCompare(b.regra) || (a.nivel === "erro" ? -1 : 1));
  if (!ord.length) L.push("Nenhum achado.");
  for (const a of ord) L.push(`- **${a.id}** · ${a.regra} ${NOMES[a.regra]} · ${a.nivel === "erro" ? "**erro**" : a.nivel === "atencao" ? "atenção" : "nota"}${a.onde ? ` · \`${a.onde}\`` : ""}${a.trecho ? ` “${a.trecho}”` : ""}: ${a.texto}`);
  L.push("");
}
fs.writeFileSync(path.join(saida, "relatorio.md"), L.join("\n"));
console.log("Relatório: " + path.join(saida, "relatorio.md"));
