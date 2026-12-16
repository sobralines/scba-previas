/* Rede acesa: postes (nós) numa malha de cidade; ao escolher um grupo, os nós acendem em sódio e se ligam ao nó alvo.
   Uso: <canvas class="rede" data-rede data-grupos="4" data-alvo="EXPO CENTER NORTE · 22–23 JUN 2027"></canvas>
   Acender um grupo: canvas.dispatchEvent(new CustomEvent("rede:grupo",{detail:2})) (detail -1 apaga). */
(function () {
  const reduz = matchMedia("(prefers-reduced-motion: reduce)").matches;
  function iniciar(cv) {
    const ctx = cv.getContext("2d");
    const G = +cv.dataset.grupos || 4, rotulo = cv.dataset.alvo || "";
    let W = 0, H = 0, nos = [], conv = [], alvo, ativo = -1, t0 = performance.now(), visivel = true, raf;
    function monta() {
      const r = cv.getBoundingClientRect(), dpr = Math.min(devicePixelRatio || 1, 2);
      W = r.width; H = r.height; cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const mobile = W < 700, passo = mobile ? 46 : 60;
      alvo = { x: W * (mobile ? .72 : .76), y: H * (mobile ? .14 : .42) };
      const wr = cv.parentElement.querySelector(".wrap");
      if (mobile && wr && wr.offsetTop > 90) alvo.y = Math.min(alvo.y, wr.offsetTop - 34);
      nos = []; let s = 7;
      const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
      for (let y = passo / 2; y < H; y += passo) for (let x = passo / 2; x < W; x += passo) {
        if (rnd() < .28) continue; // quarteirões sem poste: a ausência também é desenhada
        const nx = x + (rnd() - .5) * passo * .6, ny = y + (rnd() - .5) * passo * .6;
        const ang = (Math.atan2(ny - alvo.y, nx - alvo.x) + Math.PI) / (2 * Math.PI);
        nos.push({ x: nx, y: ny, g: Math.min(G - 1, Math.floor(ang * G)), f: rnd() * 6.28, acesa: rnd() < .55 });
      }
    }
    function convergencia() { conv = nos.filter((n, k) => n.acesa && k % 5 === 0).sort((a, b) => Math.hypot(a.x - alvo.x, a.y - alvo.y) - Math.hypot(b.x - alvo.x, b.y - alvo.y)).slice(0, 12); }
    function desenha(now) {
      const t = (now - t0) / 1000;
      ctx.clearRect(0, 0, W, H);
      // vias
      ctx.lineWidth = 1;
      for (let i = 0; i < nos.length; i++) for (let j = i + 1; j < nos.length; j++) {
        const a = nos[i], b = nos[j], dx = a.x - b.x, dy = a.y - b.y, d = dx * dx + dy * dy;
        if (d > 5200) continue;
        const on = ativo >= 0 && a.g === ativo && b.g === ativo;
        ctx.strokeStyle = on ? "rgba(243,146,0,.55)" : "rgba(174,181,224,.10)";
        ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
      }
      // convergência permanente no nó alvo (a rede acesa chega ao Expo Center Norte)
      if (ativo < 0 && conv.length) {
        ctx.strokeStyle = "rgba(255,181,71,.38)"; ctx.lineWidth = 1.2;
        conv.forEach((n) => { ctx.beginPath(); ctx.moveTo(n.x, n.y); ctx.quadraticCurveTo((n.x + alvo.x) / 2, (n.y + alvo.y) / 2 - 24, alvo.x, alvo.y); ctx.stroke(); });
      }
      // ligações ao alvo
      if (ativo >= 0) {
        ctx.strokeStyle = "rgba(255,181,71,.7)"; ctx.lineWidth = 1.6;
        nos.forEach((n, k) => { if (n.g === ativo && k % 3 === 0) { ctx.beginPath(); ctx.moveTo(n.x, n.y); ctx.quadraticCurveTo((n.x + alvo.x) / 2, (n.y + alvo.y) / 2 - 30, alvo.x, alvo.y); ctx.stroke(); } });
      }
      // postes
      nos.forEach((n) => {
        const on = ativo >= 0 ? n.g === ativo : n.acesa;
        const pulso = reduz ? 1 : .75 + .25 * Math.sin(t * 1.4 + n.f);
        if (on) {
          ctx.fillStyle = "rgba(243,146,0,.18)"; ctx.beginPath(); ctx.arc(n.x, n.y, 9 * pulso, 0, 6.283); ctx.fill();
          ctx.fillStyle = "#F39200";
        } else ctx.fillStyle = n.acesa && ativo < 0 ? "#F39200" : "rgba(174,181,224,.28)";
        ctx.beginPath(); ctx.arc(n.x, n.y, on ? 2.6 : 1.8, 0, 6.283); ctx.fill();
      });
      // nó alvo
      const p = reduz ? 1 : .85 + .15 * Math.sin(t * 2);
      const gr = ctx.createRadialGradient(alvo.x, alvo.y, 0, alvo.x, alvo.y, 46 * p);
      gr.addColorStop(0, "rgba(255,181,71,.9)"); gr.addColorStop(1, "rgba(243,146,0,0)");
      ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(alvo.x, alvo.y, 46 * p, 0, 6.283); ctx.fill();
      ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(alvo.x, alvo.y, 9, 0, 6.283); ctx.fill();
      ctx.strokeStyle = "#F39200"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(alvo.x, alvo.y, 15 * (reduz ? 1 : .9 + .1 * Math.sin(t * 2)), 0, 6.283); ctx.stroke();
      if (rotulo) {
        ctx.font = "600 14px 'Figtree',sans-serif";
        const tw = ctx.measureText(rotulo).width, mob = W < 700;
        let tx = mob ? alvo.x - tw / 2 : alvo.x + 22; tx = Math.max(10, Math.min(tx, W - 10 - tw));
        const ty = alvo.y + (mob ? 36 : 5);
        ctx.fillStyle = "rgba(11,16,48,.62)"; ctx.fillRect(tx - 8, ty - 15, tw + 16, 22);
        ctx.fillStyle = "#E9ECFA"; ctx.textAlign = "left"; ctx.fillText(rotulo, tx, ty);
      }
    }
    function loop(now) { if (visivel) desenha(now); raf = reduz ? 0 : requestAnimationFrame(loop); }
    cv.addEventListener("rede:grupo", (e) => { ativo = e.detail; if (reduz) desenha(performance.now()); });
    new IntersectionObserver((e) => { visivel = e[0].isIntersecting; }).observe(cv);
    new ResizeObserver(() => { monta(); convergencia(); desenha(performance.now()); }).observe(cv);
    monta(); convergencia(); desenha(performance.now()); if (!reduz) raf = requestAnimationFrame(loop);
  }
  document.querySelectorAll("canvas[data-rede]").forEach(iniciar);
})();
