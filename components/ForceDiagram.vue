<script setup>
// A drone tilted by `angle` degrees with its thrust vector, the weight,
// and (from step 1) the thrust split into vertical and horizontal parts.
import { computed } from 'vue'

const props = defineProps({
  angle: { type: Number, default: 25 },
  step: { type: Number, default: 99 },
  scale: { type: Number, default: 1 },
})

const L = 150
const rad = computed(() => (props.angle * Math.PI) / 180)
const fx = computed(() => L * Math.sin(rad.value))
const fy = computed(() => -L * Math.cos(rad.value))

function head(x1, y1, x2, y2, size = 12) {
  const a = Math.atan2(y2 - y1, x2 - x1)
  const p = (da, r) => `${x2 - r * Math.cos(a + da)},${y2 - r * Math.sin(a + da)}`
  return `${x2},${y2} ${p(0.4, size)} ${p(-0.4, size)}`
}
</script>

<template>
  <svg :width="420 * scale" :height="400 * scale" viewBox="-170 -200 420 400" style="direction: ltr;">
    <!-- ground reference -->
    <line x1="-150" x2="230" y1="0" y2="0" stroke="#ccc" stroke-dasharray="5 4" />

    <!-- side view: the direction of travel is to the right -->
    <g class="fwd">
      <line x1="85" x2="205" y1="62" y2="62" stroke="#555" stroke-width="4" stroke-linecap="round" />
      <polygon :points="head(85, 62, 219, 62, 16)" fill="#555" />
      <text x="152" y="94" text-anchor="middle" class="dir">קדימה</text>
      <text x="-160" y="190" class="note">מבט מהצד</text>
    </g>

    <!-- drone body -->
    <g :transform="`rotate(${angle})`">
      <line x1="-80" x2="80" y1="0" y2="0" stroke="#333" stroke-width="6" stroke-linecap="round" />
      <rect x="-20" y="-10" width="40" height="20" rx="6" fill="#f8bbd0" stroke="#333" stroke-width="2" />
      <ellipse cx="-80" cy="-10" rx="28" ry="4" fill="#90a4ae" />
      <ellipse cx="80" cy="-10" rx="28" ry="4" fill="#90a4ae" />
    </g>

    <!-- weight -->
    <line x1="0" y1="0" x2="0" :y2="-fy" stroke="#2e7d32" stroke-width="4" />
    <polygon :points="head(0, 0, 0, -fy)" fill="#2e7d32" />
    <text x="10" :y="-fy - 6" class="lbl" fill="#2e7d32">mg</text>

    <!-- components -->
    <g v-if="step >= 1">
      <line x1="0" y1="0" x2="0" :y2="fy" stroke="#1e5fd9" stroke-width="3" stroke-dasharray="7 5" />
      <polygon :points="head(0, 0, 0, fy)" fill="#1e5fd9" />
      <text x="-12" :y="fy + 4" text-anchor="end" class="lbl" fill="#1e5fd9">F cos θ</text>

      <line x1="0" :y1="fy" :x2="fx" :y2="fy" stroke="#c62828" stroke-width="3" stroke-dasharray="7 5" />
      <polygon :points="head(0, fy, fx, fy)" fill="#c62828" />
      <text :x="fx + 10" :y="fy + 6" class="lbl" fill="#c62828">F sin θ</text>
    </g>

    <!-- thrust -->
    <line x1="0" y1="0" :x2="fx" :y2="fy" stroke="#e65100" stroke-width="5" />
    <polygon :points="head(0, 0, fx, fy, 16)" fill="#e65100" />
    <text :x="fx / 2 + 14" :y="fy / 2" class="lbl big" fill="#e65100">F</text>

    <!-- angle arc -->
    <path
      :d="`M0,-55 A55,55 0 0,1 ${55 * Math.sin(rad)},${-55 * Math.cos(rad)}`"
      fill="none" stroke="#555" stroke-width="1.5"
    />
    <text :x="16" y="-62" class="lbl small" fill="#555">θ</text>
  </svg>
</template>

<style scoped>
.lbl {
  font-size: 20px;
  font-style: italic;
  font-family: 'Times New Roman', serif;
}
.big {
  font-size: 26px;
  font-weight: 700;
}
.small {
  font-size: 18px;
}
.dir {
  font-size: 24px;
  font-weight: 700;
  fill: #555;
}
.note {
  font-size: 15px;
  fill: #888;
}
</style>
