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
    tiktok: "https://www.tiktok.com/@altefabrikkoethen",
    fb: "https://www.facebook.com/Alte-Fabrik-K%C3%B6then-1382300192044990/",
    mail: "info@alte-fabrik-koethen.de", // new studio address (replaces the old Gmail one); exact spelling to be confirmed with Felix before go-live
  };
  // main navigation: plain links or groups { t, items } shown as dropdowns
  const NAV = [
    { t: "Training", items: [
      ["Kurse & Kursplan", "kurse.html"], ["Freihantelbereich", "freihantelbereich.html"],
      ["Kardio", "kardio.html"], ["Ernährungsberatung", "ernaehrungsberatung.html"]] },
    ["Alpha Cooling", "alpha-cooling.html"],
    ["Rehasport", "rehasport.html"],
    ["Preise", "preise.html"],
    ["Firmenfitness (BGM)", "firmenfitness.html"],
    ["Über uns", "ueber-uns.html"],
    ["Kontakt", "kontakt.html"],
  ];
  const FOOTNAV = [
    ["Startseite", "index.html"], ["Alpha Cooling", "alpha-cooling.html"], ["Rehasport", "rehasport.html"],
    ["Mitgliedschaft & Preise", "preise.html"], ["Firmenfitness (BGM)", "firmenfitness.html"],
    ["Über uns", "ueber-uns.html"], ["Kontakt", "kontakt.html"],
  ];
  const TRAINNAV = [["Kurse & Kursplan", "kurse.html"], ["Freihantelbereich", "freihantelbereich.html"], ["Kardio", "kardio.html"], ["Ernährungsberatung", "ernaehrungsberatung.html"]];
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
  // room per course (Kursplan pop-up / printed plan): U = Raum unten, O = Raum oben. Only Qi Gong is upstairs.
  const ROOMS_O = ["Shibashi Qi Gong Meditation"];
  const ROOM = (k) => (ROOMS_O.includes(k[3]) ? "O" : "U");
  const DAYS = ["Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag", "Samstag", "Sonntag"];
  const DAYS_SHORT = ["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"];
  const MONTHS = ["Januar", "Februar", "März", "April", "Mai", "Juni", "Juli", "August", "September", "Oktober", "November", "Dezember"];
  const LEVEL = { 1: "leicht", 2: "mittel", 3: "schwer" };

  /* ----------------------------------------------------------------- icons */
  const I = {
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" stroke-linejoin="round" aria-hidden="true"><path d="M3 5h18v14H3z"/><path d="M3 6l9 7 9-7"/></svg>',
    reserve: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="square" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4.5" width="18" height="16.5"/><path d="M3 9.5h18M8 2.5v4M16 2.5v4M8.5 15l2.5 2.5 4.5-5"/></svg>',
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
    // Heroicons v2 (outline, 24px, MIT, heroicons.com)
    hiBars: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"/></svg>',
    hiX: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12"/></svg>',
    ig: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.3" cy="6.7" r="1.15" fill="currentColor" stroke="none"/></svg>',
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" aria-hidden="true"><path d="M12 21.5s-6.5-6-6.5-11.5a6.5 6.5 0 0 1 13 0c0 5.5-6.5 11.5-6.5 11.5z"/><circle cx="12" cy="10" r="2.3"/></svg>',
    tiktok: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16.6 3c.3 2.2 1.6 3.6 3.9 3.8v3.1c-1.4.1-2.7-.3-3.9-1.1v6.1c0 3.4-2.6 5.6-5.6 5.6s-5.5-2.3-5.5-5.3c0-3.5 3.2-5.9 6.6-5.3v3.2c-1.6-.4-3.3.5-3.3 2.2 0 1.3 1 2.3 2.3 2.3 1.4 0 2.3-1 2.3-2.6V3z"/></svg>',
    fb: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13.5 21v-7.6h2.6l.4-3h-3V8.5c0-.9.3-1.5 1.5-1.5h1.6V4.3c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.2H7.8v3h2.6V21z"/></svg>',
  };
  window.AF_ICONS = I;

  /* original Alte Fabrik logo (client file, transparent PNG 414 x 468). On dark backgrounds (light = true) it sits on a
     paper-coloured square, because its blue "Fabrik" lettering is not readable on dark steel or graphite */
  function logo(light) {
    return `<img class="af-logo${light ? " af-logo--plate" : ""}" src="assets/img/logo.png" width="414" height="468" alt="Alte Fabrik Köthen">`;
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
    const sheetNav = `<a href="index.html"${cur("index.html")}>Startseite</a>` + NAV.map((n, i) => {
      if (!n.items) return `<a href="${n[1]}"${cur(n[1])}>${n[0]}</a>`;
      const open = n.items.some(([, h]) => h === here);
      return `<div class="sheet-acc${open ? " is-current" : ""}">
      <button class="sheet-acc-btn" type="button" aria-expanded="${open}" aria-controls="sheet-sub-${i}">${n.t}${I.chev}</button>
      <div class="sheet-sub" id="sheet-sub-${i}"${open ? "" : " hidden"}>${n.items.map(([t, h]) => `<a class="sub" href="${h}"${cur(h)}>${t}</a>`).join("")}</div>
    </div>`;
    }).join("");
    return `
<a class="skip" href="#main">Zum Inhalt springen</a>
<div class="topbar"><div class="wrap">
  <span class="live${st.open ? "" : " closed"}" data-drop="3"><i></i>${st.text}</span>
  <span class="topbar-contact"><a href="${CONTACT.telHref}">Tel.: ${CONTACT.tel}</a><span data-drop="2"><span class="sep">/</span><a href="${CONTACT.waHref}" aria-label="Per WhatsApp schreiben">WhatsApp</a></span><span data-drop="1"><span class="sep">/</span>${CONTACT.street}, ${CONTACT.city}</span></span>
</div></div>
<header class="site-header"><div class="wrap">
  <a class="brand" href="index.html" aria-label="Alte Fabrik Köthen, zur Startseite">${logo()}<span class="brand-txt"><b>Alte Fabrik</b><span>Köthen · seit 1996</span></span></a>
  <nav class="mainnav" aria-label="Hauptnavigation">${nav}</nav>
  <button class="menu-btn" type="button" aria-expanded="false" aria-controls="menu-sheet">${I.hiBars}<span class="menu-txt">Menü</span></button>
  <div class="header-cta">
    <a class="btn btn-primary" href="probetraining.html">Probetraining ${I.arrow}</a>
  </div>
</div></header>
<div class="menu-sheet dark" id="menu-sheet" role="dialog" aria-modal="true" aria-label="Menü">
  <div class="sheet-top"><a class="brand" href="index.html" style="border:0;padding-left:0" aria-label="Alte Fabrik Köthen, zur Startseite">${logo()}</a>
  <button class="close" type="button"><span class="menu-txt">Menü schließen</span>${I.hiX}</button></div>
  <nav aria-label="Hauptnavigation">${sheetNav}</nav>
  <div class="sheet-cta on-dark"><a class="btn btn-primary" href="probetraining.html">Probetraining ${I.arrow}</a></div>
</div>`;
  }

  /* ------------------------------------------------------------ footer */
  function footer() {
    const noClosing = document.body.hasAttribute("data-no-closing");
    // Closing call to action. Default: trial training. A page can ask for its own version with
    // <body data-closing="…">; "bgm" speaks to companies (Firmenfitness page).
    const CLOSING = {
      bgm: { h: "Gesundheit für euer Team: Lasst uns sprechen", p: "Wir beraten euch zu BGM, Firmenfitness und Förderung durch die Krankenkassen.",
        btns: `<a class="btn btn-primary" href="kontakt.html?thema=bgm">BGM-Angebot anfragen ${I.arrow}</a>
      <a class="btn btn-secondary" href="${CONTACT.telHref}">Ruf uns an: ${CONTACT.tel} ${I.phone}</a>` },
    };
    const cv = CLOSING[document.body.dataset.closing];
    const closing = noClosing ? "" : cv ? `
<section class="closing steel closing--${document.body.dataset.closing}" aria-labelledby="closing-h">
  <span class="brush-deco brush-deco--fan" aria-hidden="true"></span><span class="brush-deco brush-deco--fan" aria-hidden="true"></span>
  <div class="wrap">
    <div class="cell-lg">
      <h2 class="display " id="closing-h">${cv.h}</h2>
    </div>
    <div class="cell-lg stack-between">
      <p class="measure">${cv.p}</p>
      <div class="btn-row">${cv.btns}</div>
    </div>
  </div>
</section>` : `
<section class="closing steel" aria-labelledby="closing-h">
  <span class="brush-deco brush-deco--fan" aria-hidden="true"></span><span class="brush-deco brush-deco--fan" aria-hidden="true"></span>
  <div class="wrap">
    <div class="cell-lg">
      <h2 class="display " id="closing-h">1 Tag kostenlos und unverbindlich testen</h2>
    </div>
    <div class="cell-lg stack-between">
      <p class="measure">Einen Tag auf 900 m² trainieren. Wir zeigen dir alles.</p>
      <div class="btn-row"><a class="btn btn-primary" href="probetraining.html">Probetraining vereinbaren ${I.arrow}</a>
      <a class="btn btn-secondary" href="${CONTACT.telHref}">Anrufen: ${CONTACT.tel} ${I.phone}</a></div>
    </div>
  </div>
</section>`;
    return `${closing}
<footer class="site-footer">
  <section class="foot-hero" aria-labelledby="foot-hero-h">
    <div class="foot-strokes" aria-hidden="true"><span class="brush-deco brush-deco--fan"></span></div>
    <div class="wrap foot-hero-in">
      <div class="foot-hero-main">
        <h2 class="foot-hero-h" id="foot-hero-h"><span class="brush brush--under">${new Date().getFullYear() - 1996} Jahre</span><span class="foot-hero-sub">Training in Köthen</span></h2>
        <p class="foot-hero-p">Fitness, Kurse und Rehasport unter einem Dach.</p>
      </div>
      <div class="foot-week">
        <h3 class="foot-week-h sr-only">Öffnungszeiten</h3>
        <div class="foot-week-g"><p class="foot-week-t">Betreut <span>für alle</span></p>
          <dl><div><dt>Montag bis Freitag</dt><dd>8–20 Uhr</dd></div><div><dt>Samstag und Sonntag</dt><dd>8–13 Uhr</dd></div></dl></div>
        <div class="foot-week-g"><p class="foot-week-t">Training <span>nur Mitglieder</span></p>
          <dl><div><dt>Montag bis Freitag</dt><dd>7–23 Uhr</dd></div><div><dt>Samstag und Sonntag</dt><dd>7–18 Uhr</dd></div></dl></div>
      </div>
    </div>
  </section>
  <div class="foot-main">
  
  <div class="wrap">
    <div class="foot-grid">
      <div class="foot-brand">
        <a class="foot-logo" href="index.html" aria-label="Alte Fabrik Köthen, zur Startseite">${logo()}<span class="foot-name">Alte Fabrik Köthen</span></a>
        <p class="foot-tagline">Das Gesundheitsstudio für die ganze Familie</p>
        <ul class="social" aria-label="Social Media">
          <li><a href="${CONTACT.insta}" target="_blank" rel="noopener" aria-label="Alte Fabrik auf Instagram (öffnet in neuem Tab)">${I.ig}</a></li>
          <li><a href="${CONTACT.tiktok}" target="_blank" rel="noopener" aria-label="Alte Fabrik auf TikTok (öffnet in neuem Tab)">${I.tiktok}</a></li>
          <li><a href="${CONTACT.fb}" target="_blank" rel="noopener" aria-label="Alte Fabrik auf Facebook (öffnet in neuem Tab)">${I.fb}</a></li>
        </ul><span class="brush-deco brush-deco--fan fm-brand" aria-hidden="true"></span>
      </div>
      <nav class="foot-pages" aria-label="Fußzeile"><span class="brush-deco brush-deco--fan foot-col-brush" aria-hidden="true"></span><h3>Seiten</h3><ul>${FOOTNAV.map(([t, h]) => `<li><a href="${h}">${t}</a></li>`).join("")}</ul></nav>
      <div class="foot-train"><span class="brush-deco brush-deco--fan foot-col-brush" aria-hidden="true"></span><h3>Training</h3><ul>${TRAINNAV.map(([t, h]) => `<li><a href="${h}">${t}</a></li>`).join("")}</ul><span class="brush-deco brush-deco--zigzag fm-under" aria-hidden="true"></span></div>
      <div class="foot-kontakt"><h3>Kontakt</h3>
        <ul class="foot-contact">
          <li><a href="${CONTACT.maps}" target="_blank" rel="noopener" aria-label="Adresse: ${CONTACT.street}, ${CONTACT.city} (Google Maps, öffnet in neuem Tab)">${I.pin}<address>${CONTACT.street}<br>${CONTACT.city}</address></a></li>
          <li><a href="${CONTACT.telHref}" aria-label="Telefon: ${CONTACT.tel}">${I.phone}<span>${CONTACT.tel}</span></a></li>
          <li><a href="${CONTACT.waHref}" aria-label="Per WhatsApp schreiben">${I.wa}<span>WhatsApp</span></a></li>
          <li>${CONTACT.mail ? `<a href="mailto:${CONTACT.mail}" aria-label="E-Mail: ${CONTACT.mail}">${I.mail}<span>${CONTACT.mail}</span></a>` : `<span class="foot-ci">${I.mail}<span class="todo">[E-Mail-Adresse klären]</span></span>`}</li>
        </ul>
      </div>
    </div>
    <div class="foot-bottom">
      <nav class="foot-legal" aria-label="Rechtliches"><ul>${LEGAL.map(([t, h]) => `<li><a href="${h}">${t}</a></li>`).join("")}</ul></nav>
      <span class="foot-copy">© ${new Date().getFullYear()} Alte Fabrik Köthen · seit 1996</span>
    </div>
  </div>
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
    let cat = -1, sel = null;
    el.classList.add("kp");
    function render() {
      const names = cat >= 0 ? KAT[cat][1] : only;
      const list = names ? BASE.filter((k) => names.includes(k[3])) : BASE;
      const hasDay = (i) => list.some((k) => k[0] === i);
      if (sel === null || !hasDay(sel)) sel = [0, 1, 2, 3, 4].find(hasDay) ?? 0; // always start with the first day that has courses
      const tabs = DAYS.slice(0, 5).map((d, i) => `<button type="button" role="tab" aria-selected="${i === sel}" data-day="${i}"${hasDay(i) ? "" : ' class="empty"'}>${DAYS_SHORT[i]}</button>`).join("");
      // two blocks: morning (before 12 Uhr) and evening; within a block row n lines up across all days
      const am = (k) => toMin(k[1]) < 720;
      const perDay = DAYS.slice(0, 5).map((d, i) => list.filter((k) => k[0] === i));
      const maxAM = Math.max(0, ...perDay.map((l) => l.filter(am).length));
      const maxPM = Math.max(0, ...perDay.map((l) => l.filter((k) => !am(k)).length));
      const maxN = Math.max(1, maxAM + maxPM);
      const card = (k, cls) => `
        <li class="kp-item lv-${k[4]}${cls}"><div class="kp-card">
          <span class="time">${k[1]}–${k[2]}</span>
          <span class="lvl"><span class="gauge" data-l="${k[4]}" aria-hidden="true"><i></i><i></i><i></i></span>${LEVEL[k[4]]}</span>
          <span class="name">${k[3]}${k[5] ? '<span class="sr-only"> (nur mit Voranmeldung)</span>' : ""}</span>${k[5] ? `<span class="pre-call" title="Nur mit Voranmeldung" aria-hidden="true">${I.reserve}</span>` : ""}<span class="room room-${ROOM(k)}" title="Raum ${ROOM(k) === "O" ? "oben" : "unten"}"><span aria-hidden="true">${ROOM(k)}</span><span class="sr-only">Raum ${ROOM(k) === "O" ? "oben" : "unten"}</span></span></div></li>`;
      const gap = (cls) => `<li class="kp-item kp-gap${cls}" aria-hidden="true"></li>`;
      const block = (items, rows, first) => Array.from({ length: rows }, (_, n) => {
        const cls = (first && n === 0 ? " pm-start" : "") + (n === rows - 1 && first ? " last-row" : "");
        return items[n] ? card(items[n], cls) : gap(cls);
      }).join("");
      const days = DAYS.slice(0, 5).map((d, i) => {
        const mine = perDay[i];
        const items = mine.length
          ? block(mine.filter(am), maxAM, false) + block(mine.filter((k) => !am(k)), maxPM, maxAM > 0)
          : `<li class="kp-item kp-none">Kein passender Kurs</li>` + gap("").repeat(maxN - 1);
        return `<div class="kp-day${i === sel ? " show" : ""}" role="tabpanel" data-panel="${i}">
        <h3><span class="label">${d}</span></h3><ul>${items}</ul></div>`;
      }).join("");
      const chips = withFilters ? `<div class="kp-filter" role="group" aria-label="Kursart">${[["Alle Kurse", BASE.length], ...KAT.map(([n, l]) => [n, BASE.filter((k) => l.includes(k[3])).length])]
        .map(([n, c], i) => c ? `<button type="button" data-cat="${i - 1}" aria-pressed="${i - 1 === cat}">${n} <span class="c">${c}</span></button>` : "").join("")}</div>` : "";
      // one shared grid: row n lines up across all days (header row + longest day)
      el.style.setProperty("--kp-rows", 1 + maxN);
      // legend sits above the plan, with the same badges the cards use
      const foot = `<div class="kp-legend">${list.some((k) => k[5]) ? `<p class="kp-legend-item kp-legend-pre"><span class="pre-call" aria-hidden="true">${I.reserve}</span><span><b>Nur mit Voranmeldung</b>, telefonisch oder per E-Mail</span></p>` : ""}<p class="kp-legend-item"><span class="room room-U" aria-hidden="true">U</span><span>Raum unten</span></p><p class="kp-legend-item"><span class="room room-O" aria-hidden="true">O</span><span>Raum oben</span></p></div>`;
      el.innerHTML = `${chips}${foot}<div class="kp-tabs" role="tablist" aria-label="Wochentag">${tabs}</div><div class="kp-days">${days}</div>`;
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
    const S = { step: 0, who: null, kind: preset || null, day: null, time: null, view: new Date(now.getFullYear(), now.getMonth(), 1), reason: "", talk: "Beratungsgespräch am Telefon", consent: false, via: "email", f: {} };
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
        cells += `<button type="button" data-date="${y}-${mo}-${d}" aria-label="${sr}" aria-pressed="${!!sel}"${past || h ? " disabled" : ""}>${d}</button>`;
      }
      const minView = new Date(now.getFullYear(), now.getMonth(), 1);
      return `<div class="cal">
        <div class="cal-head"><button type="button" data-cal="-1" aria-label="Vorheriger Monat"${+v <= +minView ? " disabled" : ""}>${I.arrowL}</button>
        <span class="cal-month" aria-live="polite">${MONTHS[mo]} ${y}</span><button type="button" data-cal="1" aria-label="Nächster Monat">${I.arrow}</button></div>
        <div class="cal-grid">${cells}</div>
        <p class="cal-legend" aria-hidden="true"><span><i class="free"></i>Frei</span><span><i class="sel"></i>Gewählt</span></p></div>`;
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
      return `<p class="bk-sub">Freie Zeiten am <b>${fmtDay(S.day)}</b></p>${html}<p class="hint bk-times-note">${hintTime()}</p>`;  // times first, the long opening-hours note after them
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
        <div class="bk-times${S.day ? "" : " is-off"}${S.day && !S.time ? " needs-time" : ""}"><p class="bk-q">Uhrzeit wählen</p>${slots()}<span class="err-msg" data-err="time"></span></div></div>`;
    }
    function stepContact() {
      const recap = `<div class="bk-recap"><div><p class="label muted">${ihr ? "Euer" : "Dein"} Wunschtermin</p><p class="mt-8">${summary()}</p></div></div>`;
      let h = "";
      if (type === "bgm") {
        h = `<div class="field-grid">${field("name", "Ansprechpartner") + field("company", "Firmenname") + field("email", "E-Mail", "email") + field("tel", "Telefon", "tel")}</div>
          <div class="field-grid"><div class="field"><label for="${id}-talk">Gesprächsart</label><select id="${id}-talk" data-talk><option${S.talk === "Beratungsgespräch am Telefon" ? " selected" : ""}>Beratungsgespräch am Telefon</option><option${S.talk === "Videocall per Google Meet" ? " selected" : ""}>Videocall per Google Meet</option></select></div></div>
          <div class="field"><label for="${id}-msg">Gibt es noch etwas, das wir wissen sollten? <span class="opt">optional</span></label><textarea id="${id}-msg" name="msg" placeholder="z. B. Anzahl der Mitarbeitenden oder Schichtzeiten">${esc(S.f.msg || "")}</textarea></div>`;
      } else {
        // name, then the person picks how we confirm: one switch, one field (e-mail or phone)
        const via = (v, t) => `<label class="via-opt"><input type="radio" name="${id}-via" value="${v}" data-via${S.via === v ? " checked" : ""}><span>${t}</span></label>`;
        h = `<div class="field-grid fg-via">${field("name", "Name")}
          <div class="field via-field"><fieldset class="via"><legend>Bestätigung per</legend>
            <div class="via-switch">${via("email", "E-Mail") + via("tel", "Telefon")}</div></fieldset>
            <div class="via-input">${S.via === "tel" ? field("tel", "Telefonnummer", "tel", true, 'inputmode="tel" placeholder="Telefonnummer mit Vorwahl"') : field("email", "E-Mail-Adresse", "email", true, 'placeholder="E-Mail-Adresse"')}</div></div></div>`;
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
    function readFields() { $$("input[name]:not([type=radio]),textarea[name]", el).forEach((i) => (S.f[i.name] = i.value.trim())); const c = $("[data-consent]", el); if (c) S.consent = c.checked; }
    function validate() {
      const k = key_();
      if (k === "setup") { const a = setErr("who", S.who ? "" : "Bitte wähle aus, ob du alleine oder zu zweit kommst."); const b = setErr("kind", S.kind ? "" : "Bitte wähle aus, was du möchtest."); if (!(a && b)) $(".err .dd-btn", el)?.focus(); return a && b; }
      if (k === "slot") { const a = setErr("day", S.day ? "" : E.day); const b = setErr("time", !S.day ? "" : S.time ? "" : E.time); return a && b; }
      readFields();
      let ok = setErr("name", S.f.name ? "" : E.name);
      if (type === "bgm") ok = setErr("company", S.f.company ? "" : "Bitte den Firmennamen eingeben.") && ok;
      const needEmail = type === "bgm" || S.via === "email", needTel = type === "bgm" || S.via === "tel";
      if (needEmail) ok = setErr("email", !S.f.email ? E.email : emailErr(S.f.email)) && ok;
      if (needTel) ok = setErr("tel", !S.f.tel ? E.tel : telErr(S.f.tel)) && ok;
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
        const conf = type !== "bgm" && S.via === "tel" ? `Zur Bestätigung ${ihr ? "rufen wir euch" : "rufen wir dich"} an unter <b>${esc(S.f.tel || "")}</b>.` : ihr ? `Die Bestätigung bekommt ihr per E&#8209;Mail${mail ? ` an <b>${mail}</b>` : ""}.` : `Die Bestätigung bekommst du per E&#8209;Mail${mail ? ` an <b>${mail}</b>` : ""}.`;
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
              <h3 class="h3">Danke${first ? `, ${first}` : ""}! ${ihr ? "Eure" : "Deine"} Anfrage ist bei uns</h3>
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
        const tm = $(".bk-times", el); const bs = $(".bk-slot", el); if (tm && bs && getComputedStyle(bs).gridTemplateColumns.trim().split(/\s+/).length === 1) tm.scrollIntoView({ behavior: "smooth", block: "start" });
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
      if (e.target.matches("[data-via]")) { readFields(); S.via = e.target.value; render(); $(`[data-via][value="${S.via}"]`, el)?.focus(); return; }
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
      <div class="field consent" data-field="consent"><label class="check"><input type="checkbox" id="cf-consent" name="consent" required aria-required="true"><span>Ich habe die <a class="textlink" href="#datenschutz">Datenschutzerklärung</a> und die <a class="textlink" href="#agb">AGB</a> gelesen und bin einverstanden, dass meine Angaben zur Bearbeitung der Anfrage gespeichert werden.</span></label><span class="err-msg" id="cf-consent-e"></span></div>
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
    ok = set("consent", f.elements.consent.checked ? "" : "Bitte bestätige den Datenschutzhinweis, damit wir deine Anfrage bearbeiten dürfen.") && ok; // DSGVO: explicit consent before sending
    if (!ok) { $(".err input, .err textarea", f).focus(); return; }
    const b = $("button[type=submit]", f); b.classList.add("is-loading"); b.textContent = "Wird gesendet";
    setTimeout(() => { f.innerHTML = `<div class="bk-success" role="status" tabindex="-1"><span class="stamp">Eingegangen</span><p class="h3">Danke! Wir melden uns bei dir</p><div class="btn-row mt-24"><button class="btn btn-primary" type="button" data-close>Schließen ${I.arrow}</button></div></div>`; $(".bk-success", f).focus(); }, 800);
  });

  /* ---------------------------------------------------------- contact page form: topic first, then the fields that topic needs */
  const TOPICS = [
    ["allgemein", "Allgemeine Frage", "Alles rund ums Studio", "Was möchtest du wissen?"],
    ["probe", "Probetraining", "1 Tag kostenlos testen", "Wann hättest du Zeit? Mit oder ohne Trainer?"],
    ["freund", "Freund mitbringen", "Mitglieder werben Mitglieder", "Wen möchtest du mitbringen, und wann passt es euch?"],
    ["mitglied", "Mitgliedschaft & Preise", "Tarife und Studiowechsel", "Zum Beispiel: Welcher Tarif passt zu mir? Wie klappt der Wechsel?"],
    ["reha", "Rehasport & Zuschüsse", "Krankenkasse und Rentenversicherung", "Zum Beispiel: Ich habe eine Verordnung. Wie geht es weiter?"],
    ["firma", "BGM-Anfrage", "Firmenfitness und Gesundheitsmanagement für Unternehmen", "Wie viele Mitarbeitende, und was ist euch wichtig?"],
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
    const q = { bgm: "firma" }[new URLSearchParams(location.search).get("thema")] || new URLSearchParams(location.search).get("thema");
    const S = { topic: TOPICS.some(([k]) => k === q) ? q : "allgemein", f: {} };
    const read = () => { $$("input[name],textarea[name],select[name]", el).forEach((i) => (S.f[i.name] = i.value)); const c = $("[data-consent]", el); if (c) S.consent = c.checked; };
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
          <div class="field consent" data-field="consent"><label class="check"><input type="checkbox" id="cp-consent" data-consent${S.consent ? " checked" : ""} required aria-required="true"><span>Ich habe die <a class="textlink" href="#datenschutz">Datenschutzerklärung</a> und die <a class="textlink" href="#agb">AGB</a> gelesen und bin einverstanden, dass meine Angaben zur Bearbeitung der Anfrage gespeichert werden.</span></label><span class="err-msg" id="cp-consent-e"></span></div>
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
      ok = set("consent", S.consent ? "" : "Bitte bestätige den Datenschutzhinweis, damit wir deine Anfrage bearbeiten dürfen.") && ok; // DSGVO: explicit consent before sending
      if (!ok) { $(".err input, .err textarea", f)?.focus(); return; }
      const btn = $("button[type=submit]", f); btn.classList.add("is-loading"); btn.disabled = true; btn.textContent = "Wird gesendet …";
      const topic = TOPICS.find(([k]) => k === S.topic)[1];
      setTimeout(() => { el.innerHTML = `<div class="bk-success" role="status" tabindex="-1"><span class="stamp">Eingegangen</span><h2 class="h3">Danke, ${esc(v("name").split(" ")[0])}! Wir melden uns bei dir</h2><p class="mt-12 muted">Thema: ${topic}</p></div>`; $(".bk-success", el).focus(); }, 800);
    });
    render();
  }

  /* ---------------------------------------------------------- modals */
  const MODALS = {
    kontakt: () => ({ title: "Kontakt", cls: "narrow", html: contactForm() }),
    kursplan: () => ({ title: "Kursplan", cls: "wide", html: `<div data-kursplan></div>` }),
    preise: () => ({ title: "Mitgliedschaft & Preise", cls: "wide", html: '<iframe class="embed" src="preise.html?embed=1" title="Mitgliedschaft & Preise"></iframe>' }),
    video: (t) => ({ title: t.dataset.title || "Video", cls: "wide video", html: `<video controls playsinline preload="metadata" poster="${t.dataset.poster || ""}" style="width:100%;max-height:78vh;background:var(--color-black)"><source src="${t.dataset.src}" type="video/mp4"></video>
      <p class="cell small" style="color:var(--color-on-dark-secondary)">Falls das Video nicht startet: Datei <code>${t.dataset.src}</code> ablegen (liegt im Drive-Ordner „Bilder/videos“).</p>` }),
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
      const title = el.dataset.title || "Werde Teil der Alten Fabrik", intro = el.dataset.intro || "";
      const details = el.dataset.details !== "off";
      const anchor = el.dataset.offersAnchor ? ` id="${el.dataset.offersAnchor}"` : "";
      // Heroicons v2 outline paths (MIT, heroicons.com); "|" separates several paths of one icon
      const hi = (d) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">${d.split("|").map((x) => `<path stroke-linecap="round" stroke-linejoin="round" d="${x}"/>`).join("")}</svg>`;
      const IC = {
        plan: "M15.666 3.888A2.25 2.25 0 0 0 13.5 2.25h-3c-1.03 0-1.9.693-2.166 1.638m7.332 0c.055.194.084.4.084.612v0a.75.75 0 0 1-.75.75H9a.75.75 0 0 1-.75-.75v0c0-.212.03-.418.084-.612m7.332 0c.646.049 1.288.11 1.927.184 1.1.128 1.907 1.077 1.907 2.185V19.5a2.25 2.25 0 0 1-2.25 2.25H6.75A2.25 2.25 0 0 1 4.5 19.5V6.257c0-1.108.806-2.057 1.907-2.185a48.208 48.208 0 0 1 1.927-.184",
        chart: "M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 0 1 3 19.875v-6.75ZM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V8.625ZM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V4.125Z",
        cal: "M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5",
        clock: "M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z",
        user: "M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z",
        fire: "M15.362 5.214A8.252 8.252 0 0 1 12 21 8.25 8.25 0 0 1 6.038 7.047 8.287 8.287 0 0 0 9 9.601a8.983 8.983 0 0 1 3.361-6.867 8.21 8.21 0 0 0 3 2.48Z|M12 18a3.75 3.75 0 0 0 .495-7.468 5.99 5.99 0 0 0-1.925 3.547 5.975 5.975 0 0 1-2.133-1.001A3.75 3.75 0 0 0 12 18Z",
        drink: "M9.75 3.104v5.714a2.25 2.25 0 0 1-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 0 1 4.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.393A9.065 9.065 0 0 1 12 15a9.065 9.065 0 0 0-6.23-.693L5 14.5m14.8.8 1.402 1.402c1.232 1.232.65 3.318-1.067 3.611A48.309 48.309 0 0 1 12 21c-2.773 0-5.491-.235-8.135-.687-1.718-.293-2.3-2.379-1.067-3.61L5 14.5",
        wifi: "M8.288 15.038a5.25 5.25 0 0 1 7.424 0M5.106 11.856c3.807-3.808 9.98-3.808 13.788 0M1.924 8.674c5.565-5.565 14.587-5.565 20.152 0M12.53 18.22l-.53.53-.53-.53a.75.75 0 0 1 1.06 0Z",
        pin: "M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z|M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z",
      };
      // only these six (client decision): no courses, team hours or sauna in this list
      const incl = [
        ["plan", "Regelmäßige Trainingsplanerstellung und Ernährungsberatung"],
        ["chart", "Körperanalysen alle 3 Monate, damit dein Fortschritt greifbar wird"],
        ["clock", "Mit Mitgliedsband Zugang: Mo–Fr 7–23 Uhr, Sa/So 7–18 Uhr"],
        ["drink", "Getränkeflat: Füll deinen Shaker so oft auf, wie du willst"],
        ["wifi", "Kostenloses WLAN"],
        ["pin", "Kostenlose Parkplätze direkt vor dem Studio"],
      ];
      // tariff cell (Figma "Alte Fabrik" 48:578): label + duration tag on top, big price with "im Monat" beside it
      const tariff = (term, months, price, best) => `<div class="mem-tariff${best ? " is-best" : ""}"><span class="brush-deco brush-deco--fan mem-brush" aria-hidden="true"></span>
          <div class="mem-tariff-top"><h3 class="mem-term">${term}</h3><span class="mem-tag">${months}</span></div>
          <p class="mem-price"><b class="num">${price}</b><span>im Monat</span></p></div>`;
      return `<section class="band mem" aria-labelledby="mem-h">
  <div class="wrap">
    <div class="section-head"><div><h2 id="mem-h" class="bs-title">${title}</h2></div>
      <div><p class="measure">${intro || "Zwei Laufzeiten und ein Tarif für Schüler und Studenten."}</p></div></div>
    <div class="mem-card">
      <div class="mem-tariffs">
        ${tariff("Schüler &amp; Studenten", "12 Monate", "44,90&nbsp;€")}
        ${tariff("Standard", "12 Monate", "69,90&nbsp;€")}
        ${tariff("Günstigster Monatsbeitrag", "24 Monate", "59,90&nbsp;€", true)}
      </div>
      <div class="mem-detail">
        <div class="mem-incl">
          <h3 class="mt-h">In allen Tarifen enthalten ist:</h3>
          <ul class="mt-incl">${incl.map(([i, t]) => `<li>${hi(IC[i])}<span>${t}</span></li>`).join("")}</ul>
        </div>
        <div class="mem-side">
          <div>
            <p class="mem-fee">Bei Vertragsbeginn zahlst du einmalig eine Aufnahmegebühr von 98&nbsp;€, für Schüler und Studenten 49&nbsp;€.</p>
            <p class="mt-apps">Du hast Wellpass oder die Epassi-App über deinen Arbeitgeber? Dann trainierst du auch bei uns, Check-in einfach über die App.</p>
          </div>
          <div class="mt-cta"><a class="btn btn-primary btn-lg" href="probetraining.html">Probetraining vereinbaren ${I.arrow}</a>${details ? `<a class="btn btn-secondary btn-lg mt-more" href="preise.html">Alle Details zur Mitgliedschaft ${I.ext}</a>` : ""}</div>
        </div>
      </div>
    </div>
  </div>
</section>
${BLOCKS.offers({ dataset: { anchor: el.dataset.offersAnchor || "" } })}`;
    },
    // Sauna hours: the whole week (closed days shown too). Phones and tablets: one row per day, day left, times right.
    // Desktop: the six days side by side as columns, each time slot on its own line (see CSS "sauna week on desktop")
    sauna(el) {
      const W = [["Mo", "Montag", "10:00–14:00 & 17:30–19:30 Uhr"],
        ["Di", "Dienstag", "9:30–12:00 & 17:30–19:30 Uhr", "Ladies"],
        ["Mi und Do", "Mittwoch und Donnerstag", ""],
        ["Fr", "Freitag", "16:00–19:30 Uhr"],
        ["Sa", "Samstag", "10:00–13:00 Uhr"],
        ["So", "Sonntag", ""]];
      const VENUS = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="9" r="5.5"/><path d="M12 14.5V22M8.5 18.5h7"/></svg>`;
      const rows = W.map(([d, long, t, note]) => `<li class="${t ? "" : "is-closed"}${note ? " is-women" : ""}"><span class="sw-day"><abbr title="${long}">${d}</abbr></span>${note ? `<span class="sw-women">${VENUS}${note}</span>` : ""}<span class="sw-time">${t ? t.split(" & ").map((s) => `<span class="sw-slot">${s.replace(/ Uhr$/, `<span class="sw-unit"> Uhr</span>`)}</span>`).join(`<span class="sw-amp"> &amp; </span>`) : "geschlossen"}</span></li>`).join("");
      return `<ul class="sauna-week ${el.dataset.class || ""}" aria-label="Saunazeiten">${rows}</ul>`;
    },
    // Sauna section: the photo fills the band, a dark panel in the middle carries text and hours.
    // Same on homepage and Preise.
    saunaSection() {
      return `<section class="band sauna-band" aria-labelledby="sauna-h">
    <div class="sauna-photo photo"><img src="assets/img/sauna.jpg" alt="Finnische Sauna mit Ruheraum und Liegen" loading="lazy"></div>
    <div class="sauna-panel">
      <span class="bs sauna-line" aria-hidden="true"></span>
      <div class="sauna-head">
        <h2 id="sauna-h" class="h2">Erst trainieren, dann entspannen in unserer Sauna</h2>
        <p class="measure">Finnische Sauna mit Ruheraum, inklusive für alle Mitglieder. Aufgüsse machst du selbst, so oft du willst.</p>
      </div>
      <p class="label sauna-label">Unsere Saunazeiten</p>
      ${BLOCKS.sauna({ dataset: {} })}
    </div>
  </section>`;
    },
    // Alpha Cooling prices: one list, used on Preise (extras) and on the Alpha Cooling page
    // Google reviews: one component, used on the homepage and on the Alpha Cooling page (no second, made-up review section)
    reviews() {
      // [text, name, when]. The first 6 show as a 3 × 2 grid, the rest open with "Mehr Bewertungen anzeigen"
      const R = [
        // ordered by length so each row fills evenly: row 1 short, row 2 medium, row 3 (two wide cards) longest
        ["Tolles Studio und sehr kompetente und freundliche Trainer!", "Selina W.", "vor 2 Jahren"],
        ["familiäre, lockere Atmosphäre, fühle mich sehr wohl dort", "Steffi S.", "vor 7 Jahren"],
        ["Familiär und alles zu fairen Preisen. Ich bin seit Jahren sehr zufrieden.", "Tobias B.", "vor 7 Jahren"],
        ["Schönes kleines Fitnessstudio. Ganz liebe Trainer, alles was man braucht und ein fairer Preis.", "Frau Kohli", "vor 2 Jahren"],
        ["Alle Trainer haben ein offenes Ohr für Sorgen und Probleme. […] Ich fühl mich dort gut aufgehoben.", "Ulrike G.", "vor 2 Jahren"],
        ["Sehr zu empfehlen. Das Team ist super nett und kompetent. Ich geh gern dort hin und würde es jederzeit weiterempfehlen", "Brina F.", "vor 9 Jahren"],
        ["Sehr gutes Studio, top ausgestattet mit freundlichem und kompetenten Personal, familiäre Stimmung, wo man sich wohl fühlt", "Chrissy D.", "vor 4 Jahren"],
        ["Super Fitnessstudio, tolle Trainer, man fühlt sich mega wohl kann es nur empfehlen egal welches Alter es ist für jeden was dabei", "Alisa M.-H.", "vor 6 Jahren"],
      ];
      // layout: heading block on the left (title, rating, count, link), the review cards on the right in three
      // compact rows (3 + 3 + 2, the last two cards wider, so no empty slot). Card = the first card style:
      // stars, quote, name and source, no avatar.
      // LIVE VALUES (for developers): the rating and the review count are placeholders for live Google data.
      // Every element with data-live="google-rating" / data-live="google-review-count" must be filled from the
      // Google Places API (rating, user_ratings_total). The count is shown rounded down to tens with "+" (160+).
      const card = ([t, n, w]) => `<figure class="review"><span class="stars" data-stars role="img" aria-label="5 von 5 Sternen"></span><blockquote>${t}</blockquote><figcaption><p class="review-meta"><b>${n}</b><span>Google-Bewertung · ${w}</span></p></figcaption></figure>`;
      return `<section class="band reviews-v3" aria-labelledby="rev-h">
    <div class="wrap">
      <div class="rev3">
        <div class="rev3-head">
          <div class="rev3-intro">
            <h2 id="rev-h">Das sagen unsere Mitglieder</h2>
            <p class="rev3-lead">Echte Stimmen aus dem Studio: was unsere Mitglieder über Training, Betreuung und Atmosphäre sagen.</p>
          </div>
          <div class="rev3-rating">
            <span class="rev3-num num" data-live="google-rating">4,7</span>
            <span class="stars" data-stars="4.7" role="img" aria-label="4,7 von 5 Sternen"></span>
            <span class="rev3-count"><span data-live="google-review-count">160+</span> Google-Bewertungen</span>
          </div>
        </div>
        <div class="rev3-grid" id="rev-grid">${R.map(card).join("")}</div>
        <span class="brush-deco brush-deco--fan rv-1" aria-hidden="true"></span>
        <span class="brush-deco brush-deco--stack rv-2" aria-hidden="true"></span>
        <span class="brush-deco brush-deco--scribble rv-3" aria-hidden="true"></span>
        <span class="brush-deco brush-deco--zigzag rv-4" aria-hidden="true"></span>
        <div class="btn-row rev3-btns">
          <a class="btn btn-secondary" href="${CONTACT.maps}" target="_blank" rel="noopener">Alle Bewertungen auf Google ${I.arrow}</a>
          <a class="btn btn-primary" href="probetraining.html">Probetraining vereinbaren ${I.arrow}</a>
        </div>
      </div>
    </div>
  </section>`;
    },
    alphaPrices(el) {
      return `<dl class="rows-list ${el.dataset.class || ""}">
        <div><dt>Mitglieder<span>10 Anwendungen · 13,90&nbsp;€ pro Anwendung</span></dt><dd class="num"><span class="price-under">139&nbsp;€</span></dd></div>
        <div><dt>Nicht-Mitglieder<span>10 Anwendungen · 15,90&nbsp;€ pro Anwendung</span></dt><dd class="num"><span class="price-under">159&nbsp;€</span></dd></div>
      </dl>`;
    },
    // Extras: every extra uses the same card anatomy (label, title, one sentence, facts as rows, one action);
    // both cards share rows so everything lines up side by side
    extras() {
      const card = (label, title, text, body, action, brush) => `<article class="extra extra--dark dark cell-lg">
        <span class="brush-deco brush-deco--${brush} extra-brush" aria-hidden="true"></span>
        <h3 class="h3">${title}</h3><p class="measure">${text}</p>${body}${action}</article>`;
      const yes = (t) => `<div><dt>${t}</dt><dd class="yes">${I.check}<span>inklusive</span></dd></div>`;
      return `<section class="band" aria-labelledby="extra-h">
  <div class="wrap">
    <div class="section-head"><div><h2 id="extra-h">Extras für Mitglieder &amp; Nicht-Mitglieder</h2></div><div></div></div>
    <div class="grid g-2 ruled extras">
      ${card("Zubuchbar", "Alpha Cooling", "Sanfte Kälte über die Handflächen. Nicht im Beitrag enthalten, die erste Anwendung ist kostenlos.",
        BLOCKS.alphaPrices({ dataset: {} }),
        `<a class="btn btn-secondary" href="alpha-cooling.html">Mehr zu Alpha Cooling ${I.arrow}</a>`, "fan")}
      ${card("Ohne eigenen Vertrag", "Wellpass oder Epassi", "Check-in per App, zu den Betreuungszeiten Mo–Fr 8–20 Uhr und Sa/So 8–13 Uhr.",
        `<dl class="rows-list">${yes("Alle Kurse") + yes("Sauna") + yes("Alle Trainingsbereiche")}</dl>`,
        `<a class="btn btn-secondary" href="kontakt.html">Fragen zum Check-in ${I.arrow}</a>`, "scribble")}
    </div>
  </div>
</section>`;
    },
    // Aktionen: the one offers component (Studiowechsel + Mitglieder werben). Used on its own (preise.html)
    // and after every membership block. data-anchor="aktionen" gives it the jump target.
    offers(el) {
      const id = el.dataset.anchor ? ` id="${el.dataset.anchor}"` : "";
      return `<section class="band dark corrugated offers-band"${id} aria-label="Aktionen">
  <span class="brush-deco brush-deco--fan ob-1" aria-hidden="true"></span><span class="brush-deco brush-deco--scribble ob-2" aria-hidden="true"></span><span class="brush-deco brush-deco--vertical ob-3" aria-hidden="true"></span><span class="brush-deco brush-deco--zigzag ob-4" aria-hidden="true"></span><span class="brush-deco brush-deco--stack ob-5" aria-hidden="true"></span>
  <div class="wrap">
    <div class="deals">
      <article class="deal">
        <p class="deal-k">Studiowechsel</p>
        <div class="deal-head"><p class="deal-fig">6 Monate</p><p class="deal-sub">beitragsfrei trainieren</p></div>
        <div class="deal-body"><h3 class="deal-t">Wechsel zu uns, ohne doppelt zu zahlen</h3>
          <p>Die Restlaufzeit in deinem alten Studio trainierst du bei uns kostenlos, bis zu 6&nbsp;Monate.</p>
          <p class="deal-cond"><strong>Voraussetzung:</strong> ein Vertrag über 12 oder 24 Monate bei uns und die Kündigungsbestätigung deines alten Studios.</p></div>
        <div class="deal-foot"><a class="btn btn-primary" href="probetraining.html">Jetzt wechseln ${I.arrow}</a></div>
      </article>
      <article class="deal">
        <p class="deal-k">Mitglieder werben Mitglieder</p>
        <div class="deal-head"><p class="deal-fig">bis <span class="price-under">49&nbsp;€</span></p><p class="deal-sub">Gutschein pro neuem Mitglied</p></div>
        <div class="deal-body"><h3 class="deal-t">Bring jemanden mit</h3>
          <p>Für jedes neue Mitglied, das du mitbringst, bekommst du einen Gutschein über bis zu 49&nbsp;€.</p></div>
        <div class="deal-foot"><a class="btn btn-tertiary" href="kontakt.html?thema=freund">Freund anmelden ${I.arrow}</a></div>
      </article>
    </div>
  </div>
</section>`;
    },
    bgm(el) {
      // homepage/kurse: "Vorteile für Unternehmen" after the Claude Design section: intro + contact card,
      // a dark focus tile (health insurers) next to the tax card and two smaller benefit cards
      const ic = (d) => `<span class="bv-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${d}</svg></span>`;
      const EURO = '<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5a4.5 4.5 0 1 0 0 7M7 10.8h6M7 13.4h6"/>';
      const TAG = '<path d="M3.5 12.2V4.5a1 1 0 0 1 1-1h7.7l8.3 8.3a1 1 0 0 1 0 1.4l-7.3 7.3a1 1 0 0 1-1.4 0z"/><circle cx="8" cy="8" r="1.4"/>';
      const HEART = '<path d="M12 20s-7.5-4.4-7.5-10A4.2 4.2 0 0 1 12 7.6 4.2 4.2 0 0 1 19.5 10c0 5.6-7.5 10-7.5 10z"/><path d="M7.5 12.5h2.2l1.3-2.3 2 4 1.3-1.7h2.2"/>';
      const SHIELD = '<path d="M12 3l7.5 3v5.5c0 4.6-3.2 8.3-7.5 9.5-4.3-1.2-7.5-4.9-7.5-9.5V6z"/><path d="M12 8.5v7M8.5 12h7"/>';
      const KK = [["Bonus für betriebliche Gesundheitsförderung", "Für dein Unternehmen und für deine Mitarbeitenden."],
        ["Bonusprogramme", "Viele Kassen belohnen regelmäßiges Training mit Punkten oder Prämien."],
        ["Rehasport auf ärztliche Verordnung", "Nach Genehmigung trägt die Krankenkasse die Kosten."],
        ["Zertifizierte Präventionskurse", "Die Krankenkasse erstattet die Kursgebühr ganz oder teilweise."]];
      return `<section class="band bgm-v" aria-labelledby="bgm-h">
  <div class="wrap bv-wrap">
    <div class="bv-top">
      <div><h2 id="bgm-h">${el.dataset.title || "Vorteile für Unternehmen"}</h2>
        <p class="mt-24 measure bv-lead">Mit betrieblichem Gesundheitsmanagement (BGM) bekommen deine Mitarbeitenden günstigere Mitgliedschaften bei uns. Das stärkt die Gesundheit deines Teams und kann sich für dein Unternehmen steuerlich lohnen.</p></div>
      <aside class="bv-contact" aria-label="Ansprechpartnerin für BGM">
        <div class="bv-person"><img src="assets/img/charis.jpg" alt="Charis Mansfeld-Römer, Ansprechpartnerin für BGM" loading="lazy">
          <div><p class="bv-name">Charis Mansfeld-Römer</p><p class="bv-qual">Fitnessfachwirtin B.Sc. und Ernährungsberaterin DGE</p><p class="bv-role">Leitung Betriebliches Gesundheitsmanagement</p></div></div>
        <a class="btn btn-primary btn-lg bv-cta" href="erstgespraech.html">BGM-Angebot anfragen ${I.arrow}</a>
        <a class="btn btn-secondary btn-lg bv-more" href="firmenfitness.html"><span>Mehr zu unserem <span class="nowrap">BGM-Angebot</span> erfahren</span> ${I.arrow}</a>
      </aside>
    </div>
    <ul class="bv-grid" role="list">
      <li class="bv-focus dark">
        <span class="brush-deco brush-deco--fan bv-brush" aria-hidden="true"></span>
        <h3 class="h3">${ic(SHIELD)}Krankenkassen fördern mit</h3>
        <p class="bv-sub">Was genau gefördert wird, hängt von der Krankenkasse ab.</p>
        <ul class="bv-kk" role="list">${KK.map(([t, d]) => `<li><h4>${t}</h4><p>${d}</p></li>`).join("")}</ul>
      </li>
      <li class="bv-card bv-tax">
        <h3 class="h4">${ic(EURO)}Steuerliche Vorteile</h3>
        <p>Bis 50&nbsp;€ im Monat kannst du als Sachbezug steuerfrei und abgabenfrei übernehmen.</p>
        <div class="bv-ex" role="group" aria-label="Beispielrechnung"><p class="bv-ex-cap">Beispiel: Du zahlst 50&nbsp;€ im Monat. Deine Mitarbeitenden zahlen:</p><div class="bv-ex-grid"><div class="bv-ex-card"><p class="bv-ex-term">24 Monate Laufzeit</p><p class="bv-ex-fig"><b class="price-under">9&nbsp;€</b> <span>im Monat</span></p></div><div class="bv-ex-card"><p class="bv-ex-term">12 Monate Laufzeit</p><p class="bv-ex-fig"><b class="price-under">19&nbsp;€</b> <span>im Monat</span></p></div></div></div>
        <p class="bv-note">Voraussetzung: Der Betrag ist nicht schon durch andere Sachbezüge belegt und kommt zusätzlich zum Gehalt. Steuerliche Details klärst du am besten mit deiner Steuerberatung.</p>
      </li>
      <li class="bv-card">
        <h3 class="h4">${ic(TAG)}Günstigere Verträge für dein Team</h3>
        <p>Direkt mit uns <span class="todo">[Konditionen]</span> oder über EGYM Wellpass. Wir sind Wellpass-Partner: Deine Mitarbeitenden checken per App ein und trainieren bei uns und in vielen weiteren Studios in Deutschland und Österreich.</p>
      </li>
      <li class="bv-card">
        <h3 class="h4">${ic(HEART)}Gesünderes Team</h3>
        <p>Regelmäßiges Training kann Rückenbeschwerden und Ausfalltagen vorbeugen.</p>
      </li>
    </ul>
  </div>
</section>`;
    },
    location(el) {
      // "Damit du uns gut findest": one Blue tint box on the right holds the heading, the address, the call and
      // WhatsApp buttons and the opening hours; the map (decoration, links to Google Maps) is the narrower left column.
      // Phones: box first, then a short map strip. Same content on index, kontakt and ueber-uns.
      const btns = el.dataset.buttons ? `<div class="btn-row btn-row-end loc2-btns"><a class="btn btn-secondary" href="alpha-cooling.html#termin">Alpha Cooling testen ${I.arrow}</a><a class="btn btn-primary" href="probetraining.html">Probetraining ${I.arrow}</a></div>` : "";
      const hours = (t, badge, cls, a, b) => `<table class="loc2-table"><caption><span class="loc2-cap"><span class="loc2-ht">${t}</span> <span class="hours-badge${cls}">${badge}</span></span></caption><tr><th scope="row">Mo–Fr</th><td>${a}</td></tr><tr><th scope="row">Sa–So</th><td>${b}</td></tr></table>`;
      return `<section class="band loc2 loc3" aria-labelledby="loc-h" id="anfahrt">
  <div class="wrap">
    <div class="loc2-grid">
      <div class="loc2-map">
        <!-- Static OpenStreetMap image, self-hosted: no request to Google on page load (DSGVO). Map data © OpenStreetMap contributors (ODbL), credit must stay visible. -->
        <a class="loc2-map-link" href="${CONTACT.maps}" target="_blank" rel="noopener" aria-label="Karte: Alte Fabrik Köthen, Dessauer Str. 9–10. In Google Maps öffnen (neuer Tab)">
          <picture>
            <source type="image/webp" srcset="assets/img/map-koethen.webp?v=2 1000w, assets/img/map-koethen@2x.webp?v=2 1700w" sizes="(max-width: 1023px) 100vw, 58vw">
            <img src="assets/img/map-koethen.jpg?v=2" srcset="assets/img/map-koethen.jpg?v=2 1000w, assets/img/map-koethen@2x.jpg?v=2 1700w" sizes="(max-width: 1023px) 100vw, 58vw" width="1000" height="640" loading="lazy" decoding="async" alt="Karte: Alte Fabrik Köthen, Dessauer Str. 9–10">
          </picture>
          <span class="loc2-hint" aria-hidden="true">${I.pin}In Google Maps öffnen</span>
        </a>
        <small class="loc2-credit">© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> contributors</small>
      </div>
      <div class="loc2-info">
        <h2 id="loc-h">Damit du uns gut findest</h2>
        <div class="loc3-contact">
          <a class="loc3-addr" href="${CONTACT.maps}" target="_blank" rel="noopener" aria-label="Adresse: ${CONTACT.street}, ${CONTACT.city} (Google Maps, öffnet in neuem Tab)"><span class="loc2-ic">${I.pin}</span><address>${CONTACT.street}<br>${CONTACT.city}</address></a>
          <div class="loc3-btns">
            <a class="btn btn-primary" href="${CONTACT.telHref}">${I.phone}${CONTACT.tel}</a>
            <a class="btn btn-secondary" href="${CONTACT.waHref}" target="_blank" rel="noopener" aria-label="WhatsApp schreiben (öffnet WhatsApp)">${I.wa}WhatsApp</a>
          </div>
        </div>
        <div class="loc2-hours">
          ${hours("Betreut", "Für alle", "", "8–20 Uhr", "8–13 Uhr")}
          ${hours("Training", "Nur Mitglieder", " members", "7–23 Uhr", "7–18 Uhr")}
        </div>
      </div>
    </div>${btns}
  </div>
</section>`;
    },
    instagram(el) {
      const reels = Number(el.dataset.reels || 0), n = reels || 4;
      const pics = ["hantelraum", "kursraum", "kardio", "sauna", "geraete", "team", "alpha-cooling", "ernaehrung"];
      const tiles = Array.from({ length: n }, (_, i) => `<a class="photo" href="${CONTACT.insta}" aria-label="Motiv: Instagram-${reels ? "Reel" : "Beitrag"} ${i + 1} (öffnet Instagram)"${i >= 6 ? ' data-desktop' : ""}><img src="assets/img/${pics[i % pics.length]}.jpg" alt="" loading="lazy"><span class="ig">${reels ? I.play : I.ig}</span></a>`).join("");
      const igStyle = (new URLSearchParams(location.search).get("ig") || el.dataset.style || "ziegel").replace(/[^a-z]/g, "");
      return `<section class="band ig-band ig-band--${igStyle}" aria-labelledby="ig-h">
  <div class="wrap">
    <div class="section-head ig-head"><div><h2 id="ig-h">Alte Fabrik auf <span class="brush brush--under">Instagram</span></h2></div>
      <div><a class="btn btn-secondary ig-handle" href="${CONTACT.insta}"><span class="ig-handle-t">fitness.alte.<wbr>fabrik.koethen</span>${I.ig}</a></div></div>
    <div class="insta${reels ? " reels" : ""}" style="${reels ? "grid-template-columns:repeat(4,1fr)" : ""}">${tiles}</div>
  </div>
</section>`;
    },
  };

  /* ---------------------------------------------------------- hydrate dynamic parts */
  function hydrate(root = document) {
    $$("[data-block]", root).forEach((el) => { const b = BLOCKS[el.dataset.block]; if (!b) return; const t = document.createElement("template"); t.innerHTML = b(el).trim(); const first = t.content.firstElementChild; if (first && el.dataset.bs) first.dataset.bs = el.dataset.bs; el.replaceWith(t.content); });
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
    // top bar stays on one line: when it doesn't fit, drop the address first, then WhatsApp, then the status (the phone number always stays)
    const fitTopbar = () => {
      const w = $(".topbar .wrap"); if (!w || !w.offsetParent) return;
      const drops = $$("[data-drop]", w).sort((x, y) => x.dataset.drop - y.dataset.drop);
      drops.forEach((d) => (d.hidden = false));
      for (const d of drops) { if (w.scrollWidth <= w.clientWidth) break; d.hidden = true; }
    };
    fitTopbar(); window.addEventListener("resize", fitTopbar); if (document.fonts) document.fonts.ready.then(fitTopbar);
    // FAQ: a double-click would open and instantly close the question again; only the first click counts
    document.addEventListener("click", (e) => { if (e.detail > 1 && e.target.closest(".acc summary")) e.preventDefault(); });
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
    // (menu sheet) accordion groups: one open at a time
    sheet.addEventListener("click", (e) => {
      const b = e.target.closest(".sheet-acc-btn"); if (!b) return;
      const willOpen = b.getAttribute("aria-expanded") !== "true";
      $$(".sheet-acc-btn", sheet).forEach((o) => { o.setAttribute("aria-expanded", "false"); $("#" + o.getAttribute("aria-controls")).hidden = true; });
      if (willOpen) { b.setAttribute("aria-expanded", "true"); $("#" + b.getAttribute("aria-controls")).hidden = false; }
    });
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
    // reviews: "Mehr Bewertungen anzeigen" opens the rest, then becomes the link to all reviews on Google
    const rm = e.target.closest("[data-reviews-more]");
    if (rm) {
      const grid = document.getElementById(rm.getAttribute("aria-controls"));
      // first card the visitor couldn't see yet (on phones only 3 are visible, elsewhere 6)
      const hiddenCards = $$(".review", grid).filter((r) => r.hidden || getComputedStyle(r).display === "none");
      hiddenCards.forEach((r) => { r.hidden = false; });
      grid.classList.add("all");
      if (hiddenCards[0]) { hiddenCards[0].tabIndex = -1; hiddenCards[0].focus({ preventScroll: false }); }
      rm.outerHTML = `<a class="btn btn-secondary" href="${CONTACT.maps}" target="_blank" rel="noopener">Alle Bewertungen auf Google ${I.arrow}</a>`;
      return;
    }
    const s = e.target.closest("[data-scroll]");
    if (s) { const tr = document.getElementById(s.dataset.scroll); const w = (tr.firstElementChild ? tr.firstElementChild.getBoundingClientRect().width : 300) + (parseFloat(getComputedStyle(tr).columnGap) || 0); tr.scrollBy({ left: Number(s.dataset.dir) * w, behavior: "smooth" }); return; }
    const f = e.target.closest("[data-filter]");
    if (f) {
      const g = f.closest("[data-filter-group]"), cat = f.dataset.filter;
      $$("[data-filter]", g).forEach((b) => b.setAttribute("aria-pressed", b === f));
      $$(`[data-cats]`, document.getElementById(g.dataset.filterGroup)).forEach((it) => { it.hidden = cat !== "all" && !it.dataset.cats.split(" ").includes(cat); });
      // alternating photo rows (Firmenfitness offer list): keep left/right alternating among the rows still shown
      $$(".ang-row:not([hidden])", document.getElementById(g.dataset.filterGroup)).forEach((r, i) => r.classList.toggle("rev", i % 2 === 1));
      capAng(document.getElementById(g.dataset.filterGroup), true);
    }
    const am = e.target.closest("[data-ang-more]");
    if (am) { const l = document.getElementById(am.getAttribute("aria-controls")); const first = l.querySelector(".ang-row.over-cap:not([hidden])"); l.classList.remove("is-capped"); am.parentElement.hidden = true; if (first) { first.setAttribute("tabindex", "-1"); first.focus({ preventScroll: true }); } return; }
  });
  // Firmenfitness offer list: show the first 3 rows (of the current filter), the button opens the rest
  function capAng(l, reset) {
    if (!l || !l.classList.contains("ang-list")) return;
    const btn = document.querySelector(`[data-ang-more][aria-controls="${l.id}"]`);
    if (reset) l.classList.add("is-capped");
    const rows = [...l.querySelectorAll(".ang-row:not([hidden])")];
    rows.forEach((r, i) => r.classList.toggle("over-cap", i >= 3));
    if (btn) { const rest = rows.length - 3; btn.parentElement.hidden = rest <= 0 || !l.classList.contains("is-capped"); btn.firstChild.textContent = `${rest} weitere anzeigen `; }
  }
  document.querySelectorAll(".ang-list").forEach((l) => capAng(l, true));
  // Firmenfitness BGM cards: heading sits beside the icon; if a long word would not fit, step the heading size
  // down (never below 16px), and only if that is not enough put the icon above the heading for the whole list
  function fitPillars() {
    document.querySelectorAll(".ff-pillars").forEach((ul) => {
      ul.classList.remove("ic-stack"); ul.style.removeProperty("--pill-h");
      const hs = [...ul.querySelectorAll("li > h3")]; if (!hs.length) return;
      const over = () => hs.some((h) => h.scrollWidth > h.clientWidth + 1);
      let size = parseFloat(getComputedStyle(hs[0]).fontSize);
      while (over() && size > 16) { size = Math.max(16, size - 0.5); ul.style.setProperty("--pill-h", size + "px"); }
      if (over()) { ul.style.removeProperty("--pill-h"); ul.classList.add("ic-stack"); }
    });
  }
  if (document.querySelector(".ff-pillars")) {
    let fpT; fitPillars(); if (document.fonts) document.fonts.ready.then(fitPillars);
    window.addEventListener("resize", () => { clearTimeout(fpT); fpT = setTimeout(fitPillars, 120); });
  }
  // Über uns team on phones: the first 4 people, the button opens the rest and moves focus to the 5th
  document.addEventListener("click", (e) => {
    const tb = e.target.closest("[data-team-more]"); if (!tb) return;
    const l = document.getElementById(tb.getAttribute("aria-controls")); if (!l) return;
    l.classList.remove("is-capped"); tb.setAttribute("aria-expanded", "true"); tb.parentElement.hidden = true;
    const next = l.children[4]; if (next) { next.setAttribute("tabindex", "-1"); next.focus({ preventScroll: true }); }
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

  // YouTube: when a media spot is switched on (data-yt-enabled="true"), embed the youtube-nocookie player
  // straight away, so visitors see YouTube's own preview and play button. The <img> stays as a no-JS fallback.
  $$("[data-yt]").forEach((box) => {
    if (box.dataset.ytEnabled !== "true") return;
    const id = box.dataset.yt.replace(/[^\w-]/g, ""), title = box.dataset.ytTitle || "Video";
    box.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${id}?rel=0&playsinline=1" title="${title}" loading="lazy" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`;
    box.classList.add("yt-ready", "yt-on");
  });

  // Brush thread (DESIGN "Brush thread"): one stroke per section at most. A section with data-bs="long-r|long-l|curve-r|curve-l"
  // gets one stroke in the free gap above it, running out past the screen edge; it never reaches text.
  $$("[data-bs]").forEach((sec) => {
    const [shape, side] = sec.dataset.bs.split("-");
    if (!["long", "curve"].includes(shape) || !["l", "r"].includes(side) || sec.querySelector(":scope > .bs-rail")) return;
    sec.insertAdjacentHTML("afterbegin", `<span class="bs-rail" aria-hidden="true"><span class="bs bs--${shape} bs--margin-${side === "l" ? "left" : "right"}"></span></span>`);
  });
  // the rail is exactly as tall as the real gap above its section; a gap under 40px gets no stroke
  // clickable photo tiles: a real button ("Mehr erfahren") so it is clear the tile opens a page; the whole tile stays the link
  $$("a.tile .tile-txt").forEach((t) => { if (!t.querySelector(".tile-btn")) t.insertAdjacentHTML("beforeend", `<span class="tile-btn" aria-hidden="true">Mehr erfahren ${I.arrow}</span>`); });
  const fitRails = () => $$(".bs-rail").forEach((r) => { const next = r.parentElement.nextElementSibling; const g = parseFloat(getComputedStyle(r.classList.contains("bs-rail--below") ? (next || r.parentElement) : r.parentElement).marginTop) || 0; r.style.height = `${g}px`; r.style.setProperty("--section-gap", `${g}px`); r.hidden = g < 40; });
  fitRails(); window.addEventListener("resize", fitRails);
  // title underline (.bs-title::after) runs from the first to the last letter: a wrapped heading keeps its full
  // box width, so measure the longest text line and hand it to the stroke as --bs-w
  const fitTitles = () => $$(".bs-title").forEach((h) => { const r = document.createRange(); r.selectNodeContents(h); const w = r.getBoundingClientRect().width; if (w) h.style.setProperty("--bs-w", `${Math.ceil(w)}px`); });
  fitTitles(); window.addEventListener("resize", fitTitles); if (document.fonts) document.fonts.ready.then(fitTitles);

  // No brick under buttons: a soft paper patch behind every button, on the page's lowest layer.
  // Cards, bands and boxes paint above it, so it only shows (and hides the bricks) on open page areas.
  const clearLayer = document.createElement("div");
  clearLayer.className = "btn-clear-layer"; clearLayer.setAttribute("aria-hidden", "true");
  document.body.prepend(clearLayer);
  let clearRaf = 0;
  const placeClears = () => {
    clearRaf = 0;
    const base = clearLayer.getBoundingClientRect(), out = [];
    $$(".btn").forEach((b) => {
      if (!b.offsetParent || b.closest(".site-header, .modal, [class*='menu']")) return;
      for (let a = b.parentElement; a && a !== document.body; a = a.parentElement) if (getComputedStyle(a).position === "fixed") return;
      const r = b.getBoundingClientRect(); if (!r.width) return;
      // clamp to the page width so the patch never causes sideways scroll
      const vw = document.documentElement.clientWidth, x0 = Math.max(r.left - 40, 0), x1 = Math.min(r.right + 40, vw);
      out.push(`<span style="left:${x0 - base.left}px;top:${r.top - base.top - 32}px;width:${x1 - x0}px;height:${r.height + 64}px"></span>`);
    });
    clearLayer.innerHTML = out.join("");
  };
  const queueClears = () => { if (!clearRaf) clearRaf = requestAnimationFrame(placeClears); };
  ["load", "resize"].forEach((ev) => window.addEventListener(ev, queueClears));
  document.addEventListener("transitionend", queueClears); document.addEventListener("animationend", queueClears);
  if ("ResizeObserver" in window) new ResizeObserver(queueClears).observe(document.body);
  if (document.fonts) document.fonts.ready.then(queueClears);
  queueClears();
})();

/* Userback feedback widget (review phase): loads on every page that uses this script.
   No user_data: the site has no logins, so feedback arrives without a name or email. */
(function (d) {
  window.Userback = window.Userback || {};
  window.Userback.access_token = "A-hdAmArp31NpbRFhIhetUYrbfsjUdw5CdQTIGVSAobbnvjJOe5L";
  var s = d.createElement("script"); s.async = true; s.src = "https://static.userback.io/widget/v1.js";
  (d.head || d.body).appendChild(s);
})(document);
