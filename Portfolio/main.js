(() => {
  const board = document.getElementById("board");
  const lock = document.getElementById("lock");
  const lockFx = document.getElementById("lock-fx");
  const lockMark = document.getElementById("lock-mark");
  const bgFx = document.getElementById("bg-fx");
  const tiles = [...board.querySelectorAll(".tile")];
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const SPRING = "cubic-bezier(.2, .9, .22, 1)";
  const easeOutExpo = (t) => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t));
  const easeInQuad = (t) => t * t;
  const clamp01 = (t) => Math.max(0, Math.min(1, t));

  function fitCanvas(c) {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    c.width = Math.round(innerWidth * dpr);
    c.height = Math.round(innerHeight * dpr);
    const ctx = c.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return ctx;
  }

  /* ---------------- Logo → particle targets ----------------
     The logo is already built from square "pixels", so the intro samples it
     on a grid and flies a square particle into every filled cell. */
  const logoImg = new Image();
  logoImg.src = "assets/logo-white.png";
  const logoReady = logoImg.decode().catch(() => {});

  function sampleLogo(rect) {
    const step = Math.max(3, Math.round(rect.width / 58));
    const w = Math.round(rect.width), h = Math.round(rect.height);
    const off = document.createElement("canvas");
    off.width = w; off.height = h;
    const o = off.getContext("2d");
    o.drawImage(logoImg, 0, 0, w, h);
    const data = o.getImageData(0, 0, w, h).data;
    const pts = [];
    for (let y = 0; y < h; y += step) {
      for (let x = 0; x < w; x += step) {
        const a = data[((y + (step >> 1)) * w + x + (step >> 1)) * 4 + 3];
        if (a > 110) pts.push({ x: rect.left + x, y: rect.top + y });
      }
    }
    return { pts, step };
  }

  /* ---------------- Intro + unlock ---------------- */
  const T_TEXT = 950;     // wordmark fades in
  const T_BREAK = 2000;   // logo breaks apart, tiles fly in
  const T_END = 3100;
  let introRAF = 0;

  async function unlock() {
    cancelAnimationFrame(introRAF);
    [lock, board, ...tiles].forEach((el) => el.getAnimations().forEach((a) => a.cancel()));
    lock.classList.remove("is-gone", "show-text");
    lock.style.pointerEvents = "";
    document.body.classList.add("is-locked");

    if (reduceMotion) {
      lock.classList.add("is-gone");
      document.body.classList.remove("is-locked");
      return;
    }

    await logoReady;
    const ctx = fitCanvas(lockFx);
    const mark = lockMark.getBoundingClientRect();
    // Sampling fails when the page is opened straight from disk (file://), so fall back to the plain image.
    let pts = [], step = 4;
    try { if (logoImg.naturalWidth) ({ pts, step } = sampleLogo(mark)); } catch (e) {}
    const cx = mark.left + mark.width / 2, cy = mark.top + mark.height / 2;
    const size = step * 0.9;
    const parts = pts.map((p) => {
      const ang = Math.random() * Math.PI * 2;
      const r = Math.max(innerWidth, innerHeight) * (0.35 + Math.random() * 0.45);
      const outAng = Math.atan2(p.y - cy, p.x - cx) + (Math.random() - 0.5) * 0.9;
      const speed = 220 + Math.random() * 520;
      return {
        tx: p.x, ty: p.y,
        sx: cx + Math.cos(ang) * r, sy: cy + Math.sin(ang) * r,
        delay: ((p.x - mark.left) / mark.width) * 260 + Math.random() * 280,
        dur: 900 + Math.random() * 300,
        vx: Math.cos(outAng) * speed, vy: Math.sin(outAng) * speed - 60,
        bdelay: Math.random() * 160,
        shade: 0.75 + Math.random() * 0.25
      };
    });

    // Prepare tiles in their "exploded" state (iPhone home-screen unlock).
    const b = board.getBoundingClientRect();
    const bx = b.left + b.width / 2, by = b.top + b.height / 2;
    const maxDist = Math.hypot(b.width / 2, b.height / 2);
    const plans = tiles.map((t) => {
      const r = t.getBoundingClientRect();
      const dx = r.left + r.width / 2 - bx, dy = r.top + r.height / 2 - by;
      return { t, dist: Math.hypot(dx, dy) / maxDist, from: `translate(${dx * 0.5}px, ${dy * 0.5}px) scale(1.45)` };
    });
    plans.forEach(({ t, from, dist }) => {
      const a = t.animate(
        [
          { transform: from, opacity: 0, filter: "blur(10px)" },
          { opacity: 1, offset: 0.45 },
          { transform: "none", opacity: 1, filter: "blur(0px)" }
        ],
        { duration: 1050, delay: T_BREAK + 60 + dist * 160, easing: SPRING, fill: "backwards" }
      );
      a.finished.then(() => a.cancel(), () => {});
    });

    const t0 = performance.now();
    let textShown = false, bgFaded = false;
    const frame = (now) => {
      const t = now - t0;
      ctx.clearRect(0, 0, innerWidth, innerHeight);

      if (!textShown && t >= T_TEXT) { textShown = true; lock.classList.add("show-text"); }
      if (!bgFaded && t >= T_BREAK) {
        bgFaded = true;
        lock.classList.remove("show-text");
        lock.style.pointerEvents = "none";
        lock.animate(
          [{ backgroundColor: "rgb(11,11,12)" }, { backgroundColor: "rgba(11,11,12,0)" }],
          { duration: 650, easing: "cubic-bezier(.4,0,.2,1)", fill: "forwards" }
        );
      }

      if (!parts.length && logoImg.naturalWidth) {
        const k = t < T_BREAK ? clamp01(t / 600) : 1 - clamp01((t - T_BREAK) / 500);
        ctx.globalAlpha = k;
        ctx.drawImage(logoImg, mark.left, mark.top, mark.width, mark.height);
        ctx.globalAlpha = 1;
      }

      for (const p of parts) {
        let x, y, a;
        if (t < T_BREAK) {
          const e = easeOutExpo(clamp01((t - p.delay) / p.dur));
          x = p.sx + (p.tx - p.sx) * e;
          y = p.sy + (p.ty - p.sy) * e;
          a = e * p.shade;
        } else {
          const k = clamp01((t - T_BREAK - p.bdelay) / 900);
          const s = easeInQuad(k) * 0.9;
          x = p.tx + p.vx * s;
          y = p.ty + p.vy * s;
          a = (1 - k) * p.shade;
        }
        if (a <= 0.01) continue;
        ctx.fillStyle = `rgba(237,237,238,${a.toFixed(3)})`;
        ctx.fillRect(x, y, size, size);
      }

      if (t < T_END) introRAF = requestAnimationFrame(frame);
      else {
        ctx.clearRect(0, 0, innerWidth, innerHeight);
        lock.getAnimations().forEach((a) => a.cancel());
        lock.classList.add("is-gone");
        document.body.classList.remove("is-locked");
      }
    };
    introRAF = requestAnimationFrame(frame);
  }

  /* ---------------- Ambient particle field ----------------
     Sparse square "dust" that drifts slowly and moves aside for the cursor. */
  (function ambient() {
    let ctx, dots = [];
    const mouse = { x: -9999, y: -9999 };
    function seed() {
      ctx = fitCanvas(bgFx);
      const n = Math.min(110, Math.round((innerWidth * innerHeight) / 14000));
      dots = Array.from({ length: n }, () => ({
        x: Math.random() * innerWidth, y: Math.random() * innerHeight,
        vx: (Math.random() - 0.5) * 0.12, vy: -0.05 - Math.random() * 0.18,
        s: Math.random() < 0.15 ? 2.5 : 1.5,
        a: 0.08 + Math.random() * 0.22,
        ox: 0, oy: 0
      }));
    }
    function draw() {
      ctx.clearRect(0, 0, innerWidth, innerHeight);
      for (const d of dots) {
        d.x += d.vx; d.y += d.vy;
        if (d.y < -4) { d.y = innerHeight + 4; d.x = Math.random() * innerWidth; }
        if (d.x < -4) d.x = innerWidth + 4; else if (d.x > innerWidth + 4) d.x = -4;
        const dx = d.x + d.ox - mouse.x, dy = d.y + d.oy - mouse.y, dist = Math.hypot(dx, dy);
        if (dist < 140 && dist > 0.1) { const f = (1 - dist / 140) * 2.2; d.ox += (dx / dist) * f; d.oy += (dy / dist) * f; }
        d.ox *= 0.94; d.oy *= 0.94;
        ctx.fillStyle = `rgba(237,237,238,${d.a})`;
        ctx.fillRect(d.x + d.ox, d.y + d.oy, d.s, d.s);
      }
    }
    seed();
    if (reduceMotion) { draw(); return; }
    const loop = () => { if (!document.hidden) draw(); requestAnimationFrame(loop); };
    requestAnimationFrame(loop);
    addEventListener("pointermove", (e) => { mouse.x = e.clientX; mouse.y = e.clientY; }, { passive: true });
    addEventListener("pointerleave", () => { mouse.x = mouse.y = -9999; });
    let rt; addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(seed, 150); });
  })();

  /* ---------------- Project sheet (opens out of its tile) ---------------- */
  const sheet = document.getElementById("sheet");
  const content = document.getElementById("sheet-content");
  const closeBtn = document.getElementById("sheet-close");
  let backdrop = null;
  let openTile = null;

  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  const ICON_MAIL = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h18v12H3zM3 7l9 6 9-6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>';
  const ICON_IN = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.5h4V21H3zM9.5 9.5h3.8v1.6h.06c.53-1 1.83-2.06 3.77-2.06 4.03 0 4.77 2.65 4.77 6.1V21h-4v-5.1c0-1.22-.02-2.79-1.7-2.79-1.7 0-1.96 1.33-1.96 2.7V21h-4z"/></svg>';
  const ICON_DOC = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h8l4 4v14H6zM14 3v4h4M9 13h6M9 17h6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>';

  function renderAbout(p) {
    const tags = (list) => `<div class="p-tags">${list.map((t) => `<span>${esc(t)}</span>`).join("")}</div>`;
    return `
      <header class="ab-hero">
        <figure class="ab-figure" data-full="${esc(p.photoFull)}" data-cap="${esc(p.name)}">
          <img class="ab-photo" src="${esc(p.photo)}" alt="Portrait of ${esc(p.name)}">
          <img class="photo-mark" src="assets/logo-white.png" alt="">
        </figure>
        <div class="ab-hero__text">
        <div class="p-eyebrow">About</div>
        <h2 class="p-title" id="sheet-title">${esc(p.name)}</h2>
        <div class="ab-role">${esc(p.role)}</div>
        <div class="ab-links">
          <a class="ab-btn" href="mailto:${esc(p.email)}">${ICON_MAIL}${esc(p.email)}</a>
          <a class="ab-btn ab-btn--ghost" href="${esc(p.linkedin)}" target="_blank" rel="noopener">${ICON_IN}LinkedIn</a>
          <a class="ab-btn ab-btn--ghost" href="${esc(p.resume)}" target="_blank" rel="noopener">${ICON_DOC}Resume</a>
        </div>
        </div>
      </header>
      <p class="p-lede">${esc(p.lede)}</p>
      <dl class="ab-cards">${p.cards.map(([k, v, sub]) => `<div class="ab-card"><dt>${esc(k)}</dt><dd>${esc(v)}${sub ? `<span>${esc(sub)}</span>` : ""}</dd></div>`).join("")}</dl>
      <section class="p-section">
        <h3>Experience</h3>
        <div class="ab-timeline">${p.jobs.map((j) => `
          <article class="ab-job"><div class="when">${esc(j.when).replace(" · ", "<br>")}</div>
            <div><h4>${esc(j.title)}</h4><ul>${j.points.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div></article>`).join("")}
        </div>
      </section>
      <section class="p-section">
        <h3>Selected projects</h3>
        <div class="ab-timeline">${p.projects.map(([title, badge, text]) => `
          <article class="ab-job"><div class="when">${esc(badge)}</div>
            <div><h4>${esc(title)}</h4><p>${esc(text)}</p></div></article>`).join("")}
        </div>
      </section>
      <section class="p-section">
        <h3>Skills</h3>
        <div class="ab-skills">${p.skills.map(([h, list]) => `<div class="ab-skill"><h4>${esc(h)}</h4>${tags(list)}</div>`).join("")}</div>
      </section>`;
  }

  function render(p) {
    if (p.about) return renderAbout(p);
    if (p.soon) {
      return `<div class="p-soon"><div class="p-eyebrow">${esc(p.eyebrow)}</div><h2 class="p-title" id="sheet-title">${esc(p.title)}</h2><p>${esc(p.lede)}</p></div>`;
    }
    const shot = ([src, cap]) =>
      `<figure class="p-shot" data-full="${esc(src)}" data-cap="${esc(cap)}"><img src="${esc(src)}" alt="${esc(cap)}" loading="lazy"><figcaption>${esc(cap)}</figcaption></figure>`;
    return `
      <header class="p-hero">
        <div class="p-eyebrow">${esc(p.eyebrow)}</div>
        <h2 class="p-title" id="sheet-title">${esc(p.title)}</h2>
        <p class="p-lede">${esc(p.lede)}</p>
        <div class="p-tags">${p.tags.map((t) => `<span>${esc(t)}</span>`).join("")}</div>
      </header>
      <figure class="p-cover" data-full="${esc(p.cover.src)}" data-cap="${esc(p.cover.cap)}"><img src="${esc(p.cover.src)}" alt="${esc(p.cover.cap)}"></figure>
      <dl class="p-facts">${p.facts.map(([k, v]) => `<div class="p-fact"><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>
      ${p.sections.map((s) => `
        <section class="p-section">
          <h3>${esc(s.title)}</h3>
          <p>${esc(s.text)}</p>
          <div class="p-gallery">${s.shots.map(shot).join("")}</div>
        </section>`).join("")}`;
  }

  function targetRect() {
    const m = innerWidth < 560 ? 10 : innerWidth < 900 ? 16 : 28;
    return { left: m, top: m, width: innerWidth - m * 2, height: innerHeight - m * 2 };
  }
  const place = (el, r) => Object.assign(el.style, { left: r.left + "px", top: r.top + "px", width: r.width + "px", height: r.height + "px" });
  const R = 20;

  function openSheet(tile) {
    const p = window.PROJECTS[tile.dataset.project];
    if (!p || openTile) return;
    openTile = tile;
    content.innerHTML = render(p);
    sheet.querySelector(".sheet__scroll").scrollTop = 0;

    backdrop = document.createElement("div");
    backdrop.className = "sheet-backdrop";
    backdrop.addEventListener("click", closeSheet);
    document.body.appendChild(backdrop);

    const from = tile.getBoundingClientRect();
    const to = targetRect();
    sheet.hidden = false;
    place(sheet, to);
    document.body.classList.add("sheet-open");

    if (reduceMotion) { sheet.classList.add("is-ready"); closeBtn.focus(); return; }

    const sx = from.width / to.width, sy = from.height / to.height;
    sheet.style.transformOrigin = "0 0";
    sheet.animate(
      [
        { transform: `translate(${from.left - to.left}px, ${from.top - to.top}px) scale(${sx}, ${sy})`, borderRadius: `${18 / sx}px / ${18 / sy}px`, opacity: 0.6 },
        { transform: "none", borderRadius: `${R}px`, opacity: 1 }
      ],
      { duration: 620, easing: SPRING }
    );
    backdrop.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 400 });
    tile.style.visibility = "hidden";
    setTimeout(() => sheet.classList.add("is-ready"), 220);
    closeBtn.focus({ preventScroll: true });
  }

  function closeSheet() {
    if (!openTile) return;
    const tile = openTile;
    const done = () => {
      sheet.hidden = true;
      sheet.classList.remove("is-ready");
      tile.style.visibility = "";
      backdrop?.remove();
      backdrop = null;
      openTile = null;
      document.body.classList.remove("sheet-open");
      tile.focus({ preventScroll: true });
    };
    if (reduceMotion) return done();

    const to = tile.getBoundingClientRect();
    const from = sheet.getBoundingClientRect();
    const sx = to.width / from.width, sy = to.height / from.height;
    sheet.classList.remove("is-ready");
    backdrop.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 380, fill: "forwards" });
    sheet.animate(
      [
        { transform: "none", borderRadius: `${R}px`, opacity: 1 },
        { transform: `translate(${to.left - from.left}px, ${to.top - from.top}px) scale(${sx}, ${sy})`, borderRadius: `${18 / sx}px / ${18 / sy}px`, opacity: 0.4 }
      ],
      { duration: 460, easing: "cubic-bezier(.4,0,.2,1)" }
    ).finished.then(done, done);
  }

  tiles.forEach((t) => { if (t.dataset.project) t.addEventListener("click", () => openSheet(t)); });
  document.querySelectorAll("[data-open]").forEach((btn) =>
    btn.addEventListener("click", () => {
      const t = board.querySelector(`[data-project="${btn.dataset.open}"]`);
      if (t) openSheet(t);
    })
  );
  closeBtn.addEventListener("click", closeSheet);
  addEventListener("resize", () => { if (openTile) place(sheet, targetRect()); });

  /* ---------------- Lightbox ---------------- */
  const lb = document.getElementById("lightbox");
  const lbImg = document.getElementById("lightbox-img");
  const lbCap = document.getElementById("lightbox-cap");
  content.addEventListener("click", (e) => {
    const f = e.target.closest("[data-full]");
    if (!f) return;
    lbImg.src = f.dataset.full;
    lbImg.alt = lbCap.textContent = f.dataset.cap;
    lb.hidden = false;
    if (!reduceMotion) lbImg.animate([{ transform: "scale(.96)", opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 300, easing: SPRING });
  });
  lb.addEventListener("click", () => { lb.hidden = true; });

  addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (!lb.hidden) lb.hidden = true;
    else closeSheet();
  });

  document.getElementById("replay").addEventListener("click", unlock);

  // Wait for the tile images so they don't fly in empty.
  const imgs = [...board.querySelectorAll("img")];
  Promise.race([
    Promise.all(imgs.map((i) => (i.complete ? 1 : new Promise((r) => { i.onload = i.onerror = r; })))),
    new Promise((r) => setTimeout(r, 1500))
  ]).then(unlock);
})();
