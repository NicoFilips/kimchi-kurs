export const HEATS = {
  mild: { label: '🌶️ Mild', text: 'Fruchtig und gut für den Einstieg.' },
  mittel: { label: '🌶️🌶️ Mittel', text: 'Der klassische Kompromiss.' },
  scharf: { label: '🌶️🌶️🌶️ Scharf', text: 'Es brennt, aber auf die gute Art.' },
}

export const gearBase = [
  'Große Schüssel',
  'Einweghandschuhe (Chili brennt!)',
  'Kleiner Topf für den Klebreis-Brei',
  'Teller oder Untersetzer unter den Gläsern',
  'Löffel zum Probieren und Runterdrücken',
]

const dailyCheck = [
  'Den Inhalt mit einem sauberen Löffel <b>runterdrücken</b>, bis alles in Flüssigkeit liegt.',
  'Deckel kurz öffnen: Es zischt und riecht säuerlich? <b>Perfekt.</b>',
  'Mit sauberem Löffel probieren. Ab angenehm säuerlich und leicht prickelnd ist es bereit.',
]
const mold =
  '<b>Wann ist es schlecht?</b> Rosa oder weißer glatter Film ist meist harmlos (Kahmhefe, abschöpfen). Flauschiger Schimmel (grün, schwarz oder blau) oder fauliger Geruch: Wegwerfen. Bei sauberem Arbeiten kommt das sehr selten vor.'

