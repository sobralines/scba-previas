/* >>> medicao-scba v1 (gerado por tools/medicao/aplicar.mjs; nao editar aqui) */
(function (w, d) {
  var h = w.location.hostname;
  if (!/(^|\.)scbamerica\.com$/.test(h) || h.indexOf('atividades.') === 0) return;
  var rb = d.querySelector('meta[name="robots"]');
  if (rb && /noindex/i.test(rb.content || '')) return;

  var K = 'scba_consent_v1', L = (w.dataLayer = w.dataLayer || []), salvo = null, caixa = null;
  function gtag() { L.push(arguments); }
  try { salvo = w.localStorage.getItem(K); } catch (e) {}

  // Consent Mode v2 avancado: tudo negado ate o aceite; o GTM entra depois do default.
  gtag('consent', 'default', { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: salvo === 'aceito' ? 'granted' : 'denied', wait_for_update: 500 });
  gtag('set', 'ads_data_redaction', true);
  L.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });
  var s = d.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtm.js?id=GTM-NVHVM742';
  d.head.appendChild(s);

  var CSS = '#scba-ck{position:fixed;left:0;right:0;bottom:0;z-index:2147483000;background:#fff;color:#14162B;border-top:3px solid #F39200;box-shadow:0 -6px 24px rgba(11,16,48,.18);font:15px/1.5 Figtree,system-ui,sans-serif}' +
    '.scba-ck-in{max-width:960px;margin:0 auto;padding:14px 16px;display:flex;flex-wrap:wrap;gap:12px;align-items:center}' +
    '.scba-ck-tx{flex:1 1 320px;margin:0}' +
    '.scba-ck-bt{display:flex;gap:10px;flex:0 0 auto}' +
    '.scba-ck-bt button{min-height:44px;min-width:110px;padding:10px 18px;border:2px solid #2F2D5E;border-radius:10px;background:#2F2D5E;color:#fff;font:600 15px Figtree,system-ui,sans-serif;cursor:pointer}' +
    '.scba-ck-bt button:focus-visible,.scba-ck-pref:focus-visible{outline:3px solid #14162B;outline-offset:2px}' +
    '@media(max-width:560px){.scba-ck-bt{flex:1 1 100%}.scba-ck-bt button{flex:1}}';

  function escolher(v) {
    try { w.localStorage.setItem(K, v); } catch (e) {}
    var g = v === 'aceito' ? 'granted' : 'denied';
    gtag('consent', 'update', { analytics_storage: g });
    L.push({ event: 'scba_consent', consent_analytics: g });
    if (caixa && caixa.parentNode) caixa.parentNode.removeChild(caixa);
    caixa = null;
  }
  function abrir() {
    if (caixa || !d.body) return;
    if (!d.getElementById('scba-ck-css')) {
      var st = d.createElement('style');
      st.id = 'scba-ck-css';
      st.textContent = CSS;
      d.head.appendChild(st);
    }
    caixa = d.createElement('div');
    caixa.id = 'scba-ck';
    caixa.setAttribute('role', 'region');
    caixa.setAttribute('aria-label', 'Aviso de cookies');
    caixa.innerHTML = '<div class="scba-ck-in"><p class="scba-ck-tx">Usamos cookies de medição (Google Analytics) para entender como o site é usado. Você pode aceitar ou recusar.</p>' +
      '<div class="scba-ck-bt"><button type="button" data-k="aceito">Aceitar</button><button type="button" data-k="recusado">Recusar</button></div></div>';
    caixa.addEventListener('click', function (e) {
      var k = e.target && e.target.getAttribute && e.target.getAttribute('data-k');
      if (k) escolher(k);
    });
    d.body.appendChild(caixa);
  }
  function iniciar() {
    var f = d.querySelector('footer');
    if (f && !f.querySelector('[data-scba-cookies]')) {
      var a = d.createElement('a');
      a.href = '#';
      a.className = 'scba-ck-pref';
      a.setAttribute('data-scba-cookies', '');
      a.textContent = 'Preferências de cookies';
      f.appendChild(a);
    }
    if (!salvo) abrir();
  }
  d.addEventListener('click', function (e) {
    var el = e.target && e.target.closest && e.target.closest('[data-scba-cookies]');
    if (el) { e.preventDefault(); abrir(); }
  });
  if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', iniciar); else iniciar();
})(window, document);
/* <<< medicao-scba */
/* Comportamentos e montagem comum (barra de rede, cabeçalho, gaveta, rodapé). Depende de content.js (window.SCBA).
   <body data-site="congress|instituto|blog" data-page="https://congress.scbamerica.com/o-evento" [data-cta-fixo]>. Componentes: shared/COMPONENTES.md */
