<script setup>
import { ref, computed, reactive, watch } from 'vue'
import { HEAT, ingredients, gear, events } from './data.js'
import { addDays, toIsoDate, downloadIcs } from './ics.js'

const LAST = 6
// Sakura-Blüten (deterministisch, damit die Verteilung stabil bleibt)
const petals = Array.from({ length: 14 }, (_, i) => ({
  left: (i * 37 + 5) % 100, delay: -((i * 1.7) % 11), dur: 10 + (i % 5) * 2, size: 10 + (i % 4) * 5,
}))
const step = ref(0)
const heat = ref('mittel')
const ingList = computed(() => ingredients(heat.value))

// Abhaken (Index-basiert; bei Schärfewechsel bleibt der Haken an der Position)
const checked = reactive({ ing: {}, gear: {} })

function go(n) {
  step.value = n
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

// Kalender: Standard = nächster Samstag
function nextSaturday() {
  const d = new Date()
  d.setDate(d.getDate() + ((6 - d.getDay() + 7) % 7 || 7))
  return toIsoDate(d)
}
const plan = reactive(events.map((e) => ({ ...e, date: '' })))
const start = nextSaturday()
plan.forEach((p) => (p.date = addDays(start, p.offset)))

// Ändert man Tag 1, ziehen die anderen mit
watch(() => plan[0].date, (d) => {
  if (!d) return
  plan.forEach((p, i) => { if (i > 0) p.date = addDays(d, p.offset) })
})

const canDownload = computed(() => plan.every((p) => p.date && p.time))
const download = () => downloadIcs(plan)
</script>

<template>
  <div class="sakura" aria-hidden="true">
    <span v-for="(p, i) in petals" :key="i" :style="{ left: p.left + '%', width: p.size + 'px', height: p.size + 'px', animationDuration: p.dur + 's', animationDelay: p.delay + 's' }"></span>
  </div>
  <main>
    <div class="progress"><i :style="{ width: (step / LAST) * 100 + '%' }"></i></div>

    <!-- 0: Gutschein -->
    <section v-if="step === 0" class="step">
      <div class="hero">
        <div class="emoji">🥬🌶️</div>
        <div class="kana">キムチ・アカデミー</div>
        <h1>Dein Kimchi-Kurs zu Hause</h1>
        <div class="bubble">Ein Geschenk für zwei: gemeinsam Kimchi machen, in der eigenen Küche, ganz ohne Kurs-Termin!</div>
      </div>
      <div class="ticket">
        <small>Gutschein</small>
        <h2 style="margin-top:.3em">1× Kimchi-Kurs für 2 Personen</h2>
        <p>Alle Zutaten und alles Zubehör werden besorgt und vorbereitet. Du musst nur noch zusammen mit mir loslegen.</p>
        <p class="muted">Einzulösen: wann immer ihr beide Zeit habt. Dauer: ca. 3 Stunden Arbeit, dann etwas Geduld.</p>
      </div>
      <div style="text-align:center"><button @click="go(1)">✨ Gutschein einlösen →</button></div>
    </section>

    <!-- 1: Schärfe -->
    <section v-else-if="step === 1" class="step">
      <h2><span class="ep">EP 1</span>Zuerst: Wie scharf soll es sein?</h2>
      <p class="muted">Das ist der einzige Entscheid, der den Geschmack wirklich verändert.</p>
      <div class="choices">
        <button v-for="(h, key) in HEAT" :key="key" class="choice" :class="{ sel: heat === key }" @click="heat = key">
          <b>{{ h.label }}</b><span>{{ h.spoons }} EL Gochugaru. {{ h.text }}</span>
        </button>
      </div>
      <div class="card">
        <b>Das Rezept ist vegan.</b> Statt Fischsauce und Garnelen sorgen Sojasauce, Miso und Kombu (Seetang) für den typischen Umami-Geschmack.
      </div>
      <div class="nav"><button class="ghost" @click="go(0)">← Zurück</button><button @click="go(2)">Weiter →</button></div>
    </section>

    <!-- 2: Material -->
    <section v-else-if="step === 2" class="step">
      <h2><span class="ep">EP 2</span>Das liegt bereit</h2>
      <p class="muted">Für ca. 2 große Gläser (zusammen etwa 2 Liter). Hake ab, was ihr schon auf dem Tisch habt.</p>
      <div class="card">
        <h3>Zutaten</h3>
        <ul class="ing">
          <li v-for="(t, i) in ingList" :key="i" :class="{ done: checked.ing[i] }">
            <input :id="'i' + i" type="checkbox" v-model="checked.ing[i]"><label :for="'i' + i">{{ t }}</label>
          </li>
        </ul>
      </div>
      <div class="card">
        <h3>Zubehör</h3>
        <ul class="ing">
          <li v-for="(t, i) in gear" :key="i" :class="{ done: checked.gear[i] }">
            <input :id="'g' + i" type="checkbox" v-model="checked.gear[i]"><label :for="'g' + i">{{ t }}</label>
          </li>
        </ul>
      </div>
      <div class="nav"><button class="ghost" @click="go(1)">← Zurück</button><button @click="go(3)">Weiter →</button></div>
    </section>

    <!-- 3: Zeitplan -->
    <section v-else-if="step === 3" class="step">
      <h2><span class="ep">EP 3</span>So läuft der Kurs ab</h2>
      <p>Kimchi braucht nicht nur einen Nachmittag. Danach arbeitet es noch von allein ein paar Tage in eurer Küche.</p>
      <div class="timeline">
        <div><span class="tag">Tag 1</span><b>Ansetzen</b> (ca. 3 Std., davon die Hälfte Wartezeit)</div>
        <div><span class="tag">Tag 2–3</span><b>Gären lassen</b> bei Zimmertemperatur, täglich kurz prüfen</div>
        <div><span class="tag">Tag 3–4</span><b>In den Kühlschrank</b> und ab dann nach Lust und Laune probieren</div>
      </div>
      <div class="warn"><b>Wichtig:</b> Plant Tag 1 so, dass ihr in den folgenden 2–3 Tagen zu Hause seid oder zumindest kurz nachsehen könnt.</div>
      <div class="nav"><button class="ghost" @click="go(2)">← Zurück</button><button @click="go(4)">Los geht's →</button></div>
    </section>

    <!-- 4: Tag 1 -->
    <section v-else-if="step === 4" class="step">
      <h2><span class="ep">EP 4</span>Tag 1 – Ansetzen</h2>
      <ol class="steps">
        <li><b>Kohl vorbereiten.</b> Den Chinakohl der Länge nach vierteln, den Strunk unten etwas einschneiden, die Viertel dann in ca. 4–5 cm breite Stücke schneiden.</li>
        <li><b>Salzen.</b> Kohl in die große Schüssel geben und mit dem Salz (ca. 3 % vom Kohlgewicht) mischen. <b>1,5 Stunden stehen lassen</b> und alle 30 Minuten durchmengen. Der Kohl wird weich und gibt viel Wasser ab.
          <div class="tip">Test: Ein Kohlblatt lässt sich biegen, ohne zu brechen. Dann ist er fertig.</div></li>
        <li><b>Klebreis-Brei kochen</b> (in der Wartezeit). 2 EL Klebreismehl mit 250 ml Wasser unter Rühren aufkochen, bis es dickflüssig wird (ca. 3 Min.). Dann abkühlen lassen. Der Brei bindet die Paste und füttert die Bakterien.</li>
        <li><b>Paste anrühren.</b> Knoblauch, Ingwer und Zwiebel fein pürieren oder reiben. Mit dem abgekühlten Brei, Gochugaru, Sojasauce, Miso, Zucker und Kombu-Pulver zu einer Paste verrühren.</li>
        <li><b>Kohl waschen.</b> Den Kohl 3× in kaltem Wasser spülen und gut abtropfen lassen (Salz raus, aber nicht schrubben).</li>
        <li><b>Mischen.</b> <b>Handschuhe an!</b> Frühlingszwiebeln, Karotte und Rettich zum Kohl geben und die Paste gründlich einmassieren, bis alles rot glänzt.</li>
        <li><b>Abfüllen.</b> In die Gläser pressen, fest nach unten drücken, bis Saft aufsteigt. <b>Mindestens 3 cm Platz oben lassen</b>, da es beim Gären schäumt.</li>
        <li><b>Gären lassen.</b> Deckel locker aufsetzen und das Glas auf einen Teller stellen (falls etwas überläuft). Zimmertemperatur, nicht in die direkte Sonne.</li>
      </ol>
      <div class="tip">Fotos machen lohnt sich: Tag 1 und Tag 4 sehen ganz unterschiedlich aus.</div>
      <div class="nav"><button class="ghost" @click="go(3)">← Zurück</button><button @click="go(5)">Weiter →</button></div>
    </section>

    <!-- 5: Tag 2-4 -->
    <section v-else-if="step === 5" class="step">
      <h2><span class="ep">EP 5</span>Tag 2 bis 4 – Gären und prüfen</h2>
      <div class="card">
        <h3>Täglich (2 Minuten)</h3>
        <ul>
          <li>Den Inhalt mit einem sauberen Löffel <b>runterdrücken</b>, bis alles in Flüssigkeit liegt.</li>
          <li>Deckel kurz öffnen: Es zischt und riecht säuerlich? <b>Perfekt.</b></li>
          <li>Mit sauberem Löffel probieren. Ab angenehm säuerlich und leicht prickelnd ist es bereit.</li>
        </ul>
      </div>
      <div class="card">
        <h3>Wann in den Kühlschrank?</h3>
        <p>Meist nach <b>2–3 Tagen</b>, bei Wärme (&gt; 22 °C) schon früher. Sobald es euch säuerlich genug schmeckt und Bläschen aufsteigen, kommt es in den Kühlschrank. Dort reift es langsam weiter.</p>
      </div>
      <div class="warn"><b>Wann ist es schlecht?</b> Rosa oder weißer glatter Film ist meist harmlos (Kahmhefe, abschöpfen). Flauschiger Schimmel (grün, schwarz oder blau) oder fauliger Geruch: Wegwerfen. Bei sauberem Arbeiten kommt das sehr selten vor.</div>
      <div class="nav"><button class="ghost" @click="go(4)">← Zurück</button><button @click="go(6)">Weiter →</button></div>
    </section>

    <!-- 6: Kalender -->
    <section v-else class="step">
      <h2><span class="ep">EP 6</span>Wann legt ihr los?</h2>
      <p>Wählt den Tag, an dem ihr ansetzt. Daraus entstehen drei Kalendereinträge, die ihr beliebig anpassen könnt.</p>
      <div class="card">
        <label v-for="p in plan" :key="p.key" class="field">
          <span>{{ p.label }}</span>
          <input type="date" v-model="p.date"> <input type="time" v-model="p.time">
        </label>
        <button :disabled="!canDownload" @click="download">📅 Kalender-Datei herunterladen (.ics)</button>
        <p class="muted" style="margin-bottom:0;font-size:.9rem">Beim Öffnen auf dem Handy fragt der Kalender, ob er die Termine hinzufügen soll. Jeder Termin erinnert 30 Minuten vorher.</p>
      </div>
      <div class="card" style="text-align:center">
        <h3>Viel Spaß! 🥬</h3>
        <p>Nach etwa einer Woche im Kühlschrank schmeckt es am besten. Dann gibt es Kimchi-Reis, Kimchi-Jjigae oder einfach pur zum Reis.</p>
      </div>
      <div class="nav"><button class="ghost" @click="go(5)">← Zurück</button></div>
    </section>
  </main>
</template>
