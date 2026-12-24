/* Homepage: the copy is static HTML; this file fills the data-driven slots
   (proof rail, Network covers, Studio mosaic, inquiry form). */
(() => {
  const CC = window.CC;
  if (!CC) return;
  const { esc } = CC;

  /* ---------------- 2. selected proof (company work only) ---------------- */
  const rail = document.getElementById("proof-rail");
  if (rail) {
    const slot = rail.closest("[data-slot]");
    // cases.js renders nothing (and hides the slot) when there is no matching work
    if (typeof CC.renderCases === "function") CC.renderCases(rail, { variant: "rail", limit: 6 });
    else if (slot) slot.hidden = true;
  }

  /* ---------------- 7. contact: inquiry form ---------------- */
  const inquiry = document.getElementById("inquiry");
  if (inquiry && typeof CC.mountInquiry === "function") {
    inquiry.innerHTML = "";
    CC.mountInquiry(inquiry);
  }

  /* ---------------- 1 + 3. the Network: leg-card covers and the cover wall ---------------- */
  CC.ready.then((data) => {
    const shows = (data.shows || []).filter((s) => s.art);
    // the flagship tier (primary, still running) first and larger, then everything else
    const big = (s) => s.tier !== "secondary" && !s.archive;
    const ordered = [...shows.filter(big), ...shows.filter((s) => !big(s))];

    const leg = document.getElementById("leg-covers");
    if (leg) leg.innerHTML = ordered.slice(0, 12).map((s) => `<img src="${esc(CC.art(s))}" alt="" loading="lazy">`).join("");

    // flagships as real show cards; everything else as families with counts (the full list lives on the Network page)
    const flag = document.getElementById("flagrow");
    if (flag) flag.innerHTML = ordered.filter(big).map((s) => CC.showCard(s, data)).join("");
    const fams = document.getElementById("families");
    if (fams) {
      const cats = CC.categories || {};
      fams.innerHTML = Object.entries(cats).map(([k, label]) => {
        const list = (data.shows || []).filter((s) => s.tier === "secondary" && s.category === k);
        if (!list.length) return "";
        return `<li><a href="${esc(CC.url(`pages/shows.html#cat-${k}`))}"><span class="fams__covers" aria-hidden="true">${list.slice(0, 4).map((s) => `<img src="${esc(CC.art(s))}" alt="" loading="lazy">`).join("")}</span><b>${esc(label)}</b><small>${list.length} shows</small></a></li>`;
      }).join("");
    }
  });

  /* ---------------- live numbers (never hard-coded) ---------------- */
  CC.ready.then((data) => {
    const shows = (data.shows || []).length;
    const eps = (data.shows || []).reduce((n, s) => n + (s.count || 0), 0);
    const poly = ((data.byKey || {}).polymath || {}).count || 0;
    const floor = (n, step) => (Math.floor(n / step) * step).toLocaleString("en-US") + "+";
    const val = { shows: shows ? String(shows) : null, episodes: eps >= 100 ? floor(eps, 100) : null, polymath: poly >= 10 ? floor(poly, 10) : null };
    document.querySelectorAll("[data-stat]").forEach((el) => { const v = val[el.dataset.stat]; if (v) el.textContent = v; });
  });

  /* ---------------- 4. the Studio: photo mosaic from photos.json ---------------- */
  const mosaic = document.getElementById("studio-mosaic");
  if (mosaic) {
    // event work leads (the specialty), then portraits and fashion; skip photos already on the page
    const PICK = ["events-jmg_2254", "events-jmg_7895", "fashion-jmg_8075", "events-jmg_2854", "portraits-jmg_8929",
      "events-dsc00021", "fashion-jmg_3641", "portraits-jmg_6968", "events-dsc00028"];
    const SETS = ["Events & Live", "Portraits", "Fashion"];
    const onPage = new Set([...document.images].map((i) => i.getAttribute("src")));
    fetch(CC.url("data/photos.json"), { cache: "no-cache" })
      .then((r) => (r.ok ? r.json() : null))
      .catch(() => null)
      .then((json) => {
        const all = ((json && json.photos) || []).filter((p) => !onPage.has(p.thumb) && !onPage.has(p.src));
        const byId = Object.fromEntries(all.map((p) => [p.id, p]));
        const picked = PICK.map((id) => byId[id]).filter(Boolean);
        all.filter((p) => SETS.includes(p.set) && !picked.includes(p)).forEach((p) => { if (picked.length < PICK.length) picked.push(p); });
        if (!picked.length) { mosaic.hidden = true; return; }
        mosaic.innerHTML = picked.map((p, i) => `<figure class="mosaic__tile${i === 0 ? " mosaic__tile--lead" : ""}">
          <img src="${esc(CC.url(i === 0 ? p.src : p.thumb))}" alt="${esc(p.alt || "")}" loading="lazy">
          ${i === 0 ? `<figcaption><b>Events</b> Planned, produced, and covered.</figcaption>` : ""}
        </figure>`).join("");
      });
  }
})();
