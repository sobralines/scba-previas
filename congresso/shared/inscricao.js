/* Inscrição do SCB-⁠Con27: fonte única do passo a passo (marcação, regras, envio à planilha).
   Uso: um elemento [data-inscricao] na página. Na LP central fica dentro da página; nas páginas de setor,
   dentro de <dialog class="insc-dlg">, aberto por qualquer [data-abre-inscricao] (o atributo data-setor do
   [data-inscricao] diz o setor). A LP central também aceita ?setor=<slug> (lista fechada em SETORES).
   Regra: sem preço (REGRAS.preco null) nada é enviado; só ?exemplo=1 grava, marcado como simulação. */

// Destino da simulação: mesmo Apps Script de shared/cadastro.js (planilha de captação). POST sem Content-Type, corpo JSON.
var PLANILHA_URL = 'https://script.google.com/macros/s/AKfycby4RfKPJsNen9ci5q7E199CDJJQDGo_D2Xv1C_1JNvWe38TLdn0EIzwQpwqpPvfYuH6/exec';

// REGRAS DE INSCRIÇÃO (mesmas de _wt-telas-1612/inscricoes), com o que foi decidido em 16/12. null = ainda não decidido: a tela mostra "a definir" com o número da decisão.
// Sem preço (REGRAS.preco null) não há captação: nada é enviado à planilha.
var REGRAS = {
  // quem entra sem pagar é decisão 1 (presidente): nulo até decidir
  entrada: { publico: null, empresa: "pago", palestrante: null, seguranca: null, ic2: "pago" },
  comprovacao: {
    publico: "E-mail .gov.br, com o nome conferido pela equipe. Sem ele, foto da credencial ou de documento",
    empresa: "não se aplica",
    palestrante: "Link de convite, que mostra quem convidou",
    seguranca: null,
    ic2: "não se aplica",
  },
  preco: null,
  menorDeIdade: null,
  oQueSePaga: "Valor único do congresso, por 1 ou 2 dias. Cursos à parte, um a um. Salas VIP para convidados, poder público e planos selecionados",
  precoAntecipado: null,
  formasPagamento: ["Pix", "boleto", "cartão de crédito", "cartão de débito"],
  parcelamento: null,
  desistencia: "7 dias, como garante a lei",
  reembolsoRepasse: null,
  abertura: "Entre 15 e 31 de janeiro de 2027 (previsão)",
  temasComPagina: "Fóruns com responsável e o IC²",
};
// número da decisão (/decisoes/) de cada regra ainda aberta
var DEC = { entrada: 1, comprovacao: 3, preco: 18, menorDeIdade: 5, precoAntecipado: 7, parcelamento: 8, reembolsoRepasse: 9 };
// ?exemplo=1: preço e regras abertas simulados, para demonstrar a captação (grava na planilha marcado como simulação)
var SIM = new URLSearchParams(location.search).get("exemplo") === "1";
if (SIM) Object.assign(REGRAS, {
  preco: "valor simulado",
  menorDeIdade: "simulado: só com autorização e responsável",
  precoAntecipado: "simulado: menor para quem se inscreve cedo",
  parcelamento: "simulado",
  reembolsoRepasse: "simulado",
});
if (SIM) REGRAS.comprovacao.seguranca = "simulado";
if (SIM) Object.keys(REGRAS.entrada).forEach(function (k) { if (REGRAS.entrada[k] == null) REGRAS.entrada[k] = "simulado"; });
var CAPTA = REGRAS.preco != null;

// Setores com página própria (lista fechada). f = valor do fórum no passo 3; n = como aparece ("Inscrição pelo ..."); perfil = pré-marcado no passo 1
var SETORES = {
  "sensorizacao": { f: "Sensorização", n: "Fórum Latino-americano de Sensorização" },
  "iluminacao-publica": { f: "Iluminação pública", n: "Fórum Latino-americano de Iluminação e Tecnologias Urbanas" },
  "mobilidade": { f: "Mobilidade", n: "Fórum Latino-americano de Mobilidade" },
  "seguranca-publica": { f: "Segurança pública", n: "agenda de segurança pública", perfil: "seguranca" },
  "governo-digital": { f: "Governo digital", n: "Fórum de Governo Digital" },
  "ic2": { f: "IC²", n: "IC²", perfil: "ic2" },
};

