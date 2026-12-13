<script setup>
import { ref, reactive, computed, watch } from 'vue'
import { HEATS, recipes, gearBase, wishChips, customize } from './data.js'

const props = defineProps({ id: String, heat: String, extras: Array })

const recipe = computed(() => recipes[props.id])
const custom = computed(() => customize(props.id, props.heat, props.extras))
const ingList = computed(() => custom.value.ingredients)
const gearList = computed(() => [recipe.value.glass, ...(recipe.value.extraGear || []), ...gearBase])

// Abhaken: pro Rezept und Schärfe getrennt im localStorage (nur auf diesem Gerät)
const key = computed(() => `kimchi-einkauf:${props.id}:${props.heat}:${[...props.extras].sort()}`)
const checked = reactive({ ing: {}, gear: {} })
watch(key, (k) => {
  let v = {}
  try { v = JSON.parse(localStorage.getItem(k)) || {} } catch {}
  checked.ing = v.ing || {}
  checked.gear = v.gear || {}
}, { immediate: true })
watch(checked, () => {
  try { localStorage.setItem(key.value, JSON.stringify({ ing: checked.ing, gear: checked.gear })) } catch {}
}, { deep: true })

const total = computed(() => ingList.value.length + gearList.value.length)
const done = computed(() =>
  ingList.value.filter((_, i) => checked.ing[i]).length + gearList.value.filter((_, i) => checked.gear[i]).length)

function reset() {
  if (confirm('Alle Haken für dieses Rezept zurücksetzen?')) { checked.ing = {}; checked.gear = {} }
}
const copied = ref(false)
async function copyLink() {
  try { await navigator.clipboard.writeText(location.href); copied.value = true; setTimeout(() => (copied.value = false), 2500) } catch { prompt('Link kopieren:', location.href) }
}
const link = (id, heat) => `#/rezept/${id}?schaerfe=${heat}${props.extras.length ? '&wunsch=' + props.extras.join(',') : ''}`
</script>

<template>
  <section class="step rpage">
    <p><a class="back" href="#/">← Zum Gutschein</a></p>
    <h2>{{ recipe.emoji }} {{ recipe.name }} <small class="kr">{{ recipe.korean }}</small></h2>

    <nav class="tabs" aria-label="Rezept wählen">
      <a v-for="(r, rid) in recipes" :key="rid" class="tab" :class="{ on: rid === id }" :href="link(rid, heat)">{{ r.emoji }} {{ r.name }}</a>
    </nav>
    <nav class="tabs" aria-label="Schärfe wählen">
      <a v-for="(h, hid) in HEATS" :key="hid" class="tab heat" :class="{ on: hid === heat }" :href="link(id, hid)">{{ h.label }}</a>
    </nav>

    <p v-if="extras.length"><b>Mit unseren Wünschen:</b> {{ extras.map((k) => wishChips[k].label).join(', ') }}</p>

    <div class="card">
      <div class="count"><b>{{ done }} / {{ total }}</b> besorgt <span v-if="done === total">🎉 Alles da!</span></div>
      <div class="progress small-bar"><i :style="{ width: (done / total) * 100 + '%' }"></i></div>
      <p class="muted small">{{ recipe.batch }} Mit {{ recipe.spoons[heat] }} EL Gochugaru. Die Haken bleiben auf diesem Gerät gespeichert.</p>

      <h3>🛒 Zutaten</h3>
      <ul class="ing">
        <li v-for="(t, i) in ingList" :key="id + heat + i" :class="{ done: checked.ing[i] }">
          <input :id="'ri' + i" type="checkbox" v-model="checked.ing[i]"><label :for="'ri' + i">{{ t }}</label>
        </li>
      </ul>

      <h3 style="margin-top:18px">🧰 Zubehör</h3>
      <ul class="ing">
        <li v-for="(t, i) in gearList" :key="id + i" :class="{ done: checked.gear[i] }">
          <input :id="'rg' + i" type="checkbox" v-model="checked.gear[i]"><label :for="'rg' + i">{{ t }}</label>
        </li>
      </ul>

      <div class="row" style="margin-top:18px">
        <button @click="copyLink">{{ copied ? '✔ Link kopiert' : '🔗 Link kopieren' }}</button>
        <button class="ghost" @click="reset">↺ Haken zurücksetzen</button>
      </div>
    </div>

    <div class="card">
      <h3>📖 Zubereitung</h3>
      <ol class="steps">
        <li v-for="(s, i) in custom.steps" :key="id + 's' + i">
          <span v-html="s.html"></span>
          <div v-if="s.tip" class="tip">{{ s.tip }}</div>
        </li>
      </ol>
      <h3>⏳ Danach</h3>
      <p v-html="custom.fridge"></p>
    </div>
  </section>
</template>
