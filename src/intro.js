// Die Einstiegs-Nachrichten vor dem Gutschein. Hier einfach Texte und Buttons anpassen.
// mood bestimmt das Gesicht des Maskottchens: round | happy | star.
// figure bestimmt, wer spricht: glas | chili | mandu | onggi.
// Beliebig viele Einträge möglich. Absätze trennst du mit einer Leerzeile (\n\n).
export const intro = [
  {
    figure: 'mandu',
    mood: 'round',
    title: 'Platzhalter: Nachricht 1',
    text: 'Hier kommt deine erste Nachricht hin.\n\nDu kannst mehrere Absätze schreiben.',
    button: 'Weiter zur nächsten Nachricht →',
  },
  {
    figure: 'chili',
    mood: 'happy',
    title: 'Platzhalter: Nachricht 2',
    text: 'Hier kommt deine zweite Nachricht hin.',
    button: 'Bist du bereit für die nächste Nachricht? →',
  },
  {
    figure: 'onggi',
    mood: 'star',
    title: 'Platzhalter: Nachricht 3',
    text: 'Hier kommt deine dritte Nachricht hin.',
    button: 'Wenn du neugierig bist, worum es hier geht, klick auf den nächsten Button →',
  },
]