export const recipes = {
  baechu: {
    emoji: '🥬',
    name: 'Baechu-Kimchi',
    korean: '배추김치',
    desc: 'Der Klassiker: Chinakohl mit scharfer Paste. Am typischsten und am vielseitigsten.',
    effort: 'ca. 3 Std.',
    ferment: '2–3 Tage gären',
    batch: 'Für ca. 2 große Gläser (zusammen etwa 2 Liter).',
    spoons: { mild: 3, mittel: 5, scharf: 8 },
    glass: '2 saubere Gläser (je ca. 1 L) mit Deckel',
    ingredients: (g) => [
      '1 Chinakohl (ca. 1,5–2 kg)',
      'Grobes Meersalz ohne Jod: ca. 3 % vom Kohlgewicht (ca. 50 g)',
      `${g} EL Gochugaru (koreanische Chiliflocken, Asia-Laden)`,
      '2 EL Klebreismehl (Asia-Laden)',
      '8 Knoblauchzehen',
      '2–3 cm Ingwer',
      '½ Zwiebel',
      '3 EL Sojasauce',
      '1 EL helles Miso',
      '1 EL Zucker (oder ½ geriebener Apfel / Birne)',
      '1 TL Kombu-Pulver oder 1 Stück Kombu, fein gehackt (für den Umami-Geschmack)',
      '4 Frühlingszwiebeln, in 3 cm Stücken',
      '1 kleine Karotte, in Streifen',
      '100 g Rettich oder Daikon, in Streifen',
    ],
    timeline: [
      ['Tag 1', 'Ansetzen', '(ca. 3 Std., davon die Hälfte Wartezeit)'],
      ['Tag 2–3', 'Gären lassen', 'bei Zimmertemperatur, täglich kurz prüfen'],
      ['Tag 3–4', 'In den Kühlschrank', 'und ab dann nach Lust und Laune probieren'],
    ],
    steps: [
      { html: '<b>Kohl vorbereiten.</b> Den Chinakohl der Länge nach vierteln, den Strunk unten etwas einschneiden, die Viertel dann in ca. 4–5 cm breite Stücke schneiden.' },
      { html: '<b>Salzen.</b> Kohl in die große Schüssel geben und mit dem Salz (ca. 3 % vom Kohlgewicht) mischen. <b>1,5 Stunden stehen lassen</b> und alle 30 Minuten durchmengen. Der Kohl wird weich und gibt viel Wasser ab.', tip: 'Test: Ein Kohlblatt lässt sich biegen, ohne zu brechen. Dann ist er fertig.' },
      { html: '<b>Klebreis-Brei kochen</b> (in der Wartezeit). 2 EL Klebreismehl mit 250 ml Wasser unter Rühren aufkochen, bis es dickflüssig wird (ca. 3 Min.). Dann abkühlen lassen. Der Brei bindet die Paste und füttert die Bakterien.' },
      { html: '<b>Paste anrühren.</b> Knoblauch, Ingwer und Zwiebel fein pürieren oder reiben. Mit dem abgekühlten Brei, Gochugaru, Sojasauce, Miso, Zucker und Kombu-Pulver zu einer Paste verrühren.' },
      { html: '<b>Kohl waschen.</b> Den Kohl 3× in kaltem Wasser spülen und gut abtropfen lassen (Salz raus, aber nicht schrubben).' },
      { html: '<b>Mischen.</b> <b>Handschuhe an!</b> Frühlingszwiebeln, Karotte und Rettich zum Kohl geben und die Paste gründlich einmassieren, bis alles rot glänzt.' },
      { html: '<b>Abfüllen.</b> In die Gläser pressen, fest nach unten drücken, bis Saft aufsteigt. <b>Mindestens 3 cm Platz oben lassen</b>, da es beim Gären schäumt.' },
      { html: '<b>Gären lassen.</b> Deckel locker aufsetzen und das Glas auf einen Teller stellen (falls etwas überläuft). Zimmertemperatur, nicht in die direkte Sonne.' },
    ],
    ferm: {
      title: 'Tag 2 bis 4 – Gären und prüfen',
      daily: dailyCheck,
      fridge: 'Meist nach <b>2–3 Tagen</b>, bei Wärme (&gt; 22 °C) schon früher. Sobald es euch säuerlich genug schmeckt und Bläschen aufsteigen, kommt es in den Kühlschrank. Dort reift es langsam weiter.',
      warn: mold,
    },
    events: [
      { key: 'start', label: '1. Ansetzen (Tag 1)', offset: 0, time: '16:00', minutes: 180, title: '🥬 Kimchi ansetzen', desc: 'Kohl salzen (1,5 Std.), Paste anrühren, einmassieren, abfüllen. Mindestens 3 cm Platz im Glas lassen und den Deckel nur locker aufsetzen. Alle Schritte stehen auf der Kurs-Seite.' },
      { key: 'check', label: '2. Gärung prüfen', offset: 2, time: '18:00', minutes: 15, title: '🫧 Kimchi: Gärung prüfen', desc: 'Inhalt mit sauberem Löffel runterdrücken, Deckel kurz öffnen und probieren. Säuerlich und leicht prickelnd? Dann ist es bereit für den Kühlschrank. Sonst noch einen Tag warten.' },
      { key: 'fridge', label: '3. In den Kühlschrank', offset: 3, time: '18:00', minutes: 15, title: '❄️ Kimchi in den Kühlschrank', desc: 'Wenn es säuerlich genug schmeckt: Deckel fest zu und ab in den Kühlschrank. Nach ca. einer Woche schmeckt es am besten.' },
    ],
  },

  kkakdugi: {
    emoji: '🥕',
    name: 'Kkakdugi',
    korean: '깍두기',
    desc: 'Kimchi aus knackigen Rettich-Würfeln. Schnell gemacht, bleibt schön bissfest und passt zu allem.',
    effort: 'ca. 1 Std.',
    ferment: '1–2 Tage gären',
    batch: 'Für ca. 1 großes Glas (etwa 1 Liter).',
    spoons: { mild: 2, mittel: 3, scharf: 5 },
    glass: '1 sauberes Glas (ca. 1 L) mit Deckel',
    ingredients: (g) => [
      '1 kg Rettich oder Daikon',
      '1 EL Salz (grob, ohne Jod)',
      '2 EL Zucker (1 EL zum Salzen, 1 EL für die Paste)',
      `${g} EL Gochugaru (koreanische Chiliflocken, Asia-Laden)`,
      '1 EL Klebreismehl (Asia-Laden)',
      '4 Knoblauchzehen',
      '1 cm Ingwer',
      '1½ EL Sojasauce',
      '1 TL helles Miso',
      '1 TL Kombu-Pulver (für den Umami-Geschmack)',
      '3 Frühlingszwiebeln, in 3 cm Stücken',
    ],
    timeline: [
      ['Tag 1', 'Ansetzen', '(ca. 1 Std., davon die Hälfte Wartezeit)'],
      ['Tag 2', 'Gären lassen', 'bei Zimmertemperatur, Rettich gärt schneller als Kohl'],
      ['Tag 3', 'In den Kühlschrank', 'und ab dann nach Lust und Laune probieren'],
    ],
    steps: [
      { html: '<b>Rettich vorbereiten.</b> Den Rettich schälen und in ca. 2 cm große Würfel schneiden.' },
      { html: '<b>Salzen.</b> Würfel mit 1 EL Salz und 1 EL Zucker mischen und <b>30 Minuten stehen lassen</b>, dabei einmal umrühren.', tip: 'Der Rettich gibt Saft ab. Nicht wegschütten, den braucht ihr gleich noch!' },
      { html: '<b>Klebreis-Brei kochen</b> (in der Wartezeit). 1 EL Klebreismehl mit 120 ml Wasser unter Rühren aufkochen, bis es dickflüssig wird (ca. 2 Min.). Dann abkühlen lassen.' },
      { html: '<b>Paste anrühren.</b> Knoblauch und Ingwer fein reiben. Mit dem abgekühlten Brei, Gochugaru, Sojasauce, Miso, 1 EL Zucker und Kombu-Pulver zu einer Paste verrühren.' },
      { html: '<b>Mischen.</b> Rettich abgießen und den Saft auffangen. <b>Handschuhe an!</b> Rettich, Paste und Frühlingszwiebeln gründlich vermengen, bis alle Würfel rot sind.' },
      { html: '<b>Abfüllen.</b> Fest ins Glas drücken, 2–3 EL vom aufgefangenen Saft dazugeben. <b>Mindestens 3 cm Platz oben lassen</b>, da es beim Gären schäumt.' },
      { html: '<b>Gären lassen.</b> Deckel locker aufsetzen und das Glas auf einen Teller stellen. <b>1–2 Tage</b> bei Zimmertemperatur, nicht in die direkte Sonne.' },
    ],
    ferm: {
      title: 'Tag 2 bis 3 – Gären und prüfen',
      daily: dailyCheck,
      fridge: 'Meist schon nach <b>1–2 Tagen</b>. Sobald es angenehm säuerlich schmeckt und Bläschen aufsteigen, kommt es in den Kühlschrank. Der Rettich bleibt dort lange knackig.',
      warn: mold,
    },
    events: [
      { key: 'start', label: '1. Ansetzen (Tag 1)', offset: 0, time: '16:00', minutes: 60, title: '🥕 Kkakdugi ansetzen', desc: 'Rettich würfeln und salzen (30 Min.), Paste anrühren, vermengen, abfüllen. Mindestens 3 cm Platz im Glas lassen und den Deckel nur locker aufsetzen.' },
      { key: 'check', label: '2. Gärung prüfen', offset: 1, time: '18:00', minutes: 15, title: '🫧 Kkakdugi: Gärung prüfen', desc: 'Runterdrücken, Deckel kurz öffnen und probieren. Säuerlich und leicht prickelnd? Dann bereit für den Kühlschrank. Sonst noch einen Tag warten.' },
      { key: 'fridge', label: '3. In den Kühlschrank', offset: 2, time: '18:00', minutes: 15, title: '❄️ Kkakdugi in den Kühlschrank', desc: 'Wenn es säuerlich genug schmeckt: Deckel fest zu und ab in den Kühlschrank.' },
    ],
  },

  oisobagi: {
    emoji: '🥒',
    name: 'Oi-Sobagi',
    korean: '오이소박이',
    desc: 'Gefüllte Gurken: frisch, knackig und sehr schnell. Perfekt für den Sommer oder wenn es zügig gehen soll.',
    effort: 'ca. 1 Std.',
    ferment: 'nur ca. 1 Tag gären',
    batch: 'Für ca. 1 großes Glas (etwa 1 Liter).',
    spoons: { mild: 2, mittel: 3, scharf: 5 },
    glass: '1 sauberes Glas (ca. 1 L) mit Deckel',
    ingredients: (g) => [
      '6 kleine Gurken (ca. 700 g, am besten Mini- oder Einlegegurken)',
      '2 EL Salz (grob, ohne Jod)',
      `${g} EL Gochugaru (koreanische Chiliflocken, Asia-Laden)`,
      '4 Knoblauchzehen',
      '1 cm Ingwer',
      '2 EL Sojasauce',
      '1 TL helles Miso',
      '1 TL Zucker',
      '1 TL Kombu-Pulver (für den Umami-Geschmack)',
      '3 Frühlingszwiebeln, fein geschnitten',
      '1 kleine Karotte, in feinen Streifen',
    ],
    timeline: [
      ['Tag 1', 'Ansetzen', '(ca. 1 Std., davon die Hälfte Wartezeit)'],
      ['Tag 2', 'Gären lassen', 'ca. 12–24 Std. bei Zimmertemperatur'],
      ['Tag 2–3', 'In den Kühlschrank', 'und innerhalb einer Woche aufessen'],
    ],
    steps: [
      { html: '<b>Gurken vorbereiten.</b> Waschen, Enden abschneiden und in ca. 6–7 cm lange Stücke schneiden. Jedes Stück von oben <b>kreuzweise einschneiden</b>, aber nicht ganz durch: unten ca. 1 cm stehen lassen.' },
      { html: '<b>Salzen.</b> 2 EL Salz in 500 ml heißem Wasser lösen, über die Gurken gießen und <b>30 Minuten ziehen lassen</b>. Dann abgießen und leicht ausdrücken.', tip: 'Test: Die Gurkenstücke lassen sich leicht biegen, ohne zu brechen.' },
      { html: '<b>Füllung anrühren</b> (in der Wartezeit). Knoblauch und Ingwer fein reiben. Mit Gochugaru, Sojasauce, Miso, Zucker, Kombu-Pulver und 2 EL Wasser verrühren. Frühlingszwiebeln und Karotte unterheben.' },
      { html: '<b>Füllen.</b> <b>Handschuhe an!</b> Die Füllung in die Einschnitte der Gurken drücken.' },
      { html: '<b>Abfüllen.</b> Die Gurken ins Glas schichten. Die übrige Füllung mit 3 EL Wasser verdünnen und darübergießen. <b>Mindestens 3 cm Platz oben lassen.</b>' },
      { html: '<b>Gären lassen.</b> Deckel locker aufsetzen und das Glas auf einen Teller stellen. <b>Ca. 12–24 Stunden</b> bei Zimmertemperatur, nicht in die direkte Sonne.' },
    ],
    ferm: {
      title: 'Tag 2 – Gären und prüfen',
      daily: dailyCheck,
      fridge: 'Meist nach <b>12–24 Stunden</b>. Gurken gären schnell und werden mit der Zeit weich. Sobald sie leicht säuerlich schmecken, kommen sie in den Kühlschrank und sollten innerhalb von etwa einer Woche gegessen werden.',
      warn: mold,
    },
    events: [
      { key: 'start', label: '1. Ansetzen (Tag 1)', offset: 0, time: '16:00', minutes: 60, title: '🥒 Oi-Sobagi ansetzen', desc: 'Gurken einschneiden und salzen (30 Min.), Füllung anrühren, füllen, abfüllen. Mindestens 3 cm Platz im Glas lassen und den Deckel nur locker aufsetzen.' },
      { key: 'check', label: '2. Gärung prüfen', offset: 1, time: '18:00', minutes: 15, title: '🫧 Oi-Sobagi: Gärung prüfen', desc: 'Deckel kurz öffnen und probieren. Leicht säuerlich und knackig? Dann bereit für den Kühlschrank. Gurken gären schnell, nicht zu lange warten.' },
      { key: 'fridge', label: '3. In den Kühlschrank', offset: 2, time: '18:00', minutes: 15, title: '❄️ Oi-Sobagi in den Kühlschrank', desc: 'Spätestens jetzt: Deckel fest zu und ab in den Kühlschrank. Innerhalb von ca. einer Woche aufessen.' },
    ],
  },
}

export const wishChips = [
  'Extra Knoblauch',
  'Ohne Frühlingszwiebeln',
  'Mehr Gemüse',
  'Eher säuerlich',
  'Eher süßlich',
]
