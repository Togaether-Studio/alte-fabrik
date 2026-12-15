"""Generates the three 'Training' sub pages (Freihantelbereich, Kardio, Ernährungsberatung)
from one shared template. Run:  python tools/build_training_pages.py"""
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent

HEAD = """<!DOCTYPE html>
<html lang="de" class="no-js">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title} | Alte Fabrik Köthen</title>
<meta name="description" content="{desc}">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,700&display=swap">
<link rel="stylesheet" href="assets/css/site.css">
</head>
<body data-page="training">
<main id="main">
"""
FOOT = """
</main>
<script src="assets/js/site.js"></script>
</body>
</html>
"""


def diamonds(items, cls=""):
    return f'<ul class="diamonds {cls}">' + "".join(f"<li>{i}</li>" for i in items) + "</ul>"


def faq(items, idx):
    rows = "".join(
        f'<details><summary><span class="t">{q}</span><span class="pm"></span></summary><div class="a"><p>{a}</p></div></details>'
        for n, (q, a) in enumerate(items, 1))
    return f"""
  <section class="band" aria-labelledby="faq-h">
    <div class="wrap">
      <div class="section-head"><div><h2 id="faq-h">Häufige Fragen</h2></div><div></div></div>
      <div class="acc">{rows}</div>
    </div>
  </section>"""


