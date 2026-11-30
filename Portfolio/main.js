(() => {
  const board = document.getElementById("board");
  const tiles = [...board.querySelectorAll(".tile")];
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const SPRING = "cubic-bezier(.2, .9, .22, 1)";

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
      ${p.video ? `
        <section class="p-section">
          <h3 id="project-video-title">${esc(p.video.title)}</h3>
          <video class="p-video" controls playsinline preload="none" poster="${esc(p.cover.src)}" aria-labelledby="project-video-title">
            <source src="${esc(p.video.src)}" type="video/mp4">
            <a href="${esc(p.video.src)}">Download the video</a>
          </video>
        </section>` : ""}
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

  function openSheet(tile) {
    const p = window.PROJECTS[tile.dataset.project || tile.dataset.open];
    if (!p || openTile) return;
    openTile = tile;
    content.innerHTML = render(p);
    sheet.querySelector(".sheet__scroll").scrollTop = 0;

    backdrop = document.createElement("div");
    backdrop.className = "sheet-backdrop";
    backdrop.addEventListener("click", closeSheet);
    document.body.appendChild(backdrop);

    const to = targetRect();
    sheet.hidden = false;
    place(sheet, to);
    document.body.classList.add("sheet-open");

    sheet.classList.add("is-ready");
    if (!reduceMotion) sheet.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 200, easing: "ease-out" });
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
    done();
  }

  tiles.forEach((t) => { if (t.dataset.project) t.addEventListener("click", () => openSheet(t)); });
  document.querySelectorAll("[data-open]").forEach((btn) => btn.addEventListener("click", () => openSheet(btn)));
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

})();
