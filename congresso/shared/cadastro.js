/**
 * Cadastro progressivo SCBA. Abre pop-up ao clicar em [data-cadastro=PERFIL].
 * Etapa 1 cria a linha (action create), as seguintes atualizam (action update).
 * Sem SCRIPT_URL: modo teste, guarda em localStorage e console, sem erro.
 * API publica: window.SCBACadastro.abrir(perfil)
 */
(function (w, d) {
  'use strict';
  var T = w.__t || function (s) { return s; };

  var SCRIPT_URL = ''; // colar aqui a URL /exec do Apps Script (ver apps-script/LEIA-ME.md)
  var ENVIAR_SISTEMA_TA = false; // liga o envio ao sistema da Tech Alliance
  var CHAVE = 'scba_cadastros';

  var PERFIS = {
    gestor: 'Cadastre-se como gestor público',
    visitante: 'Cadastre-se como visitante',
    expositor: 'Seja expositor',
    patrocinador: 'Seja patrocinador',
    parceiro: 'Seja parceiro',
    merchandising: 'Merchandising',
    contato: 'Fale conosco'
  };

  var PERFIL_3 = {
    gestor: [['municipio', 'Município', 'text'], ['uf', 'UF', 'text']],
    expositor: [['mostrar', 'O que você quer mostrar?', 'text']],
    patrocinador: [['interesse', 'Qual é o seu interesse?', 'text']],
    parceiro: [['interesse', 'Qual é o seu interesse?', 'text']]
  };

  var ETAPAS = [
    { t: 'Seus dados', c: [['nome', 'Nome completo', 'text', 'name'], ['email', 'E-mail', 'email', 'email'], ['whatsapp', 'WhatsApp', 'tel', 'tel']] },
    { t: 'Sua atuação', c: [['cargo', 'Cargo', 'text'], ['organizacao', 'Organização', 'text'], ['area', 'Área de atuação', 'text']] },
    { t: 'Quase lá', c: null }
  ];

  var css = '.scbac-ov{position:fixed;inset:0;z-index:9999;background:rgba(47,45,94,.72);display:flex;align-items:center;justify-content:center;padding:16px;overflow-y:auto}' +
    '.scbac{background:#fff;color:#1c1b3a;width:100%;max-width:460px;border-radius:14px;padding:28px 24px;box-shadow:0 20px 60px rgba(0,0,0,.35);position:relative;font:16px/1.45 system-ui,sans-serif}' +
    '.scbac h2{font-size:1.4rem;line-height:1.15;margin:0 0 4px;color:#2F2D5E}' +
    '.scbac p{margin:0 0 16px;font-size:.95rem}' +
    '.scbac-x{position:absolute;top:8px;right:8px;width:44px;height:44px;border:0;background:none;font-size:1.6rem;line-height:1;cursor:pointer;color:#2F2D5E;border-radius:8px}' +
    '.scbac label{display:block;font-weight:600;font-size:.9rem;margin:0 0 12px}' +
    '.scbac input,.scbac textarea{display:block;width:100%;box-sizing:border-box;margin-top:4px;padding:11px 12px;border:1.5px solid #b9b8cf;border-radius:8px;font:inherit;color:inherit;background:#fff}' +
    '.scbac input:focus,.scbac textarea:focus,.scbac button:focus-visible{outline:3px solid #EC8807;outline-offset:2px;border-color:#2F2D5E}' +
    '.scbac .scbac-ck{display:flex;gap:10px;align-items:flex-start;font-weight:400}.scbac .scbac-ck input{width:20px;height:20px;margin:2px 0 0;flex:none}' +
    '.scbac-pas{display:flex;gap:6px;margin:0 0 18px}.scbac-pas i{flex:1;height:4px;border-radius:2px;background:#dcdbe8}.scbac-pas i.on{background:#3F6734}' +
    '.scbac-ac{display:flex;gap:10px;justify-content:flex-end;margin-top:8px}' +
    '.scbac-b{border:0;border-radius:999px;padding:12px 22px;font:inherit;font-weight:700;cursor:pointer;background:#EC8807;color:#1c1b3a;min-height:44px}' +
    '.scbac-b.sec{background:none;color:#2F2D5E;border:1.5px solid #2F2D5E}' +
    '.scbac-er{color:#b00020;font-size:.85rem;margin:-6px 0 10px}';

  var estado = null; // {perfil, dados, etapa, rowIndex, gatilho, ov}

  function utms() {
    var p = new URLSearchParams(location.search), o = {};
    ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'fbclid', 'gclid'].forEach(function (k) { o[k] = p.get(k) || ''; });
    return o;
  }

  function guardar(reg) {
    try {
      var l = JSON.parse(localStorage.getItem(CHAVE) || '[]');
      l.push(reg);
      localStorage.setItem(CHAVE, JSON.stringify(l));
    } catch (e) {}
    if (w.console) console.log('[SCBA cadastro, modo teste]', reg);
  }

  function post(payload) {
    if (!SCRIPT_URL) { guardar(payload); return Promise.resolve({ rowIndex: 2 }); }
    return fetch(SCRIPT_URL, { method: 'POST', body: JSON.stringify(payload), keepalive: true })
      .then(function (r) { return r.json(); })
      .catch(function () { guardar(payload); return null; });
  }

  function enviarSistemaTA(dados) {
    if (!ENVIAR_SISTEMA_TA) return;
    // Ponto de integração com o sistema da Tech Alliance (desligado).
  }

  function base() {
    var s = document.body.getAttribute('data-site') || 'instituto';
    return Object.assign({ site: s, pagina: location.pathname, perfil: estado.perfil, data: new Date().toISOString() }, utms());
  }

  function enviar(final) {
    var campos = Object.assign({}, estado.dados, { etapa_atual: String(estado.etapa + 1) });
    if (final) campos.status = 'completo';
    var p;
    if (!estado.rowIndex) {
      estado.id = w.crypto && crypto.randomUUID ? crypto.randomUUID() : String(Date.now()) + Math.random();
      p = post(Object.assign({ action: 'create', id_lead: estado.id }, base(), campos))
        .then(function (r) { estado.rowIndex = r && r.rowIndex; });
    } else {
      p = post({ action: 'update', rowIndex: estado.rowIndex, id_lead: estado.id, fields: campos });
    }
    if (final) p.then(function (r) {
      // r nulo = falha de rede (post() cai no catch): sem evento
      if (r) (w.dataLayer = w.dataLayer || []).push({ event: 'scba_lead', form_id: 'cadastro_' + (d.body.dataset.site || 'site'), form_step_total: ETAPAS.length });
      enviarSistemaTA(Object.assign({}, base(), estado.dados));
    });
    return p;
  }

  function el(tag, attrs, html) {
    var e = d.createElement(tag);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    if (html != null) e.innerHTML = html;
    return e;
  }

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  function campos(i) {
    var c = ETAPAS[i].c;
    if (c) return c;
    return (PERFIL_3[estado.perfil] || []).concat([['mensagem', 'Mensagem (opcional)', 'textarea']]);
  }

  function render() {
    var i = estado.etapa, cs = campos(i), box = estado.box;
    var h = '<button type="button" class="scbac-x" aria-label="' + T('Fechar') + '">&times;</button>' +
      '<h2 id="scbac-t">' + esc(T(PERFIS[estado.perfil])) + '</h2><p>' + esc(T('{0}, etapa {1} de {2}.', T(ETAPAS[i].t), i + 1, ETAPAS.length)) + '</p>' +
      '<div class="scbac-pas" aria-hidden="true">' + ETAPAS.map(function (_, n) { return '<i' + (n <= i ? ' class="on"' : '') + '></i>'; }).join('') + '</div><form novalidate>';
    cs.forEach(function (c) {
      var v = esc(estado.dados[c[0]] || '');
      var obrig = c[0] !== 'mensagem' ? ' required' : '';
      h += '<label>' + esc(T(c[1])) + (c[0] === 'mensagem' ? '' : ' *') + (c[2] === 'textarea'
        ? '<textarea name="' + c[0] + '" rows="3">' + v + '</textarea>'
        : '<input name="' + c[0] + '" type="' + c[2] + '" value="' + v + '"' + obrig + (c[3] ? ' autocomplete="' + c[3] + '"' : '') + '>') + '</label>';
    });
    if (i === ETAPAS.length - 1) h += '<label class="scbac-ck"><input type="checkbox" name="lgpd" required><span>' + esc(T('Concordo em ter meus dados tratados pelo Instituto Smart City Business America para contato sobre o evento, conforme a LGPD. *')) + '</span></label>';
    h += '<div class="scbac-er" role="alert" hidden></div><div class="scbac-ac">' + (i ? '<button type="button" class="scbac-b sec" data-v>' + T('Voltar') + '</button>' : '') +
      '<button type="submit" class="scbac-b">' + T(i === ETAPAS.length - 1 ? 'Enviar' : 'Continuar') + '</button></div></form>';
    box.innerHTML = h;
    box.querySelector('.scbac-x').onclick = fechar;
    var v = box.querySelector('[data-v]');
    if (v) v.onclick = function () { colher(); estado.etapa--; render(); };
    box.querySelector('form').onsubmit = avancar;
    var pri = box.querySelector('input,textarea');
    if (pri) pri.focus();
  }

  function colher() {
    var f = estado.box.querySelector('form');
    Array.prototype.forEach.call(f.elements, function (e) { if (e.name && e.type !== 'checkbox') estado.dados[e.name] = e.value.trim(); });
  }

  function avancar(ev) {
    ev.preventDefault();
    var f = ev.target, er = f.querySelector('.scbac-er'), ruim = null;
    Array.prototype.forEach.call(f.elements, function (e) {
      if (!ruim && e.required && (e.type === 'checkbox' ? !e.checked : !e.value.trim())) ruim = e;
    });
    var em = f.elements.email;
    if (!ruim && em && !/^\S+@\S+\.\S+$/.test(em.value.trim())) ruim = em;
    if (ruim) {
      er.hidden = false;
      er.textContent = ruim.type === 'checkbox' ? T('Aceite para continuar.') : T('Confira o campo: {0}.', ruim.closest('label').firstChild.textContent.replace(' *', ''));
      ruim.focus();
      return;
    }
    colher();
    var final = estado.etapa === ETAPAS.length - 1;
    // evento por etapa (o final dispara scba_lead dentro de enviar)
    if (!final) (w.dataLayer = w.dataLayer || []).push({ event: 'scba_cadastro_etapa', form_id: 'cadastro_' + (d.body.dataset.site || 'site'), form_step: estado.etapa + 1, form_step_total: ETAPAS.length });
    enviar(final);
    if (final) return obrigado();
    estado.etapa++;
    render();
  }

  function obrigado() {
    estado.box.innerHTML = '<button type="button" class="scbac-x" aria-label="' + T('Fechar') + '">&times;</button><h2 id="scbac-t">' + T('Recebemos seus dados') + '</h2>' +
      '<p>' + esc(T('Obrigado, {0}. Entraremos em contato pelo e-mail ou WhatsApp informado.', (estado.dados.nome || '').split(' ')[0])) + '</p>' +
      '<div class="scbac-ac"><button type="button" class="scbac-b">' + T('Fechar') + '</button></div>';
    estado.box.querySelector('.scbac-x').onclick = fechar;
    var b = estado.box.querySelector('.scbac-b');
    b.onclick = fechar;
    b.focus();
    try { sessionStorage.removeItem('scba_cad_' + estado.perfil); } catch (e) {}
  }

  function teclas(ev) {
    if (!estado) return;
    if (ev.key === 'Escape') { ev.preventDefault(); return fechar(); }
    if (ev.key !== 'Tab') return;
    var f = estado.box.querySelectorAll('button,input,textarea,a[href]');
    if (!f.length) return;
    var a = f[0], z = f[f.length - 1];
    if (ev.shiftKey && d.activeElement === a) { ev.preventDefault(); z.focus(); }
    else if (!ev.shiftKey && d.activeElement === z) { ev.preventDefault(); a.focus(); }
    else if (!estado.box.contains(d.activeElement)) { ev.preventDefault(); a.focus(); }
  }

  function fechar() {
    if (!estado) return;
    var g = estado.gatilho, ov = estado.ov;
    ov.remove();
    d.body.style.overflow = estado.over;
    d.removeEventListener('keydown', teclas, true);
    estado = null;
    if (g && g.focus) g.focus();
  }

  function abrir(perfil, gatilho) {
    if (estado) return;
    if (!PERFIS[perfil]) perfil = 'contato';
    if (!d.getElementById('scbac-css')) { var s = el('style', { id: 'scbac-css' }, css); d.head.appendChild(s); }
    var ov = el('div', { 'class': 'scbac-ov' });
    var box = el('div', { 'class': 'scbac', role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': 'scbac-t' });
    ov.appendChild(box);
    ov.addEventListener('mousedown', function (e) { if (e.target === ov) fechar(); });
    estado = { perfil: perfil, dados: {}, etapa: 0, rowIndex: null, gatilho: gatilho || d.activeElement, ov: ov, box: box, over: d.body.style.overflow };
    d.body.style.overflow = 'hidden';
    d.body.appendChild(ov);
    d.addEventListener('keydown', teclas, true);
    render();
  }

  d.addEventListener('click', function (ev) {
    var a = ev.target.closest && ev.target.closest('[data-cadastro]');
    if (!a) return;
    ev.preventDefault();
    abrir(a.getAttribute('data-cadastro'), a);
  });

  w.SCBACadastro = { abrir: abrir };
})(window, document);
