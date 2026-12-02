/* Rendert een fase-pagina uit window.STAGE (zie assets/data/*.js). */
(function () {
  const STATUS = {
    beslist: "Beslist",
    shortlist: "Shortlist",
    richting: "Richting",
    open: "Open",
  };

  const esc = (s) =>
    String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const badge = (status) => `<span class="badge ${esc(status)}">${esc(STATUS[status] || status)}</span>`;
  const pad = (i) => String(i + 1).padStart(2, "0");

  function formatDate(iso) {
    const d = new Date(iso + "T00:00:00");
    return isNaN(d) ? iso : d.toLocaleDateString("nl-BE", { day: "numeric", month: "long", year: "numeric" });
  }

  function renderOption(opt, key) {
    const fotos = opt.fotos || [];
    const imgs = fotos.slice(0, 2).map((f) => `<img src="${esc(f.src)}" alt="${esc(opt.naam)}: ${esc(f.bijschrift)}" loading="lazy">`).join("");
    const sub = opt.notitie || fotos.map((f) => f.bijschrift).join(" · ");
    return `
      <button class="option" type="button" data-key="${esc(key)}" aria-label="Bekijk ${esc(opt.naam)}">
        <div class="media">${imgs}${fotos.length > 1 ? `<span class="count">${fotos.length} foto's</span>` : ""}</div>
        <div class="label"><strong>${esc(opt.naam)}</strong><span>${esc(sub)}</span></div>
      </button>`;
  }

  function render(stage) {
    const galleries = {};
    document.title = `${stage.titel} · Moodboard`;

    const overview = stage.domeinen
      .map((d, i) => `<a href="#${esc(d.id)}"><span class="num">${pad(i)}</span><span class="name">${esc(d.titel)}</span>${badge(d.status)}</a>`)
      .join("");

    const sections = stage.domeinen
      .map((d, i) => {
        const groups = (d.groepen || [])
          .map((g, gi) => {
            const opts = g.opties
              .map((o, oi) => {
                const key = `${d.id}-${gi}-${oi}`;
                galleries[key] = o.fotos.map((f) => ({ src: f.src, caption: `${o.naam}: ${f.bijschrift}` }));
                return renderOption(o, key);
              })
              .join("");
            return `<div class="group"><h3>${esc(g.titel)}</h3><div class="options">${opts}</div></div>`;
          })
          .join("");

        const tracks = d.sporen?.length
          ? `<div class="tracks">${d.sporen.map((s) => `<div class="track"><h4>${esc(s.titel)}</h4><p>${esc(s.tekst)}</p></div>`).join("")}</div>`
          : "";

        const todo = d.nogTeKiezen?.length
          ? `<aside class="todo"><h3>Nog te kiezen</h3><ul>${d.nogTeKiezen.map((t) => `<li>${esc(t)}</li>`).join("")}</ul></aside>`
          : "<div></div>";

        return `
          <section class="domain" id="${esc(d.id)}">
            <div class="domain-head"><span class="num">${pad(i)}</span><h2>${esc(d.titel)}</h2>${badge(d.status)}</div>
            <div class="domain-body">
              <div>
                ${d.beslissing ? `<p class="decision">${esc(d.beslissing)}</p>` : ""}
                ${d.motivatie ? `<p class="why">${esc(d.motivatie)}</p>` : ""}
                ${tracks}
              </div>
              ${todo}
            </div>
            ${groups || `<div class="empty">Nog geen beelden. Foto's komen in <code>01-buitenkant/${esc(d.id)}/fotos/</code>.</div>`}
          </section>`;
      })
      .join("");

    document.getElementById("app").innerHTML = `
      <header class="hero">
        <div class="eyebrow">Fase ${esc(stage.nummer)}</div>
        <h1>${esc(stage.titel)}</h1>
        <p>${esc(stage.intro)}</p>
        <div class="meta">Laatst bijgewerkt: ${esc(formatDate(stage.bijgewerkt))}</div>
        <nav class="overview" aria-label="Onderdelen">${overview}</nav>
      </header>
      ${sections}`;

    setupLightbox(galleries);
  }

  function setupLightbox(galleries) {
    const dlg = document.getElementById("lightbox");
    const img = dlg.querySelector("img");
    const cap = dlg.querySelector(".lb-caption");
    const prev = dlg.querySelector(".lb-prev");
    const next = dlg.querySelector(".lb-next");
    let list = [], idx = 0;

    const show = () => {
      img.src = list[idx].src;
      img.alt = list[idx].caption;
      cap.textContent = `${list[idx].caption}  (${idx + 1}/${list.length})`;
      prev.hidden = next.hidden = list.length < 2;
    };
    const step = (n) => { idx = (idx + n + list.length) % list.length; show(); };

    document.addEventListener("click", (e) => {
      const btn = e.target.closest(".option");
      if (!btn) return;
      list = galleries[btn.dataset.key] || [];
      if (!list.length) return;
      idx = 0; show(); dlg.showModal();
    });
    prev.addEventListener("click", () => step(-1));
    next.addEventListener("click", () => step(1));
    dlg.querySelector(".lb-close").addEventListener("click", () => dlg.close());
    dlg.addEventListener("click", (e) => { if (e.target === dlg || e.target.classList.contains("lb-inner")) dlg.close(); });
    dlg.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") step(-1);
      if (e.key === "ArrowRight") step(1);
    });
  }

  if (window.STAGE) render(window.STAGE);
})();
