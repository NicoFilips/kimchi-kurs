export const HEAT = {
  mild: { label: '🌶️ Mild', spoons: 3, text: 'Fruchtig und gut für den Einstieg.' },
  mittel: { label: '🌶️🌶️ Mittel', spoons: 5, text: 'Der klassische Kompromiss.' },
  scharf: { label: '🌶️🌶️🌶️ Scharf', spoons: 8, text: 'Es brennt, aber auf die gute Art.' },
}

export const ingredients = (heat) => [
  '1 Chinakohl (ca. 1,5–2 kg)',
  'Grobes Meersalz ohne Jod: ca. 3 % vom Kohlgewicht (ca. 50 g)',
  `${HEAT[heat].spoons} EL Gochugaru (koreanische Chiliflocken, Asia-Laden)`,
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
]

export const gear = [
  'Große Schüssel',
  'Einweghandschuhe (Chili brennt!)',
  '2 saubere Gläser (je ca. 1 L) mit Deckel',
  'Kleiner Topf für den Klebreis-Brei',
  'Teller oder Untersetzer unter den Gläsern',
  'Löffel zum Probieren und Runterdrücken',
]

export const events = [
  {
    key: 'start', label: '1. Ansetzen (Tag 1)', offset: 0, time: '16:00', minutes: 180,
    title: '🥬 Kimchi ansetzen',
    desc: 'Kohl salzen (1,5 Std.), Paste anrühren, einmassieren, abfüllen. Mindestens 3 cm Platz im Glas lassen und den Deckel nur locker aufsetzen. Alle Schritte stehen auf der Kurs-Seite.',
  },
  {
    key: 'check', label: '2. Gärung prüfen', offset: 2, time: '18:00', minutes: 15,
    title: '🫧 Kimchi: Gärung prüfen',
    desc: 'Inhalt mit sauberem Löffel runterdrücken, Deckel kurz öffnen und probieren. Säuerlich und leicht prickelnd? Dann ist es bereit für den Kühlschrank. Sonst noch einen Tag warten.',
  },
  {
    key: 'fridge', label: '3. In den Kühlschrank', offset: 3, time: '18:00', minutes: 15,
    title: '❄️ Kimchi in den Kühlschrank',
    desc: 'Wenn es säuerlich genug schmeckt: Deckel fest zu und ab in den Kühlschrank. Nach ca. einer Woche schmeckt es am besten.',
  },
]
