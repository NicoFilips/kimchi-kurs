<script setup>
// Kawaii-Maskottchen. figure: glas | chili | mandu | onggi. mood: round | happy | star
defineProps({ figure: { type: String, default: 'glas' }, mood: { type: String, default: 'round' }, size: { type: Number, default: 150 } })
// Sitz der Weihnachtsmütze je Figur
const hat = { chili: 'translate(70 46) rotate(-20)', glas: 'translate(66 30) rotate(-14)', mandu: 'translate(62 56) rotate(-20)', onggi: 'translate(62 36) rotate(-16)' }
</script>

<template>
  <svg class="mascot" :width="size" :height="size" viewBox="0 0 200 200" aria-hidden="true">
    <!-- chili -->
    <g v-if="figure === 'chili'">
      <path d="M100 44 C112 44 172 52 172 112 C172 160 134 180 104 184 C86 187 70 196 52 190 C66 184 66 178 58 172 C38 158 26 138 28 108 C30 62 76 44 100 44Z" fill="#ff5c6c" stroke="#2a1b3d" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>
      <path d="M62 52 C70 36 88 34 94 34 C92 20 100 8 116 8 L120 18 C110 20 108 26 110 34 C124 34 136 40 142 52 C128 48 122 62 108 52 C98 66 86 50 78 60 C74 52 70 50 62 52Z" fill="#8bd45f" stroke="#2a1b3d" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>
      <path d="M46 98 C48 82 58 72 70 68" fill="none" stroke="#ffb3bb" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <!-- glas -->
    <g v-else-if="figure === 'glas'">
      <path d="M48 50 H152 C152 62 172 68 172 92 V162 C172 178 160 186 144 186 H56 C40 186 28 178 28 162 V92 C28 68 48 62 48 50Z" fill="#ff8a5c" stroke="#2a1b3d" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>
      <path d="M42 24 H158 C164 24 166 28 166 34 V46 C166 52 162 54 156 54 H44 C38 54 34 52 34 46 V34 C34 28 36 24 42 24Z" fill="#8fd8ff" stroke="#2a1b3d" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>
      <path d="M40 78 C58 68 70 90 90 80 C108 70 128 90 160 76" fill="none" stroke="#2a1b3d" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M42 100 V150" fill="none" stroke="#ffd0b8" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M62 166 q12 -10 24 0 q-12 8 -24 0Z" fill="#eefacc" stroke="#2a1b3d" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
      <path d="M118 168 q14 -12 28 -2 q-14 10 -28 2Z" fill="#ff5c6c" stroke="#2a1b3d" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
    </g>
    <!-- mandu -->
    <g v-else-if="figure === 'mandu'">
      <path d="M16 152 C16 92 54 50 100 50 C146 50 184 92 184 152 C184 174 150 182 100 182 C50 182 16 174 16 152Z" fill="#fff0d4" stroke="#2a1b3d" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>
      <path d="M52 76 C48 60 62 50 72 60 C72 42 92 36 100 50 C108 36 128 42 128 60 C138 50 152 60 148 76 C132 66 118 68 100 70 C82 68 68 66 52 76Z" fill="#fff0d4" stroke="#2a1b3d" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>
      <path d="M72 60 L78 70 M100 50 V70 M128 60 L122 70" fill="none" stroke="#e5c597" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <!-- onggi -->
    <g v-else>
      <path d="M52 52 C20 70 18 112 34 150 C44 176 62 188 100 188 C138 188 156 176 166 150 C182 112 180 70 148 52Z" fill="#c9825a" stroke="#2a1b3d" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>
      <path d="M40 48 C40 36 70 30 100 30 C130 30 160 36 160 48 C160 60 130 64 100 64 C70 64 40 60 40 48Z" fill="#a8653f" stroke="#2a1b3d" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>
      <path d="M86 32 C86 18 114 18 114 32Z" fill="#a8653f" stroke="#2a1b3d" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>
      <path d="M42 94 C42 108 44 122 50 134" fill="none" stroke="#e7b08c" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M50 170 q12 -8 24 0 t24 0 t24 0 t24 0" fill="none" stroke="#8a4d2f" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <!-- Augen -->
    <g v-if="mood === 'happy'" stroke="#2a1b3d" stroke-width="6" fill="none" stroke-linecap="round">
      <path d="M54 116 Q68 98 82 116"/><path d="M118 116 Q132 98 146 116"/>
    </g>
    <g v-else-if="mood === 'star'">
      <path d="M68 96 L73 109 L87 110 L76 119 L80 133 L68 125 L56 133 L60 119 L49 110 L63 109Z" fill="#2a1b3d"/>
      <path d="M132 96 L137 109 L151 110 L140 119 L144 133 L132 125 L120 133 L124 119 L113 110 L127 109Z" fill="#2a1b3d"/>
    </g>
    <g v-else>
      <ellipse cx="68" cy="116" rx="12" ry="15" fill="#2a1b3d"/><ellipse cx="132" cy="116" rx="12" ry="15" fill="#2a1b3d"/>
      <circle cx="72" cy="110" r="5" fill="#fff"/><circle cx="136" cy="110" r="5" fill="#fff"/>
      <circle cx="64" cy="122" r="2.5" fill="#fff"/><circle cx="128" cy="122" r="2.5" fill="#fff"/>
    </g>
    <!-- Wangen & Mund -->
    <ellipse cx="46" cy="140" rx="15" ry="8" fill="#ff9cc6" opacity=".85"/>
    <ellipse cx="154" cy="140" rx="15" ry="8" fill="#ff9cc6" opacity=".85"/>
    <path d="M90 138 Q95 148 100 140 Q105 148 110 138" stroke="#2a1b3d" stroke-width="4.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <!-- Weihnachtsmütze -->
    <g :transform="hat[figure]" stroke="#2a1b3d" stroke-width="5" stroke-linejoin="round">
      <path d="M-30 0 C-24 -30 -4 -46 14 -42 C30 -38 40 -24 46 -8 L32 -10 L30 0Z" fill="#d7263d"/>
      <rect x="-36" y="-7" width="72" height="17" rx="8.5" fill="#fff"/>
      <circle cx="46" cy="-6" r="10" fill="#fff"/>
    </g>
    <!-- Glitzer -->
    <path d="M176 36 l4 10 10 4 -10 4 -4 10 -4 -10 -10 -4 10 -4z" fill="#ffd93d" stroke="#2a1b3d" stroke-width="2.5" stroke-linejoin="round"/>
    <path d="M22 70 l3 7 7 3 -7 3 -3 7 -3 -7 -7 -3 7 -3z" fill="#fff" stroke="#2a1b3d" stroke-width="2.5" stroke-linejoin="round"/>
  </svg>
</template>
