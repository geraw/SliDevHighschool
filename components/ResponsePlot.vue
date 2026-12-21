<script setup>
// Static θ(t) plot for the P / PD / PID slides. Each curve is simulated
// offline with the same model as the interactive PidSimulator.
import { computed } from 'vue'
import { simulate } from '../utils/pid.js'

// Named scenarios used in yudbet.md (keeps the slide markup to one line)
const PRESETS = {
  p: {
    curves: [{ kp: 10, color: '#1e5fd9', label: 'בקר P בלבד' }],
    scenario: { theta0: 15 },
  },
  d: {
    curves: [
      { kp: 10, kd: 1.5, color: '#f9a825', label: 'ריסון חלש' },
      { kp: 10, kd: 6.3, color: '#2e7d32', label: 'ריסון קריטי' },
      { kp: 10, kd: 20, color: '#8e24aa', label: 'ריסון יתר' },
    ],
    scenario: { theta0: 15 },
  },
  i: {
    curves: [
      { kp: 10, kd: 5, color: '#2e7d32', label: 'PD' },
      { kp: 10, ki: 8, kd: 5, color: '#1e5fd9', label: 'PID' },
    ],
    scenario: { theta0: 0, wind: 30, windFrom: 1, T: 10 },
    yMax: 6,
  },
}

const props = defineProps({
  preset: { type: String, default: null },
  // [{ kp, ki, kd, color, label }]
  curves: { type: Array, default: () => [] },
  // { theta0, omega0, target, wind, windFrom, T }
  scenario: { type: Object, default: () => ({ theta0: 15 }) },
  // how many of the curves to show (for v-click reveal); default all
  show: { type: Number, default: 99 },
  yMax: { type: Number, default: null },
  width: { type: Number, default: 560 },
  height: { type: Number, default: 260 },
  // dashed horizontal "target" line at this value (null = none)
  targetLine: { type: Number, default: 0 },
})

const pre = computed(() => PRESETS[props.preset] || {})
const curves = computed(() => pre.value.curves || props.curves)
const scenario = computed(() => pre.value.scenario || props.scenario)
const yMax = computed(() => props.yMax ?? pre.value.yMax ?? 20)

const pad = { l: 44, r: 12, t: 14, b: 34 }
const T = computed(() => scenario.value.T ?? 8)
const pw = computed(() => props.width - pad.l - pad.r)
const ph = computed(() => props.height - pad.t - pad.b)

const x = t => pad.l + (t / T.value) * pw.value
const y = v => pad.t + ph.value / 2 - (v / yMax.value) * (ph.value / 2)

const paths = computed(() =>
  curves.value.map((c) => {
    const pts = simulate({ kp: c.kp, ki: c.ki ?? 0, kd: c.kd ?? 0 }, { ...scenario.value, T: T.value })
    const lim = yMax.value * 1.05
    const d = pts
      .map(([t, v], i) => `${i ? 'L' : 'M'}${x(t).toFixed(1)},${y(Math.max(-lim, Math.min(lim, v))).toFixed(1)}`)
      .join('')
    return { ...c, d }
  }),
)

const xTicks = computed(() => Array.from({ length: Math.floor(T.value) + 1 }, (_, i) => i))
const yTicks = computed(() => {
  const m = yMax.value
  return [-m, -m / 2, 0, m / 2, m]
})
</script>

<template>
  <div class="rp" :style="{ width: width + 'px' }">
    <div class="legend">
      <span v-for="(c, i) in paths" v-show="i < show" :key="i" class="item">
        <span class="swatch" :style="{ background: c.color }" />{{ c.label }}
      </span>
    </div>
    <svg :width="width" :height="height">
      <rect :x="pad.l" :y="pad.t" :width="pw" :height="ph" fill="#fafaf5" stroke="#ccc" />
      <g v-for="v in yTicks" :key="'y' + v">
        <line :x1="pad.l" :x2="pad.l + pw" :y1="y(v)" :y2="y(v)" stroke="#e5e5e5" />
        <text :x="pad.l - 6" :y="y(v) + 4" text-anchor="end" class="tick">{{ v }}°</text>
      </g>
      <g v-for="t in xTicks" :key="'x' + t">
        <text :x="x(t)" :y="pad.t + ph + 16" text-anchor="middle" class="tick">{{ t }}</text>
      </g>
      <line
        v-if="targetLine !== null"
        :x1="pad.l" :x2="pad.l + pw" :y1="y(targetLine)" :y2="y(targetLine)"
        stroke="#888" stroke-dasharray="6 4"
      />
      <line
        v-if="scenario.wind && scenario.windFrom"
        :x1="x(scenario.windFrom)" :x2="x(scenario.windFrom)" :y1="pad.t" :y2="pad.t + ph"
        stroke="#9bbbd4" stroke-dasharray="3 3"
      />
      <text
        v-if="scenario.wind && scenario.windFrom"
        :x="x(scenario.windFrom) + 4" :y="pad.t + 14" class="tick" fill="#4a7fa8"
      >💨 רוח</text>
      <path
        v-for="(c, i) in paths" v-show="i < show" :key="'p' + i"
        :d="c.d" fill="none" :stroke="c.color" stroke-width="2.5"
      />
      <text :x="pad.l + pw" :y="height - 2" text-anchor="end" class="axis">זמן (שניות)</text>
      <text :x="4" :y="pad.t - 2" class="axis">זווית</text>
    </svg>
  </div>
</template>

<style scoped>
.rp {
  direction: ltr;
  font-family: inherit;
}
.legend {
  direction: rtl;
  display: flex;
  gap: 18px;
  justify-content: center;
  font-size: 15px;
  margin-bottom: 4px;
  min-height: 22px;
}
.item {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}
.swatch {
  display: inline-block;
  width: 18px;
  height: 4px;
  border-radius: 2px;
}
.tick {
  font-size: 11px;
  fill: #666;
}
.axis {
  font-size: 12px;
  fill: #444;
}
</style>