def page(p):
    out = [HEAD.format(title=p["title"], desc=p["desc"])]
    # Hero
    out.append(f"""
  <section class="hero short" aria-labelledby="hero-h">
    <div class="hero-photo photo"><img src="assets/img/{p['img']}" alt="{p['img_alt']}" fetchpriority="high" style="object-position:{p.get('pos', '50% 50%')}"></div>
    <div class="wrap">
      <div class="hero-panel dark">
        <h1 class="h1" id="hero-h">{p['title']}</h1>
        <p class="mt-24 measure" style="color:#D9D3C7">{p['lead']}</p>
      </div>
      <div class="hero-side"><span></span><div class="hero-actions on-dark"><a class="btn btn-primary btn-lg" href="probetraining.html">{p['cta']} <span data-icon="arrow"></span></a></div></div>
    </div>
  </section>""")
    # Erwartet + Ausstattung / Ablauf: two equal cells, same heading and list style
    num = lambda items: '<ol class="tp-num">' + "".join(f'<li><span>{n}</span><p>{t}</p></li>' for n, t in enumerate(items, 1)) + "</ol>"
    second = p.get("ablauf")
    # one component on every training page: tall photo left; right the main list, below it two sub cards
    if second:
        sub1 = f"""<div class="tp-card"><h3>Ablauf</h3>{num(second)}</div>"""
    else:
        note = ('<p class="tp-note">' + p['ausstattung_note'] + '</p>') if p.get('ausstattung_note') else ''
        sub1 = f"""<div class="tp-card"><h3>Ausstattung</h3>{diamonds(p['ausstattung'], 'tp-list')}{note}</div>"""
    sub2 = f"""<div class="tp-card"><h3>Für wen</h3>{diamonds(p['fuerwen'], 'tp-list')}</div>"""
    img = p.get("wide_img") or p["img"]
    pos = p.get("side_pos") or p.get("wide_pos") or p.get("pos", "50% 50%")
    body = f"""<div class="tp-split">
        <div class="photo tp-photo"><img src="assets/img/{img}" alt="" loading="lazy" style="object-position:{pos}"></div>
        <div class="tp-main">
          <div class="tp-lead"><h2>Das erwartet dich</h2>{num(p["erwartet"])}</div>
          <div class="tp-subs">{sub1}{sub2}</div>
        </div>
      </div>"""
    out.append(f"""
  <section class="band frame-h" aria-label="Das erwartet dich">
    <div class="wrap">
      {body}
    </div>
  </section>""")
    # So startest du: three clear steps (training areas only; Ernährung has its own Ablauf)
    if not second:
        out.append("""
  <section class="band" aria-labelledby="start-h">
    <div class="wrap">
      <div class="section-head"><div><h2 id="start-h">So startest du</h2></div><div><p>Du startest nicht allein. Wir begleiten dich vom ersten Tag an.</p></div></div>
      <ol class="steps s3">
        <li><span class="stencil">1</span><h3 class="h4">Einweisung</h3><p class="muted">Wir zeigen dir Geräte und Technik.</p></li>
        <li><span class="stencil">2</span><h3 class="h4">Trainingsplan</h3><p class="muted">Dein persönlicher Plan für dein Ziel.</p></li>
        <li><span class="stencil">3</span><h3 class="h4">Körperanalyse</h3><p class="muted">Alle 3 Monate sehen, was sich tut.</p></li>
      </ol>
    </div>
  </section>""")
    # Körperanalyse (Ernährung)
    if p.get("koerperanalyse"):
        out.append("""
  <section class="band" aria-labelledby="ka-h">
    <div class="wrap feature">
      <div class="photo fill" style="min-height:420px"><img src="assets/img/vitalscan.jpg" alt="Charis zeigt die Körperanalyse am Messgerät, die Auswertung auf Tablet und Bildschirm" loading="lazy" style="object-position:60% 40%"></div>
      <div class="cell-lg stack-between"><div><h2 id="ka-h">Körperanalyse</h2>
        <p class="mt-24 measure">Alle 3 Monate messen wir deine Körperwerte. So siehst du, was sich tut.</p>
        <p class="small muted mt-12">Gerät: <span class="todo">[Gerät klären]</span></p></div>
        <div class="cell-panel graphite"><div><h3 class="h4">Beratung buchen</h3><p class="mt-8">So oft du willst, im Beitrag enthalten.</p></div>
          <a class="btn btn-primary" href="kontakt.html">Beratung anfragen <span data-icon="arrow"></span></a></div></div>
    </div>
  </section>""")
    # Passende Kurse: the real weekly plan, filtered to the courses that fit this area
    if p.get("kurse"):
        only = "|".join(n for _, n, _ in p["kurse"])
        out.append(f"""
  <section class="band" aria-labelledby="pk-h">
    <div class="wrap">
      <div class="section-head"><div><h2 id="pk-h">Passende Kurse</h2></div><div><p class="kp-note">Nur Kurse, die zu {p.get('kurse_fit', 'diesem Bereich')} passen. <a href="kurse.html#kursplan">Ganzer Kursplan</a></p></div></div>
      <div data-kursplan data-only="{only}"></div>
    </div>
  </section>""")
    # Ansprechpartner: only shown when a real portrait exists (no placeholders on the live page)
    if p.get("person_img"):
        # slim banner: same person pattern as the BGM contact (small portrait, label, name, role) + one action
        out.append(f"""
  <section class="band" aria-labelledby="ap-h">
    <div class="wrap">
      <div class="person-banner">
        <div class="person"><div class="photo"><img src="assets/img/{p['person_img']}" alt="{p['person_alt']}" loading="lazy"></div>
          <div><h2 class="label muted" id="ap-h">{p.get('person_label', 'Dein Ansprechpartner')}</h2><p class="h4 mt-8">{p['person']}</p><p class="small muted mt-8">{p['person_role']}</p></div></div>
        <a class="btn btn-secondary" href="kontakt.html">Frage stellen <span data-icon="arrow"></span></a>
      </div>
    </div>
  </section>""")
    # Passt gut dazu
    cards = "".join(
        f'<a class="card" href="{h}"><div class="photo"><img src="assets/img/{img}" alt="" loading="lazy"></div><div class="card-tab"><h3 class="h4">{t}</h3><span class="card-arrow" data-icon="arrow"></span></div><div class="card-body"><p class="small">{txt}</p></div></a>'
        for t, h, img, txt in p["passt"])
    out.append(f"""
  <section class="band" aria-labelledby="pg-h">
    <div class="wrap">
      <div class="section-head"><div><h2 id="pg-h">Passt gut dazu</h2></div><div></div></div>
      <div class="grid g-3 ruled">{cards}</div>
    </div>
  </section>""")
    out.append(faq(p["faq"], "09"))
    out.append('\n  <div data-block="membership" data-idx="10"></div>\n')
    out.append(FOOT)
    return "".join(out)


