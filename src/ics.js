const pad = (n) => String(n).padStart(2, '0')

export const toIsoDate = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`

export function addDays(dateStr, n) {
  const d = new Date(`${dateStr}T12:00`)
  d.setDate(d.getDate() + n)
  return toIsoDate(d)
}

// Lokale ("floating") Zeit, damit der Termin in jeder Zeitzone zur Uhrzeit passt
function stamp(date, time, addMin = 0) {
  const [y, m, d] = date.split('-').map(Number)
  const [h, mi] = time.split(':').map(Number)
  const dt = new Date(y, m - 1, d, h, mi + addMin)
  return `${dt.getFullYear()}${pad(dt.getMonth() + 1)}${pad(dt.getDate())}T${pad(dt.getHours())}${pad(dt.getMinutes())}00`
}

const esc = (s) => s.replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n')

// RFC 5545: max. 75 Zeichen pro Zeile, Fortsetzung mit Leerzeichen
function fold(line) {
  const out = []
  let s = line
  while (s.length > 74) {
    out.push(s.slice(0, 74))
    s = ' ' + s.slice(74)
  }
  out.push(s)
  return out.join('\r\n')
}

/** items: [{ date, time, minutes, title, desc }] */
export function buildIcs(items) {
  const n = new Date()
  const dtstamp = `${n.getUTCFullYear()}${pad(n.getUTCMonth() + 1)}${pad(n.getUTCDate())}T${pad(n.getUTCHours())}${pad(n.getUTCMinutes())}${pad(n.getUTCSeconds())}Z`
  const L = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Kimchi-Kurs//DE', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH']
  items.forEach((e, i) => {
    L.push(
      'BEGIN:VEVENT',
      `UID:kimchi-${Date.now()}-${i}@kimchi-kurs`,
      `DTSTAMP:${dtstamp}`,
      `DTSTART:${stamp(e.date, e.time)}`,
      `DTEND:${stamp(e.date, e.time, e.minutes)}`,
      `SUMMARY:${esc(e.title)}`,
      `DESCRIPTION:${esc(e.desc)}`,
      'BEGIN:VALARM', 'ACTION:DISPLAY', `DESCRIPTION:${esc(e.title)}`, 'TRIGGER:-PT30M', 'END:VALARM',
      'END:VEVENT',
    )
  })
  L.push('END:VCALENDAR')
  return L.map(fold).join('\r\n') + '\r\n'
}

export function downloadIcs(items, filename = 'kimchi-kurs.ics') {
  const blob = new Blob([buildIcs(items)], { type: 'text/calendar;charset=utf-8' })
  const a = document.createElement('a')
  a.href = URL.createObjectURL(blob)
  a.download = filename
  document.body.append(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(a.href), 2000)
}
