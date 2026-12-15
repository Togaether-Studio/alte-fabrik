/* Alte Fabrik Köthen — shared site script
   Renders header, footer, menu, modals, Kursplan, booking forms. No dependencies. */
(function () {
  "use strict";
  const doc = document.documentElement;
  doc.classList.remove("no-js");
  const EMBED = new URLSearchParams(location.search).has("embed");
  if (EMBED) doc.classList.add("embed-mode");

  /* ------------------------------------------------------------------ data */
  const CONTACT = {
    tel: "03496 212811", telHref: "tel:+493496212811",
    wa: "0152 25368808", waHref: "https://wa.me/4915225368808",
    street: "Dessauer Str. 9-10", city: "06366 Köthen",
    maps: "https://www.google.com/maps/search/?api=1&query=Alte+Fabrik+K%C3%B6then+Dessauer+Str.+9-10+06366+K%C3%B6then",
    insta: "https://www.instagram.com/fitness.alte.fabrik.koethen/",
    mail: "", // TODO: E-Mail-Adresse des Studios eintragen
  };
  // main navigation: plain links or groups { t, items } shown as dropdowns
  const NAV = [
    { t: "Training", items: [
      ["Kurse & Kursplan", "kurse.html"], ["Freihantelbereich", "freihantelbereich.html"],
      ["Kardio", "kardio.html"], ["Ernährungsberatung", "ernaehrungsberatung.html"]] },
    { t: "Gesundheit", items: [["Rehasport", "rehasport.html"], ["Alpha Cooling", "alpha-cooling.html"]] },
    ["Preise", "preise.html"],
    ["Firmenfitness", "firmenfitness.html"],
    ["Über uns", "ueber-uns.html"],
    ["Kontakt", "kontakt.html"],
  ];
  const FOOTNAV = [
    ["Startseite", "index.html"], ["Alpha Cooling", "alpha-cooling.html"], ["Rehasport", "rehasport.html"],
    ["Kurse", "kurse.html"], ["Mitgliedschaft & Preise", "preise.html"], ["Firmenfitness", "firmenfitness.html"],
    ["Über uns", "ueber-uns.html"], ["Kontakt", "kontakt.html"],
  ];
  const TRAINNAV = [["Freihantelbereich", "freihantelbereich.html"], ["Kardio", "kardio.html"], ["Ernährungsberatung", "ernaehrungsberatung.html"]];
  const LEGAL = [["Impressum", "#impressum"], ["Datenschutz", "#datenschutz"], ["AGB", "#agb"]];
  // day: 0=Mo … 4=Fr · level 1 leicht, 2 mittel, 3 schwer
  const KURSE = [
    [0, "9.15", "10.00", "Rückenschule", 1], [0, "9.30", "10.15", "Zirkeltraining", 1], [0, "17.30", "18.15", "Total Body Workout", 3],
    [0, "17.30", "18.45", "Shibashi Qi Gong Meditation", 1], [0, "18.15", "19.00", "MobiTrain", 1],
    [1, "9.15", "10.00", "RückenFit", 1], [1, "17.15", "18.00", "Wirbelsäulen-Pilates", 2], [1, "18.00", "18.45", "Bauch Beine Po", 3], [1, "18.45", "19.30", "Step Workout", 3],
    [2, "9.15", "10.00", "Rückenschule", 1], [2, "9.30", "10.15", "Zirkeltraining", 1], [2, "10.00", "10.45", "ZumbaGold", 2], [2, "10.45", "11.45", "Yoga", 2],
    [2, "17.45", "18.45", "Mobility Stretching", 2], [2, "19.30", "20.30", "SpinBike", 3, true],
    [3, "17.15", "18.00", "Rückenschule", 2], [3, "18.00", "18.45", "Workout/Bauch", 3],
    [4, "9.15", "10.00", "Rückenschule", 2], [4, "10.45", "11.30", "DanceFit", 1], [4, "16.45", "17.30", "Faszien Fitness", 1, true], [4, "17.30", "18.30", "Yoga", 2],
  ];
  const DAYS = ["Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag", "Samstag", "Sonntag"];
  const DAYS_SHORT = ["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"];
  const MONTHS = ["Januar", "Februar", "März", "April", "Mai", "Juni", "Juli", "August", "September", "Oktober", "November", "Dezember"];
  const LEVEL = { 1: "leicht", 2: "mittel", 3: "schwer" };

  /* ----------------------------------------------------------------- icons */
  const I = {
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" stroke-linejoin="round" aria-hidden="true"><path d="M3 5h18v14H3z"/><path d="M3 6l9 7 9-7"/></svg>',
    phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/></svg>',
    wa: '<svg class="ic-wa" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" aria-hidden="true"><path d="M3.4 20.6l1.3-4.3A8.6 8.6 0 1 1 8 19.4z"/><path fill="currentColor" stroke="none" d="M9.3 7.4c.3-.1.6 0 .7.3l.8 1.7c.1.3 0 .5-.2.7l-.6.6c.6 1.3 1.6 2.3 2.9 2.9l.6-.6c.2-.2.5-.3.7-.2l1.7.8c.3.1.4.4.3.7-.3 1-1.2 1.7-2.2 1.6-3-.4-5.3-2.7-5.7-5.7-.1-1 .5-1.9 1-2.3z"/></svg>',
    chat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" stroke-linejoin="round" aria-hidden="true"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22z"/></svg>',
    female: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square" aria-hidden="true"><circle cx="12" cy="9" r="5"/><path d="M12 14v8M8.5 18.5h7"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
    arrowL: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" aria-hidden="true"><path d="M20 12H5M11 6l-6 6 6 6"/></svg>',
    ext: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg>',
    chev: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>',
    down: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" aria-hidden="true"><path d="M12 4v15M6 13l6 6 6-6"/></svg>',
    play: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4v16l13-8z"/></svg>',
    plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square" aria-hidden="true"><path d="M12 4v16M4 12h16"/></svg>',
    x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" aria-hidden="true"><path d="M5 5l14 14M19 5 5 19"/></svg>',
    star: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m12 2.5 2.9 6.2 6.6.7-4.9 4.5 1.4 6.6L12 17.2l-6 3.3 1.4-6.6-4.9-4.5 6.6-.7z"/></svg>',
    info: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M3 3h18v18H3z"/><path d="M12 11v6M12 7v1.5" stroke-linecap="square"/></svg>',
    ig: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.3" cy="6.7" r="1.15" fill="currentColor" stroke="none"/></svg>',
  };
  window.AF_ICONS = I;

  /* redrawn brand mark (from the facade sign) — replace with original vector file when available */
  function logo(light) {
    const fab = light ? "#F1EDE4" : "#0D81C7";
    const halo = light ? "#0F0E0D" : "#F1EDE4";
    return `<svg viewBox="0 0 120 104" role="img" aria-label="Alte Fabrik Köthen">
      <g stroke="#EBE20B" stroke-width="9" stroke-linecap="butt"><path d="M18 16 102 98"/><path d="M102 16 18 98"/></g>
      <circle cx="60" cy="12" r="8" fill="none" stroke="#EBE20B" stroke-width="5"/>
      <polygon points="60,22 106,76 14,76" fill="#0D81C7"/>
      <text x="60" y="68" text-anchor="middle" font-family="DM Sans, Arial, sans-serif" font-weight="700" font-size="19" fill="#EBE20B">Alte</text>
      <text x="60" y="97" text-anchor="middle" font-family="DM Sans, Arial, sans-serif" font-weight="700" font-size="19" fill="${fab}" stroke="${halo}" stroke-width="5" paint-order="stroke" stroke-linejoin="round">Fabrik</text>
    </svg>`;
  }
  window.AF_LOGO = logo;

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  // Dropdown component (custom listbox): every option shows a title left and a short fact right (e.g. "ca. 90 Min.").
  // No selectable empty option: "Bitte auswählen" is only the placeholder of the closed field.
  // opts: [[value, meta], ...]. Fires a bubbling "dd-change" event ({ name, value }) and keeps a hidden input in sync.
  function dropdown({ id, name, label, value = "", opts, req = true }) {
    const cur = opts.find(([v]) => v === value);
    return `<span class="flabel" id="${id}-l">${label}</span>
      <div class="dd" data-dd="${name}">
        <input type="hidden" name="${name}" value="${esc(value)}">
        <button type="button" class="dd-btn" id="${id}" aria-haspopup="listbox" aria-expanded="false" aria-labelledby="${id}-l ${id}"${req ? ' aria-required="true"' : ""}>
          <span class="dd-val${cur ? "" : " is-ph"}">${cur ? `<span class="dd-t">${esc(cur[0])}</span>${cur[1] ? `<span class="dd-m">${cur[1]}</span>` : ""}` : "Bitte auswählen"}</span>
          <span class="dd-chev" aria-hidden="true">${I.chev}</span></button>
        <ul class="dd-list" role="listbox" aria-labelledby="${id}-l" tabindex="-1" hidden>
          ${opts.map(([v, m]) => `<li role="option" data-v="${esc(v)}" aria-selected="${v === value}"><span class="dd-t">${esc(v)}</span>${m ? `<span class="dd-m">${m}</span>` : ""}</li>`).join("")}
        </ul></div>`;
  }
  (function dropdownBehaviour() {
    let uid = 0;
    const close = (dd, focus) => { if (!dd) return; $(".dd-list", dd).hidden = true; $(".dd-btn", dd).setAttribute("aria-expanded", "false"); dd.classList.remove("open"); if (focus) $(".dd-btn", dd).focus(); };
    const active = (dd, li) => {
      $$("[role=option]", dd).forEach((o) => o.classList.toggle("is-active", o === li));
      if (li) { if (!li.id) li.id = "dd-opt-" + (++uid); li.scrollIntoView({ block: "nearest" }); $(".dd-list", dd).setAttribute("aria-activedescendant", li.id); }
    };
    const open = (dd) => {
      $$(".dd.open").forEach((d) => { if (d !== dd) close(d); });
      const list = $(".dd-list", dd); list.hidden = false; dd.classList.add("open"); $(".dd-btn", dd).setAttribute("aria-expanded", "true");
      active(dd, $('[aria-selected="true"]', dd) || $("[role=option]", dd)); list.focus();
    };
    const choose = (dd, li) => {
      const v = li.dataset.v; $("input[type=hidden]", dd).value = v; close(dd, true);
      dd.dispatchEvent(new CustomEvent("dd-change", { bubbles: true, detail: { name: dd.dataset.dd, value: v } }));
    };
    document.addEventListener("click", (e) => {
      const btn = e.target.closest(".dd-btn");
      if (btn) { const dd = btn.closest(".dd"); if (dd.classList.contains("open")) close(dd); else open(dd); return; }
      const li = e.target.closest(".dd [role=option]");
      if (li) { choose(li.closest(".dd"), li); return; }
      $$(".dd.open").forEach((d) => close(d));
    });
    document.addEventListener("keydown", (e) => {
      const dd = e.target.closest && e.target.closest(".dd"); if (!dd) return;
      const isOpen = dd.classList.contains("open"), items = $$("[role=option]", dd), cur = $(".is-active", dd), i = items.indexOf(cur);
      if (!isOpen) { if (e.target.classList.contains("dd-btn") && ["ArrowDown", "ArrowUp", "Enter", " "].includes(e.key)) { e.preventDefault(); open(dd); } return; }
      if (e.key === "Escape") { e.preventDefault(); close(dd, true); return; }
      if (e.key === "Tab") { close(dd); return; }
      if (e.key === "ArrowDown") { e.preventDefault(); active(dd, items[Math.min(i + 1, items.length - 1)]); }
      if (e.key === "ArrowUp") { e.preventDefault(); active(dd, items[Math.max(i - 1, 0)]); }
      if (e.key === "Home") { e.preventDefault(); active(dd, items[0]); }
      if (e.key === "End") { e.preventDefault(); active(dd, items[items.length - 1]); }
      if ((e.key === "Enter" || e.key === " ") && cur) { e.preventDefault(); choose(dd, cur); }
    });
  })();

  /* ------------------------------------------------------- live status */
  function status(now = new Date()) {
    const d = (now.getDay() + 6) % 7, h = now.getHours() + now.getMinutes() / 60;
    const we = d >= 5;
    const care = we ? [8, 13] : [8, 20];
    const train = we ? [7, 18] : [7, 23];
    if (h >= care[0] && h < care[1]) return { open: true, text: `Jetzt betreut · bis ${care[1]} Uhr` };
    if (h >= train[0] && h < train[1]) return { open: true, text: `Training mit Mitgliedsband bis ${train[1]} Uhr` };
    return { open: false, text: `Geschlossen · ab ${we || d === 4 ? 7 : 7} Uhr wieder offen` };
  }

  /* ------------------------------------------------------------ header */
  function header(active) {
    const st = status();
    const here = location.pathname.split("/").pop() || "index.html";
    const cur = (h) => (h === here ? ' aria-current="page"' : "");
    const nav = NAV.map((n, i) => n.items
      ? `<div class="nav-group${n.items.some(([, h]) => h === here) ? " is-current" : ""}">
      <button class="nav-top" type="button" aria-expanded="false" aria-controls="nav-drop-${i}">${n.t}${I.chev}</button>
      <div class="nav-drop" id="nav-drop-${i}">${n.items.map(([t, h]) => `<a href="${h}"${cur(h)}>${t}</a>`).join("")}</div>
    </div>`
      : `<a class="nav-top" href="${n[1]}"${cur(n[1])}>${n[0]}</a>`).join("");
    const sheetNav = `<a href="index.html"${cur("index.html")}>Startseite</a>` + NAV.map((n) => n.items
      ? `<p class="sheet-group">${n.t}</p>${n.items.map(([t, h]) => `<a class="sub" href="${h}"${cur(h)}>${t}</a>`).join("")}`
      : `<a href="${n[1]}"${cur(n[1])}>${n[0]}</a>`).join("");
    return `
<a class="skip" href="#main">Zum Inhalt springen</a>
<div class="topbar"><div class="wrap">
  <span class="live${st.open ? "" : " closed"}"><i></i>${st.text}</span>
  <span><a href="${CONTACT.telHref}">Tel.: ${CONTACT.tel}</a><span class="hide-xs"><span class="sep">/</span><a href="${CONTACT.waHref}">WhatsApp: ${CONTACT.wa}</a></span><span class="hide-sm"><span class="sep">/</span>${CONTACT.street}, ${CONTACT.city}</span></span>
</div></div>
<header class="site-header"><div class="wrap">
  <a class="brand" href="index.html" aria-label="Alte Fabrik Köthen, zur Startseite">${logo()}<span class="brand-txt"><b>Alte Fabrik</b><span>Köthen · seit 1996</span></span></a>
  <nav class="mainnav" aria-label="Hauptnavigation">${nav}</nav>
  <button class="menu-btn" type="button" aria-expanded="false" aria-controls="menu-sheet"><span class="bars" aria-hidden="true"><i></i><i></i><i></i></span>Menü</button>
  <div class="header-cta">
    <a class="btn btn-secondary" href="alpha-cooling.html#termin">Alpha Cooling testen ${I.arrow}</a>
    <a class="btn btn-primary" href="probetraining.html">Probetraining ${I.arrow}</a>
  </div>
</div></header>
<div class="menu-sheet dark" id="menu-sheet" role="dialog" aria-modal="true" aria-label="Menü">
  <div class="sheet-top"><a class="brand" href="index.html" style="border:0;padding-left:0" aria-label="Alte Fabrik Köthen, zur Startseite">${logo(true)}</a>
  <button class="close" type="button">Menü schließen ${I.x.replace("<svg", '<svg width="20" height="20"')}</button></div>
  <nav aria-label="Hauptnavigation">${sheetNav}</nav>
  <div class="sheet-meta">Tel.: <a href="${CONTACT.telHref}">${CONTACT.tel}</a> · WhatsApp: <a href="${CONTACT.waHref}">${CONTACT.wa}</a></div>
  <div class="sheet-cta on-dark"><a class="btn btn-secondary" href="alpha-cooling.html#termin">Alpha Cooling testen ${I.arrow}</a><a class="btn btn-primary" href="probetraining.html">Probetraining ${I.arrow}</a></div>
</div>`;
  }

  /* ------------------------------------------------------------ footer */
  function footer() {
    const noClosing = document.body.hasAttribute("data-no-closing");
    const closing = noClosing ? "" : `
<section class="closing steel" aria-labelledby="closing-h">
  <div class="wrap">
    <div class="cell-lg">
      <h2 class="display " id="closing-h">1 Tag kostenlos und unverbindlich testen.</h2>
    </div>
    <div class="cell-lg stack-between">
      <p class="measure">Einen Tag auf 900 m² trainieren. Wir zeigen dir alles.</p>
      <div class="btn-row"><a class="btn btn-primary" href="probetraining.html">Probetraining vereinbaren ${I.arrow}</a>
      <a class="btn btn-secondary" href="${CONTACT.waHref}">WhatsApp schreiben ${I.wa}</a></div>
    </div>
  </div>
</section>`;
    return `${closing}
<footer class="site-footer dark">
  <div class="hazard" aria-hidden="true"></div>
  <div class="wrap">
    <div class="foot-grid">
      <div>
        <div class="foot-top"><a class="foot-logo" href="index.html" aria-label="Alte Fabrik Köthen, zur Startseite">${logo(true)}</a>
          <ul class="social" aria-label="Social Media">
            <li><a href="${CONTACT.insta}" target="_blank" rel="noopener" aria-label="Instagram: @fitness.alte.fabrik.koethen (öffnet in neuem Tab)">${I.ig}</a></li>
          </ul></div>
        <h2 class="mt-24">Alte Fabrik Köthen</h2>
        <p class="mt-8">Das Gesundheitsstudio für die ganze Familie</p>
        <address class="mt-24" style="font-style:normal">${CONTACT.street}<br>${CONTACT.city}</address>
        <ul class="foot-contact mt-12">
          <li><a href="${CONTACT.telHref}" aria-label="Telefon: ${CONTACT.tel}">${I.phone}<span>${CONTACT.tel}</span></a></li>
          <li><a href="${CONTACT.waHref}" aria-label="WhatsApp: ${CONTACT.wa}">${I.wa}<span>${CONTACT.wa}</span></a></li>
          <li>${CONTACT.mail ? `<a href="mailto:${CONTACT.mail}" aria-label="E-Mail: ${CONTACT.mail}">${I.mail}<span>${CONTACT.mail}</span></a>` : `<span class="foot-ci">${I.mail}<span class="todo">[E-Mail-Adresse klären]</span></span>`}</li>
        </ul>
      </div>
      <nav aria-label="Fußzeile"><h3>Seiten</h3><ul>${FOOTNAV.map(([t, h]) => `<li><a href="${h}">${t}</a></li>`).join("")}</ul></nav>
      <div><h3>Training</h3><ul>${TRAINNAV.map(([t, h]) => `<li><a href="${h}">${t}</a></li>`).join("")}</ul>
        <h3 class="mt-32">Rechtliches</h3><ul>${LEGAL.map(([t, h]) => `<li><a href="${h}">${t}</a></li>`).join("")}</ul></div>
      <div>
        <h3 class="hours-title">Betreut <span class="hours-badge">Für alle</span></h3>
        <div class="hours"><div><span>Mo–Fr</span><span>8–20 Uhr</span></div><div><span>Sa–So</span><span>8–13 Uhr</span></div></div>
        <h3 class="hours-title mt-24">Training <span class="hours-badge members">Nur Mitglieder</span></h3>
        <div class="hours"><div><span>Mo–Fr</span><span>7–23 Uhr</span></div><div><span>Sa–So</span><span>7–18 Uhr</span></div></div>
      </div>
    </div>
    <div class="foot-bottom"><span>© ${new Date().getFullYear()} Alte Fabrik Köthen · seit 1996</span></div>
  </div>
</footer>`;
  }

  /* ---------------------------------------------------------- Kursplan */
  const toMin = (t) => { const [h, m] = t.split(".").map(Number); return h * 60 + (m || 0); };
  // course types for the filter on the full plan (kurse.html)
  const KAT = [
    ["Kraft", ["Total Body Workout", "Bauch Beine Po", "Workout/Bauch", "Zirkeltraining"]],
    ["Ausdauer & Tanz", ["SpinBike", "Step Workout", "ZumbaGold", "DanceFit"]],
    ["Rücken & Gesundheit", ["Rückenschule", "RückenFit", "Wirbelsäulen-Pilates"]],
    ["Entspannung & Mobilität", ["Yoga", "Shibashi Qi Gong Meditation", "MobiTrain", "Mobility Stretching", "Faszien Fitness"]],
  ];
  function kursplan(el) {
    // data-only="SpinBike|DanceFit": same weekly plan, showing just these courses
    // data-filters: adds course-type buttons above the plan
    const only = el.dataset.only ? el.dataset.only.split("|") : null;
    const withFilters = el.hasAttribute("data-filters");
    // data-exclude="A|B": leave courses out (kurse.html shows open courses only; back/health courses live on their own pages)
    const exclude = el.dataset.exclude ? el.dataset.exclude.split("|") : [];
    const BASE = KURSE.filter((k) => !exclude.includes(k[3]));
    const today = (new Date().getDay() + 6) % 7;
    let cat = -1, sel = null;
    el.classList.add("kp");
    function render() {
      const names = cat >= 0 ? KAT[cat][1] : only;
      const list = names ? BASE.filter((k) => names.includes(k[3])) : BASE;
      const hasDay = (i) => list.some((k) => k[0] === i);
      if (sel === null || !hasDay(sel)) sel = today < 5 && hasDay(today) ? today : [0, 1, 2, 3, 4].find(hasDay) ?? 0;
      const tabs = DAYS.slice(0, 5).map((d, i) => `<button type="button" role="tab" aria-selected="${i === sel}" data-day="${i}"${hasDay(i) ? "" : ' class="empty"'}>${DAYS_SHORT[i]}</button>`).join("");
      const maxN = Math.max(1, ...DAYS.slice(0, 5).map((d, i) => list.filter((k) => k[0] === i).length));
      const days = DAYS.slice(0, 5).map((d, i) => {
        const mine = list.filter((k) => k[0] === i);
        const items = mine.length ? mine.map((k, n) => `
        <li class="kp-item${n === maxN - 1 ? " last-row" : ""}"><span class="name">${k[3]}</span><span class="time">${k[1]}–${k[2]}</span>
        <span class="meta"><span class="lvl"><span class="gauge" data-l="${k[4]}" aria-hidden="true"><i></i><i></i><i></i></span>${LEVEL[k[4]]}</span>${k[5] ? '<span class="pre">Anmeldung nötig</span>' : ""}</span></li>`).join("")
          : `<li class="kp-item kp-none${maxN === 1 ? " last-row" : ""}">Kein passender Kurs</li>`;
        return `<div class="kp-day${i === today ? " is-today" : ""}${i === sel ? " show" : ""}" role="tabpanel" data-panel="${i}">
        <h3><span class="label">${d}</span>${i === today ? '<span class="today">Heute</span>' : ""}</h3><ul>${items}</ul></div>`;
      }).join("");
      const chips = withFilters ? `<div class="kp-filter" role="group" aria-label="Kursart">${[["Alle Kurse", BASE.length], ...KAT.map(([n, l]) => [n, BASE.filter((k) => l.includes(k[3])).length])]
        .map(([n, c], i) => c ? `<button type="button" data-cat="${i - 1}" aria-pressed="${i - 1 === cat}">${n} <span class="c">${c}</span></button>` : "").join("")}</div>` : "";
      // one shared grid: row n lines up across all days (header row + longest day)
      el.style.setProperty("--kp-rows", 1 + maxN);
      el.innerHTML = `${chips}<div class="kp-tabs" role="tablist" aria-label="Wochentag">${tabs}</div><div class="kp-days">${days}</div>`;
    }
    render();
    el.addEventListener("click", (e) => {
      const c = e.target.closest("[data-cat]");
      if (c) { cat = Number(c.dataset.cat); render(); $(`[data-cat="${cat}"]`, el)?.focus(); return; }
      const b = e.target.closest("[data-day]"); if (!b) return;
      sel = Number(b.dataset.day);
      $$("[data-day]", el).forEach((x) => x.setAttribute("aria-selected", x === b));
      $$(".kp-day", el).forEach((p) => p.classList.toggle("show", p.dataset.panel === b.dataset.day));
    });
  }
  function kursLabel(now = new Date()) {
    const d = (now.getDay() + 6) % 7, m = now.getHours() * 60 + now.getMinutes();
    if (d >= 5) return "Nächster Kurs: Montag, 9.15 Uhr";
    const todays = KURSE.filter((k) => k[0] === d);
    const next = todays.find((k) => toMin(k[1]) > m);
    if (next && toMin(todays[0][1]) > m) return `Kursplan · heute ${todays.length} Kurse`;
    if (next) return `Nächster Kurs: ${next[3]}, ${next[1]} Uhr`;
    const nd = d === 4 ? 0 : d + 1, first = KURSE.find((k) => k[0] === nd);
    return `Nächster Kurs: ${DAYS[nd]}, ${first[1]} Uhr`;
  }

  /* ---------------------------------------------------------- holidays (Sachsen-Anhalt) */
  function easter(y) {
    const a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25),
      g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30, i = Math.floor(c / 4), k = c % 4,
      l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451), mo = Math.floor((h + l - 7 * m + 114) / 31),
      da = ((h + l - 7 * m + 114) % 31) + 1;
    return new Date(y, mo - 1, da);
  }
  const key = (d) => `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;
  const holidayCache = {};
  function holidays(y) {
    if (holidayCache[y]) return holidayCache[y];
    const e = easter(y), add = (n) => new Date(e.getFullYear(), e.getMonth(), e.getDate() + n), m = {};
    [[new Date(y, 0, 1), "Neujahr"], [new Date(y, 0, 6), "Heilige Drei Könige"], [add(-2), "Karfreitag"], [add(1), "Ostermontag"],
     [new Date(y, 4, 1), "Tag der Arbeit"], [add(39), "Christi Himmelfahrt"], [add(50), "Pfingstmontag"], [new Date(y, 9, 3), "Tag der Deutschen Einheit"],
     [new Date(y, 9, 31), "Reformationstag"], [new Date(y, 11, 25), "1. Weihnachtsfeiertag"], [new Date(y, 11, 26), "2. Weihnachtsfeiertag"]]
      .forEach(([d, n]) => (m[key(d)] = n));
    return (holidayCache[y] = m);
  }
  const fmtDay = (d) => `${DAYS[(d.getDay() + 6) % 7]}, ${d.getDate()}. ${MONTHS[d.getMonth()]}`;

  /* ---------------------------------------------------------- booking widget */
  const range = (from, to) => { const out = []; for (let t = from; t <= to; t += 30) out.push(`${Math.floor(t / 60)}:${String(t % 60).padStart(2, "0")}`); return out; };
  const BK = {
    probe: {
      title: "Wann passt es bei dir?", you: "du",
      steps: ["Begleitung", "Terminart", "Tag", "Uhrzeit", "Kontaktdaten"],
      mobile: ["Begleitung wählen", "Terminart wählen", "Tag wählen", "Uhrzeit wählen", "Kontaktdaten"],
      slots: (we) => (we ? range(600, 750) : range(600, 1050)),
      done: ["Danke für dein Interesse an einem Probetraining bei uns", "Eine Zusammenfassung mit allen Daten schicken wir dir im Anschluss per Mail."],
      legal: "Mit dem Absenden nimmst du unsere Datenschutzerklärung und unsere AGB zur Kenntnis.",
    },
    alpha: {
      title: "Wann passt es bei dir?", you: "du",
      steps: ["Tag", "Uhrzeit", "Kontaktdaten"], mobile: ["Tag wählen", "Uhrzeit wählen", "Kontaktdaten"],
      slots: (we) => (we ? range(480, 630) : range(600, 1050)),
      hint: "Terminvergabe von 8 bis 18 Uhr von Montag bis Freitag, Samstag und Sonntag von 8 bis 11 Uhr. Eine Anwendung dauert etwa 30 Minuten.",
      done: ["Danke! Wir haben deine Anfrage für Alpha Cooling erhalten", "Eine Zusammenfassung mit allen Daten schicken wir dir im Anschluss per Mail."],
      legal: "Mit dem Absenden nimmst du unsere Datenschutzerklärung und unsere AGB zur Kenntnis.",
    },
    reha: {
      title: "Wann passt es bei dir?", you: "du",
      steps: ["Tag", "Uhrzeit", "Kontaktdaten"], mobile: ["Tag wählen", "Uhrzeit wählen", "Kontaktdaten"],
      slots: (we) => (we ? range(600, 750) : range(600, 1050)),
      done: ["Danke! Wir haben deine Anfrage für den Rehasport erhalten", "Eine Zusammenfassung mit allen Daten schicken wir dir im Anschluss per Mail."],
      legal: "Mit dem Absenden nimmst du unsere Datenschutzerklärung und unsere AGB zur Kenntnis.",
    },
    bgm: {
      title: "Wann passt es bei euch?", you: "ihr",
      steps: ["Tag", "Uhrzeit", "Kontaktdaten"], mobile: ["Tag wählen", "Uhrzeit wählen", "Kontaktdaten"],
      slots: (we) => (we ? range(480, 630) : range(480, 1050)),
      hint: "Terminvergabe von 8 bis 18 Uhr von Montag bis Freitag, Samstag und Sonntag von 8 bis 11 Uhr.",
      done: ["Danke für euer Interesse an einem Erstgespräch", "Eine Zusammenfassung mit allen Daten schicken wir euch im Anschluss per Mail."],
      legal: "Mit dem Absenden nehmt ihr unsere Datenschutzerklärung und unsere AGB zur Kenntnis.",
    },
  };
  const ERR = {
    du: { day: "Bitte wähle einen Tag aus.", time: "Bitte wähle eine Uhrzeit aus.", dayFirst: "Bitte wähle zuerst einen Tag und dann eine Uhrzeit aus.", name: "Bitte gib deinen Namen ein.",
      email: "Bitte gib deine E-Mail-Adresse ein, damit wir deinen Termin bestätigen können.", tel: "Bitte gib deine Telefonnummer ein, damit wir deinen Termin bestätigen können." },
    ihr: { day: "Bitte einen Tag auswählen.", time: "Bitte eine Uhrzeit auswählen.", dayFirst: "Bitte zuerst einen Tag und dann eine Uhrzeit auswählen.", name: "Bitte den Namen der Ansprechperson eingeben.",
      email: "Bitte eine E-Mail-Adresse eingeben, damit wir den Termin bestätigen können.", tel: "Bitte eine Telefonnummer eingeben, damit wir euch erreichen können." },
  };
  const emailErr = (v) => (!/@/.test(v) ? "Die E-Mail-Adresse ist unvollständig, zum Beispiel fehlt das @ oder die Endung." : !/@[^@\s]+\.[^@\s]{2,}$/.test(v) ? "In der E-Mail-Adresse fehlt nach dem @ die Domain." : "");
  const telErr = (v) => (/[^\d\s+/]/.test(v) ? "Die Telefonnummer enthält Buchstaben oder Sonderzeichen. Erlaubt sind Ziffern, Leerzeichen, + und /." : v.replace(/\D/g, "").length < 6 ? "Die Telefonnummer ist zu kurz. Bitte gib sie mit Vorwahl ein." : "");

  let bkCount = 0;
  function booking(el, type, preset) {
    const C = BK[type], E = ERR[C.you], id = `bk${++bkCount}`, ihr = C.you === "ihr";
    const now = new Date(); now.setHours(0, 0, 0, 0);
    const S = { step: 0, who: null, kind: preset || null, day: null, time: null, view: new Date(now.getFullYear(), now.getMonth(), 1), reason: "", talk: "Beratungsgespräch am Telefon", consent: false, f: {} };
    // few, full steps: what (Probetraining only) → when (day + time on one screen) → who (+ consent)
    const STEPS = type === "probe" ? [["setup", "Dein Training"], ["slot", "Termin"], ["contact", ihr ? "Eure Daten" : "Deine Daten"]]
                                   : [["slot", "Termin"], ["contact", ihr ? "Eure Daten" : "Deine Daten"]];
    // [title, short fact shown right in the list, description shown under the field once chosen]
    const mins = () => (S.who === "Zu zweit" ? 120 : 90);
    const KINDS = [
      ["Probetraining mit Trainer", () => `ca. ${mins()} Min.`, () => `Mit Betreuung durch unser Team, ca. ${mins()} Minuten.`],
      ["Probetraining ohne Trainer", () => "Start alle 20 Min.", () => "Du trainierst selbst. Start alle 20 Minuten."],
      ["Nur Beratung", () => "ohne Training", () => "Gespräch mit unserem Team, ohne Training."],
    ];
    el.classList.add("booking");
    const key_ = () => STEPS[S.step][0];
    const done = (k) => (k === "setup" ? !!(S.who && S.kind) : k === "slot" ? !!(S.day && S.time) : false);

    function hintTime() {
      if (type === "probe") {
        if (S.kind === "Probetraining ohne Trainer") return "Startzeiten alle 20 Minuten.";
        if (S.kind === "Nur Beratung") return "Beratungstermine zu den Zeiten unserer Trainer.";
        if (S.kind === "Probetraining mit Trainer") return S.who === "Zu zweit" ? "Dauer ca. 120 Minuten." : "Dauer ca. 90 Minuten.";
      }
      return C.hint || "Termine alle 30 Minuten.";
    }
    const when = () => (S.day ? `${fmtDay(S.day)}${S.time ? `, ${S.time} Uhr` : ""}` : "");
    function summary() {
      const bits = [];
      if (type === "probe" && S.kind) bits.push(esc(S.kind) + (S.who ? ` · ${esc(S.who)}` : ""));
      if (S.day) bits.push(`<b>${when()}</b>`);
      if (type === "alpha" && S.reason) bits.push(esc(S.reason));
      if (type === "bgm" && S.day) bits.push(esc(S.talk));
      return bits.length ? bits.join(" · ") : (ihr ? "Noch kein Termin gewählt." : "Noch nichts gewählt.");
    }

    function calendar() {
      const v = S.view, y = v.getFullYear(), mo = v.getMonth(), hol = holidays(y);
      const first = (new Date(y, mo, 1).getDay() + 6) % 7, len = new Date(y, mo + 1, 0).getDate();
      let cells = DAYS_SHORT.map((d) => `<span class="dow" aria-hidden="true">${d}</span>`).join("");
      for (let i = 0; i < first; i++) cells += "<span></span>";
      for (let d = 1; d <= len; d++) {
        const dt = new Date(y, mo, d), past = dt < now, h = hol[key(dt)], isToday = +dt === +now;
        const sel = S.day && +S.day === +dt;
        let sr = fmtDay(dt) + (isToday ? " (heute)" : "");
        if (h) sr += `, Feiertag: ${h}, keine Termine`; else if (past) sr += ", keine Termine";
        cells += `<button type="button" data-date="${y}-${mo}-${d}" aria-label="${sr}" aria-pressed="${!!sel}"${past || h ? " disabled" : ""} class="${isToday ? "today" : ""}">${d}</button>`;
      }
      const minView = new Date(now.getFullYear(), now.getMonth(), 1);
      return `<div class="cal">
        <div class="cal-head"><button type="button" data-cal="-1" aria-label="Vorheriger Monat"${+v <= +minView ? " disabled" : ""}>${I.arrowL}</button>
        <span class="cal-month" aria-live="polite">${MONTHS[mo]} ${y}</span><button type="button" data-cal="1" aria-label="Nächster Monat">${I.arrow}</button></div>
        <div class="cal-grid">${cells}</div>
        <p class="cal-legend" aria-hidden="true"><span><i class="free"></i>Frei</span><span><i class="sel"></i>Gewählt</span><span><i class="today"></i>Heute</span></p></div>`;
    }
    function slots() {
      if (!S.day) return `<div class="bk-empty"><p>${ihr ? "Wählt zuerst einen Tag." : "Wähle zuerst einen Tag."}</p><p class="muted mt-8">Danach erscheinen hier die freien Uhrzeiten.</p></div>`;
      const we = (S.day.getDay() + 6) % 7 >= 5;
      let list = C.slots(we);
      if (type === "probe" && S.kind === "Probetraining ohne Trainer") { list = []; const end = we ? 760 : 1060; for (let t = 600; t <= end; t += 20) list.push(`${Math.floor(t / 60)}:${String(t % 60).padStart(2, "0")}`); }
      const isToday = +S.day === +now, nowMin = new Date().getHours() * 60 + new Date().getMinutes();
      const btn = (t) => { const [h, m] = t.split(":").map(Number); const past = isToday && h * 60 + m <= nowMin;
        return `<button type="button" data-time="${t}" aria-pressed="${S.time === t}"${past ? " disabled" : ""}>${t}</button>`; };
      const hr = (t) => Number(t.split(":")[0]);
      const groups = [["Vormittag", (t) => hr(t) < 12], ["Nachmittag", (t) => hr(t) >= 12 && hr(t) < 17], ["Abend", (t) => hr(t) >= 17]]
        .map(([n, f]) => [n, list.filter(f)]).filter(([, l]) => l.length);
      const html = groups.map(([n, l]) => `<div class="slot-group"><p class="slot-label">${n}</p><div class="slots" role="group" aria-label="${n}">${l.map(btn).join("")}</div></div>`).join("");
      return `<p class="bk-sub">Freie Zeiten am <b>${fmtDay(S.day)}</b></p><p class="hint">${hintTime()}</p>${html}`;
    }
    const field = (name, label, type2 = "text", req = true, extra = "") => `
      <div class="field" data-field="${name}"><label for="${id}-${name}">${label}${req ? "" : ' <span class="opt">optional</span>'}</label>
      <input id="${id}-${name}" name="${name}" type="${type2}" value="${esc(S.f[name] || "")}" ${req ? "required aria-required=\"true\"" : ""} ${extra} autocomplete="${{ name: "name", email: "email", tel: "tel", company: "organization" }[name] || "on"}">
      <span class="err-msg" id="${id}-${name}-e"></span></div>`;

    const pick = (set, label, opts, hint = "") => `<div class="field" data-field="${set}">${dropdown({ id: `${id}-${set}`, name: set, label, value: S[set] || "", opts })}
        <span class="err-msg" id="${id}-${set}-e"></span>${hint ? `<p class="bk-kind-hint">${hint}</p>` : ""}</div>`;
    function stepSetup() { // two dropdowns: short step, the button stays in view
      const k = KINDS.find(([o]) => o === S.kind);
      return `<div class="field-grid bk-setup">${pick("who", "Kommst du alleine oder zu zweit?", [["Alleine", "nur ich"], ["Zu zweit", "mit Begleitung"]])}${pick("kind", "Was möchtest du?", KINDS.map(([o, m]) => [o, m()]), k ? k[2]() : "")}</div>`;
    }
    function stepSlot() {
      return `<div class="bk-slot"><div><p class="bk-q">Tag wählen</p>${calendar()}<span class="err-msg" data-err="day"></span></div>
        <div class="bk-times${S.day ? "" : " is-off"}"><p class="bk-q">Uhrzeit wählen</p>${slots()}<span class="err-msg" data-err="time"></span></div></div>`;
    }
    function stepContact() {
      const recap = `<div class="bk-recap"><div><p class="label muted">${ihr ? "Euer" : "Dein"} Wunschtermin</p><p class="mt-8">${summary()}</p></div></div>`;
      let h = "";
      if (type === "bgm") {
        h = `<div class="field-grid">${field("name", "Ansprechpartner") + field("company", "Firmenname") + field("email", "E-Mail", "email") + field("tel", "Telefon", "tel")}</div>
          <div class="field-grid"><div class="field"><label for="${id}-talk">Gesprächsart</label><select id="${id}-talk" data-talk><option${S.talk === "Beratungsgespräch am Telefon" ? " selected" : ""}>Beratungsgespräch am Telefon</option><option${S.talk === "Videocall per Google Meet" ? " selected" : ""}>Videocall per Google Meet</option></select></div></div>
          <div class="field"><label for="${id}-msg">Gibt es noch etwas, das wir wissen sollten? <span class="opt">optional</span></label><textarea id="${id}-msg" name="msg" placeholder="z. B. Anzahl der Mitarbeitenden oder Schichtzeiten">${esc(S.f.msg || "")}</textarea></div>`;
      } else {
        // one row on desktop: name, e-mail (required, we confirm by mail), phone (optional)
        h = `<div class="field-grid fg-3">${field("name", "Name") + field("email", "E-Mail-Adresse", "email") + field("tel", "Telefon", "tel", false, 'placeholder="für Rückfragen"')}</div>`;
        if (type === "alpha") {
          h += `<div class="field" data-field="reason"><label for="${id}-reason">Termingrund</label><select id="${id}-reason" data-reason required><option value="" disabled hidden${S.reason ? "" : " selected"}>Bitte auswählen</option>
            ${["Beratungstermin", "Anwendung buchen"].map((o) => `<option${S.reason === o ? " selected" : ""}>${o}</option>`).join("")}</select><span class="err-msg"></span></div>`;
        }
      }
      const consent = `<div class="field consent" data-field="consent"><label class="check"><input type="checkbox" id="${id}-consent" data-consent${S.consent ? " checked" : ""} required aria-required="true">
        <span>${ihr ? "Wir haben" : "Ich habe"} die <a class="textlink" href="#datenschutz">Datenschutzerklärung</a> und die <a class="textlink" href="#agb">AGB</a> gelesen und ${ihr ? "sind" : "bin"} einverstanden, dass ${ihr ? "unsere" : "meine"} Angaben zur Bearbeitung der Anfrage gespeichert werden.</span></label>
        <span class="err-msg" id="${id}-consent-e"></span></div>`;
      return recap + `<div class="bk-fields">${h}</div>` + consent;
    }
    function body() { const k = key_(); return k === "setup" ? stepSetup() : k === "slot" ? stepSlot() : stepContact(); }

    function render(focus) {
      const last = S.step === STEPS.length - 1;
      const steps = STEPS.map(([, t], i) => `<li class="${i < S.step ? "done" : i === S.step ? "current" : ""}"><span class="no">${i < S.step ? I.check : i + 1}</span><span class="t">${t}</span></li>`).join("");
      const nextName = last ? "" : { slot: "Termin wählen", contact: ihr ? "Eure Daten" : "Deine Daten" }[STEPS[S.step + 1][0]];
      el.innerHTML = `
        <div class="bk-head"><h3 class="sr-only">Schritt ${S.step + 1} von ${STEPS.length}: ${STEPS[S.step][1]}</h3>
          <ol class="bk-steps" aria-hidden="true">${steps}</ol></div>
        <div class="bk-body" tabindex="-1">${body()}</div>
        <div class="bk-foot"><div class="btn-row">${S.step ? `<button type="button" class="btn btn-secondary" data-back>${I.arrowL} Zurück</button>` : ""}
          <button type="button" class="btn btn-primary btn-lg" data-next>${last ? "Termin anfragen" : `Weiter: ${nextName}`} ${I.arrow}</button></div></div>`;
      if (focus) $(".bk-body", el).focus({ preventScroll: true });
    }
    function setErr(name, msg) {
      const f = $(`[data-field="${name}"]`, el), sp = f ? $(".err-msg", f) : $(`[data-err="${name}"]`, el);
      if (f) f.classList.toggle("err", !!msg);
      if (sp) { sp.textContent = msg; sp.classList.toggle("show", !!msg); }
      const inp = f && $("input:not([type=hidden]),select,.dd-btn", f); if (inp) { inp.setAttribute("aria-invalid", !!msg); if (msg) inp.setAttribute("aria-describedby", sp.id || ""); }
      return !msg;
    }
    function readFields() { $$("input[name],textarea[name]", el).forEach((i) => (S.f[i.name] = i.value.trim())); const c = $("[data-consent]", el); if (c) S.consent = c.checked; }
    function validate() {
      const k = key_();
      if (k === "setup") { const a = setErr("who", S.who ? "" : "Bitte wähle aus, ob du alleine oder zu zweit kommst."); const b = setErr("kind", S.kind ? "" : "Bitte wähle aus, was du möchtest."); if (!(a && b)) $(".err .dd-btn", el)?.focus(); return a && b; }
      if (k === "slot") { const a = setErr("day", S.day ? "" : E.day); const b = setErr("time", !S.day ? "" : S.time ? "" : E.time); return a && b; }
      readFields();
      let ok = setErr("name", S.f.name ? "" : E.name);
      if (type === "bgm") ok = setErr("company", S.f.company ? "" : "Bitte den Firmennamen eingeben.") && ok;
      const needEmail = true, needTel = type === "bgm";
      if (needEmail) ok = setErr("email", !S.f.email ? E.email : emailErr(S.f.email)) && ok;
      if (needTel) ok = setErr("tel", !S.f.tel ? E.tel : telErr(S.f.tel)) && ok;
      if (!needTel && S.f.tel && /[^\d\s+/]/.test(S.f.tel)) ok = setErr("tel", telErr(S.f.tel)) && ok;
      if (type === "alpha") ok = setErr("reason", S.reason ? "" : "Bitte wähle einen Termingrund aus.") && ok;
      ok = setErr("consent", S.consent ? "" : (ihr ? "Bitte bestätigt den Datenschutzhinweis, damit wir die Anfrage bearbeiten dürfen." : "Bitte bestätige den Datenschutzhinweis, damit wir deine Anfrage bearbeiten dürfen.")) && ok;
      if (!ok) { const f = $(".err input:not([type=hidden]), .err select, .err .dd-btn", el); if (f) f.focus(); }
      return ok;
    }
    function submit() {
      const btn = $("[data-next]", el);
      btn.classList.add("is-loading"); btn.disabled = true; btn.innerHTML = 'Wird gesendet … <span class="sr-only">Anfrage wird gesendet</span>';
      setTimeout(() => {
        const first = esc((S.f.name || "").split(" ")[0]);
        const mail = esc(S.f.email || "");
        const conf = ihr ? `Die Bestätigung bekommt ihr per E&#8209;Mail${mail ? ` an <b>${mail}</b>` : ""}.` : `Die Bestätigung bekommst du per E&#8209;Mail${mail ? ` an <b>${mail}</b>` : ""}.`;
        const NEXT = {
          probe: [conf, "Bring Sportkleidung, saubere Hallenschuhe, ein Handtuch und etwas zu trinken mit.", "Melde dich vor Ort am Empfang. Wir zeigen dir alles."],
          alpha: [conf, "Melde dich vor Ort am Empfang. Eine Anwendung dauert etwa 30 Minuten."],
          reha: [conf, "Bring deine Verordnung, Sportkleidung, saubere Hallenschuhe, ein Handtuch und etwas zu trinken mit.", "Melde dich vor Ort am Empfang."],
          bgm: [conf, S.talk.startsWith("Video") ? "Den Link zum Google Meet bekommt ihr mit der Bestätigung." : "Zum Termin rufen wir euch unter der angegebenen Nummer an.", "Im Gespräch klären wir Bedarf, Angebot und den passenden Steuerweg."],
        }[type];
        const rows = [["Wunschtermin", when()]];
        if (type === "probe") rows.push(["Training", esc(S.kind || "")], ["Begleitung", esc(S.who || "")]);
        if (type === "alpha") rows.push(["Grund", esc(S.reason)]);
        if (type === "reha") rows.push(["Angebot", "Rehasport"]);
        if (type === "bgm") rows.push(["Gespräch", esc(S.talk)], ["Firma", esc(S.f.company || "")]);
        rows.push(["Name", esc(S.f.name || "")]);
        el.innerHTML = `<div class="bk-done" role="status" tabindex="-1">
          <div class="bk-done-head"><span class="bk-done-ic">${I.check}</span><p>Anfrage gesendet</p></div>
          <div class="bk-done-body">
            <div class="bk-done-main">
              <h3 class="h3">Danke${first ? `, ${first}` : ""}! ${ihr ? "Eure" : "Deine"} Anfrage ist bei uns.</h3>
              <p class="bk-done-lead">Wir prüfen ${ihr ? "euren" : "deinen"} Wunschtermin und bestätigen ihn so schnell wie möglich.</p>
              <p class="label muted bk-done-k">So geht es weiter</p>
              <ol class="bk-next">${NEXT.map((t, i) => `<li><span>${i + 1}</span><p>${t}</p></li>`).join("")}</ol>
            </div>
            <dl class="bk-done-card">${rows.filter((r) => r[1]).map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl>
          </div>
          <div class="bk-done-foot"><p>Termin passt doch nicht? ${ihr ? "Ruft uns" : "Ruf uns"} an unter <a class="textlink" href="${CONTACT.telHref}">${CONTACT.tel}</a> ${ihr ? "oder schreibt" : "oder schreib"} per <a class="textlink" href="${CONTACT.waHref}" target="_blank" rel="noopener">WhatsApp</a>.</p></div>
        </div>`;
        $(".bk-done", el).focus();
      }, 900);
    }
    el.addEventListener("click", (e) => {
      const t = e.target.closest("button"); if (!t || t.disabled) return;
      if (t.dataset.set) { S[t.dataset.set] = t.dataset.val; if (t.dataset.set === "kind") S.time = null; render(); $(`[data-set="${t.dataset.set}"][data-val="${t.dataset.val}"]`, el)?.focus(); return; }
      if (t.dataset.cal) { S.view = new Date(S.view.getFullYear(), S.view.getMonth() + Number(t.dataset.cal), 1); render(); $(`[data-cal="${t.dataset.cal}"]`, el)?.focus(); return; }
      if (t.dataset.date) {
        const [y, m, d] = t.dataset.date.split("-").map(Number); S.day = new Date(y, m, d); S.time = null; render(); $(`[data-date="${t.dataset.date}"]`, el)?.focus();
        const tm = $(".bk-times", el); if (tm && matchMedia("(max-width: 899px)").matches) tm.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }
      if (t.dataset.time) { S.time = t.dataset.time; render(); $(`[data-time="${t.dataset.time}"]`, el)?.focus(); return; }
      if (t.dataset.step != null) { readFields(); S.step = Number(t.dataset.step); render(true); return; }
      if (t.hasAttribute("data-back")) { readFields(); S.step = Math.max(0, S.step - 1); render(true); return; }
      if (t.hasAttribute("data-next")) {
        if (!validate()) return;
        if (S.step === STEPS.length - 1) submit(); else { S.step++; render(true); el.scrollIntoView({ behavior: "smooth", block: "start" }); }
      }
    });
    el.addEventListener("dd-change", (e) => { // setup dropdowns
      const k = e.detail.name; if (k !== "who" && k !== "kind") return;
      S[k] = e.detail.value; if (k === "kind") S.time = null; render(); $(`[data-dd="${k}"] .dd-btn`, el)?.focus();
    });
    el.addEventListener("change", (e) => {
      if (e.target.matches("[data-reason]")) { S.reason = e.target.value; }
      if (e.target.matches("[data-talk]")) { S.talk = e.target.value; }
      if (e.target.matches("[data-consent]")) { S.consent = e.target.checked; if (S.consent) setErr("consent", ""); }
    });
    render();
  }

  /* ---------------------------------------------------------- contact form */
  function contactForm() {
    return `<form class="cell" novalidate data-contact>
      <div class="field" data-field="name"><label for="cf-name">Name</label><input id="cf-name" name="name" autocomplete="name" required><span class="err-msg" id="cf-name-e"></span></div>
      <div class="field" data-field="email"><label for="cf-email">E-Mail</label><input id="cf-email" name="email" type="email" autocomplete="email" required><span class="err-msg" id="cf-email-e"></span></div>
      <div class="field" data-field="msg"><label for="cf-msg">Anliegen</label><textarea id="cf-msg" name="msg" required></textarea><span class="err-msg" id="cf-msg-e"></span></div>
      <p class="bk-legal">Mit dem Absenden nimmst du unsere Datenschutzerklärung zur Kenntnis. Deine Angaben nutzen wir nur, um dein Anliegen zu beantworten.</p>
      <div class="btn-row mt-24"><button class="btn btn-primary" type="submit">Senden ${I.arrow}</button></div></form>`;
  }
  document.addEventListener("submit", (e) => {
    const f = e.target.closest("[data-contact]"); if (!f) return;
    e.preventDefault();
    const v = (n) => f.elements[n].value.trim();
    const set = (n, m) => { const w = $(`[data-field="${n}"]`, f); w.classList.toggle("err", !!m); $(".err-msg", w).textContent = m; f.elements[n].setAttribute("aria-invalid", !!m); f.elements[n].setAttribute("aria-describedby", `cf-${n}-e`); return !m; };
    let ok = set("name", v("name") ? "" : "Bitte gib deinen Namen ein.");
    ok = set("email", !v("email") ? "Bitte gib deine E-Mail-Adresse ein." : /^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(v("email")) ? "" : "Die E-Mail-Adresse ist unvollständig, zum Beispiel fehlt das @ oder die Endung.") && ok;
    ok = set("msg", v("msg") ? "" : "Bitte beschreibe kurz dein Anliegen.") && ok;
    if (!ok) { $(".err input, .err textarea", f).focus(); return; }
    const b = $("button[type=submit]", f); b.classList.add("is-loading"); b.textContent = "Wird gesendet";
    setTimeout(() => { f.innerHTML = `<div class="bk-success" role="status" tabindex="-1"><span class="stamp">Eingegangen</span><p class="h3">Danke! Wir melden uns bei dir.</p><div class="btn-row mt-24"><button class="btn btn-primary" type="button" data-close>Schließen ${I.arrow}</button></div></div>`; $(".bk-success", f).focus(); }, 800);
  });

  /* ---------------------------------------------------------- contact page form: topic first, then the fields that topic needs */
  const TOPICS = [
    ["allgemein", "Allgemeine Frage", "Alles rund ums Studio", "Was möchtest du wissen?"],
    ["probe", "Probetraining", "1 Tag kostenlos testen", "Wann hättest du Zeit? Mit oder ohne Trainer?"],
    ["freund", "Freund mitbringen", "Mitglieder werben Mitglieder", "Wen möchtest du mitbringen, und wann passt es euch?"],
    ["mitglied", "Mitgliedschaft & Preise", "Tarife und Studiowechsel", "Zum Beispiel: Welcher Tarif passt zu mir? Wie klappt der Wechsel?"],
    ["reha", "Rehasport & Zuschüsse", "Krankenkasse und Rentenversicherung", "Zum Beispiel: Ich habe eine Verordnung. Wie geht es weiter?"],
    ["firma", "Firmenfitness", "Angebote für Unternehmen", "Wie viele Mitarbeitende, und was ist euch wichtig?"],
  ];
  const TOPIC_HINT = {
    probe: 'Am schnellsten geht es online: <a class="textlink" href="probetraining.html">Probetraining direkt buchen</a>.',
    freund: "Für jedes neue Mitglied, das du mitbringst, bekommst du einen Gutschein über bis zu 49&nbsp;€.",
    mitglied: 'Alle Tarife und Aktionen findest du unter <a class="textlink" href="preise.html">Preise</a>.',
    reha: 'Mit ärztlicher Verordnung zahlt deine Krankenkasse den Rehasport. Auch Präventionskurse mit Zuschuss und die Reha-Nachsorge der Rentenversicherung sind möglich. <a class="textlink" href="rehasport.html">Mehr zum Rehasport</a>',
    firma: 'Mehr zu unseren Angeboten findest du unter <a class="textlink" href="firmenfitness.html">Firmenfitness</a>.',
  };
  const REHA_OPTS = ["Rehasport mit ärztlicher Verordnung", "Präventionskurs mit Zuschuss der Krankenkasse", "Reha-Nachsorge der Rentenversicherung", "Weiß ich noch nicht"];
  function contactPage(el) {
    const q = new URLSearchParams(location.search).get("thema");
    const S = { topic: TOPICS.some(([k]) => k === q) ? q : "allgemein", f: {} };
    const read = () => $$("input[name],textarea[name],select[name]", el).forEach((i) => (S.f[i.name] = i.value));
    const val = (n) => esc(S.f[n] || "");
    const fld = (n, label, req, type = "text", ac = "on", extra = "") => `<div class="field" data-field="${n}"><label for="cp-${n}">${label}${req ? "" : ' <span class="opt">optional</span>'}</label>
      <input id="cp-${n}" name="${n}" type="${type}" autocomplete="${ac}" value="${val(n)}"${req ? ' required aria-required="true"' : ""} ${extra}><span class="err-msg" id="cp-${n}-e"></span></div>`;
    function render(focusTopic) {
      const t = TOPICS.find(([k]) => k === S.topic);

      let extra = "";
      if (S.topic === "freund") extra = fld("friend", "Name deiner Begleitung", false);
      if (S.topic === "firma") extra = fld("company", "Firma", true, "text", "organization");
      if (S.topic === "reha") extra = `<div class="field" data-field="reha"><label for="cp-reha">Wofür interessierst du dich? <span class="opt">optional</span></label>
        <select id="cp-reha" name="reha">${REHA_OPTS.map((o) => `<option${S.f.reha === o ? " selected" : ""}>${o}</option>`).join("")}</select></div>`;
      el.innerHTML = `<form class="cform" novalidate>
        <div class="field" data-field="topic">${dropdown({ id: "cp-topic", name: "topicTitle", label: "Worum geht es?", req: false, value: t[1], opts: TOPICS.map(([, title, desc]) => [title, desc]) })}</div>
        ${TOPIC_HINT[S.topic] ? `<p class="cform-hint">${TOPIC_HINT[S.topic]}</p>` : ""}
        <div class="cform-fields">
          <div class="field-grid">${fld("name", "Name", true, "text", "name")}${fld("email", "E-Mail", true, "email", "email")}</div>
          <div class="field-grid">${fld("tel", "Telefon", false, "tel", "tel")}${extra || "<div></div>"}</div>
          <div class="field" data-field="msg"><label for="cp-msg">Nachricht</label><textarea id="cp-msg" name="msg" required aria-required="true" placeholder="${t[3]}">${val("msg")}</textarea><span class="err-msg" id="cp-msg-e"></span></div>
          <p class="bk-legal">Mit dem Absenden nimmst du unsere Datenschutzerklärung zur Kenntnis. Deine Angaben nutzen wir nur, um dein Anliegen zu beantworten.</p>
          <div class="btn-row mt-24"><button class="btn btn-primary btn-lg" type="submit">Nachricht senden ${I.arrow}</button></div></div>
      </form>`;
      if (focusTopic) $("#cp-topic", el)?.focus();
    }
    el.addEventListener("dd-change", (e) => { // topic dropdown: update hint, extra field and placeholder
      if (e.detail.name !== "topicTitle") return;
      read(); S.topic = (TOPICS.find(([, title]) => title === e.detail.value) || TOPICS[0])[0]; render(true);
    });
    el.addEventListener("submit", (e) => {
      e.preventDefault(); read();
      const f = $("form", el);
      const set = (n, m) => { const w = $(`[data-field="${n}"]`, f); if (!w) return true; w.classList.toggle("err", !!m); const sp = $(".err-msg", w); sp.textContent = m; sp.classList.toggle("show", !!m); const i = $("input,textarea", w); i.setAttribute("aria-invalid", !!m); i.setAttribute("aria-describedby", `cp-${n}-e`); return !m; };
      const v = (n) => (S.f[n] || "").trim();
      let ok = set("name", v("name") ? "" : "Bitte gib deinen Namen ein.");
      ok = set("email", !v("email") ? "Bitte gib deine E-Mail-Adresse ein, damit wir antworten können." : emailErr(v("email"))) && ok;
      if (v("tel")) ok = set("tel", telErr(v("tel"))) && ok;
      if (S.topic === "firma") ok = set("company", v("company") ? "" : "Bitte gib den Namen der Firma ein.") && ok;
      ok = set("msg", v("msg") ? "" : "Bitte schreib kurz, worum es geht.") && ok;
      if (!ok) { $(".err input, .err textarea", f)?.focus(); return; }
      const btn = $("button[type=submit]", f); btn.classList.add("is-loading"); btn.disabled = true; btn.textContent = "Wird gesendet …";
      const topic = TOPICS.find(([k]) => k === S.topic)[1];
      setTimeout(() => { el.innerHTML = `<div class="bk-success" role="status" tabindex="-1"><span class="stamp">Eingegangen</span><h2 class="h3">Danke, ${esc(v("name").split(" ")[0])}! Wir melden uns bei dir.</h2><p class="mt-12 muted">Thema: ${topic}</p></div>`; $(".bk-success", el).focus(); }, 800);
    });
    render();
  }

  /* ---------------------------------------------------------- modals */
  const MODALS = {
    kontakt: () => ({ title: "Kontakt", cls: "narrow", html: contactForm() }),
    kursplan: () => ({ title: "Kursplan", cls: "wide", html: `<div data-kursplan></div>` }),
    preise: () => ({ title: "Mitgliedschaft & Preise", cls: "wide", html: '<iframe class="embed" src="preise.html?embed=1" title="Mitgliedschaft & Preise"></iframe>' }),
    video: (t) => ({ title: t.dataset.title || "Video", cls: "wide video", html: `<video controls playsinline preload="metadata" poster="${t.dataset.poster || ""}" style="width:100%;max-height:78vh;background:#000"><source src="${t.dataset.src}" type="video/mp4"></video>
      <p class="cell small" style="color:#CFC9BD">Falls das Video nicht startet: Datei <code>${t.dataset.src}</code> ablegen (liegt im Drive-Ordner „Bilder/videos“).</p>` }),
  };
  let lastFocus = null;
  function openModal(kind, trigger) {
    const cfg = MODALS[kind](trigger);
    lastFocus = trigger;
    const m = document.createElement("div");
    m.className = `modal open ${cfg.cls.includes("video") ? "video" : ""}`;
    m.setAttribute("role", "dialog"); m.setAttribute("aria-modal", "true"); m.setAttribute("aria-label", cfg.title);
    m.innerHTML = `<div class="scrim" data-close></div><div class="sheet ${cfg.cls}"><div class="sheet-head"><span class="label">${cfg.title}</span><button class="x" type="button" data-close aria-label="Schließen">${I.x}</button></div>${cfg.html}</div>`;
    document.body.appendChild(m); document.body.classList.add("locked");
    hydrate(m);
    $(".x", m).focus();
  }
  function closeModal(m) {
    m.remove();
    if (!$(".modal.open") && !$(".menu-sheet.open")) document.body.classList.remove("locked");
    if (lastFocus && document.contains(lastFocus)) lastFocus.focus();
  }

  /* ---------------------------------------------------------- shared content blocks */
  const BLOCKS = {
    membership(el) {
      const idx = el.dataset.idx || "", title = el.dataset.title || "Werde Teil der Alten Fabrik", intro = el.dataset.intro || "";
      return `<section class="band frame-box" aria-labelledby="mem-h">
  <div class="wrap">
    <div class="section-head"><div><h2 id="mem-h">${title}</h2></div>
      <div><p class="measure">${intro || "Zwei Laufzeiten und ein Tarif für Schüler und Studenten."}</p></div></div>
    <div class="tariffs">
      <div class="tariff"><div class="tariff-top"><h3 class="label muted">Schüler & Studenten</h3><span class="term">12 Monate</span></div><p class="price num">44,90 €<small>im Monat</small></p></div>
      <div class="tariff"><div class="tariff-top"><h3 class="label muted">Standard</h3><span class="term">12 Monate</span></div><p class="price num">69,90 €<small>im Monat</small></p></div>
      <div class="tariff featured"><div class="tariff-top"><h3 class="label" style="color:var(--yellow)">Günstigster Monatsbeitrag</h3><span class="term">24 Monate</span></div><p class="price num">59,90 €<small>im Monat</small></p></div>
    </div>
    <div class="grid g-53 ruled" style="border-top:var(--line) solid var(--rule)">
      <div class="cell-lg"><h3 class="h3">In allen Tarifen enthalten ist:</h3>
        <ul class="diamonds plain mt-16 measure">
          <li>Regelmäßige Trainingsplanerstellung und Ernährungsberatung</li>
          <li>Körperanalyse alle 3 Monate</li>
          <li>Alle Kurse inklusive: Rückenschule, Yoga, Qigong und mehr</li>
          <li>Zugang mit Mitgliedsband: Mo–Fr 7–23 Uhr, Sa/So 7–18 Uhr</li>
          <li>Betreuung durch das Team: Mo–Fr 8–20 Uhr, Sa/So 8–13 Uhr</li>
          <li>Finnische Sauna mit Ruheraum</li>
          <li>Getränkeflat</li>
          <li>Kostenloses WLAN</li>
          <li>Kostenlose Parkplätze vor der Tür</li>
        </ul></div>
      <div class="cell-lg stack-between">
        <p class="mem-fee">Bei Vertragsbeginn zahlst du einmalig eine Aufnahmegebühr von 98&nbsp;€, für Schüler und Studenten 49&nbsp;€.</p>
        <a class="btn btn-primary btn-lg" href="probetraining.html">Probetraining vereinbaren ${I.arrow}</a>
      </div>
    </div>
  </div>
</section>
${BLOCKS.offers({ dataset: { anchor: el.dataset.offersAnchor || "" } })}`;
    },
    // Sauna hours: one component, open days only (closed days are left out on purpose)
    sauna(el) {
      const W = [["Mo", "Montag", ["10:00–14:00", "17:30–19:30"]], ["Di", "Dienstag", ["9:30–12:00", "17:30–19:30"], "women"],
        ["Fr", "Freitag", ["16:00–19:30"]], ["Sa", "Samstag", ["10:00–13:00"]]];
      const rows = W.map(([d, long, slots, women]) => `<li><abbr title="${long}">${d}</abbr><div class="slots-row">${slots.map((t) => `<span class="slot">${t}</span>`).join("")}<span class="sr-only"> Uhr</span>${women ? `<span class="hours-badge members sauna-women">${I.female}Nur Frauen</span>` : ""}</div></li>`).join("");
      return `<ul class="sauna-week ${el.dataset.class || ""}" aria-label="Saunazeiten">${rows}</ul>`;
    },
    // Sauna section: photo + intro + opening hours. Same on homepage and Preise.
    saunaSection() {
      return `<section class="band paper-2" aria-labelledby="sauna-h">
    <div class="wrap feature">
      <div class="photo fill ch-br" data-reveal><img src="assets/img/sauna.jpg" alt="Finnische Sauna mit Ruheraum und Liegen" loading="lazy"></div>
      <div class="cell-lg stack-between">
        <div>
          <h2 id="sauna-h">Erst trainieren, dann Sauna</h2>
          <p class="mt-24 measure">Finnische Sauna mit Ruheraum, inklusive für alle Mitglieder. Aufgüsse machst du selbst, so oft du willst.</p>
        </div>
        <div class="measure"><p class="label">Unsere Saunazeiten</p>
        ${BLOCKS.sauna({ dataset: {} })}</div>
      </div>
    </div>
  </section>`;
    },
    // Alpha Cooling prices: one list, used on Preise (extras) and on the Alpha Cooling page
    // Google reviews: one component, used on the homepage and on the Alpha Cooling page (no second, made-up review section)
    reviews() {
      return `<section class="band frame-box" aria-labelledby="rev-h">
    <div class="wrap">
      <div class="cell-lg reviews-head"><h2 id="rev-h">Das sagen unsere Mitglieder</h2>
        <div class="reviews-side">
        <div class="rating"><span class="rating-num num">4,7</span><span><span class="stars" data-stars="4.7" role="img" aria-label="4,7 von 5 Sternen"></span><span class="small muted rating-src">aus über 160 Google-Bewertungen</span></span></div>
        <div class="arrows"><button type="button" data-scroll="rev-track" data-dir="-1" aria-label="Vorherige Bewertung" data-icon="arrowL"></button><button type="button" data-scroll="rev-track" data-dir="1" aria-label="Nächste Bewertung" data-icon="arrow"></button></div></div></div>
      <div class="reviews-track" id="rev-track" tabindex="0" aria-label="Bewertungen, horizontal scrollbar">
        <figure class="review"><blockquote>Alle Trainer haben ein offenes Ohr für Sorgen und Probleme. […] Ich fühl mich dort gut aufgehoben.</blockquote><figcaption><span class="stars" data-stars role="img" aria-label="5 von 5 Sternen"></span><p class="review-meta"><b>Ulrike G.</b><span>Google-Bewertung · vor 2 Jahren</span></p></figcaption></figure>
        <figure class="review"><blockquote>Familiär und alles zu fairen Preisen. Ich bin seit Jahren sehr zufrieden.</blockquote><figcaption><span class="stars" data-stars role="img" aria-label="5 von 5 Sternen"></span><p class="review-meta"><b>Tobias B.</b><span>Google-Bewertung · vor 7 Jahren</span></p></figcaption></figure>
        <figure class="review"><blockquote>Sehr zu empfehlen. Das Team ist super nett und kompetent. Ich geh gern dort hin und würde es jederzeit weiterempfehlen</blockquote><figcaption><span class="stars" data-stars role="img" aria-label="5 von 5 Sternen"></span><p class="review-meta"><b>Brina F.</b><span>Google-Bewertung · vor 9 Jahren</span></p></figcaption></figure>
        <figure class="review"><blockquote>Tolles Studio und sehr kompetente und freundliche Trainer!</blockquote><figcaption><span class="stars" data-stars role="img" aria-label="5 von 5 Sternen"></span><p class="review-meta"><b>Selina W.</b><span>Google-Bewertung · vor 2 Jahren</span></p></figcaption></figure>
        <figure class="review"><blockquote>familiäre, lockere Atmosphäre, fühle mich sehr wohl dort</blockquote><figcaption><span class="stars" data-stars role="img" aria-label="5 von 5 Sternen"></span><p class="review-meta"><b>Steffi S.</b><span>Google-Bewertung · vor 7 Jahren</span></p></figcaption></figure>
        <figure class="review"><blockquote>Super Fitnessstudio, tolle Trainer, man fühlt sich mega wohl kann es nur empfehlen egal welches Alter es ist für jeden was dabei</blockquote><figcaption><span class="stars" data-stars role="img" aria-label="5 von 5 Sternen"></span><p class="review-meta"><b>Alisa M.-H.</b><span>Google-Bewertung · vor 6 Jahren</span></p></figcaption></figure>
        <figure class="review"><blockquote>Sehr gutes Studio, top ausgestattet mit freundlichem und kompetenten Personal, familiäre Stimmung, wo man sich wohl fühlt</blockquote><figcaption><span class="stars" data-stars role="img" aria-label="5 von 5 Sternen"></span><p class="review-meta"><b>Chrissy D.</b><span>Google-Bewertung · vor 4 Jahren</span></p></figcaption></figure>
        <figure class="review"><blockquote>Schönes kleines Fitnessstudio. Ganz liebe Trainer, alles was man braucht und ein fairer Preis.</blockquote><figcaption><span class="stars" data-stars role="img" aria-label="5 von 5 Sternen"></span><p class="review-meta"><b>Frau Kohli</b><span>Google-Bewertung · vor 2 Jahren</span></p></figcaption></figure>
      </div>
    </div>
  </section>`;
    },
    alphaPrices(el) {
      return `<dl class="rows-list ${el.dataset.class || ""}">
        <div><dt>Mitglieder<span>10 Anwendungen · 13,90&nbsp;€ pro Anwendung</span></dt><dd class="num">139&nbsp;€</dd></div>
        <div><dt>Nicht-Mitglieder<span>10 Anwendungen · 15,90&nbsp;€ pro Anwendung</span></dt><dd class="num">159&nbsp;€</dd></div>
      </dl>`;
    },
    // Extras: every extra uses the same card anatomy (label, title, one sentence, facts as rows, one action);
    // both cards share rows so everything lines up side by side
    extras() {
      const card = (label, title, text, body, action) => `<article class="extra cell-lg">
        <h3 class="h3">${title}</h3><p class="measure">${text}</p>${body}${action}</article>`;
      const yes = (t) => `<div><dt>${t}</dt><dd class="yes">${I.check}<span>inklusive</span></dd></div>`;
      return `<section class="band" aria-labelledby="extra-h">
  <div class="wrap">
    <div class="section-head"><div><h2 id="extra-h">Extras für Mitglieder &amp; Nicht-Mitglieder</h2></div><div></div></div>
    <div class="grid g-2 ruled extras">
      ${card("Zubuchbar", "Alpha Cooling", "Sanfte Kälte über die Handflächen. Nicht im Beitrag enthalten, die erste Anwendung ist kostenlos.",
        BLOCKS.alphaPrices({ dataset: {} }),
        `<a class="btn btn-secondary" href="alpha-cooling.html">Mehr zu Alpha Cooling ${I.arrow}</a>`)}
      ${card("Ohne eigenen Vertrag", "Wellpass oder Epassi", "Check-in per App, zu den Betreuungszeiten Mo–Fr 8–20 Uhr und Sa/So 8–13 Uhr.",
        `<dl class="rows-list">${yes("Alle Kurse") + yes("Sauna") + yes("Alle Trainingsbereiche")}</dl>`,
        `<a class="btn btn-secondary" href="kontakt.html">Fragen zum Check-in ${I.arrow}</a>`)}
    </div>
  </div>
</section>`;
    },
    // Aktionen: the one offers component (Studiowechsel + Mitglieder werben). Used on its own (preise.html)
    // and after every membership block. data-anchor="aktionen" gives it the jump target.
    offers(el) {
      const id = el.dataset.anchor ? ` id="${el.dataset.anchor}"` : "";
      return `<section class="band dark corrugated offers-band"${id} aria-label="Aktionen">
  <div class="hazard" aria-hidden="true"></div>
  <div class="wrap">
    <div class="deals">
      <article class="deal">
        <p class="deal-k">Studiowechsel</p>
        <div class="deal-head"><p class="deal-fig">6 Monate</p><p class="deal-sub">beitragsfrei trainieren</p></div>
        <div class="deal-body"><h3 class="deal-t">Wechsel zu uns, ohne doppelt zu zahlen</h3>
          <p>Die Restlaufzeit in deinem alten Studio trainierst du bei uns kostenlos, bis zu 6&nbsp;Monate.</p>
          <p class="deal-cond">Voraussetzung: ein 12- oder 24-Monats-Vertrag bei uns und die Kündigungsbestätigung deines alten Studios.</p></div>
        <div class="deal-foot"><a class="btn btn-primary" href="probetraining.html">Jetzt wechseln ${I.arrow}</a></div>
      </article>
      <article class="deal">
        <p class="deal-k">Mitglieder werben Mitglieder</p>
        <div class="deal-head"><p class="deal-fig">bis 49&nbsp;€</p><p class="deal-sub">Gutschein pro neuem Mitglied</p></div>
        <div class="deal-body"><h3 class="deal-t">Bring jemanden mit</h3>
          <p>Für jedes neue Mitglied, das du mitbringst, bekommst du einen Gutschein über bis zu 49&nbsp;€.</p></div>
        <div class="deal-foot"><a class="btn btn-tertiary" href="kontakt.html?thema=freund">Freund anmelden ${I.arrow}</a></div>
      </article>
    </div>
  </div>
</section>`;
    },
    bgm(el) {
      const kurse = el.dataset.variant === "kurse", idx = el.dataset.idx || "";
      const cta = `<a class="btn btn-primary" href="erstgespraech.html">BGM-Angebot anfragen ${I.arrow}</a>`;
      // homepage/kurse teaser: hook, four key numbers, one contact – details live on firmenfitness.html
      return `<section class="band frame-h bgm-teaser" aria-labelledby="bgm-h">
  <div class="wrap">
    <div class="grid g-53 ruled bgm-top">
      <div class="cell-lg"><h2 id="bgm-h">${el.dataset.title || "Vorteile für Unternehmen"}</h2>
        <p class="mt-16 measure">Günstigere Mitgliedschaften für dein Team. Gesünder für die Leute, steuerlich gut fürs Unternehmen.</p>
        <div class="btn-row mt-32">${cta}<a class="btn btn-secondary" href="firmenfitness.html">Alle Details ${I.arrow}</a></div></div>
      <div class="cell-lg bgm-contact">
        <div class="photo bgm-photo"><img src="assets/img/charis.jpg" alt="Charis Mansfeld-Römer, Ansprechpartnerin für BGM" loading="lazy"></div>
        <div><p class="label muted">Deine Ansprechpartnerin</p><p class="h4 mt-8">Charis Mansfeld-Römer</p><p class="small muted mt-8">Leitung Gesundheitsmanagement</p></div></div>
    </div>
    <ul class="grid g-4 ruled on-dark bgm-facts">
      <li class="cell"><p class="fig"><span class="fig-pre">bis</span>50&nbsp;€</p><p class="small">im Monat steuer- und abgabenfrei als Sachbezug</p></li>
      <li class="cell"><p class="fig"><span class="fig-pre">ab</span>9&nbsp;€</p><p class="small">zahlen deine Mitarbeitenden im Monat</p></li>
      <li class="cell"><p class="fig"><span class="fig-pre">bis</span>600&nbsp;€</p><p class="small">pro Person und Jahr steuerfrei für Präventionskurse</p></li>
      <li class="cell"><p class="fig"><span class="fig-pre">Krankheitstage</span>14,6</p><p class="small">pro Person in Deutschland 2025</p></li>
    </ul>
  </div>
</section>`;
    },
    location(el) {
      const btns = el.dataset.buttons ? `<div class="btn-row btn-row-end mt-32"><a class="btn btn-secondary" href="alpha-cooling.html#termin">Alpha Cooling testen ${I.arrow}</a><a class="btn btn-primary" href="probetraining.html">Probetraining ${I.arrow}</a></div>` : "";
      return `<section class="band frame-h" aria-labelledby="loc-h" id="anfahrt">
  <div class="wrap"><div class="grid g-35 ruled">
    <div class="map"><iframe title="Karte: Alte Fabrik Köthen, Dessauer Str. 9-10, 06366 Köthen" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://maps.google.com/maps?q=Dessauer%20Str.%209-10%2C%2006366%20K%C3%B6then&z=16&output=embed"></iframe>
      <a class="pin-label" href="${CONTACT.maps}">Route in Google Maps planen ↗</a></div>
    <div class="cell-lg"><h2 id="loc-h">Damit du uns gut findest</h2>
      <address class="mt-24 h4" style="font-style:normal;font-weight:400">${CONTACT.street}<br>${CONTACT.city}</address>
      <div class="contact-btns mt-24"><a class="contact-line" href="${CONTACT.telHref}">${I.phone}${CONTACT.tel}</a><a class="contact-line" href="${CONTACT.waHref}">${I.wa}WhatsApp: ${CONTACT.wa}</a></div>
      <div class="grid g-2 mt-32" style="gap:32px">
        <table class="table-rows num open-end"><caption class="label hours-title">Betreut <span class="hours-badge">Für alle</span></caption><tr><th scope="row">Mo–Fr</th><td>8–20 Uhr</td></tr><tr><th scope="row">Sa–So</th><td>8–13 Uhr</td></tr></table>
        <table class="table-rows num open-end"><caption class="label hours-title">Training <span class="hours-badge members">Nur Mitglieder</span></caption><tr><th scope="row">Mo–Fr</th><td>7–23 Uhr</td></tr><tr><th scope="row">Sa–So</th><td>7–18 Uhr</td></tr></table>
      </div>${btns}
    </div>
  </div></div>
</section>`;
    },
    instagram(el) {
      const reels = Number(el.dataset.reels || 0), n = reels || 4;
      const pics = ["hantelraum", "kursraum", "kardio", "sauna", "geraete", "team", "alpha-cooling", "ernaehrung"];
      const tiles = Array.from({ length: n }, (_, i) => `<a class="photo" href="${CONTACT.insta}" aria-label="Motiv: Instagram-${reels ? "Reel" : "Beitrag"} ${i + 1} (öffnet Instagram)"${i >= 6 ? ' data-desktop' : ""}><img src="assets/img/${pics[i % pics.length]}.jpg" alt="" loading="lazy"><span class="ig">${reels ? I.play : I.ig}</span></a>`).join("");
      return `<section class="band" aria-labelledby="ig-h">
  <div class="wrap">
    <div class="section-head ig-head"><div><h2 id="ig-h">Alte Fabrik auf Instagram</h2><p class="measure mt-16 muted">Studioalltag, Übungen und News.</p></div>
      <div><a class="btn btn-secondary" href="${CONTACT.insta}">fitness.alte.fabrik.koethen ${I.ig}</a></div></div>
    <div class="insta${reels ? " reels" : ""}" style="${reels ? "grid-template-columns:repeat(4,1fr)" : ""}">${tiles}</div>
  </div>
</section>`;
    },
  };

  /* ---------------------------------------------------------- hydrate dynamic parts */
  function hydrate(root = document) {
    $$("[data-block]", root).forEach((el) => { const b = BLOCKS[el.dataset.block]; if (b) { el.outerHTML = b(el); } });
    $$("[data-kursplan]", root).forEach((el) => !el.dataset.done && (el.dataset.done = 1, kursplan(el)));
    $$("[data-booking]", root).forEach((el) => !el.dataset.done && (el.dataset.done = 1, booking(el, el.dataset.booking, el.dataset.preset)));
    $$("[data-contact-inline]", root).forEach((el) => { el.outerHTML = contactForm(); });
    $$("[data-contact-page]", root).forEach((el) => !el.dataset.done && (el.dataset.done = 1, contactPage(el)));
    $$("[data-kp-label]", root).forEach((el) => { el.innerHTML = `${kursLabel()} ${I.arrow}`; });
    $$("[data-icon]", root).forEach((el) => { el.insertAdjacentHTML(el.dataset.iconPos === "before" ? "afterbegin" : "beforeend", " " + (I[el.dataset.icon] || "")); el.removeAttribute("data-icon"); });
    $$("[data-logo]", root).forEach((el) => { el.innerHTML = logo(el.dataset.logo === "light"); el.removeAttribute("data-logo"); });
    $$("[data-stars]", root).forEach((el) => {
      const v = Math.max(0, Math.min(5, parseFloat(el.dataset.stars) || 5));
      // exact rating: grey row of 5, coloured row clipped to v/5 (e.g. 4.7 -> 94 %)
      el.innerHTML = v >= 5 ? I.star.repeat(5) : `<span class="stars-bg">${I.star.repeat(5)}</span><span class="stars-fg" style="width:${(v / 5) * 100}%">${I.star.repeat(5)}</span>`;
      el.removeAttribute("data-stars");
    });
    // carousel arrows: disable the one that can't move further
    $$("[data-scroll]", root).forEach((b) => {
      const tr = document.getElementById(b.dataset.scroll); if (!tr || tr.dataset.arrowsBound) return;
      tr.dataset.arrowsBound = 1;
      const upd = () => {
        const atStart = tr.scrollLeft <= 2, atEnd = tr.scrollLeft + tr.clientWidth >= tr.scrollWidth - 2;
        $$(`[data-scroll="${tr.id}"]`).forEach((x) => { x.disabled = Number(x.dataset.dir) < 0 ? atStart : atEnd; });
      };
      tr.addEventListener("scroll", upd, { passive: true }); window.addEventListener("resize", upd); upd();
    });
  }

  /* ---------------------------------------------------------- boot */
  if (!EMBED) {
    document.body.insertAdjacentHTML("afterbegin", header(document.body.dataset.page));
    // height of top bar + sticky header, so the hero can fill exactly the rest of the first screen
    const setChrome = () => { const t = $(".topbar"), h = $(".site-header"); document.documentElement.style.setProperty("--chrome-h", ((t ? t.offsetHeight : 0) + (h ? h.offsetHeight : 0)) + "px"); document.documentElement.style.setProperty("--header-h", (h ? h.offsetHeight : 0) + "px"); };
    setChrome(); window.addEventListener("resize", setChrome); if (document.fonts) document.fonts.ready.then(setChrome);
    document.body.insertAdjacentHTML("beforeend", footer());
  }
  hydrate();

  // main nav dropdowns (hover on desktop, click/keyboard everywhere)
  const groups = $$(".nav-group");
  const closeGroups = (except) => groups.forEach((g) => { if (g !== except) { g.classList.remove("open"); $(".nav-top", g).setAttribute("aria-expanded", "false"); } });
  groups.forEach((g) => {
    const b = $(".nav-top", g);
    b.addEventListener("click", () => { const o = !g.classList.contains("open"); closeGroups(g); g.classList.toggle("open", o); b.setAttribute("aria-expanded", String(o)); });
    g.addEventListener("focusout", (e) => { if (!g.contains(e.relatedTarget)) closeGroups(); });
  });
  document.addEventListener("click", (e) => { if (!e.target.closest(".nav-group")) closeGroups(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && groups.some((g) => g.classList.contains("open"))) { const g = groups.find((x) => x.classList.contains("open")); closeGroups(); $(".nav-top", g).focus(); } });

  // menu sheet
  const sheet = $("#menu-sheet"), mbtn = $(".menu-btn");
  if (sheet) {
    const close = () => { sheet.classList.remove("open"); mbtn.setAttribute("aria-expanded", "false"); document.body.classList.remove("locked"); mbtn.focus(); };
    mbtn.addEventListener("click", () => { sheet.classList.add("open"); mbtn.setAttribute("aria-expanded", "true"); document.body.classList.add("locked"); $(".close", sheet).focus(); });
    $(".close", sheet).addEventListener("click", close);
    sheet.addEventListener("click", (e) => { if (e.target.closest("[data-open]")) close(); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && sheet.classList.contains("open")) close(); });
  }

  // global clicks
  document.addEventListener("click", (e) => {
    // Probetraining is its own page, never a dialog
    // booking forms are their own pages, never dialogs
    const PAGES = { probe: "probetraining.html", bgm: "erstgespraech.html" };
    const pl = e.target.closest(EMBED ? '[data-open="probe"], [data-open="bgm"], a[href^="probetraining.html"], a[href^="erstgespraech.html"]' : '[data-open="probe"], [data-open="bgm"]');
    if (pl) { e.preventDefault(); (EMBED && window.top !== window ? window.top : window).location.href = PAGES[pl.dataset.open] || pl.getAttribute("href"); return; }
    const o = e.target.closest("[data-open]");
    if (o) { e.preventDefault(); if (EMBED && window.parent !== window) { window.parent.postMessage({ afOpen: o.dataset.open }, "*"); return; } openModal(o.dataset.open, o); return; }
    const c = e.target.closest("[data-close]");
    if (c) { const m = c.closest(".modal"); if (m) closeModal(m); return; }
    const s = e.target.closest("[data-scroll]");
    if (s) { const tr = document.getElementById(s.dataset.scroll); const w = tr.firstElementChild ? tr.firstElementChild.getBoundingClientRect().width : 300; tr.scrollBy({ left: Number(s.dataset.dir) * w, behavior: "smooth" }); return; }
    const f = e.target.closest("[data-filter]");
    if (f) {
      const g = f.closest("[data-filter-group]"), cat = f.dataset.filter;
      $$("[data-filter]", g).forEach((b) => b.setAttribute("aria-pressed", b === f));
      $$(`[data-cats]`, document.getElementById(g.dataset.filterGroup)).forEach((it) => { it.hidden = cat !== "all" && !it.dataset.cats.split(" ").includes(cat); });
    }
  });
  window.addEventListener("message", (e) => { if (e.data && e.data.afOpen && MODALS[e.data.afOpen]) { $$(".modal.open").forEach(closeModal); openModal(e.data.afOpen, document.activeElement); } });
  document.addEventListener("keydown", (e) => {
    const m = $$(".modal.open").pop(); if (!m) return;
    if (e.key === "Escape") closeModal(m);
    if (e.key === "Tab") { // focus trap
      const f = $$('a[href],button:not([disabled]),input,select,textarea,iframe,video,[tabindex]:not([tabindex="-1"])', m).filter((x) => x.offsetParent !== null);
      if (!f.length) return; const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  // reveal wipes
  if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const io = new IntersectionObserver((es) => es.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } }), { rootMargin: "0px 0px -10% 0px" });
    $$("[data-reveal]").forEach((el) => io.observe(el));
  } else $$("[data-reveal]").forEach((el) => el.classList.add("in"));
})();
