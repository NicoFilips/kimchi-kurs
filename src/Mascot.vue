<script setup>
// Kleines Kawaii-Maskottchen: ein Kohlkopf mit Chili-Paste. mood: round | happy | star
defineProps({ mood: { type: String, default: 'round' }, size: { type: Number, default: 150 } })
</script>

<template>
  <svg class="mascot" :width="size" :height="size" viewBox="0 0 200 200" aria-hidden="true">
    <!-- Sprössling -->
    <path d="M100 30 C96 10 82 6 72 10 C78 18 88 22 100 30Z" fill="#8bd45f" stroke="#2a1b3d" stroke-width="5" stroke-linejoin="round"/>
    <path d="M100 30 C106 14 120 10 130 16 C122 22 112 26 100 30Z" fill="#a6e37a" stroke="#2a1b3d" stroke-width="5" stroke-linejoin="round"/>
    <!-- Körper -->
    <path d="M30 120 C20 62 68 28 100 28 C140 28 182 62 170 120 C165 165 130 186 100 186 C68 186 35 165 30 120Z" fill="#eefacc" stroke="#2a1b3d" stroke-width="5" stroke-linejoin="round"/>
    <!-- Blattadern -->
    <path d="M100 40 C96 70 98 90 100 100" stroke="#bfe28a" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M60 58 C75 72 82 82 86 96 M142 60 C128 72 120 82 116 96" stroke="#bfe28a" stroke-width="4" fill="none" stroke-linecap="round"/>
    <!-- Chili-Paste -->
    <path d="M52 52 C70 38 100 36 118 40 C112 52 104 54 96 50 C86 62 74 58 66 66 C58 66 52 60 52 52Z" fill="#ff5c6c" stroke="#2a1b3d" stroke-width="4" stroke-linejoin="round"/>
    <circle cx="140" cy="62" r="7" fill="#ff5c6c" stroke="#2a1b3d" stroke-width="3"/>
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
    <!-- Glitzer -->
    <path d="M176 36 l4 10 10 4 -10 4 -4 10 -4 -10 -10 -4 10 -4z" fill="#ffd93d" stroke="#2a1b3d" stroke-width="2.5" stroke-linejoin="round"/>
    <path d="M22 70 l3 7 7 3 -7 3 -3 7 -3 -7 -7 -3 7 -3z" fill="#fff" stroke="#2a1b3d" stroke-width="2.5" stroke-linejoin="round"/>
  </svg>
</template>