(function () {
  const S = window.SCBA, $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduz = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fmt = (n) => n.toLocaleString("pt-BR");
  document.documentElement.classList.add("js");
  let site = document.body.dataset.site || "congress"; if (!S.sites[site]) site = "instituto"; // nexus e legados caem no Instituto
  const pagina = document.body.dataset.page || location.pathname.replace(/\/$/, "");

  /* ---------- montagem ---------- */
  const atual = (u) => (pagina === u.split("#")[0] ? ' aria-current="page"' : "");
  const item = (m) => m.sub
    ? `<li><button aria-haspopup="true" aria-expanded="false">${m.t} <span aria-hidden="true">▾</span></button><ul class="sub">${m.sub.map(([t, u]) => `<li><a href="${u}"${atual(u)}>${t}</a></li>`).join("")}</ul></li>`
    : `<li><a href="${m.u}"${atual(m.u)}>${m.t}</a></li>`;
  const marca = { congress: "<b>SCB-⁠Con<i>27</i></b>", blog: "<b>Blog</b>", instituto: "" }[site];
  const logo = `<a class="logo" href="${S.sites[site].url}" aria-label="${S.sites[site].nome}, início"><img src="${S.B}/scba-previas/inst/img/logo-scba.webp" alt="${marca ? "" : "Smart City Business America"}" width="96" height="40">${marca}</a>`;
  const ctas = S.cta[site].map(([t, u, k, p]) => `<a class="btn btn--${k} btn--sm" href="${u}"${p ? ` data-cadastro="${p}"` : ""}>${t}</a>`).join("");
  const band = {
    PT: '<svg viewBox="0 0 20 14" aria-hidden="true"><rect width="20" height="14" fill="#009C3B"/><path d="M10 1.6 18.4 7 10 12.4 1.6 7z" fill="#FFDF00"/><circle cx="10" cy="7" r="3" fill="#002776"/></svg>',
    ES: '<svg viewBox="0 0 20 14" aria-hidden="true"><rect width="20" height="14" fill="#AA151B"/><rect y="3.5" width="20" height="7" fill="#F1BF00"/></svg>',
    EN: '<svg viewBox="0 0 20 14" aria-hidden="true"><rect width="20" height="14" fill="#fff"/><path d="M0 1.08h20M0 3.23h20M0 5.38h20M0 7.54h20M0 9.69h20M0 11.85h20M0 13.46h20" stroke="#B22234" stroke-width="1.08"/><rect width="9" height="7.54" fill="#3C3B6E"/></svg>',
  };
  const nomes = { PT: "Português", ES: "Español", EN: "English" };
  const idiomas = `<div class="idiomas" role="group" aria-label="Idioma">${Object.keys(band).map((k, i) => `<button type="button" aria-pressed="${i === 0}" title="${nomes[k]}">${band[k]}<span>${k}</span></button>`).join("")}</div>`;
  const rbar = `<div class="rbar"><div class="wrap"><nav aria-label="Sites da rede SCBA">${Object.entries(S.sites).map(([k, v]) => `<a href="${v.url}"${k === site ? ' aria-current="true"' : ""}>${v.nome}</a>`).join("")}</nav>${idiomas}</div></div>`;
  const hdr = `<header class="hdr"><div class="wrap">${logo}<ul class="menu" role="list">${S.menus[site].map(item).join("")}</ul><div class="hdr-cta">${ctas}</div><button class="burger" aria-label="Abrir menu" aria-controls="gaveta" aria-expanded="false"><span></span></button></div></header>`;
  const gav = `<div class="drawer" id="gaveta" role="dialog" aria-modal="true" aria-label="Menu"><button class="fechar" aria-label="Fechar menu">✕</button><ul>${S.menus[site].map((m) => m.sub ? `<li><details><summary>${m.t}</summary><ul>${m.sub.map(([t, u]) => `<li><a href="${u}">${t}</a></li>`).join("")}</ul></details></li>` : `<li><a href="${m.u}">${m.t}</a></li>`).join("")}</ul><p class="mut" style="color:var(--sobre-noite-2)">Navegue também por:</p><ul>${Object.values(S.sites).map((v) => `<li><a href="${v.url}" style="font-size:1.1rem">${v.nome}</a></li>`).join("")}</ul>${idiomas}</div>`;
  const ftr = `<footer class="ftr"><div class="wrap"><div><img class="logo-rod-branca" src="/scba-previas/inst/img/logo-scba-branca.webp?v=1117" alt="SCBA" height="42"><p>Instituto Smart City Business America. Realizador do SCB Congress, do SCBA Nexus Media e do SCBA Nexus Intelligence.</p></div>${Object.entries(S.rodape).map(([h, l]) => `<div><h4>${h}</h4><ul>${l.map(([t, u, p]) => `<li><a href="${u}"${p ? ` data-cadastro="${p}"` : ""}>${t}</a></li>`).join("")}</ul></div>`).join("")}<div class="redes-bloco">${[["Instituto", "Instituto SCBA"], ["Congresso", "Congresso SCB-⁠Con27"]].map(([g, t]) => `<div class="redes-g"><h4>${t}</h4><ul role="list">${S.redes.filter((r) => r.g === g).map((r) => `<li><a href="${r.u}" target="_blank" rel="noopener" style="--c:${r.c}" aria-label="${r.p} do ${t}: ${r.h}"><i><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${r.d}"/></svg></i><span><b>${r.p}</b><small translate="no">${r.h}</small></span></a></li>`).join("")}</ul></div>`).join("")}</div><div class="fim"><span>© 2026 Instituto SCBA. Todos os direitos reservados.</span></div></div></footer>`;
  const fixo = document.body.hasAttribute("data-cta-fixo") || site === "congress"
    ? `<div class="cta-fixo">${S.cta[site].map(([t, u, k, p]) => `<a class="btn btn--${k} btn--sm" href="${u}"${p ? ` data-cadastro="${p}"` : ""}>${t}</a>`).join("")}</div>` : "";
  document.body.insertAdjacentHTML("afterbegin", `<a class="skip" href="#conteudo">Ir para o conteúdo</a><div class="site-topo" id="topo">${rbar}${hdr}</div>${gav}`);
  document.body.insertAdjacentHTML("beforeend", ftr + fixo);
  if (fixo) document.body.classList.add("tem-cta-fixo");
  const main = $("main"); if (main && !main.id) main.id = "conteudo";
  if (!$("script[src*=\"cadastro.js\"]")) { const sc = document.createElement("script"); sc.defer = true; sc.src = "/scba-previas/inst/shared/cadastro.js"; document.head.appendChild(sc); }

  /* ---------- CTA fixo some enquanto os botões da dobra estão visíveis ---------- */
  const cf = $(".cta-fixo");
  if (cf) { const alvos = $$(".hero .btns, .h-hero .btns, .cta-final .btns, .fecho .btns"), vis = new Set(); const o = new IntersectionObserver((es) => { es.forEach((e) => e.isIntersecting ? vis.add(e.target) : vis.delete(e.target)); cf.style.display = vis.size ? "none" : ""; }); alvos.forEach((a) => o.observe(a)); }

  /* ---------- menu ---------- */
  const gaveta = $("#gaveta"), botoes = $$(".burger"); let origem = botoes[0];
  const abre = (v) => { gaveta.classList.toggle("on", v); botoes.forEach((b) => b.setAttribute("aria-expanded", v)); document.body.style.overflow = v ? "hidden" : ""; if (v) $(".fechar", gaveta).focus(); else origem.focus(); };
  botoes.forEach((b) => (b.onclick = () => { origem = b; abre(true); })); $(".fechar", gaveta).onclick = () => abre(false);

  /* ---------- cabeçalho: transparente sobre o hero, branco e fixo ao rolar (a barra de sites recolhe) ---------- */
  const topo = $("#topo"), h0 = $("main > section");
  if (!h0 || h0.matches(".hero--claro, .claro-topo")) topo.classList.add("claro");
  const mostra = () => topo.classList.toggle("rolou", scrollY > 40);
  mostra(); addEventListener("scroll", mostra, { passive: true });
  /* ---------- idioma: seletor leva à mesma página com ?lang=; a tradução salva (/scba-previas/inst/i18n) é aplicada por content.js ---------- */
  const LG = ["pt", "es", "en"], ativo = Math.max(0, LG.indexOf(window.SCBA_LANG));
  const ck = (v) => ["", "; domain=.scbamerica.com"].forEach((d) => { document.cookie = "scba_lang=" + v + "; path=/; max-age=31536000" + d; document.cookie = "googtrans=; path=/; max-age=0" + d; });
  // escolha manual (seletor ou faixa): grava o cookie, inclusive "pt", para vencer o idioma do dispositivo
  const troca = (l) => { ck(l); const u = new URL(location.href); if (l === "pt") u.searchParams.delete("lang"); else u.searchParams.set("lang", l); location.href = u; };
  $$(".idiomas").forEach((g) => { [...g.children].forEach((c, j) => { c.setAttribute("aria-pressed", j === ativo); c.toggleAttribute("aria-current", j === ativo); }); g.addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return; troca(LG[[...g.children].indexOf(b)]); }); });
  // faixa única e dispensável quando o idioma veio do dispositivo (texto no idioma exibido); só aparece na primeira vez neste navegador
  const AV = { en: ["Showing in English", "View in Português", "Dismiss"], es: ["Mostrando en Español", "Ver en Português", "Cerrar"] }[window.SCBA_LANG_AUTO];
  if (AV) { let visto = false; try { visto = !!localStorage.getItem("scba_lang_aviso"); localStorage.setItem("scba_lang_aviso", "1"); } catch (e) {}
    if (!visto) { const av = Object.assign(document.createElement("div"), { className: "aviso-lang" }); av.setAttribute("role", "status"); av.setAttribute("aria-live", "polite"); document.body.appendChild(av);
      setTimeout(() => { av.innerHTML = `<span>${AV[0]}</span><button type="button" class="ir" lang="pt">${AV[1]}</button><button type="button" class="x" aria-label="${AV[2]}">×</button>`; $(".ir", av).onclick = () => troca("pt"); $(".x", av).onclick = () => av.remove(); }, 700); } }
  addEventListener("keydown", (e) => { if (e.key === "Escape") { abre(false); $$(".menu li.aberto").forEach((l) => l.classList.remove("aberto")); } });
  $$(".menu button").forEach((b) => b.addEventListener("click", () => { const li = b.parentElement, v = !li.classList.contains("aberto"); $$(".menu li.aberto").forEach((l) => l.classList.remove("aberto")); li.classList.toggle("aberto", v); b.setAttribute("aria-expanded", v); }));
  addEventListener("click", (e) => { if (!e.target.closest(".menu")) $$(".menu li.aberto").forEach((l) => l.classList.remove("aberto")); });
  $$("a", gaveta).forEach((a) => a.addEventListener("click", () => abre(false)));

  /* ---------- geradores a partir de content.js ---------- */
  // <div class="nums" data-nums="projecao|acumulado">
  $$("[data-nums]").forEach((el) => {
    const k = el.dataset.nums; let lista = S[k] || [];
    el.classList.add("nums"); const nn = (lista = el.dataset.limit ? lista.slice(0, +el.dataset.limit) : lista).length; el.style.setProperty("--cols", nn % 4 === 0 ? 4 : nn % 5 === 0 ? 5 : nn % 3 === 0 ? 3 : nn);
    el.innerHTML = lista.map((n) => `<div><b data-count="${n.v}" data-pre="${n.pre || ""}">${(n.pre || "") + fmt(n.v)}</b><span>${n.l}</span>${k === "projecao" ? "<small>projeção 2027</small>" : ""}</div>`).join("");
  });
  // <div class="strip" data-faixa="edicoes|instituto">
  $$("[data-faixa]").forEach((el) => {
    el.classList.add("strip");
    if (el.dataset.faixa === "edicoes") el.innerHTML = S.edicoes.map((e) => `<div class="marco"><b>${e.a}</b><span>${e.local}</span><small>${fmt(e.p)} participantes</small></div>`).join("") + `<div class="marco apagado"><b>2027</b><span>São Paulo · Expo Center Norte</span><small>+7.000 qualificados (projeção)</small></div>`;
    else el.innerHTML = S.marcosInstituto.map(([a, t]) => `<div class="marco${a === 2027 ? " apagado" : ""}"><b>${a}</b><span>${t}</span></div>`).join("");
  });
  // <div data-barras> : público por edição + projeção 2027
  $$("[data-barras]").forEach((el) => {
    el.classList.add("barras"); el.setAttribute("role", "img"); el.setAttribute("aria-label", "Público por edição, de 2012 a 2026, com projeção para 2027");
    const dados = [...S.edicoes.map((e) => ({ a: e.a, p: e.p })), { a: 2027, p: 7000, proj: 1 }], max = 11000;
    el.innerHTML = dados.map((d) => `<div class="${d.proj ? "proj" : ""}"><b>${d.p >= 1000 ? (d.p / 1000).toFixed(d.p % 1000 ? 1 : 0).replace(".", ",") + "k" : d.p}</b><i style="--h:${(d.p / max * 100).toFixed(1)}%"></i><span>${String(d.a).slice(2)}</span></div>`).join("");
  });
  // <div class="acc" data-acc="valor|compromissos|formatos">
  $$("[data-acc]").forEach((el) => {
    const k = el.dataset.acc; el.classList.add("acc");
    if (k === "compromissos") el.innerHTML = S.compromissos.map((c) => `<details><summary>${c.n}</summary><div class="corpo"><p>${c.d}</p><ul>${c.p.map((p) => `<li>${p}</li>`).join("")}</ul></div></details>`).join("");
    else el.innerHTML = S[k].map(([t, d]) => `<details><summary>${t}</summary><div class="corpo">${d}</div></details>`).join("");
  });
  // <div data-orbita="nexus.ecossistemas" data-nucleo="SCB Nexus">
  $$("[data-orbita]").forEach((el) => {
    const itens = el.dataset.orbita.split(".").reduce((o, k) => o[k], S), N = itens.length;
    el.classList.add("orbita-wrap");
    const pos = (i) => { const a = (i / N) * 2 * Math.PI - Math.PI / 2; return [50 + 40 * Math.cos(a), 50 + 40 * Math.sin(a)]; };
    el.innerHTML = `<div class="orbita" style="--nw:${N <= 6 ? 24 : 21}%"><svg viewBox="0 0 100 100" aria-hidden="true">${itens.map((_, i) => { const [x, y] = pos(i); return `<line x1="50" y1="50" x2="${x}" y2="${y}" stroke="currentColor" stroke-opacity=".25" stroke-width=".4"/>`; }).join("")}<circle cx="50" cy="50" r="40" fill="none" stroke="currentColor" stroke-opacity=".15" stroke-width=".4" stroke-dasharray="1 2"/></svg><div class="nucleo">${el.dataset.nucleo || "Nexus"}</div>${itens.map(([t], i) => { const [x, y] = pos(i); return `<button class="no" style="left:${x}%;top:${y}%" aria-pressed="false" data-i="${i}">${t.split(" ").filter((w) => w.length > 2).slice(0, 2).join(" ")}</button>`; }).join("")}</div><div class="orbita-info" aria-live="polite"><h3></h3><p></p></div>`;
    const sel = (i) => { $$(".no", el).forEach((b, k) => b.setAttribute("aria-pressed", k === i)); $("h3", el).textContent = itens[i][0]; $("p", el).textContent = itens[i][1]; };
    $$(".no", el).forEach((b) => b.onclick = () => sel(+b.dataset.i)); sel(0);
  });
  // <div class="mapa" data-mapa> : planta esquemática dos 8 espaços
  $$("[data-mapa]").forEach((el) => {
    const lin = (n, w) => { const max = Math.floor(w / 7.2), r = []; let c = ""; n.split(" ").forEach((p) => { if ((c + " " + p).trim().length > max && c) { r.push(c); c = p; } else c = (c + " " + p).trim(); }); r.push(c); return r; };
    const L = [[10, 10, 180, 90], [200, 10, 150, 90], [360, 10, 130, 90], [10, 110, 130, 80], [150, 110, 120, 80], [280, 110, 100, 80], [390, 110, 100, 80], [10, 200, 480, 70]];
    el.classList.add("mapa");
    el.innerHTML = `<svg viewBox="0 0 500 280" role="group" aria-label="Planta esquemática dos espaços do SCB-⁠Con27">${S.espacos.map((e, i) => { const [x, y, w, h] = L[i]; return `<g class="esp" tabindex="0" role="button" aria-pressed="false" data-i="${i}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8"/><text text-anchor="middle">${lin(e.n, w).map((t, k, a) => `<tspan x="${x + w / 2}" y="${y + h / 2 + 4 + (k - (a.length - 1) / 2) * 15}">${t}</tspan>`).join("")}</text></g>`; }).join("")}</svg><div class="mapa-info" aria-live="polite"><h3></h3><p></p><p class="tag"></p></div><p class="selo" style="grid-column:1/-1">Planta esquemática e ilustrativa, sujeita a ajustes de layout</p>`;
    const sel = (i) => { $$(".esp", el).forEach((g, k) => g.setAttribute("aria-pressed", k === i)); const e = S.espacos[i]; $("h3", el).textContent = e.n; $(".mapa-info p", el).textContent = e.d; $(".mapa-info .tag", el).textContent = e.f; };
    $$(".esp", el).forEach((g) => { g.onclick = () => sel(+g.dataset.i); g.onkeydown = (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); sel(+g.dataset.i); } }; }); sel(0);
  });

  // <div data-posts data-n="2">: matérias do blog (S.posts, mais nova primeiro); sem data-n mostra todas
  $$("[data-posts]").forEach((el) => {
    el.classList.add("posts");
    el.innerHTML = S.posts.slice(0, +el.dataset.n || S.posts.length).map((p, i) => `<article class="post${i ? "" : " post--destaque"}"><a href="${p.u}"><figure class="foto"><img src="${p.img}" alt="" loading="lazy" onerror="this.remove()"></figure><p class="post-meta"><span>${p.cat}</span><time datetime="${p.data}">${p.dataTxt}</time><span>${p.min} min de leitura</span></p><h3>${p.titulo}</h3><p class="post-resumo">${p.resumo}</p><span class="link-seta">Leia a matéria</span></a></article>`).join("");
  });

  // <div data-quadro="encontro|valor|nexus.ecossistemas" [data-titulo="..."]>: todos os itens [título, texto] plotados de uma vez (substitui [data-orbita])
  $$("[data-quadro]").forEach((el) => {
    const itens = el.dataset.quadro.split(".").reduce((o, k) => o[k], S), n = itens.length;
    el.classList.add("quadro"); el.style.setProperty("--c", n % 4 === 0 ? 4 : n % 3 === 0 ? 3 : Math.min(n, 4));
    const ligar = el.dataset.quadro === "nexus.ecossistemas" && n === 8;
    el.innerHTML = (el.dataset.titulo ? `<p class="quadro-tit">${el.dataset.titulo}</p>` : "") + `<ul role="list">${itens.map(([t, d]) => `<li><h3>${t}</h3><p>${d}</p></li>`).join("")}</ul>`;
    if (ligar) { // conexões discretas entre as duas fileiras (só em grade de 4 colunas)
      const liga = () => {
        el.querySelector(".quadro-lig")?.remove(); const li = el.querySelectorAll("li"), r = el.getBoundingClientRect();
        if (li[4].offsetTop === li[0].offsetTop) return;
        const c = (e, b) => { const q = e.querySelector("h3").getBoundingClientRect(); return [q.left - r.left + 4, (b ? q.bottom : q.top) - r.top]; };
        const d = [[0, 5], [1, 4], [1, 6], [2, 5], [2, 7], [3, 6]].map(([a, b]) => { const [x1, y1] = c(li[a], 1), [x2, y2] = c(li[b], 0), m = (y1 + y2) / 2; return `<path d="M${x1} ${y1 + 28}C${x1} ${m} ${x2} ${m} ${x2} ${y2 - 6}"/>`; }).join("");
        el.insertAdjacentHTML("beforeend", `<svg class="quadro-lig" aria-hidden="true" width="${r.width}" height="${r.height}" style="position:absolute;inset:0;pointer-events:none;z-index:-1;fill:none;stroke:#6FB0FF;stroke-opacity:.28;stroke-width:1;stroke-dasharray:2 5">${d}</svg>`);
      };
      liga(); addEventListener("load", liga); addEventListener("resize", liga);
    }
  });

  // <div data-ciclo>: o ano do SCB Nexus (jul/2026 a jun/2027) convergindo no SCB-⁠Con27 e seguindo depois (tracejado). Esquema ilustrativo, sem datas de atividades.
  $$("[data-ciclo]").forEach((el, n) => {
    const M = ["jul", "ago", "set", "out", "nov", "dez", "jan", "fev", "mar", "abr", "mai", "jun"];
    const F = [1, 2, 3, 4, 7].map((i) => S.nexus.instrumentos[i][0]);
    el.classList.add("ciclo"); el.setAttribute("role", "img");
    el.setAttribute("aria-label", `Esquema: ao longo de 12 meses, de julho de 2026 a junho de 2027, ${F.join(", ").toLowerCase()} do SCBA convergem no SCB-⁠Con27, em ${S.evento.datas}, e seguem depois do evento.`);
    const desenha = () => {
      const W = el.clientWidth, v = W < 720, H = v ? 660 : 360;
      // t: tempo de 0 (jul/26) a 1 (jun/27, convergência); k: faixa -2..2. As faixas se fundem até t=1 e voltam a se abrir (tracejado) até t=X.
      const X = 1.3, sm = (u) => u * u * (3 - 2 * u);
      const f = (t) => t <= 1 ? 1 - sm(Math.max(0, (t - .55) / .45)) : sm(Math.min(1, (t - 1) / (X - 1)));
      const A = v ? { t0: 34, t1: 34 + (H - 154) / X, c: 72 + (W - 72) / 2, g: Math.min(38, (W - 110) / 5) } : { t0: 190, t1: 190 + (W - 286) / X, c: 150, g: 34 };
      const P = (t, k) => { const a = A.t0 + (A.t1 - A.t0) * t, b = A.c + k * A.g * f(t); return v ? [b, a] : [a, b]; };
      const linha = (k, a = 0, b = 1) => Array.from({ length: 49 }, (_, i) => P(a + (b - a) * i / 48, k)).map(([x, y], i) => (i ? "L" : "M") + x.toFixed(1) + " " + y.toFixed(1)).join(" ");
      const [nx, ny] = P(1, 0), go = "cg" + n;
      el.innerHTML = `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" aria-hidden="true"><defs><linearGradient id="${go}" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="#F39200"/><stop offset=".5" stop-color="#FFC65C"/><stop offset="1" stop-color="#F5A524"/></linearGradient></defs>
        ${M.map((m, i) => { const [x, y] = P(i / 11, 0), base = v ? `x1="${A.c - 2.6 * A.g}" x2="${A.c + 2.6 * A.g}" y1="${y}" y2="${y}"` : `x1="${x}" x2="${x}" y1="40" y2="${H - 52}"`; return `<line class="grade-m" ${base}/><text class="mes" ${v ? `x="20" y="${y + 4}"` : `x="${x}" y="${H - 22}" text-anchor="middle"`}>${m}</text>${i === 0 || i === 6 ? `<text class="ano" ${v ? `x="20" y="${y + 18}"` : `x="${x}" y="${H - 6}" text-anchor="middle"`}>${i ? 2027 : 2026}</text>` : ""}`; }).join("")}
        ${F.map((_, j) => `<path class="via" d="${linha(j - 2)}"/><path class="via" stroke-dasharray="3 6" opacity=".7" d="${linha(j - 2, 1, X)}"/><path class="pulso" pathLength="1000" style="animation-delay:${-j * 1.3}s" d="${linha(j - 2)}"/>`).join("")}
        ${v ? "" : F.map((t, j) => { const [, y] = P(0, j - 2); return `<text class="faixa" x="${A.t0 - 16}" y="${y + 4}" text-anchor="end">${t}</text>`; }).join("")}
        <circle class="halo" cx="${nx}" cy="${ny}" r="62"/><circle cx="${nx}" cy="${ny}" r="44" fill="url(#${go})"/>
        <text class="no-t" x="${nx}" y="${ny + 5}" text-anchor="middle">SCB-⁠Con27</text>
        <text class="no-d" ${v ? `x="${nx}" y="${ny + 72}"` : `x="${nx}" y="${ny + 70}"`} text-anchor="middle">22–23 JUN 2027</text></svg>
        ${(/^nexus\./.test(location.hostname) || /\/nexus/.test(location.pathname)) ? `<p class="ciclo-nota">Representação da articulação contínua do SCBA e de sua convergência anual no SCB Congress.</p>` : ""}${v ? `<ul class="ciclo-leg" role="list">${F.map((t) => `<li>${t}</li>`).join("")}</ul>` : ""}<p class="ciclo-nota">Esquema ilustrativo: o calendário do SCBA é definido ao longo do ano.</p>`;
    };
    desenha(); let w = el.clientWidth, rt; addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(() => { if (el.clientWidth !== w) { w = el.clientWidth; desenha(); } }, 150); });
  });

  // <section class="hero hero--rot" data-herorot><div class="slide" data-foto="/scba-previas/inst/img/x.webp" data-nome="...">...</div>...</section>
  // Crossfade de fundo + texto a cada 7s (a barra do indicador ativo marca o tempo); pausa no hover/foco/botão; sem autoplay com movimento reduzido.
  // data-de / data-ate (AAAA-MM-DD, horario de Brasilia): capa programada; fora do periodo o destaque sai antes de montar o carrossel.
  const hojeBR = new Date().toLocaleDateString("sv-SE", { timeZone: "America/Sao_Paulo" });
  $$("[data-herorot]").forEach((h) => {
    $$(":scope > .slide", h).forEach((s) => { if ((s.dataset.de && hojeBR < s.dataset.de) || (s.dataset.ate && hojeBR > s.dataset.ate)) s.parentNode.removeChild(s); });
    const sl = $$(":scope > .slide", h); if (!sl.length) return;
    sl.forEach((s, i) => { s.insertAdjacentHTML("afterbegin", `<span class="slide-bg" aria-hidden="true" style="background-image:url(${s.dataset.foto})"></span>`); s.setAttribute("role", "group"); s.setAttribute("aria-roledescription", "destaque"); s.setAttribute("aria-label", `${i + 1} de ${sl.length}`); });
    h.setAttribute("aria-roledescription", "carrossel"); h.classList.add("pronto");
    const ctl = document.createElement("div"); ctl.className = "rot-ctl";
    ctl.innerHTML = sl.map((s, i) => `<button type="button" class="rot-ind" aria-label="Destaque ${i + 1} de ${sl.length}${s.dataset.nome ? ": " + s.dataset.nome : ""}"><i></i></button>`).join("") + (sl.length > 1 ? `<button type="button" class="rot-pausa" aria-label="Pausar destaques" aria-pressed="false"><svg viewBox="0 0 16 16" aria-hidden="true"><path class="p" d="M5 3v10M11 3v10"/><path class="r" d="M5 3l8 5-8 5z"/></svg></button>` : "");
    h.append(ctl);
    const ind = $$(".rot-ind", ctl), pausa = $(".rot-pausa", ctl); let atual = 0;
    const vai = (i) => { atual = (i + sl.length) % sl.length; sl.forEach((s, k) => { const on = k === atual; s.classList.toggle("on", on); s.inert = !on; s.setAttribute("aria-hidden", !on); }); ind.forEach((b, k) => { b.setAttribute("aria-current", k === atual); b.classList.remove("corre"); void b.offsetWidth; b.classList.toggle("corre", k === atual && sl.length > 1); }); };
    ind.forEach((b, i) => { b.onclick = () => vai(i); $("i", b).addEventListener("animationend", () => vai(atual + 1)); });
    if (pausa) pausa.onclick = () => { const p = !h.classList.contains("parado"); h.classList.toggle("parado", p); pausa.setAttribute("aria-pressed", p); pausa.setAttribute("aria-label", p ? "Retomar destaques" : "Pausar destaques"); };
    vai(0);
  });

  /* ---------- abas (opcional: data-rede="#idCanvas" acende o grupo da aba) ---------- */
  $$("[data-tabs]").forEach((box) => {
    const abas = $$('[role="tab"]', box), paineis = $$('[role="tabpanel"]', box), cv = box.dataset.rede && $(box.dataset.rede);
    const sel = (i, foco) => { abas.forEach((a, k) => { a.setAttribute("aria-selected", k === i); a.tabIndex = k === i ? 0 : -1; }); paineis.forEach((p, k) => p.hidden = k !== i); if (foco) abas[i].focus(); if (cv) cv.dispatchEvent(new CustomEvent("rede:grupo", { detail: i })); };
    abas.forEach((a, i) => { a.onclick = () => sel(i); a.onkeydown = (e) => { if (e.key === "ArrowRight") sel((i + 1) % abas.length, 1); if (e.key === "ArrowLeft") sel((i - 1 + abas.length) % abas.length, 1); }; });
    sel(0);
  });

  /* ---------- faixa arrastável ---------- */
  $$(".strip").forEach((el) => {
    let d = false, x0 = 0, s0 = 0;
    el.addEventListener("pointerdown", (e) => { if (e.pointerType === "touch") return; d = true; x0 = e.clientX; s0 = el.scrollLeft; el.classList.add("arrastando"); });
    addEventListener("pointermove", (e) => { if (d) el.scrollLeft = s0 - (e.clientX - x0); });
    addEventListener("pointerup", () => { d = false; el.classList.remove("arrastando"); });
  });

  /* ---------- carrossel ---------- */
  $$(".car").forEach((c) => {
    const p = $(".car-pista", c), ctl = document.createElement("div"); ctl.className = "car-ctl";
    ctl.innerHTML = '<button aria-label="Anterior">←</button><button aria-label="Próximo">→</button>'; c.append(ctl);
    const passo = () => p.firstElementChild.getBoundingClientRect().width + 16;
    ctl.children[0].onclick = () => p.scrollBy({ left: -passo(), behavior: "smooth" }); ctl.children[1].onclick = () => p.scrollBy({ left: passo(), behavior: "smooth" });
  });

  /* ---------- contagem regressiva ---------- */
  $$("[data-countdown]").forEach((el) => { const d = Math.ceil((new Date(el.dataset.countdown) - Date.now()) / 864e5); el.textContent = d > 0 ? `Faltam ${fmt(d)} dias` : "É hoje"; });

  /* ---------- revelação e contadores ---------- */
  const anima = (b) => {
    const alvo = +b.dataset.count, pre = b.dataset.pre || ""; if (reduz || !alvo) return;
    const t0 = performance.now(), dur = 1400;
    const f = (now) => { const k = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - k, 4); b.textContent = pre + fmt(Math.round(alvo * e)); if (k < 1) requestAnimationFrame(f); };
    b.textContent = pre + "0"; requestAnimationFrame(f);
  };
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (!e.isIntersecting) return; e.target.classList.add("on"); $$("[data-count]", e.target).forEach(anima); if (e.target.matches("[data-count]")) anima(e.target); io.unobserve(e.target); }), { threshold: .15 });
  $$(".rv").forEach((el, i) => { el.style.setProperty("--i", i % 6); io.observe(el); });
  // títulos com clip-path fechado têm área visível 0 e o observer nunca dispara: revela pelo retângulo
  const garante = () => $$(".rv:not(.on)").forEach((el) => { const r = el.getBoundingClientRect(); if (r.top < innerHeight * 0.95 && r.bottom > 0) { io.unobserve(el); el.classList.add("on"); $$("[data-count]", el).forEach(anima); } });
  garante(); addEventListener("scroll", garante, { passive: true });
  $$("[data-nums],.nums,[data-barras],.cifras").forEach((el) => { if (!el.classList.contains("rv")) io.observe(el); });

  /* ---------- progresso de leitura (.prog), parallax ([data-parallax]) e holofote das .cifras ---------- */
  const prog = $(".prog"), par = $$("[data-parallax]");
  const rola2 = () => { const mx = document.documentElement.scrollHeight - innerHeight; if (prog) prog.style.scale = (mx > 0 ? scrollY / mx : 0) + " 1"; if (!reduz && scrollY < innerHeight * 1.2) par.forEach((p) => (p.style.translate = "0 " + scrollY * 0.25 + "px")); };
  if (prog || par.length) { rola2(); addEventListener("scroll", rola2, { passive: true }); }
  document.addEventListener("pointermove", (e) => { const c = e.target.closest && e.target.closest(".cifras > div"); if (!c) return; const r = c.getBoundingClientRect(); c.style.setProperty("--mx", e.clientX - r.left + "px"); c.style.setProperty("--my", e.clientY - r.top + "px"); });

  /* ---------- linha contínua (só em telas largas) ---------- */
  const m = $("main[data-linha]");
  if (m && !reduz && innerWidth > 1380) {
    const ns = "http://www.w3.org/2000/svg", svg = document.createElementNS(ns, "svg"); svg.setAttribute("class", "linha-guia"); svg.setAttribute("aria-hidden", "true");
    const base = document.createElementNS(ns, "path"), p = document.createElementNS(ns, "path"); base.setAttribute("class", "base"); svg.append(base, p); m.prepend(svg);
    const desenha = () => {
      const h = m.scrollHeight, x = (innerWidth - 1200) / 2 - 36; svg.setAttribute("viewBox", `0 0 ${innerWidth} ${h}`); svg.style.height = h + "px";
      const secs = $$(":scope > .sec, :scope > .hero", m); let d = `M ${x} 0`; secs.forEach((s) => { const y = s.offsetTop; d += ` L ${x} ${y} L ${x - 14} ${y + 14} L ${x} ${y + 28}`; }); d += ` L ${x} ${h}`;
      base.setAttribute("d", d); p.setAttribute("d", d); const L = p.getTotalLength(); p.style.strokeDasharray = L; p.dataset.L = L;
    };
    const rola = () => { const L = +p.dataset.L, k = Math.min(1, Math.max(0, (scrollY + innerHeight * .6) / m.scrollHeight)); p.style.strokeDashoffset = L * (1 - k); };
    desenha(); rola(); addEventListener("scroll", rola, { passive: true }); addEventListener("load", desenha); addEventListener("resize", () => { desenha(); rola(); });
  }
})();

