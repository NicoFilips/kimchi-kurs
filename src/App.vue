<script setup>
import { ref, computed, reactive, watch, nextTick } from 'vue'
import { HEATS, recipes, gearBase, wishChips, customize } from './data.js'
import Mascot from './Mascot.vue'
import RecipePage from './RecipePage.vue'
import { intro } from './intro.js'
import { addDays, toIsoDate, downloadIcs } from './ics.js'

const LAST = 8
const STORE = 'kimchi-kurs-auswahl'
const saved = (() => { try { return JSON.parse(localStorage.getItem(STORE)) || {} } catch { return {} } })()

// Mini-Router über den URL-Hash: #/rezept/<id>?schaerfe=<mild|mittel|scharf>
function parseRoute() {
  const [path, qs] = location.hash.replace(/^#\/?/, '').split('?')
  const parts = path.split('/')
  if (parts[0] === 'rezept' && recipes[parts[1]]) {
    const q = new URLSearchParams(qs || '')
    const h = q.get('schaerfe')
    const extras = (q.get('wunsch') || '').split(',').filter((k) => Object.hasOwn(wishChips, k))
    return { id: parts[1], heat: HEATS[h] ? h : 'mittel', extras }
  }
  return { id: null, heat: null, extras: [] }
}
const route = ref(parseRoute())
window.addEventListener('hashchange', () => { route.value = parseRoute(); window.scrollTo({ top: 0 }) })
const pageBase = location.origin + location.pathname
const shopLink = computed(() => `#/rezept/${recipeId.value}?schaerfe=${heat.value}${extras.value.length ? '&wunsch=' + extras.value.join(',') : ''}`)

const introStep = ref(0)
const inIntro = computed(() => introStep.value < intro.length)
const step = ref(0)
const recipeChosen = ref(!!recipes[saved.recipeId])
const heatChosen = ref(!!HEATS[saved.heat])
const recipeId = ref(recipes[saved.recipeId] ? saved.recipeId : 'baechu')
const heat = ref(HEATS[saved.heat] ? saved.heat : 'mittel')
const wishes = ref(typeof saved.wishes === 'string' ? saved.wishes : '')

const extras = ref(Array.isArray(saved.extras) ? saved.extras.filter((k) => Object.hasOwn(wishChips, k)) : [])

watch([recipeId, heat, wishes, extras, recipeChosen, heatChosen], () => {
  try { localStorage.setItem(STORE, JSON.stringify({ recipeId: recipeChosen.value ? recipeId.value : null, heat: heatChosen.value ? heat.value : null, wishes: wishes.value, extras: extras.value })) } catch {}
})

const recipe = computed(() => recipes[recipeId.value])
const custom = computed(() => customize(recipeId.value, heat.value, extras.value))
const ingList = computed(() => custom.value.ingredients)
const wishText = computed(() => [...extras.value.map((k) => wishChips[k].label), wishes.value.trim()].filter(Boolean).join(', '))
const gearList = computed(() => [recipe.value.glass, ...(recipe.value.extraGear || []), ...gearBase])

// Sakura-Blüten (deterministisch, damit die Verteilung stabil bleibt)
// Lichterkette: an diesen Stellen hängt statt einer Birne eine Laterne (jp = Chōchin, kr = Cheongsachorong)
const lights = ['#d7263d', 'jp', '#ffd93d', '#2f9e6e', 'kr', '#3a86ff', 'jp', '#ff5c9e', '#ffd93d', 'kr', '#2f9e6e']
const flakes = Array.from({ length: 16 }, (_, i) => ({
  left: (i * 53 + 11) % 100, delay: -((i * 2.3) % 13), dur: 12 + (i % 4) * 3, size: 12 + (i % 3) * 6,
}))
const petals = Array.from({ length: 7 }, (_, i) => ({
  left: (i * 37 + 5) % 100, delay: -((i * 1.7) % 11), dur: 10 + (i % 5) * 2, size: 10 + (i % 4) * 5,
}))

// Abhaken; beim Rezeptwechsel zurücksetzen
const checked = reactive({ ing: {}, gear: {} })
watch([recipeId, extras], () => { checked.ing = {}; checked.gear = {} })

// Ausweich-Gimmick: Anzahl der Klicks auf den aktuellen Intro-Button
const dodges = ref(0)
function nextIntro() {
  if (intro[introStep.value].dodge && dodges.value < 2) { dodges.value++; return }
  dodges.value = 0
  introStep.value++
  window.scrollTo({ top: 0 })
}

function go(n) {
  step.value = n
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

// Wunsch an/aus; säuerlich und süßlich schließen sich aus
function toggleWish(k) {
  extras.value = extras.value.includes(k)
    ? extras.value.filter((x) => x !== k)
    : [...extras.value.filter((x) => x !== wishChips[k].not), k]
}

// Kalender: Standard = nächster Samstag
function nextSaturday() {
  const d = new Date()
  d.setDate(d.getDate() + ((6 - d.getDay() + 7) % 7 || 7))
  return toIsoDate(d)
}
const plan = ref([])
watch([recipeId, extras], () => {
  const start = plan.value[0]?.date || nextSaturday()
  plan.value = custom.value.events.map((e) => ({ ...e, date: addDays(start, e.offset) }))
}, { immediate: true })
// Ändert man Tag 1, ziehen die anderen mit
watch(() => plan.value[0]?.date, (d) => {
  if (!d) return
  plan.value.forEach((p, i) => { if (i > 0) p.date = addDays(d, p.offset) })
})

const canDownload = computed(() => plan.value.every((p) => p.date && p.time))
const download = () => downloadIcs(plan.value, `${recipeId.value}-kurs.ics`)

// Gutschein als Datei speichern und auf der ersten Seite wieder laden
function saveVoucher() {
  const data = { app: 'kimchi-kurs', recipeId: recipeId.value, heat: heat.value, extras: extras.value, wishes: wishes.value, plan: plan.value.map(({ date, time }) => ({ date, time })) }
  const a = document.createElement('a')
  a.href = URL.createObjectURL(new Blob([JSON.stringify(data)], { type: 'application/json' }))
  a.download = 'kimchi-gutschein.json'
  a.click()
  setTimeout(() => URL.revokeObjectURL(a.href), 1000)
}
const loadError = ref(false)
async function loadVoucher(e) {
  const file = e.target.files[0]
  e.target.value = '' // dieselbe Datei soll sich erneut wählen lassen
  if (!file) return
  let d
  try { d = JSON.parse(await file.text()) } catch {}
  loadError.value = !(d?.app === 'kimchi-kurs' && Object.hasOwn(recipes, d.recipeId) && Object.hasOwn(HEATS, d.heat))
  if (loadError.value) return
  recipeId.value = d.recipeId
  heat.value = d.heat
  recipeChosen.value = heatChosen.value = true
  extras.value = Array.isArray(d.extras) ? d.extras.filter((k) => Object.hasOwn(wishChips, k)) : []
  wishes.value = typeof d.wishes === 'string' ? d.wishes : ''
  // Zweimal setzen: das Mitziehen ab Tag 1 würde eigene Termine sonst überschreiben
  const setPlan = () => plan.value.forEach((p, i) => {
    if (d.plan?.[i]?.date) p.date = d.plan[i].date
    if (d.plan?.[i]?.time) p.time = d.plan[i].time
  })
  await nextTick(); setPlan(); await nextTick(); setPlan()
  introStep.value = intro.length
  go(5)
}

// Auswahl an mich schicken
const fmt = (d) => new Date(`${d}T12:00`).toLocaleDateString('de-DE', { weekday: 'short', day: '2-digit', month: '2-digit' })
const message = computed(() => {
  const lines = [
    '🥬 Kimchi-Kurs: meine Auswahl',
    `Rezept: ${recipe.value.name} (${recipe.value.korean})`,
    `Schärfe: ${HEATS[heat.value].label}`,
    `Wünsche: ${wishText.value || 'keine'}`,
    `Termine: Ansetzen ${fmt(plan.value[0].date)}, prüfen ${fmt(plan.value[1].date)}, Kühlschrank ${fmt(plan.value[2].date)}`,
    '',
    `🔗 Abhakbare Einkaufsliste: ${pageBase}${shopLink.value}`,
    '',
    '🛒 Einkaufsliste',
    ...ingList.value.map((t) => `• ${t}`),
    '',
    '🧰 Zubehör',
    ...gearList.value.map((t) => `• ${t}`),
  ]
  return lines.join('\n')
})
const copied = ref(false)
async function copyMsg() {
  try { await navigator.clipboard.writeText(message.value); copied.value = true; setTimeout(() => (copied.value = false), 2500) } catch { alert(message.value) }
}
async function sendMsg() {
  if (navigator.share) {
    try { await navigator.share({ title: 'Kimchi-Kurs', text: message.value }); return } catch (e) { if (e?.name === 'AbortError') return }
  }
  window.open('https://wa.me/?text=' + encodeURIComponent(message.value), '_blank', 'noopener')
}
</script>

<template>
  <div class="sakura" aria-hidden="true">
    <i v-for="n in 9" :key="'sp' + n" class="sparkle" :style="{ left: (n * 41 + 7) % 96 + '%', top: (n * 29 + 11) % 88 + '%', animationDelay: -(n * 0.7) + 's', transform: `scale(${0.6 + (n % 4) * 0.25})` }"></i>
    <span v-for="(p, i) in petals" :key="i" :style="{ left: p.left + '%', width: p.size + 'px', height: p.size + 'px', animationDuration: p.dur + 's', animationDelay: p.delay + 's' }"></span>
    <b v-for="(f, i) in flakes" :key="'f' + i" class="flake" :style="{ left: f.left + '%', fontSize: f.size + 'px', animationDuration: f.dur + 's', animationDelay: f.delay + 's' }">❄&#xFE0E;</b>
  </div>
  <main>
    <div class="garland" aria-hidden="true">
      <template v-for="(l, i) in lights" :key="i">
        <span v-if="l === 'jp'" class="lantern jp">祭</span>
        <span v-else-if="l === 'kr'" class="lantern kr"></span>
        <span v-else class="bulb" :style="{ '--c': l, animationDelay: -(i * 0.4) + 's' }"></span>
      </template>
    </div>
    <div v-if="!inIntro && !route.id" class="progress"><i :style="{ width: (step / LAST) * 100 + '%' }"></i></div>

    <!-- Einstiegs-Nachrichten -->
    <RecipePage v-if="route.id" :id="route.id" :heat="route.heat" :extras="route.extras" />

    <section v-else-if="inIntro" :key="'intro' + introStep" class="step intro">
      <div class="hero">
        <div class="mascot-wrap"><Mascot :figure="intro[introStep].figure" :mood="intro[introStep].mood" :size="140" /></div>
        <h1>{{ intro[introStep].title }}</h1>
      </div>
      <div class="card msg">{{ intro[introStep].text }}</div>
      <div v-if="intro.length > 1" class="dots"><i v-for="(_, i) in intro" :key="i" :class="{ on: i === introStep }"></i></div>
      <div class="dodge" :class="'d' + dodges"><button @click="nextIntro">{{ intro[introStep].button }}</button></div>
      <div v-if="introStep === 0" class="load">
        <label>📂 Gespeicherten Gutschein laden<input type="file" accept=".json,application/json" @change="loadVoucher"></label>
        <p v-if="loadError" role="alert">Das ist keine Gutschein-Datei. Nimm die „kimchi-gutschein.json“ aus deinen Downloads.</p>
      </div>
    </section>

    <!-- 0: Gutschein -->
    <section v-else-if="step === 0" class="step">
      <div class="hero">
        <div class="mascot-wrap"><Mascot figure="mandu" mood="happy" :size="170" /><span class="sfx s1">頑張って!</span><span class="sfx s2">화이팅!</span></div>
        <div class="kana">キムチ · 김치 · アカデミー</div>
        <h1>Dein Kimchi-Kurs zu Hause</h1>
        <div class="bubble">Ein Geschenk für zwei: gemeinsam Kimchi machen, in der eigenen Küche, ganz ohne Kurs-Termin!</div>
      </div>
      <div class="ticket">
        <span class="hanko">福</span>
        <small>Gutschein</small>
        <h2 style="margin-top:.3em">1× Kimchi-Kurs für 2 Personen</h2>
        <p>Dieser Gutschein gilt für einen gemeinsamen Kimchi-Kurs in der eigenen Küche. Mit viel Liebe, Umami und ganz viel <b lang="ko">대박</b>!</p>
        <p class="muted">Einzulösen: wann immer wir beide Zeit haben. Dauer: je nach Rezept 1 bis 3 Stunden Arbeit, dann etwas Geduld.</p>
        <p>Es wäre cool, wenn du mich nicht wieder wie letztes Mal verprügelst, während wir auf die Fermentation warten.</p>
      </div>
      <div style="text-align:center"><button @click="go(1)">✨ Gutschein einlösen →</button></div>
    </section>

    <!-- 1: Rezept -->
    <section v-else-if="step === 1" class="step">
      <h2><span class="ep">EP 1</span><span class="sfx-tag">ワクワク</span>Welches Kimchi soll es sein?</h2>
      <p class="muted">Drei Klassiker, alle vegan. Such dir eins aus, den Rest besorge ich.</p>
      <div class="recipes">
        <button v-for="(r, id) in recipes" :key="id" class="choice recipe" :class="{ sel: recipeChosen && recipeId === id }" @click="recipeId = id; recipeChosen = true">
          <span class="big">{{ r.emoji }}</span>
          <b>{{ r.name }} <small class="kr">{{ r.korean }}</small></b>
          <span>{{ r.desc }}</span>
          <span class="chips"><i class="tag">⏱ {{ r.effort }}</i><i class="tag">🫧 {{ r.ferment }}</i></span>
        </button>
      </div>
      <div class="card">
        <b>Alle Rezepte sind vegan.</b> Statt Fischsauce und Garnelen sorgen Sojasauce, Miso und Kombu (Seetang) für den typischen Umami-Geschmack.
      </div>
      <div class="nav"><button class="ghost" @click="go(0)">← Zurück</button><button :disabled="!recipeChosen" @click="go(2)">Weiter →</button></div>
    </section>

    <!-- 2: Schärfe -->
    <section v-else-if="step === 2" class="step">
      <h2><span class="ep">EP 2</span><span class="sfx-tag">ヒリヒリ</span>Wie scharf soll es sein?</h2>
      <p class="muted">Wie scharf möchtest du es denn, Maus? Normalerweise machst du mein Essen ja so scharf, dass ich davon Verbrennungen 3. Grades auf der Zunge bekomme, weil du mich hasst.</p>
      <div class="choices">
        <button v-for="(h, key) in HEATS" :key="key" class="choice" :class="{ sel: heatChosen && heat === key }" @click="heat = key; heatChosen = true">
          <b>{{ h.label }}</b><span>{{ recipe.spoons[key] }} EL Gochugaru. {{ h.text }}</span>
        </button>
      </div>
      <div class="nav"><button class="ghost" @click="go(1)">← Zurück</button><button :disabled="!heatChosen" @click="go(3)">Weiter →</button></div>
    </section>

    <!-- 3: Wünsche -->
    <section v-else-if="step === 3" class="step">
      <h2><span class="ep">EP 3</span><span class="sfx-tag">ドキドキ</span>Noch Extra-Wünsche?</h2>
      <p class="muted">Was wir antippen, wird direkt ins Rezept und in die Einkaufsliste übernommen (optional).</p>
      <div class="card">
        <div class="chiprow">
          <button v-for="(c, k) in wishChips" :key="k" class="chip" :class="{ on: extras.includes(k) }" :aria-pressed="extras.includes(k)" type="button" @click="toggleWish(k)">{{ extras.includes(k) ? '✔' : '+' }} {{ c.label }}</button>
        </div>
        <ul v-if="extras.length"><li v-for="k in extras" :key="k"><b>{{ wishChips[k].label }}:</b> {{ wishChips[k].effect }}</li></ul>
        <p class="muted small">Noch etwas anderes? Das ändert das Rezept nicht, kommt aber in deine Nachricht an mich.</p>
        <textarea v-model="wishes" rows="3" maxlength="500" placeholder="z. B. dazu Reis und Tofu …"></textarea>
      </div>
      <div class="nav"><button class="ghost" @click="go(2)">← Zurück</button><button @click="go(4)">Weiter →</button></div>
    </section>

    <!-- 4: Kalender & Gutschein -->
    <section v-else-if="step === 4" class="step">
      <h2><span class="ep">FINALE</span>Wann legen wir los?</h2>
      <p>Wähle den Tag, an dem wir ansetzen. Daraus entstehen drei Kalendereinträge, die du beliebig anpassen kannst.</p>
      <div class="card">
        <label v-for="p in plan" :key="p.key" class="field">
          <span>{{ p.label }}</span>
          <input type="date" v-model="p.date"> <input type="time" v-model="p.time">
        </label>
        <button :disabled="!canDownload" @click="download">📅 Kalender-Datei herunterladen (.ics)</button>
        <p class="muted small">Beim Öffnen auf dem Handy fragt der Kalender, ob er die Termine hinzufügen soll. Jeder Termin erinnert 30 Minuten vorher.</p>
      </div>

      <div class="card">
        <h3>🎟️ Gutschein speichern</h3>
        <button @click="saveVoucher">⬇️ Gutschein herunterladen</button>
        <p class="muted small">Lade die Datei auf der ersten Seite wieder hoch, dann bist du direkt beim Kurs. Die Anleitung brauchst du erst am Kochtag.</p>
      </div>

      <div class="card summary">
        <h3>Deine Auswahl</h3>
        <ul>
          <li>{{ recipe.emoji }} <b>{{ recipe.name }}</b> ({{ recipe.korean }})</li>
          <li>{{ HEATS[heat].label }}, {{ recipe.spoons[heat] }} EL Gochugaru</li>
          <li>💬 {{ wishText || 'Keine Extra-Wünsche' }}</li>
        </ul>
        <div class="row">
          <button :disabled="!canDownload" @click="sendMsg">💌 Auswahl an mich schicken</button>
          <button class="ghost" @click="copyMsg">{{ copied ? '✔ Kopiert' : '📋 Text kopieren' }}</button>
        </div>
        <p class="muted small">Die Nachricht enthält auch die Einkaufsliste, damit ich weiß, was ich besorgen muss. Das Teilen-Menü öffnet sich auf dem Handy, sonst WhatsApp.</p>
      </div>

      <div class="card">
        <h3>🛒 Einkaufsliste · {{ recipe.name }}</h3>
        <p><a class="linkbtn" :href="shopLink">✔ Zum Abhaken beim Einkaufen öffnen →</a></p>
        <p class="muted small">{{ recipe.batch }}</p>
        <ul class="shop"><li v-for="(t, i) in ingList" :key="'s' + i">{{ t }}</li></ul>
        <h3 style="margin-top:16px">🧰 Zubehör</h3>
        <ul class="shop"><li v-for="(t, i) in gearList" :key="'z' + i">{{ t }}</li></ul>
      </div>

      <div class="card" style="text-align:center">
        <div class="crew">
          <Mascot v-for="f in ['chili', 'glas', 'mandu', 'onggi']" :key="f" :figure="f" mood="star" :size="90" />
        </div>
        <h3>Viel Spaß! <span class="sfx-inline">キラキラ</span></h3>
        <p>Danach gibt es Kimchi-Reis, Kimchi-Jjigae oder einfach pur zum Reis.</p>
      </div>
      <div class="nav"><button class="ghost" @click="go(3)">← Zurück</button><button class="ghost" @click="go(5)">Zur Anleitung (für den Kochtag) →</button></div>
    </section>
    <!-- 5: Material -->
    <section v-else-if="step === 5" class="step">
      <h2><span class="ep">EP 4</span><span class="sfx-tag">ルンルン</span>Das liegt bereit</h2>
      <p class="muted">{{ recipe.batch }} Hake ab, was wir schon auf dem Tisch haben.</p>
      <div class="card">
        <h3>Zutaten · {{ recipe.name }}</h3>
        <ul class="ing">
          <li v-for="(t, i) in ingList" :key="recipeId + heat + extras + i" :class="{ done: checked.ing[i] }">
            <input :id="'i' + i" type="checkbox" v-model="checked.ing[i]"><label :for="'i' + i">{{ t }}</label>
          </li>
        </ul>
      </div>
      <div class="card">
        <h3>Zubehör</h3>
        <ul class="ing">
          <li v-for="(t, i) in gearList" :key="recipeId + i" :class="{ done: checked.gear[i] }">
            <input :id="'g' + i" type="checkbox" v-model="checked.gear[i]"><label :for="'g' + i">{{ t }}</label>
          </li>
        </ul>
      </div>
      <div class="nav"><button class="ghost" @click="go(4)">← Zurück</button><button @click="go(6)">Weiter →</button></div>
    </section>

    <!-- 6: Zeitplan -->
    <section v-else-if="step === 6" class="step">
      <h2><span class="ep">EP 5</span><span class="sfx-tag">コトコト</span>So läuft der Kurs ab</h2>
      <p>Kimchi braucht nicht nur einen Nachmittag. Danach arbeitet es noch von allein ein paar Tage in unserer Küche.</p>
      <div class="timeline">
        <div v-for="t in recipe.timeline" :key="t[0]"><span class="tag">{{ t[0] }}</span><b>{{ t[1] }}</b> {{ t[2] }}</div>
      </div>
      <div class="warn"><b>Wichtig:</b> Planen wir Tag 1 so, dass wir in den folgenden Tagen zu Hause sind oder zumindest kurz nachsehen können.</div>
      <div class="nav"><button class="ghost" @click="go(5)">← Zurück</button><button @click="go(7)">Los geht's →</button></div>
    </section>

    <!-- 7: Tag 1 -->
    <section v-else-if="step === 7" class="step">
      <h2><span class="ep">EP 6</span><span class="sfx-tag">ぐつぐつ</span>Tag 1 – Ansetzen · {{ recipe.name }}</h2>
      <ol class="steps">
        <li v-for="(s, i) in custom.steps" :key="recipeId + i">
          <span v-html="s.html"></span>
          <div v-if="s.tip" class="tip">{{ s.tip }}</div>
        </li>
      </ol>
      <div class="tip">Fotos machen lohnt sich: am ersten und am letzten Tag sieht es ganz unterschiedlich aus.</div>
      <div class="nav"><button class="ghost" @click="go(6)">← Zurück</button><button @click="go(8)">Weiter →</button></div>
    </section>

    <!-- 8: Gären -->
    <section v-else class="step">
      <h2><span class="ep">EP 7</span><span class="sfx-tag">ぷくぷく</span>{{ recipe.ferm.title }}</h2>
      <div class="card">
        <h3>Täglich (2 Minuten)</h3>
        <ul><li v-for="(d, i) in recipe.ferm.daily" :key="i" v-html="d"></li></ul>
      </div>
      <div class="card">
        <h3>Wann in den Kühlschrank?</h3>
        <p v-html="custom.fridge"></p>
      </div>
      <div class="warn" v-html="recipe.ferm.warn"></div>
      <div class="nav"><button class="ghost" @click="go(7)">← Zurück</button><button @click="go(4)">Zum Gutschein →</button></div>
    </section>

    <footer class="xmas">
      <span lang="ja">メリークリスマス</span> 🎄 <span lang="ko">메리 크리스마스</span>
    </footer>
  </main>
</template>
