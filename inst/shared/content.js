/* i18n: dicionário salvo em /scba-previas/inst/i18n/<es|en>.json (gerado uma vez, sem serviço externo). Idioma em cookie scba_lang (.scbamerica.com). */
(function () {
  // Prioridade: ?lang=pt|en|es na URL (versão indexável, ligada por hreflang) > cookie scba_lang (escolha manual; "pt" também é escolha) > idioma do dispositivo (navigator.languages).
  var q = location.search.match(/[?&]lang=(pt|es|en)\b/), m = document.cookie.match(/(?:^|; )scba_lang=(pt|es|en)/) || document.cookie.match(/(?:^|; )googtrans=\/pt\/(es|en)/), L = q ? q[1] : m && m[1], D = {}, auto = "";
  if (!L && !/bot|crawl|spider|slurp|lighthouse|pagespeed|facebookexternalhit|preview/i.test(navigator.userAgent)) { // rastreador não escolhe idioma: segue vendo PT. Sem cookie, sem URL, sem redirecionamento.
    var ls = navigator.languages && navigator.languages.length ? navigator.languages : navigator.language ? [navigator.language] : [];
    for (var i = 0; i < ls.length && !auto; i++) { var p = String(ls[i]).slice(0, 2).toLowerCase(); if (/^(pt|es|en)$/.test(p)) auto = p; }
    if (!auto && ls.length) auto = "en"; // idioma não suportado: inglês (público internacional)
    if (auto !== "pt") L = auto; else auto = "";
  }
  if (q) ["", "; domain=.scbamerica.com"].forEach(function (d) { document.cookie = "scba_lang=" + L + "; path=/; max-age=31536000" + d; }); // host-only + domínio, como o seletor: evita dois cookies divergentes
  else if (L && L !== "pt" && !auto) history.replaceState(null, "", location.pathname + (location.search ? location.search + "&" : "?") + "lang=" + L + location.hash);
  var c = document.querySelector("link[rel=canonical]") || document.head.appendChild(Object.assign(document.createElement("link"), { rel: "canonical" }));
  c.href = location.origin.replace("//www.", "//") + location.pathname + (L && L !== "pt" && !auto ? "?lang=" + L : "");
  var norm = function (s) { return s.replace(/\s+/g, " ").trim(); };
  window.SCBA_LANG = L || "pt"; window.SCBA_LANG_AUTO = auto; // auto = idioma vindo do dispositivo (vazio se PT, manual ou rastreador)
  window.__t = function (s) { var v = D[norm(s)] || s; for (var i = 1; i < arguments.length; i++) v = v.replace("{" + (i - 1) + "}", arguments[i]); return v; };
  if (!L || L === "pt") return;
  document.documentElement.lang = L;
  try { var x = new XMLHttpRequest(); x.open("GET", "/scba-previas/inst/i18n/" + L + ".json?v=717f7ab4", false); x.send(); if (x.status === 200) D = JSON.parse(x.responseText); } catch (e) {}
  var NUM = /\b\d{1,3}(?:\.\d{3})+\b/g, ATTR = ["alt", "title", "aria-label", "placeholder"];
  var texto = function (n) {
    var p = n.parentNode; if ((n._i && n.data === n._i) || !p || /^(SCRIPT|STYLE|NOSCRIPT)$/.test(p.nodeName) || (p.closest && p.closest("[data-tese]"))) return;
    var k = norm(n.data), v = D[k]; if (!k) return;
    if (v == null && L === "en") v = k.replace(NUM, function (a) { return a.replace(/\./g, ","); }); // en: milhar com vírgula
    if (v == null || v === k) return;
    n._i = n.data = n.data.match(/^\s*/)[0] + v + n.data.match(/\s*$/)[0];
  };
  var attrs = function (e) { ATTR.forEach(function (a) { var t = e.getAttribute && e.getAttribute(a), v = t && D[norm(t)]; if (v && v !== t) e.setAttribute(a, v); }); };
  var varre = function (r) {
    if (r.nodeType === 3) return texto(r);
    if (r.nodeType !== 1) return;
    attrs(r); r.querySelectorAll("[alt],[title],[aria-label],[placeholder]").forEach(attrs);
    var w = document.createTreeWalker(r, NodeFilter.SHOW_TEXT), n, l = []; while ((n = w.nextNode())) l.push(n); l.forEach(texto);
  };
  var t = D[norm(document.title)]; if (t) document.title = t;
  var md = document.querySelector("meta[name=description]"); if (md && D[norm(md.content)]) md.content = D[norm(md.content)];
  varre(document.body);
  new MutationObserver(function (ms) { ms.forEach(function (r) { if (r.type === "characterData") texto(r.target); else r.addedNodes.forEach(varre); }); }).observe(document.body, { childList: true, subtree: true, characterData: true });
})();
/* Fonte única de conteúdo. Números: PDFs oficiais (Apresentação SCB-⁠Con27, SCB Nexus). Não digite números nas páginas: use SCBA.* */
window.SCBA = (function () {
  const B = "";
  const sites = {
    instituto: { nome: "Instituto SCBA", url: "/scba-previas/inst/" },
    congress: { nome: "SCB-⁠Con27", url: "https://congress.scbamerica.com/" },
    blog: { nome: "Blog SCBA", url: "https://blog.scbamerica.com/" },
  }; // Nexus é página do Instituto (data-site="instituto"), não site

  const menus = {
    congress: [
      { t: "O Evento", u: "https://congress.scbamerica.com/o-evento", sub: [
        ["Apresentação e 2027", "https://congress.scbamerica.com/o-evento"],
        ["Estrutura do Evento", "https://congress.scbamerica.com/arquitetura"],
        ["Quem participa", "https://congress.scbamerica.com/quem-participa"],
        ["Dimensão internacional", "https://congress.scbamerica.com/internacional"],
        ["Trajetória e edições", "https://congress.scbamerica.com/trajetoria"],
        ["Compromissos", "https://congress.scbamerica.com/compromissos"],
      ] },
      { t: "Atividades", u: "https://congress.scbamerica.com/atividades", sub: [
        ["Fóruns e Congressos", "https://congress.scbamerica.com/atividades"],
      ] },
      { t: "Expo e Experiências", u: "https://congress.scbamerica.com/expo" },
      { t: "Informações", u: "https://congress.scbamerica.com/informacoes" },
      { t: "Blog", u: "https://blog.scbamerica.com/" },
    ],
    instituto: [
      { t: "O Instituto", u: "/scba-previas/inst/quem-somos" },
      { t: "Diretoria", u: "/scba-previas/inst/diretoria" },
      { t: "Nexus", u: "https://nexus.scbamerica.com/" },
      { t: "Atividades", u: "https://congress.scbamerica.com/atividades" },
      { t: "Blog", u: "https://blog.scbamerica.com/" },
    ],
    blog: [
      { t: "Instituto", u: "/" },
      { t: "Congresso", u: "https://congress.scbamerica.com/" },
      { t: "Matérias", u: "https://blog.scbamerica.com/" },
    ],
  };
  // cta: [rótulo, href, classe, perfil]. Com perfil, o botão abre o pop-up de cadastro (href "#cadastro" + data-cadastro=perfil)
  const cta = {
    congress: [["Cadastre-se como gestor público", "#cadastro", "sol", "gestor"], ["Seja parceiro", "#cadastro", "line", "parceiro"]],
    instituto: [["Fale com o Instituto", "#cadastro", "sol", "contato"]],
    blog: [["Conheça o Instituto", "/", "sol"]],
  };

  // Blog: mais novo primeiro. Texto completo das matérias fica nas páginas https://blog.scbamerica.com/<slug>
  const posts = [
    { slug: "hermano-pinto-e-o-novo-ceo-do-scba", u: "https://blog.scbamerica.com/hermano-pinto-e-o-novo-ceo-do-scba", titulo: "Hermano Pinto é o novo CEO LATAM do Instituto Smart City Business America", resumo: "Executivo com trajetória nos setores de telecomunicações e infraestrutura, com passagem por Siemens e FIESP, chega ao SCBA para fortalecer a articulação institucional e ampliar parcerias na América Latina.", data: "2026-11-03", dataTxt: "3 de novembro de 2026", img: B + "/scba-previas/inst/img/hermano-pinto.webp", cat: "Institucional", min: 3 },
    { slug: "o-que-muda-no-scba-com-hermano-pinto", u: "https://blog.scbamerica.com/o-que-muda-no-scba-com-hermano-pinto", titulo: "O que muda no SCBA com a chegada de Hermano Pinto", resumo: "O Instituto continua sendo o lugar onde poder público e empresas se encontram para tratar de cidades.", data: "2026-11-03", dataTxt: "3 de novembro de 2026", img: B + "/scba-previas/inst/img/flickr-01.webp", cat: "Institucional", min: 4 },
  ];

  // Diretoria. Cargo exato = texto do Leopoldo (02/11). img null = avatar com iniciais (sem foto pública confiável).
  // Pessoas novas ainda sem bio: não inventar; páginas mostram só nome e cargo.
  const pessoas = {
    hermano: { nome: "Hermano Pinto", nomeCompleto: "Hermano do Amaral Pinto Jr.", cargo: "CEO LATAM", cargoCompleto: "CEO LATAM do Instituto Smart City Business America", img: B + "/scba-previas/inst/img/hermano-pinto.webp", linkedin: "https://www.linkedin.com/in/hermanopinto/", bio: "Engenheiro eletricista pela Poli-USP e economista pela FEA-USP, com mestrado em gestão pela Duke University, Hermano construiu carreira na indústria de telecomunicações. Foram cerca de 30 anos no grupo Siemens, incluindo a Nokia Siemens Networks, com passagem por Munique e negócios em cerca de 25 países. Depois vieram a consultoria em infraestrutura e tecnologia e a atuação em entidades como FIESP, ABEPREST, ABINC e IBTD, nesta última na área de cibersegurança e redes resilientes.", cred: ["Cerca de 30 anos no grupo Siemens e na Nokia Siemens Networks", "Diretor Titular de Telecomunicações do DEINFRA/FIESP", "Poli-USP, FEA-USP e Duke University"] },
    leopoldo: { nome: "Leopoldo de Albuquerque", nomeCompleto: "Leopoldo de Albuquerque", cargo: "Fundador e Presidente Global", img: B + "/scba-previas/inst/img/leopoldo-albuquerque-2.webp", linkedin: "https://www.linkedin.com/in/leopoldo-de-albuquerque-1abab41/", bio: "Fundou o Instituto e criou, em 2012, o primeiro evento de cidades inteligentes da América Latina. Mestre em Administração pela UFPE, presidiu a ADVB-PE e a R.E.D.E. Suape." },
    tania: { nome: "Tânia Gomes", nomeCompleto: "Tânia Gomes", cargo: "Vice-Presidente de Comunicação, Marca e Relações com a Mídia", img: B + "/scba-previas/inst/img/pessoas/tania-gomes.webp", linkedin: "https://www.linkedin.com/in/taniagomesluz/?locale=pt", site: "https://www.taniagomes.com.br/", bio: "Estrategista de posicionamento digital e reputação, cofundou a agência Underdogs e atua no digital há quase duas décadas. Foi vice-presidente da Abstartups e é conselheira do Sebrae.", cred: ["Cofundadora da agência Underdogs", "Ex-vice-presidente da Abstartups", "Conselheira do Sebrae"] },
    lorenzo: { nome: "Lorenzo Madrid", cargo: "CEO USA", video: { src: "https://atividades.scbamerica.com/img/materiais/lorenzo-madrid-video-1-previa-v3-vertical.mp4?v=b21be92b", poster: "https://atividades.scbamerica.com/img/materiais/lorenzo-madrid-video-1-previa-v3-vertical.jpg" }, img: B + "/scba-previas/inst/img/pessoas/lorenzo-madrid.webp", linkedin: "https://www.linkedin.com/in/lorenzomadrid/", bio: "Consultor em governo digital e cidades inteligentes, com mais de 30 anos em tecnologia para governos. Foi executivo global da Microsoft por onze anos e CIO da Secretaria da Educação de São Paulo.", cred: ["Ex-Microsoft, 11 anos em projetos de governo", "Ex-CIO da Secretaria da Educação de SP", "Organização da ICEGOV 2023 (ONU)"] },
    paulo: { nome: "Paulo Bernardo", cargo: "CEO Portugal", img: B + "/scba-previas/inst/img/pessoas/paulo-bernardo.webp", linkedin: "https://www.linkedin.com/in/paulobernardo/", bio: "Empresário baseado em Portugal, conecta pessoas, empresas, instituições e territórios em projetos de cidades inteligentes, dados, inteligência artificial e sustentabilidade. Lidera o SCBA em Portugal, preside a SEDES Algarve e atua na expansão da W4M Digital Solutions, onde está há 13 anos.", cred: ["CEO do SCBA em Portugal", "Presidente da SEDES Algarve", "13 anos na W4M Digital Solutions"] },
    pan: { nome: "Paulo Pan", cargo: "CEO África", img: B + "/scba-previas/inst/img/pessoas/paulo-pan.webp", linkedin: "https://www.linkedin.com/in/paulopan/", bio: "Senior Business Advisor para a África no Beyond Africa Group, com atuação em esporte, saúde, educação, turismo e relações internacionais. Tem vasta experiência no continente africano, onde chegou a residir, e no mercado europeu. Atua na aproximação comercial e cultural entre Brasil e África, com agendas em Ruanda desde 2009. Lidera o SCBA na África.", cred: ["CEO do SCBA na África", "Senior Business Advisor for Africa, Beyond Africa Group", "Atuou com LG Chem, DuPont e Poltrona Frau Group"] },
  };
  const vp = (slug, nome, cargo, link, foto) => ({ slug, nome, cargo, img: B + "/scba-previas/inst/img/pessoas/" + slug + ".webp", linkedin: link });
  // Ordem do chat do Leopoldo. Braga tem Instagram (campo instagram), os demais LinkedIn.
  pessoas.vps = [
    Object.assign(vp("alexandre-burgel", "Alexandre Bürgel", "Vice-Presidente de Mobilidade", "https://www.linkedin.com/in/alexandre-b%C3%BCrgel-a10403/?locale=pt"), { video: { src: "https://atividades.scbamerica.com/img/materiais/alexandre-burgel-video-1-previa-v7.mp4", poster: "https://atividades.scbamerica.com/img/materiais/alexandre-burgel-video-1-previa-v7.jpg" }, bio: "Consultor em mobilidade urbana, meios de pagamento e cidades inteligentes, com mais de 30 anos em tecnologia e novos negócios com empresas e governos. Fundou a Innova Consultoria e Inovação, liderou vendas e marketing para a América Latina na Original Software e foi conselheiro na Prefeitura de São Paulo.", cred: ["Fundador da Innova Consultoria e Inovação", "Ex-head de vendas e marketing LATAM da Original Software", "Conselheiro na Prefeitura de São Paulo (2024-2026)"] }),
    Object.assign(vp("carlos-braga", "Comandante Carlos Braga", "Vice-Presidente de Segurança Pública", null, true), { bio: "Advogado dedicado à defesa de Guardas Civis Municipais e de agentes de Segurança Pública, com atuação pública na pauta da segurança municipal.", cred: ["Advogado, OAB/SP 513.860", "Defesa de GCMs e agentes de segurança"], instagram: "https://www.instagram.com/comandantebragaoficial/" }),
    Object.assign(vp("dustin-pozzetti", "Dustin Pozzetti", "Vice-Presidente de Inteligência Artificial", "https://www.linkedin.com/in/dapozzetti/"), { bio: "Executivo de negócios e tecnologia com mais de 20 anos no Brasil e na América Latina. Foi sócio da KPMG Brasil, onde liderou Consultoria e Transformação em tecnologia, mídia e telecom por dez anos, depois de uma década na PwC. Hoje é fundador e CEO da CNTRAL, empresa de tecnologia em inteligência artificial.", cred: ["Fundador e CEO da CNTRAL Technology", "Ex-sócio da KPMG Brasil (TMT e Transformação)", "Dez anos na PwC"] }),
    Object.assign(vp("eduardo-manzano", "Eduardo Manzano", "Vice-Presidente de Planejamento Urbano", "https://www.linkedin.com/in/edumanzano/"), { bio: "Arquiteto e urbanista com mais de 38 anos de carreira e mais de 750 projetos no Brasil e na América Latina. Fundador e CEO do EMDAStudio, foi eleito três vezes Melhor Arquiteto de Hotelaria do Brasil e é professor na Universidade Presbiteriana Mackenzie. Atua no SCBA desde 2016.", cred: ["Fundador e CEO do EMDAStudio", "Melhor Arquiteto de Hotelaria do Brasil (2022, 2023 e 2024)", "Professor no Mackenzie e curador do Intelligentes Lab"] }),
    Object.assign(vp("katia-galvane", "Kátia Galvane", "Vice-Presidente de Saúde", "https://www.linkedin.com/in/katiagalvane/"), { bio: "Executiva de saúde digital e cidades inteligentes. Liderou as áreas de e-Health e e-Government na Telefônica Vivo e foi diretora comercial da Tacira.", cred: ["E-Health e e-Government na Telefônica Vivo", "Ex-CCO da Tacira (smart cities)", "Indicada ao HealthXL Award (2014)"] }),
    Object.assign(vp("marcos-perez", "Marcos Perez", "Vice-Presidente Jurídico", "https://www.linkedin.com/in/marcos-perez-3aa02615/"), { bio: "Advogado dedicado ao Direito Administrativo, é sócio do escritório Manesco, Ramires, Perez, Azevedo Marques Sociedade de Advogados, onde atua desde 1991, e professor associado de Direito Administrativo na Universidade de São Paulo.", cred: ["Sócio do Manesco, Ramires, Perez, Azevedo Marques Advogados", "Professor associado de Direito Administrativo na USP"] }),
    Object.assign(vp("patricia-aiello", "Patrícia Aiello", "Vice-Presidente de Estratégias de Capital e Inovação", "https://www.linkedin.com/in/patriciaiello/"), { video: { src: "https://atividades.scbamerica.com/img/materiais/patricia-aiello-video-1-previa-v3.mp4?v=baa39000", poster: "https://atividades.scbamerica.com/img/materiais/patricia-aiello-video-1-previa-v3.jpg" }, bio: "Executiva e empresária com mais de 25 anos no mercado financeiro, em inovação e tecnologia blockchain. Atuou 21 anos no Itaú Personnalité e foi diretora de Marketing e Expansão da Warren. Hoje é fundadora e CEO do Grupo Altros e da Elas Tokenizam e presidente do Instituto Brasil Inovação (IBI).", cred: ["Fundadora e CEO do Grupo Altros e da Elas Tokenizam", "Presidente do Instituto Brasil Inovação (IBI)", "21 anos no Itaú Personnalité"] }),
    Object.assign(vp("beatriz-lanza", "Beatriz Lanza", "Vice-Presidente de Governo Digital", "https://www.linkedin.com/in/beatrizlanza/"), { video: { src: "https://atividades.scbamerica.com/img/materiais/beatriz-lanza-video-1-previa-v3-instagram.mp4?v=9d30198d", poster: "https://atividades.scbamerica.com/img/materiais/beatriz-lanza-video-1-previa-v3-instagram.jpg" }, bio: "Doutora em Administração pela Universidade Federal do Paraná e pelo Center for Technology in Government (SUNY Albany), com pós-doutorado em planejamento urbano na PUCPR. Trabalhou por vinte anos no Governo do Estado do Paraná e hoje é consultora de governo digital do Banco Interamericano de Desenvolvimento e especialista associada da UNU-EGOV. Coordena a pós-graduação em Governo Digital e Cidade Inteligente do Verbo Jurídico.", cred: ["Vinte anos no Governo do Estado do Paraná","Consultora de governo digital do BID","Especialista associada da UNU-EGOV"] }),
    Object.assign(vp("paulo-spaccaquerche", "Paulo Spaccaquerche", "Vice-Presidente de Sensorização", "https://www.linkedin.com/in/paulospacca/"), { bio: "Executivo com mais de 35 anos em tecnologia, finanças e telecomunicações. Presidiu a Abinc, a Associação Brasileira de Internet das Coisas, de 2020 a 2025 e hoje é superintendente da entidade.", cred: ["Ex-presidente da Abinc (2020-2025)", "Superintendente da Abinc", "Passagens por IBM, SAP e Sybase"] }),
    Object.assign(vp("tania-gomes", "Tânia Gomes", pessoas.tania.cargo, pessoas.tania.linkedin, true), { img: pessoas.tania.img, bio: pessoas.tania.bio, cred: pessoas.tania.cred }),
  ];
  // Gestão executiva: Hermano, Lorenzo, Paulo Bernardo, Paulo Pan (mesmos objetos acima)
  pessoas.gestao = [pessoas.hermano, pessoas.lorenzo, pessoas.paulo, pessoas.pan];

  // Três perguntas de quem participa (Home do Congress): use com [data-quadro="encontro"]
  const encontro = [
    ["Quem você encontra", "Prefeitos, secretários, CEOs, presidentes, diretores, gestores públicos, especialistas e lideranças institucionais, nacionais e internacionais."],
    ["Como você se conecta", "Por meio de conferências, debates, reuniões estratégicas e apresentação de soluções, projetos e experiências a públicos qualificados."],
    ["Onde você se insere", "No seu ecossistema de atuação, conectado a outros setores, lideranças e agendas que ampliam as possibilidades de cooperação e negócios."],
  ];

  // Evento
  const evento = {
    nome: "Smart City Business Congress 2027", sigla: "SCB-⁠Con27", lema: "Fazer acontecer",
    datas: "22 e 23 de junho de 2027", inicio: "2027-06-22T09:00:00-03:00",
    local: "Expo Center Norte", cidade: "São Paulo", url: "congress.scbamerica.com",
  };

  // Projeção 2027 (PDF Apresentação p.8): sempre rotular como projeção
  const projecao = [
    { v: 7000, pre: "+", l: "participantes qualificados" }, { v: 100, pre: "+", l: "expositores" },
    { v: 600, pre: "~", l: "palestrantes e debatedores" }, { v: 250, pre: "+", l: "prefeitos nacionais" },
    { v: 100, pre: "+", l: "prefeitos internacionais" }, { v: 400, pre: "+", l: "secretários municipais" },
    { v: 100, pre: "~", l: "presidentes e CEOs" }, { v: 10384, pre: "", l: "m² de área total", suf: "" },
  ];
  // Acumulado 2012-2026 (PDF Apresentação p.11)
  const acumulado = [
    { v: 60000, pre: "+", l: "participantes (13 edições)" }, // CONFIRMAR: 13 edições x 12 até 2026
     { v: 1200, pre: "+", l: "municípios representados" },
    { v: 3000, pre: "+", l: "palestrantes, nacionais e internacionais" }, { v: 50, pre: "+", l: "países" },
    { v: 500, pre: "+", l: "instituições públicas, privadas e do terceiro setor" },
  ];
  // Público por edição (PDF p.11). 2014 e 2021 não aparecem no PDF: não inventar.
  const edicoes = [
    { a: 2012, c: "Recife", p: 250, local: "Mar Hotel Recife-PE" }, { a: 2013, c: "Recife", p: 300, local: "Mar Hotel Recife-PE" }, { a: 2015, c: "Curitiba", p: 5100, local: "Centro Unimed Curitiba-PR" },
    { a: 2016, c: "Curitiba", p: 5500, local: "Centro Unimed Curitiba-PR" }, { a: 2017, c: "Curitiba", p: 6000, local: "Centro Unimed Curitiba-PR" }, { a: 2018, c: "São Paulo", p: 6500, local: "Expo Center Norte São Paulo-SP" },
    { a: 2019, c: "São Paulo", p: 5300, local: "Transamérica São Paulo-SP" }, { a: 2020, c: "Virtual", p: 11000, local: "Virtual" }, { a: 2022, c: "São Paulo", p: 2750, local: "Pro Magno Centro de Eventos São Paulo-SP" },
    { a: 2023, c: "São Paulo", p: 3200, local: "Pro Magno Centro de Eventos São Paulo-SP" }, { a: 2024, c: "São Paulo", p: 3500, local: "Pro Magno Centro de Eventos São Paulo-SP" }, { a: 2025, c: "São Paulo", p: 4800, local: "Expo Center Norte São Paulo-SP" },
    { a: 2026, c: "São Paulo", p: 5800, local: "Expo Center Norte São Paulo-SP" },
  ]; // 2027: Expo Center Norte São Paulo-SP (ver SCBA.evento)
  const marcosInstituto = [
    [2012, "Primeiro Smart City Business Congress"], [2013, "Fundação do Instituto Smart City Business America"], [2016, "Primeiro Congresso Internacional"], [2017, "Primeira Missão Internacional"],
    [2022, "Parcerias internacionais"], [2025, "Parceria com a FLACMA"], [2026, "SCBA Nexus Media & Intelligence: plataforma permanente de conteúdo e conhecimento"], [2027, "Próxima etapa: Expansão da atuação e integração de novas iniciativas"],
  ];

  const espacos = [
    { id: "auditorio", n: "Grande Auditório", f: "Conferências Magnas", d: "Visão estratégica e tendências, com as grandes lideranças." },
    { id: "arenas", n: "Arenas de Conteúdo", f: "Painéis e Debates", d: "Discussões com especialistas e líderes, em agendas setoriais e institucionais." },
    { id: "mesas", n: "Mesas de Reuniões Estratégicas e Diretrizes", f: "Executivos e encaminhamentos", d: "Diálogo e construção de propostas entre instituições e lideranças." },
    { id: "plenario", n: "Plenário de Líderes", f: "Assembleia de Líderes", d: "Articulação de lideranças e ecossistemas, com encontros institucionais." },
    { id: "lounge", n: "SCB Lounge", f: "Relacionamento e networking", d: "Hospitalidade e convivência qualificada entre participantes, convidados e parceiros." },
    { id: "studio", n: "SCB Studio", f: "Entrevistas e videocast", d: "Produção audiovisual e entrevistas durante o evento." },
    { id: "boardroom", n: "SCB BoardRoom", f: "Reuniões reservadas", d: "Encontros reservados entre lideranças e reuniões de negócios." },
    { id: "expo", n: "Área de Exposição", f: "Soluções, projetos e experiências", d: "Tecnologias, produtos e serviços em operação, para as cidades." },
  ];
  const formatos = [
    ["Conferências Magnas", "Visão estratégica e tendências"], ["Painéis e Debates", "Discussões com especialistas e líderes"],
    ["Reuniões Estratégicas", "Agendas setoriais e institucionais"], ["Mesas de Diretrizes", "Propostas para o presente e o futuro das cidades"],
    ["Assembleia de Líderes", "Articulação de lideranças e ecossistemas"], ["Apresentação de Casos", "Experiências reais e resultados"],
    ["Demonstração de Soluções", "Tecnologias, produtos e aplicações em ambientes reais"], ["Fóruns e Congressos Especializados", "Agendas temáticas com profundidade e curadoria"],
  ];
  const ecossistemas = [
    { id: "infra", n: "Infraestrutura e Serviços Urbanos", d: "Mobilidade, saneamento, iluminação pública, serviços urbanos e tecnologias aplicadas à operação das cidades.", t: ["Mobilidade", "Iluminação e Tecnologias Urbanas", "Infraestrutura Urbana Inteligente", "Saneamento", "Serviços urbanos"] },
    { id: "pessoas", n: "Pessoas, Território e Qualidade de Vida", d: "Educação, saúde, sustentabilidade, desenvolvimento territorial e condições de vida nas cidades.", t: ["Saúde", "Educação", "Sustentabilidade", "Desenvolvimento territorial", "Cidades inclusivas"] },
    { id: "tech", n: "Tecnologia, Dados e Inovação", d: "Inteligência artificial, sensorização, conectividade, pesquisa e conhecimento aplicado.", t: ["Inteligência Artificial", "Sensorização e IoT", "Inovação", "Pesquisa e academia", "Startups"] },
    { id: "gov", n: "Governança, Liderança e Segurança", d: "Gestão pública, segurança, articulação institucional e cooperação entre organizações e governos.", t: ["Gestão Pública", "Segurança urbana", "Liderança e articulação", "Cooperação institucional", "Governança e políticas públicas"] },
  ];
  const perfis = [
    { id: "governos", n: "Governos e Territórios", q: "Prefeitos, secretários, gestores públicos, governos subnacionais, consórcios e instituições municipais.", g: "Acesso a soluções, experiências de outras cidades, parceiros estratégicos e oportunidades de cooperação e financiamento." },
    { id: "empresas", n: "Empresas e Operadores", q: "Empresas de infraestrutura, tecnologia e serviços, concessionárias, operadoras e integradoras de soluções urbanas.", g: "Visibilidade, relacionamento com tomadores de decisão e oportunidades de apresentar soluções, desenvolver parcerias e gerar negócios." },
    { id: "rede", n: "Organizações Internacionais", q: "Organismos multilaterais, redes de cidades, governos estrangeiros, instituições e organizações internacionais.", g: "Intercâmbio de experiências, articulação entre países, cooperação institucional e oportunidades de desenvolvimento de projetos conjuntos." },
    { id: "conhecimento", n: "Conhecimento e Inovação", q: "Universidades, centros de pesquisa, especialistas, instituições acadêmicas, startups e ambientes de inovação.", g: "Conexão entre pesquisa e aplicação prática, visibilidade para conhecimentos e soluções e oportunidades de cooperação com governos e empresas." },
    { id: "capital", n: "Investidores e Instituições Financeiras", q: "Instituições financeiras, bancos de desenvolvimento, fundos de investimento e organizações de estruturação de projetos.", g: "Acesso a projetos, demandas territoriais, oportunidades de investimento e relacionamento com governos, empresas e organizações executoras." },
    { id: "instituicoes", n: "Associações e Entidades Setoriais", q: "Associações, federações, entidades setoriais, organizações da sociedade civil e instituições representativas.", g: "Participação na construção de agendas, articulação institucional e aproximação com governos, empresas e outros ecossistemas." },
  ];
  const valor = [
    ["Conexões estratégicas", "Aproximação entre lideranças, instituições e empresas para identificar oportunidades de cooperação e negócios."],
    ["Acesso qualificado", "Contato direto com gestores públicos, tomadores de decisão, especialistas e lideranças de diferentes setores."],
    ["Posicionamento", "Visibilidade institucional e fortalecimento da presença da sua organização nos ecossistemas de transformação urbana."],
    ["Conteúdo e inteligência", "Acesso a conhecimentos, experiências e perspectivas que apoiam decisões e novas iniciativas."],
    ["Demonstração de soluções", "Oportunidade de apresentar tecnologias, projetos e soluções a públicos estratégicos e potenciais parceiros."],
    ["Continuidade", "Relacionamentos e oportunidades que podem evoluir ao longo do ano com a articulação do SCBA."],
  ];
  const compromissos = [
    { n: "Responsabilidade ambiental", d: "Gestão consciente dos recursos e redução dos impactos ambientais do evento.", p: ["Gestão de resíduos e reciclagem", "Uso racional de materiais e energia", "Mensuração de emissões e avaliação de medidas de compensação", "Incentivo a fornecedores e práticas sustentáveis", "Comunicação e conscientização ambiental"] },
    { n: "Representatividade", d: "Diversidade de territórios, setores, instituições e perspectivas.", p: ["Representação regional e setorial", "Participação de diferentes perfis e realidades urbanas", "Integração entre governos, empresas, academia e sociedade civil", "Valorização de experiências nacionais e internacionais", "Promoção do diálogo entre diferentes perspectivas"] },
    { n: "Acessibilidade", d: "Condições para ampliar a participação de diferentes públicos no evento.", p: ["Infraestrutura física acessível", "Sinalização e comunicação inclusivas", "Recursos de mobilidade e circulação", "Orientação e atendimento às necessidades de acessibilidade", "Recursos de acessibilidade nos conteúdos e atividades, conforme a estrutura disponibilizada"] },
    { n: "Curadoria independente", d: "Programação orientada pela relevância dos temas, pluralidade de perspectivas e interesse público.", p: ["Curadoria técnica e multissetorial", "Diversidade de instituições e perspectivas", "Distinção entre conteúdo editorial e conteúdo de marca", "Transparência nos critérios de composição da programação", "Valorização de experiências, conhecimentos e soluções aplicadas"] },
    { n: "Transparência institucional", d: "Clareza nas relações, responsabilidades e condições de participação no congresso.", p: ["Identificação das instituições organizadoras e parceiras", "Transparência nas modalidades e condições de participação", "Distinção entre patrocínio, conteúdo editorial e atividades comerciais", "Comunicação clara sobre a programação e suas atualizações", "Respeito aos compromissos assumidos com participantes e parceiros"] },
  ];
  // 7 fóruns e congressos em 3 eixos (só parcerias confirmadas). id = slug da página https://congress.scbamerica.com/atividades/<id>.
  // Campos: id, n (nome), u (página), eixo (1 a 3), g (grupo legado), d (texto), rotulo + ent (curadoria), cta (rótulo do link)
  const eixos = ["Infraestrutura e Serviços Urbanos", "Tecnologia, Dados e Inovação", "Governança, Liderança e Segurança"];
  const AT = "https://congress.scbamerica.com/atividades/";
  const atividades = [
    { id: "forum-iluminacao", n: "Fórum Latino-americano de Iluminação e Tecnologias Urbanas", u: AT + "forum-iluminacao", eixo: 1, g: "Infraestrutura", d: "Articulação entre iluminação, infraestrutura, sensorização e tecnologias aplicadas às cidades, promovendo a integração entre diferentes setores e soluções urbanas.", rotulo: "Curadoria e Articulação", ent: "ABCIP - Associação Brasileira de Iluminação Pública e Cidade inteligente", cta: "Conheça o fórum" },
    { id: "forum-mobilidade", n: "Fórum Latino-americano de Mobilidade", u: AT + "forum-mobilidade", eixo: 1, g: "Infraestrutura", d: "Integração de políticas, tecnologias e soluções para a mobilidade urbana, reunindo governos, operadores, empresas e especialistas das cidades latino-americanas.", rotulo: "Curadoria e articulação", ent: "Innova e RED SIMUS", cta: "Conheça o fórum" },
    { id: "forum-infraestrutura", n: "Fórum de Infraestrutura Urbana Inteligente", u: AT + "forum-infraestrutura", eixo: 1, g: "Infraestrutura", d: "Integração de infraestrutura, tecnologias e soluções para modernizar os serviços urbanos e ampliar a eficiência, a conectividade e a capacidade de gestão das cidades.", rotulo: "Curadoria e articulação", ent: "SCBA", cta: "Conheça o fórum" },
    { id: "forum-sensorizacao", n: "Fórum Latino-americano de Sensorização", u: AT + "forum-sensorizacao", eixo: 2, g: "Tecnologia", d: "Tecnologias de sensorização, IoT e sistemas conectados aplicados à infraestrutura, mobilidade, segurança e gestão dos serviços urbanos.", rotulo: "Curadoria e articulação", ent: "eCom-LAC", cta: "Conheça o fórum" },
    { id: "forum-ic2", n: "IC² - International Conference on Theory and Practice of Intelligent Cities", u: AT + "forum-ic2", eixo: 2, g: "Tecnologia", d: "Encontro científico dedicado à integração entre pesquisa acadêmica, conhecimento aplicado e soluções para os desafios das cidades inteligentes.", rotulo: "Coordenação científica", ent: "USP", cta: "Conheça o fórum" },
    { id: "forum-flacma", n: "Foro Latinoamericano de Alcaldes y Gobiernos Locales", u: AT + "forum-flacma", eixo: 3, g: "Governança", d: "Encontro de prefeitos e lideranças municipais latino-americanas para fortalecer a cooperação entre governos locais, compartilhar experiências e articular agendas estratégicas para as cidades das Américas.", rotulo: "Parceira institucional", ent: "FLACMA", cta: "Conheça o fórum" },
    { id: "xv-congresso", n: "XV Congresso Brasileiro de Guardas Municipais", u: AT + "xv-congresso", eixo: 3, g: "Governança", d: "Debates, experiências e soluções para o fortalecimento das Guardas Municipais, a segurança urbana e a integração das instituições responsáveis pela proteção das cidades.", rotulo: "Curadoria e articulação", ent: "Guardas Municipais Brasil", cta: "Conheça o congresso" },
  ];
  const nexus = {
    ciclo: [["Capturar e produzir", "Temas e pessoas selecionados, captados com qualidade editorial e audiovisual."], ["Transformar", "Edição, contexto e síntese que desdobram cada conteúdo em novos formatos."], ["Organizar", "Transcrição e indexação por tema, pessoa, organização e território."], ["Distribuir", "Conteúdo levado aos canais, públicos e formatos certos."], ["Gerar inteligência", "Análises, sínteses e estudos a partir do que foi dito e debatido."]],
    instrumentos: [["Congresso", "O grande encontro anual, o SCB-⁠Con27."], ["Fóruns temáticos", "Agendas especializadas por ecossistema."], ["Publicações", "Conhecimento organizado e circulando o ano todo."], ["Grupos de trabalho", "Cooperação entre ecossistemas em torno de objetivos comuns."], ["Reuniões estratégicas", "Diálogo qualificado entre instituições e lideranças."], ["Comitês e conselhos", "Governança e curadoria independentes."], ["Prêmios e reconhecimentos", "Valorização de iniciativas de impacto."], ["Missões e intercâmbios", "Experiências internacionais e cooperação entre cidades."], ["Programas permanentes", "Relacionamento contínuo, antes, durante e depois de cada edição."]],
    ecossistemas: [["Governos", "Prefeituras, estados e instituições públicas."], ["Empresas", "Operadores, concessionárias e provedores de solução."], ["Universidades", "Pesquisa e conhecimento aplicado."], ["Sociedade", "Organizações da sociedade civil e cidadãos."], ["Investidores", "Capital e estruturação de projetos."], ["Organismos internacionais", "Multilaterais e redes de cidades."], ["Especialistas", "Conhecimento técnico e curadoria."], ["Entidades representativas", "Associações, federações e conselhos."]],
    camadas: [["Capacidade de cooperar", "Relações de confiança que transformam interesses em ação conjunta."], ["Conhecimento", "Conhecimento compartilhado que amplia compreensão e inspira soluções."], ["Tecnologia", "Tecnologia que conecta, integra e aumenta a eficiência das soluções."], ["Investimentos", "Investimentos que viabilizam projetos, infraestrutura e desenvolvimento sustentável."], ["Infraestrutura", "Infraestrutura que cria condições essenciais para o desenvolvimento e a qualidade de vida."]],
  };
  const rodape = {
    Instituto: [["Quem somos", "/scba-previas/inst/quem-somos"], ["Diretoria Executiva", "/scba-previas/inst/diretoria"], ["Nexus", "https://nexus.scbamerica.com/"], ["Blog SCBA", "https://blog.scbamerica.com/"]],
    "SCB-⁠Con27": [["O Evento", "https://congress.scbamerica.com/o-evento"], ["Atividades", "https://congress.scbamerica.com/atividades"], ["Expo e Experiências", "https://congress.scbamerica.com/expo"], ["Informações", "https://congress.scbamerica.com/informacoes"]],
    Contato: [["Fale conosco", "#cadastro", "contato"], ["Imprensa", "https://congress.scbamerica.com/informacoes#imprensa"], ["Manual da marca", "#cadastro", "contato"]],
  };
  const foto = (n) => B + "/scba-previas/inst/img/foto-" + String(n).padStart(2, "0") + ".webp";
  const redes = [
    { g: "Instituto", p: "Instagram", h: "@smartcitybusinessamerica", u: "https://www.instagram.com/smartcitybusinessamerica/", c: "linear-gradient(45deg,#FEDA75,#FA7E1E 25%,#D62976 50%,#962FBF 75%,#4F5BD5)", d: "M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077" },
    { g: "Instituto", p: "Facebook", h: "Instituto Smart City Business America", u: "https://www.facebook.com/institutosmartcitybusinessamerica", c: "#1877F2", d: "M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z" },
    { g: "Instituto", p: "LinkedIn", h: "Smart City Business America", u: "https://www.linkedin.com/company/smartcitybusiness/", c: "#0A66C2", d: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" },
    { g: "Instituto", p: "YouTube", h: "Smart City Business America", u: "https://www.youtube.com/channel/UCMCvp2V0-P1ts3kh8Hk7DyQ", c: "#FF0000", d: "M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" },
    { g: "Congresso", p: "Instagram", h: "@smartcitybusinessamerica", u: "https://www.instagram.com/smartcitybusinessamerica/", c: "linear-gradient(45deg,#FEDA75,#FA7E1E 25%,#D62976 50%,#962FBF 75%,#4F5BD5)", d: "M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077" },
    { g: "Congresso", p: "Facebook", h: "Smart City Business Brazil", u: "https://www.facebook.com/smartcity.business/", c: "#1877F2", d: "M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z" },
  ];
  // Listas preenchidas só com nome confirmado; vazias, as seções somem da página /diretoria. Item: { nome, cargo, organizacao, foto? }
  return { conselho: [], palestrantesConfirmados: [], B, sites, menus, cta, posts, pessoas, encontro, evento, projecao, acumulado, edicoes, marcosInstituto, espacos, formatos, ecossistemas, perfis, valor, compromissos, eixos, atividades, nexus, rodape, foto, redes };
})();