/* ---------- tracking ---------- */
// shortcut: SCBA_GTM vazio até o operador criar o contêiner GTM no perfil pessoal; definir window.SCBA_GTM no HTML e Pixel/GA4 entram pelo GTM
(function () {
  const slug = (t) => String(t).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 40).replace(/-+$/, "");
  const comUtm = (href, host, texto, base) => {
    let u; try { u = new URL(href, base); } catch (e) { return href; }
    if (u.host === host || !/(^|\.)scbamerica\.com$/.test(u.hostname) || u.searchParams.has("utm_source")) return href;
    const o = { utm_source: "scbamerica", utm_medium: "site", utm_campaign: host.replace(/:\d+$/, "").replace(/\.scbamerica\.com$/, "").replace(/^scbamerica\.com$/, "instituto"), utm_content: slug(texto) };
    for (const k in o) u.searchParams.set(k, o[k]);
    return u.href;
  };
  const txt = (el) => (el.innerText || el.textContent || "").replace(/\s+/g, " ").trim();
  const dl = (window.dataLayer = window.dataLayer || []);
  document.querySelectorAll("a[href]").forEach((a) => { a.href = comUtm(a.getAttribute("href"), location.host, txt(a), location.href); });
  document.addEventListener("click", (e) => {
    const el = e.target.closest && e.target.closest("a,button"); if (!el) return;
    const texto = txt(el); if (texto) dl.push({ event: "cta_click", texto, destino: el.getAttribute("href") || "", pagina: location.pathname });
  });
  const feitos = {};
  const rola = () => {
    const h = document.documentElement.scrollHeight - innerHeight, p = h > 0 ? (scrollY / h) * 100 : 100;
    [25, 50, 75, 100].forEach((n) => { if (p >= n - 0.5 && !feitos[n]) { feitos[n] = 1; dl.push({ event: "scroll_depth", pct: n }); } });
  };
  addEventListener("scroll", rola, { passive: true }); rola();
  if (/^GTM-/.test(window.SCBA_GTM || "")) { dl.push({ "gtm.start": Date.now(), event: "gtm.js" }); const s = document.createElement("script"); s.async = true; s.src = "https://www.googletagmanager.com/gtm.js?id=" + window.SCBA_GTM; document.head.appendChild(s); }
})();
