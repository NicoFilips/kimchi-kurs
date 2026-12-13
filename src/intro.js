// Die Einstiegs-Nachrichten vor dem Gutschein. Hier einfach Texte und Buttons anpassen.
// mood bestimmt das Gesicht des Maskottchens: round | happy | star.
// figure bestimmt, wer spricht: glas | chili | mandu | onggi.
// Beliebig viele Einträge möglich. Absätze trennst du mit einer Leerzeile (\n\n).
export const intro = [
  {
    figure: 'glas',
    mood: 'happy',
    title: 'Hallo Maus!',
    text: 'Schön, dass du da bist und den QR-Code gescannt hast.\n\nNachdem wir schon so oft darüber nachgedacht haben, Kimchi selbst zu machen, dachte ich mir: Es wäre doch cool, daraus einen Kurs zu bauen. Und der beginnt genau hier.\n\nWenn du auf „Weiter“ klickst, kommt ein interaktiver Guide, mit dem du dir dein Kimchi zusammenstellen kannst.',
    button: 'Weiter →',
    dodge: true, // Button weicht zweimal aus, erst der dritte Klick zählt
  },
  {
    figure: 'chili',
    mood: 'round',
    title: 'Übrigens',
    text: 'Nachdem du jetzt in Japan und in Korea warst, bist du ja ohnehin schon eine super Kimchi-Köchin. Somit steht unserem Kurs nichts mehr im Wege.\n\nDu hast ja schon häufiger erwähnt, dass du mich nicht mehr liebst …\n\nIch hoffe, dass ich dich mit diesem Kurs wieder überzeugen kann und du wieder Gefühle für mich bekommst.\n\nLetztes Mal hast du gesagt, du würdest mit einem Wrap Monster fremdgehen. Da wusste ich nicht ganz, was du meinst, weil du ja gar nicht so oft Wraps isst. Das musst du mir nochmal erklären.',
    button: 'Zum Gutschein →',
  },
]