ALPHA = ("Alpha Cooling", "alpha-cooling.html#termin", "alpha-cooling.jpg", "Nach dem Training abschalten. Erste Anwendung kostenlos.")
ZIRKEL = ("Zirkeltraining", "index.html#train-h", "geraete.jpg", "Ganzkörpertraining an Stationen, effektiv in kurzer Zeit.")
ERN = ("Ernährungsberatung", "ernaehrungsberatung.html", "ernaehrung.jpg", "Die passende Ernährung unterstützt dein Training.")
KARDIO = ("Kardio", "kardio.html", "kardio.jpg", "Ausdauer in deinem Tempo.")

PAGES = {
    "freihantelbereich.html": dict(
        title="Freihantelbereich", kicker="Kraft", stamp="Halle 2", cta="1 Tag kostenlos testen",
        desc="Freihantelbereich der Alten Fabrik Köthen: Power Racks, Kurz- und Langhanteln und Technogym Kinesis, mit Einweisung durch unser Team.",
        img="hantelraum.jpg", img_alt="Freihantelbereich mit Power Racks unter dem Glasdach",
        lead="Viel Platz und Auswahl für dein Krafttraining. Wir zeigen dir die Technik.",
        erwartet=["Großer Bereich mit viel Auswahl", "Power Racks, Kurz- und Langhanteln", "Technogym Kinesis für Kraft in freien Bewegungen"],
        ausstattung=["Power Racks", "Hantelbänke", "Kurz- und Langhanteln mit Hantelscheiben", "Technogym Kinesis", "Weitere Kraftgeräte"],
        ausstattung_note="Technogym Kinesis: über 400 Übungen in freien Bewegungen (laut Technogym).",
        wide_img="hantelraum.jpg", wide_pos="50% 65%",
        fuerwen=["Muskelaufbau", "Kraft für den Alltag", "Figur und Straffung", "Einsteiger mit Einweisung"],
        kurse_fit="deinem Krafttraining",
        kurse=[("Montag 17.30–18.15 Uhr", "Total Body Workout", "Stufe: schwer · Raum: unten"),
               ("Dienstag 18.00–18.45 Uhr", "Bauch Beine Po", "Stufe: schwer · Raum: unten"),
               ("Donnerstag 18.00–18.45 Uhr", "Workout/Bauch", "Stufe: schwer · Raum: unten")],
        person="Paul", person_role="Fitnesstrainer", person_alt="Motiv: Porträt Paul im Freihantelbereich (nur mit Einwilligung)",
        passt=[ZIRKEL, ERN, ALPHA],
        faq=[("Ich habe noch nie mit Freihanteln trainiert. Geht das?", "Klar. Wir weisen dich ein und zeigen dir die Technik."),
             ("Hilft mir jemand?", "Zu den Betreuungszeiten ist immer jemand vom Team da."),
             ("Kann ich abends trainieren?", "Mit deinem Mitgliedsband bis 23 Uhr, betreut bis 20 Uhr."),
             ("Was brauche ich?", "Ein Handtuch, saubere Schuhe und etwas zu trinken.")]),
    "kardio.html": dict(
        title="Kardio", kicker="Ausdauer", stamp="Halle 3", cta="1 Tag kostenlos testen",
        desc="Kardiobereich der Alten Fabrik Köthen: Crosstrainer, Laufbänder, Vibrationsgeräte und Ausdauerkurse von SpinBike bis DanceFit.",
        img="kardio.jpg", img_alt="Kardiobereich mit Ergometern und Crosstrainern unter der Holzdecke",
        lead="Ausdauer in deinem Tempo, vom Crosstrainer bis zum Laufband.",
        erwartet=["Großer Bereich mit viel Auswahl", "Vom Crosstrainer übers Laufband bis zum Vibrationsgerät", "Ausdauerkurse von SpinBike bis DanceFit"],
        ausstattung=["Crosstrainer", "Laufbänder", "Vibrationsgeräte", "Weitere Ausdauergeräte", "Spinning-Räder für den SpinBike-Kurs"],
        wide_img="kardio.jpg", wide_pos="50% 35%",
        fuerwen=["Ausdauer und Kondition", "Abnehmen", "gelenkschonend ab 50", "Läuferinnen und Läufer, mit Heiko als Lauftrainer"],
        kurse_fit="deinem Ausdauertraining",
        kurse=[("Mittwoch 19.30–20.30 Uhr", "SpinBike", "Nur mit Voranmeldung · Stufe: schwer · Raum: unten"),
               ("Dienstag 18.45–19.30 Uhr", "Step Workout", "Stufe: schwer · Raum: unten"),
               ("Mittwoch 10.00–10.45 Uhr", "ZumbaGold", "Stufe: mittel · Raum: unten"),
               ("Freitag 10.45–11.30 Uhr", "DanceFit", "Stufe: leicht · Raum: unten")],
        person="Heiko", person_role="Lauftrainer und Fachübungsleiter Rehasport", person_alt="Motiv: Porträt Heiko im Kardiobereich (nur mit Einwilligung)",
        passt=[ZIRKEL, ERN, ALPHA],
        faq=[("Wie viel Ausdauertraining ist sinnvoll?", "Die WHO empfiehlt 150 bis 300 Minuten moderate Bewegung pro Woche. Wir teilen das in deinem Plan auf."),
             ("Muss ich mich für SpinBike anmelden?", "Ja, der Kurs läuft nur mit Voranmeldung."),
             ("Ausdauer vor oder nach dem Krafttraining?", "Das legen wir in deinem Trainingsplan fest.")]),
    "ernaehrungsberatung.html": dict(
        title="Ernährungsberatung", kicker="Beratung", stamp="Inklusive", cta="Termin vor Ort vereinbaren",
        desc="Ernährungsberatung in der Alten Fabrik Köthen: persönliche Beratung durch eine Ernährungstherapeutin, für Mitglieder inklusive.",
        img="ernaehrung.jpg", img_alt="Ernährungstherapeutin im Beratungsgespräch mit einem Mitglied", pos="50% 55%",
        lead="Essen, das zu Training und Alltag passt. Mit Ernährungstherapeutin, für Mitglieder inklusive.",
        erwartet=["Persönliche Beratung durch eine Ernährungstherapeutin", "So oft du willst, im Beitrag enthalten", "Körperanalyse alle 3 Monate"],
        ablauf=["Gespräch zu Zielen und Alltag",
                "Körperanalyse: Fettanteil und weitere Körperwerte <span class=\"todo\">[Gerät]</span>",
                "Ein Plan, der zu dir passt",
                "Neue Messung alle 3 Monate, Beratung jederzeit"],
        fuerwen=["Abnehmen mit Plan", "Muskelaufbau", "gesünder essen im Alltag", "Sportlerinnen und Sportler"],
        koerperanalyse=True,
        person="Charis", person_label="Deine Ansprechpartnerin", person_role="Ernährungstherapeutin (Bachelor of Science)", person_img="charis.jpg", person_alt="Porträt Charis",
        passt=[KARDIO, ZIRKEL, ALPHA],
        faq=[("Ist die Beratung im Beitrag enthalten?", "Ja. Du kannst sie so oft buchen, wie du willst."),
             ("Geht das auch ohne Mitgliedschaft?", "Nein, die Ernährungsberatung gibt es nur für Mitglieder."),
             ("Wie läuft der Start ab?", "Ein Gespräch zum Start, danach alle 3 Monate eine Messung."),
             ("Muss ich auf alles verzichten?", "Nein. Wir suchen einen Weg, der zu deinem Alltag passt.")]),
}

if __name__ == "__main__":
    for name, data in PAGES.items():
        (ROOT / name).write_text(page(data), encoding="utf-8")
        print("wrote", name)