(function () {
  var raiz = document.querySelector("[data-inscricao]");
  if (!raiz) return;
  var $ = function (s, r) { return (r || raiz).querySelector(s); }, $$ = function (s, r) { return [].slice.call((r || raiz).querySelectorAll(s)); };
  var url = new URLSearchParams(location.search);
  // setor: o da página manda; na LP central, ?setor= só vale se estiver na lista fechada
  var setor = raiz.dataset.setor || url.get("setor");
  if (!SETORES[setor]) setor = "";
  var S = setor && SETORES[setor];
  // origem que vai em colunas próprias quando vier na URL
  var origem = {};
  ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "ref"].forEach(function (k) { var v = url.get(k); if (v) origem[k] = v.slice(0, 200); });

  var FORUNS = ["Sensorização", "Iluminação pública", "Mobilidade", "Segurança pública", "Governo digital", "IC²"];
  raiz.innerHTML = '<div class="fluxo">' +
    '<aside class="lado">' +
      '<p class="t-k"><i class="ico i-tri"></i>Sua inscrição</p>' +
      (S ? '<p class="insc-setor">Inscrição pel' + (S.n.charAt(0) === "a" ? "a " : "o ") + S.n + '</p>' : "") +
      '<nav aria-label="Passos da inscrição"><ol class="marcos">' +
        ["Como vai participar", "Seus dados", "O que vai assistir", "Comprovação", "Valor e pagamento", "Confirmação"].map(function (t, i) { return '<li><button type="button" data-ir="' + (i + 1) + '">' + t + "</button></li>"; }).join("") +
      "</ol></nav>" +
      '<p class="aviso-sim" id="aviso-sim"><i class="ico i-cadeado"></i><span data-modo="normal">Prévia: nada do que você preencher é enviado. A captação começa quando o preço estiver definido.</span><span data-modo="exemplo" hidden>Simulação com preço fictício: os dados vão para a planilha de captação do Instituto, marcados como simulação. Ninguém é inscrito nem cobrado.</span></p>' +
    "</aside>" +
    '<div class="corpo">' +
      '<p class="topo-p" aria-hidden="true"><span class="pn">Passo 1 de 6</span><span class="barra"><i></i></span></p>' +
      "<div>" +
        '<section class="passo" id="passo-1" aria-labelledby="t1">' +
          '<h2 id="t1" tabindex="-1">Que bom ter você aqui. Como vai participar?</h2>' +
          '<p class="mut">Escolha o que mais combina com você. Isso define o que pedimos depois.</p>' +
          '<fieldset class="opcoes"><legend class="sr">Como vai participar</legend>' +
            [["publico", "i-gov", "Trabalho no setor público"], ["empresa", "i-predio", "Represento uma empresa"], ["palestrante", "i-mic", "Fui convidado para palestrar"], ["seguranca", "i-escudo", "Atuo em segurança pública ou sou convidado"], ["ic2", "i-livro", "Vou participar do IC²"]].map(function (o) {
              return '<label class="op"><input type="radio" name="perfil" value="' + o[0] + '"><span class="bolha"><i class="ico ' + o[1] + '"></i></span><b>' + o[2] + '</b><span class="r" data-entrada="' + o[0] + '"></span></label>';
            }).join("") +
          "</fieldset>" +
          '<p class="campo"><span class="erro" id="e-perfil" role="alert"></span></p>' +
        "</section>" +
        '<section class="passo" id="passo-2" aria-labelledby="t2" hidden>' +
          '<h2 id="t2" tabindex="-1">Agora, seus dados</h2>' +
          '<p class="mut">Só o necessário para a sua credencial.</p>' +
          '<div class="campos">' +
            '<label class="campo">Nome completo<input id="f-nome" autocomplete="name" required aria-describedby="e-nome"><span class="erro" id="e-nome"></span></label>' +
            '<label class="campo">E-mail<input id="f-email" type="email" autocomplete="email" required aria-describedby="d-email e-email"><span class="dica" id="d-email"></span><span class="erro" id="e-email"></span></label>' +
            '<label class="campo">Celular com DDD<input id="f-cel" type="tel" autocomplete="tel" inputmode="tel" required aria-describedby="e-cel"><span class="erro" id="e-cel"></span></label>' +
            '<label class="campo">Organização<input id="f-org" autocomplete="organization" required aria-describedby="e-org"><span class="erro" id="e-org"></span></label>' +
            '<label class="campo"><span>Cargo <span class="dica">(opcional)</span></span><input id="f-cargo" autocomplete="organization-title"></label>' +
            '<label class="campo">Cidade e estado<input id="f-cidade" required aria-describedby="e-cidade" placeholder="Cidade / UF"><span class="erro" id="e-cidade"></span></label>' +
          "</div>" +
          '<label class="ok-ck" data-modo="exemplo" hidden><input type="checkbox" id="f-ok" aria-describedby="e-ok aviso-sim">Li o aviso: é uma simulação, meus dados vão para a planilha de captação do Instituto marcados como simulação, e ninguém é inscrito nem cobrado.</label>' +
          '<p class="erro" id="e-ok" role="alert" data-modo="exemplo" hidden></p>' +
        "</section>" +
        '<section class="passo" id="passo-3" aria-labelledby="t3" hidden>' +
          '<h2 id="t3" tabindex="-1">O que você vai assistir?</h2>' +
          '<p class="mut">Marque os fóruns que interessam. Pode mudar depois.</p>' +
          '<fieldset class="opcoes" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,200px),1fr))"><legend class="sr">Fóruns</legend>' +
            FORUNS.map(function (f) { return '<label class="op op--ck"><input type="checkbox" value="' + f + '"><span class="cx">✓</span><b>' + f + "</b></label>"; }).join("") +
          "</fieldset>" +
          '<p class="mut" style="margin:.8rem 0 0;font-size:.8rem">Vai submeter trabalho ao IC²? Isso é feito à parte, em <a href="https://ic2.scbamerica.com">ic2.scbamerica.com</a>.</p>' +
        "</section>" +
        '<section class="passo" id="passo-4" aria-labelledby="t4" hidden>' +
          '<h2 id="t4" tabindex="-1">Comprovação</h2>' +
          '<p class="mut">Só quando a regra do seu perfil pedir.</p>' +
          '<dl class="regras"><dt>Seu perfil</dt><dd data-perfil></dd><dt>Como comprovar</dt><dd data-rp="comprovacao"></dd><dt>Menores de 18 anos</dt><dd data-r="menorDeIdade"></dd></dl>' +
          '<div class="campos" data-comprova style="margin-top:1rem"><label class="campo"><span>E-mail do órgão, link de convite ou observação <span class="dica">(opcional nesta simulação)</span></span><input id="f-comprova"></label></div>' +
          '<p class="nada" data-sem-comprova hidden><i class="ico i-check"></i>Seu perfil não precisa comprovar nada.</p>' +
        "</section>" +
        '<section class="passo" id="passo-5" aria-labelledby="t5" hidden>' +
          '<h2 id="t5" tabindex="-1">Valor e pagamento</h2>' +
          '<p class="mut">O que já foi decidido e o que falta.</p>' +
          '<dl class="regras"><dt>Sua entrada</dt><dd data-rp="entrada"></dd><dt>Valor</dt><dd data-r="preco"></dd><dt>O que se paga</dt><dd data-r="oQueSePaga"></dd><dt>Inscrição antecipada</dt><dd data-r="precoAntecipado"></dd>' +
            '<dt>Pagamento</dt><dd><span data-r="formasPagamento"></span> · parcelamento: <span data-r="parcelamento"></span></dd><dt>Desistência</dt><dd><span data-r="desistencia"></span> · reembolso e repasse: <span data-r="reembolsoRepasse"></span></dd></dl>' +
          '<p class="nada"><i class="ico i-check"></i>Nada será cobrado nesta prévia.</p>' +
        "</section>" +
        '<section class="passo" id="passo-6" aria-labelledby="t6" hidden>' +
          '<h2 id="t6" tabindex="-1">Confira e confirme</h2>' +
          '<p class="mut">Se algo estiver errado, volte ao passo pelo menu.</p>' +
          '<dl class="regras">' + (S ? "<dt>Inscrição pelo</dt><dd>" + S.n.charAt(0).toUpperCase() + S.n.slice(1) + "</dd>" : "") +
            '<dt>Participação</dt><dd data-perfil></dd><dt>Nome</dt><dd data-v="nome"></dd><dt>E-mail</dt><dd data-v="email"></dd><dt>Organização</dt><dd data-v="org"></dd><dt>Fóruns</dt><dd data-foruns></dd><dt>Entrada</dt><dd data-rp="entrada"></dd></dl>' +
        "</section>" +
        '<div class="painel-ok" id="feito" hidden tabindex="-1"><span class="selo-ok"><i class="ico i-check"></i></span><h2 data-fim-t>Prévia concluída</h2><p class="proto" data-proto hidden></p><p data-fim-p></p><button type="button" class="btn-linha" data-recomeca>Recomeçar</button></div>' +
      "</div>" +
      '<div class="pe"><button type="button" class="btn-linha" data-volta>← Voltar</button><p class="reg" role="status" aria-live="polite" data-s="nada">Nada enviado ainda.</p><button type="button" class="btn-ouro" data-segue>Continuar <i class="ico i-seta"></i></button></div>' +
    "</div></div>";

  var PERFIS = { publico: "Setor público", empresa: "Empresa", palestrante: "Palestrante convidado", seguranca: "Segurança pública ou convidado", ic2: "Participante do IC²" };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var val = function (v, n) {
    return v == null ? '<span class="adef" title="decisão ' + n + '">a definir</span>'
      : esc(Array.isArray(v) ? v.join(", ") : v);
  };
  // texto que começa com = + - @ vira texto puro na planilha (evita fórmula)
  var limpa = function (v) { return typeof v === "string" && /^[=+\-@]/.test(v) ? "'" + v : v; };
  var passos = $$(".passo"), marcos = $$(".marcos button"), atual = 1, feitos = 0;
  var perfil = function () { var r = $("input[name=perfil]:checked"); return r && r.value; };
  var campo = function (id) { return $("#f-" + id).value.trim(); };
  // na LP central rola a seção; no pop-up, o próprio diálogo
  var ancora = raiz.closest("dialog") ? raiz : raiz.closest("section") || raiz;

  /* ---------- registro na planilha (não trava o fluxo) ---------- */
  // colunas da planilha: as de scba-cadastro-gas/Code.gs (cria coluna para chave nova); o update exige o mesmo id_lead do create
  var ID, linha, tudo, fila = Promise.resolve(), reg = $(".reg");
  var novoId = function () { ID = "insc-" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); linha = null; tudo = {}; };
  novoId();
  var estado = function (s, t) { reg.dataset.s = s; reg.textContent = t; };
  function post(corpo) {
    var ctl = window.AbortController ? new AbortController() : null, t = setTimeout(function () { ctl && ctl.abort(); }, 15000);
    return fetch(PLANILHA_URL, { method: "POST", body: JSON.stringify(corpo), signal: ctl && ctl.signal })
      .then(function (r) { return r.json(); })
      .then(function (r) { clearTimeout(t); if (!r || r.ok === false || r.error) throw new Error("resposta"); return r; });
  }
  function registra(campos) {
    if (!CAPTA) return fila; // sem preço, nada sai daqui
    var limpos = {}; Object.keys(campos).forEach(function (k) { limpos[k] = limpa(campos[k]); });
    Object.assign(tudo, limpos);
    fila = fila.then(function () {
      estado("envio", "Enviando para a planilha…");
      // sem linha ainda (ou a criação falhou antes): cria com tudo o que já foi preenchido
      var p = linha ? post({ action: "update", rowIndex: linha, id_lead: ID, fields: limpos })
        : post(Object.assign({ action: "create", id_lead: ID, site: "SIMULACAO inscricao SCB-⁠Con27", status: "simulacao" }, tudo)).then(function (r) { if (!r.rowIndex) throw new Error("sem linha"); linha = r.rowIndex; });
      return p.then(function () { estado("ok", "Registrado na planilha (linha " + linha + "), como simulação."); },
        function () { estado("falha", "Sem conexão: nada foi gravado. Você pode seguir."); });
    });
    return fila;
  }

  /* ---------- tela ---------- */
  function render() {
    var p = perfil(), semPerfil = '<span class="mut">escolha no passo 1</span>';
    $$("[data-r]").forEach(function (el) { el.innerHTML = val(REGRAS[el.dataset.r], DEC[el.dataset.r]); });
    $$("[data-entrada]").forEach(function (el) { var k = el.dataset.entrada; el.innerHTML = "Entrada: " + val(REGRAS.entrada[k], DEC.entrada); });
    $$("[data-rp]").forEach(function (el) { var k = el.dataset.rp; el.innerHTML = p ? val(REGRAS[k][p], DEC[k]) : semPerfil; });
    $$("[data-perfil]").forEach(function (el) { el.innerHTML = p ? PERFIS[p] : semPerfil; });
    $$("[data-v]").forEach(function (el) { el.textContent = campo(el.dataset.v) || "—"; });
    var f = $$("#passo-3 input:checked").map(function (i) { return i.value; });
    $$("[data-foruns]").forEach(function (el) { el.textContent = f.length ? f.join(", ") : "nenhum marcado"; });
    var semComprova = !!p && REGRAS.comprovacao[p] === "não se aplica";
    $("[data-comprova]").hidden = semComprova; $("[data-sem-comprova]").hidden = !semComprova;
    $("#d-email").textContent = p === "publico" ? "Se tiver, use o e-mail .gov.br: a equipe confere o nome antes de liberar." : "";
  }

  function vai(n, foco) {
    atual = Math.min(6, Math.max(1, n));
    $(".fluxo").dataset.passo = atual;
    passos.forEach(function (s, i) { s.hidden = i + 1 !== atual; });
    marcos.forEach(function (b, i) { var k = i + 1; if (k === atual) b.setAttribute("aria-current", "step"); else b.removeAttribute("aria-current"); b.classList.toggle("feito", k <= feitos && k !== atual); b.disabled = k > feitos + 1; });
    $(".pn").textContent = "Passo " + atual + " de 6";
    $(".barra i").style.setProperty("--p", (atual / 6 * 100) + "%");
    $("[data-volta]").hidden = atual === 1;
    var seg = $("[data-segue]"); seg.hidden = false; seg.firstChild.nodeValue = atual === 6 ? "Confirmar inscrição " : "Continuar ";
    render();
    if (foco) { ancora.scrollIntoView({ block: "start" }); $("h2", passos[atual - 1]).focus({ preventScroll: true }); }
  }

  var erro = function (id, msg) { var e = $("#e-" + id), i = $("#f-" + id); if (e) e.textContent = msg || ""; if (i) i.setAttribute("aria-invalid", msg ? "true" : "false"); return !msg; };
  function valida2() {
    var ok = [
      erro("nome", campo("nome").split(/\s+/).length < 2 ? "Conte seu nome e sobrenome." : ""),
      erro("email", /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(campo("email")) ? "" : "Confira o e-mail: algo como nome@dominio.com."),
      erro("cel", campo("cel").replace(/\D/g, "").length >= 10 ? "" : "Informe o celular com DDD."),
      erro("org", campo("org") ? "" : "Qual organização você representa?"),
      erro("cidade", campo("cidade") ? "" : "Em que cidade você está?"),
      erro("ok", !CAPTA || $("#f-ok").checked ? "" : "Marque para seguir: é só para confirmar que você leu o aviso."),
    ];
    var primeiro = ["nome", "email", "cel", "org", "cidade", "ok"][ok.indexOf(false)];
    if (primeiro) $("#f-" + primeiro).focus();
    return !primeiro;
  }

  function segue() {
    var p = perfil();
    if (atual === 1) { if (!p) { erro("perfil", "Escolha uma opção para continuar."); $("input[name=perfil]").focus(); return; } erro("perfil", ""); }
    if (atual === 2) {
      if (!valida2()) return;
      // setor, utm e ref em colunas próprias (setor só quando a inscrição veio de uma página de setor ou de ?setor=)
      registra(Object.assign({ perfil: PERFIS[p], nome: campo("nome"), email: campo("email"), whatsapp: campo("cel"), organizacao: campo("org"), cargo: campo("cargo"), municipio: campo("cidade"), pagina: location.host + location.pathname, data: new Date().toISOString(), etapa_atual: "2" }, setor ? { setor: setor } : {}, origem));
    }
    if (atual === 3) registra({ interesse: $$("#passo-3 input:checked").map(function (i) { return i.value; }).join(", "), etapa_atual: "3" });
    if (atual === 4) registra({ mensagem: $("[data-comprova]").hidden ? "" : "comprovação: " + campo("comprova"), etapa_atual: "4" });
    if (atual === 5) registra({ etapa_atual: "5" });
    if (atual === 6) return conclui();
    feitos = Math.max(feitos, atual);
    vai(atual + 1, true);
  }

  function conclui() {
    var proto = "SIM27-" + Date.now().toString(36).toUpperCase().slice(-6);
    registra({ status: "simulacao-concluida", mensagem: [tudo.mensagem, "protocolo " + proto].filter(Boolean).join(" · "), etapa_atual: "6" });
    feitos = 6;
    passos.forEach(function (s) { s.hidden = true; });
    $("[data-volta]").hidden = true; $("[data-segue]").hidden = true;
    marcos.forEach(function (b) { b.removeAttribute("aria-current"); b.classList.add("feito"); b.disabled = true; });
    $(".pn").textContent = "Concluído"; $(".barra i").style.setProperty("--p", "100%");
    $("[data-proto]").textContent = "Protocolo " + proto; $("[data-proto]").hidden = !CAPTA;
    $("[data-fim-t]").textContent = CAPTA ? "Inscrição simulada" : "Prévia concluída";
    $("[data-fim-p]").textContent = CAPTA ? "Ninguém foi inscrito nem cobrado. A situação do registro na planilha aparece logo abaixo." : "Nada foi enviado. As inscrições abrem entre 15 e 31 de janeiro de 2027.";
    var ok = $("#feito"); ok.hidden = false; ancora.scrollIntoView({ block: "start" }); ok.focus({ preventScroll: true });
  }

  // começo (e recomeço): campos limpos, setor pré-marcado, nova linha na planilha
  function inicio() {
    $$("input").forEach(function (i) { if (i.type === "radio" || i.type === "checkbox") i.checked = false; else i.value = ""; i.removeAttribute("aria-invalid"); });
    $$(".erro").forEach(function (e) { e.textContent = ""; });
    if (S) { $$("#passo-3 input").forEach(function (i) { i.checked = i.value === S.f; }); if (S.perfil) $("input[name=perfil][value=" + S.perfil + "]").checked = true; }
    feitos = 0; novoId(); $("#feito").hidden = true; $(".pn").textContent = "Passo 1 de 6";
    estado("nada", CAPTA ? "Nada enviado ainda." : "Prévia: nada é enviado até o preço ser definido.");
  }

  $("[data-segue]").onclick = segue;
  $("[data-volta]").onclick = function () { vai(atual - 1, true); };
  marcos.forEach(function (b) { b.onclick = function () { vai(+b.dataset.ir, true); }; });
  raiz.addEventListener("change", render);
  raiz.addEventListener("input", function (e) { if (e.target.id && e.target.getAttribute("aria-invalid") === "true") erro(e.target.id.slice(2), ""); });
  $("[data-recomeca]").onclick = function () { inicio(); vai(1, true); };
  // altura do cabeçalho fixo (LP central), para o bloco encostar logo abaixo dele
  var topo = function () { var t = document.getElementById("topo"); if (t) document.documentElement.style.setProperty("--topo", t.getBoundingClientRect().height + "px"); };
  topo(); addEventListener("resize", topo);
  if (SIM) [].forEach.call(document.querySelectorAll("[data-so-exemplo]"), function (el) { el.hidden = false; });
  $$("[data-modo]").forEach(function (el) { el.hidden = el.dataset.modo !== (CAPTA ? "exemplo" : "normal"); });
  inicio(); vai(1, false);

  /* ---------- pop-up (páginas de setor) ---------- */
  var dlg = raiz.closest("dialog"), quemAbriu = null;
  if (dlg) {
    [].forEach.call(document.querySelectorAll("[data-abre-inscricao]"), function (b) {
      b.addEventListener("click", function (e) { e.preventDefault(); quemAbriu = b; dlg.showModal(); dlg.scrollTop = 0; });
    });
    [].forEach.call(dlg.querySelectorAll("[data-fecha]"), function (b) { b.onclick = function () { dlg.close(); }; });
    dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.close(); }); // clique fora do conteúdo
    dlg.addEventListener("close", function () { if (quemAbriu) quemAbriu.focus(); });
  } else {
    // LP central: "/scba-previas/congresso/#inscricao" (cabeçalho do site) recarregaria sem ?setor/utm/ref; vira âncora na própria página
    [].forEach.call(document.querySelectorAll('a[href="/scba-previas/congresso/#inscricao"]'), function (a) { a.setAttribute("href", "#inscricao"); });
  }

  // check: nenhum <form>; setor só da lista fechada; na simulação, nenhuma regra fica "a definir"
  console.assert(!document.querySelector("form"), "inscrições: não deve existir <form>");
  console.assert(!setor || SETORES[setor], "setor fora da lista");
  if (SIM) { var pr = $("input[name=perfil]:checked"); $("input[name=perfil]").checked = true; render(); console.assert(!$(".adef"), "simulação: regra sem valor"); if (pr) pr.checked = true; else $("input[name=perfil]").checked = false; render(); }
})();
