<script setup>
// "Which quantity is the force proportional to?" lab.
// A drone on a free pivot (no gravity torque, no friction). A slider sets the
// thrust difference between the right and left motors; three live strips show
// angle, angular velocity and angular acceleration. With "compare to force" on,
// the force is drawn over each strip: only the acceleration matches its shape.
import { useIsSlideActive } from '@slidev/client'
import { onMounted, onUnmounted, ref } from 'vue'

const isActive = useIsSlideActive()

const A_MAX = 40 // deg/s² at 100% thrust difference
const LIMIT = 75 // mechanical stop, degrees
const WINDOW = 8 // seconds of history
const PULSE_LEN = 0.4 // s
const DT = 0.002

const force = ref(0) // slider, -100..100, > 0 means the right motor is stronger
const compare = ref(false)
let pulseUntil = -1

let s = { t: 0, theta: 0, omega: 0, alpha: 0, f: 0 }
let hist = [] // [t, θ, ω, α, f]

const strips = [
  { key: 1, name: 'זווית', unit: '°', max: 80, color: '#1e5fd9' },
  { key: 2, name: 'מהירות זוויתית', unit: ' °/s', max: 80, color: '#2e7d32' },
  { key: 3, name: 'תאוצה זוויתית', unit: ' °/s²', max: A_MAX * 1.25, color: '#8e24aa' },
]

// display refs
const theta = ref(0)
const values = ref([0, 0, 0])
const paths = ref(['', '', ''])
const forcePaths = ref(['', '', ''])
const atStop = ref(false)
const fNow = ref(0)

// strip geometry
const SW = 470
const SH = 100
const GAP = 14
const pad = { l: 8, r: 8 }
const sw = SW - pad.l - pad.r
const top = i => i * (SH + GAP)
const sy = (i, v, max) => top(i) + SH / 2 - (Math.max(-max, Math.min(max, v)) / max) * (SH / 2 - 4)

function redraw() {
  const t0 = s.t - WINDOW
  const px = t => (pad.l + ((t - t0) / WINDOW) * sw).toFixed(1)
  const d = ['', '', '']
  const fd = ['', '', '']
  for (const h of hist) {
    if (h[0] < t0)
      continue
    const X = px(h[0])
    strips.forEach((st, i) => {
      d[i] += `${d[i] ? 'L' : 'M'}${X},${sy(i, h[st.key], st.max).toFixed(1)}`
      // the force, scaled so that 100% reaches the same height as A_MAX in the α strip
      fd[i] += `${fd[i] ? 'L' : 'M'}${X},${sy(i, (h[4] / 100) * A_MAX * (st.max / strips[2].max), st.max).toFixed(1)}`
    })
  }
  paths.value = d
  forcePaths.value = fd
  theta.value = s.theta
  values.value = [s.theta, s.omega, s.alpha]
  fNow.value = s.f
}

function step(dt) {
  const f = s.t < pulseUntil ? 100 : force.value
  s.f = f
  let a = (f / 100) * A_MAX
  // the stop pushes back: no motion further into it
  if ((s.theta >= LIMIT && a > 0) || (s.theta <= -LIMIT && a < 0))
    a = 0
  s.alpha = a
  s.omega += a * dt
  s.theta += s.omega * dt
  if (Math.abs(s.theta) >= LIMIT) {
    s.theta = Math.sign(s.theta) * LIMIT
    if (Math.sign(s.omega) === Math.sign(s.theta))
      s.omega = 0
  }
  atStop.value = Math.abs(s.theta) >= LIMIT
  s.t += dt
}

function reset() {
  s = { t: 0, theta: 0, omega: 0, alpha: 0, f: 0 }
  force.value = 0
  pulseUntil = -1
  hist = [[0, 0, 0, 0, 0]]
  redraw()
}

let raf = 0
let last = 0
let sinceSample = 0
function loop(now) {
  raf = requestAnimationFrame(loop)
  const frame = Math.min(0.05, (now - last) / 1000)
  last = now
  if (!isActive.value)
    return
  const steps = Math.round(frame / DT)
  for (let i = 0; i < steps; i++) {
    step(DT)
    sinceSample += DT
    if (sinceSample >= 1 / 60) {
      sinceSample = 0
      hist.push([s.t, s.theta, s.omega, s.alpha, s.f])
    }
  }
  while (hist.length && hist[0][0] < s.t - WINDOW - 0.5)
    hist.shift()
  redraw()
}

onMounted(() => {
  reset()
  last = performance.now()
  raf = requestAnimationFrame(loop)
})
onUnmounted(() => cancelAnimationFrame(raf))

// keep Slidev's arrow-key / space navigation working after using a control
function blur(e) {
  e?.currentTarget?.blur?.()
}
function zero(e) {
  force.value = 0
  blur(e)
}
function pulse(e) {
  pulseUntil = s.t + PULSE_LEN
  blur(e)
}
function toggleCompare(e) {
  compare.value = !compare.value
  blur(e)
}
function doReset(e) {
  reset()
  blur(e)
}

// thrust arrow length per side: side = +1 right, -1 left
const thrust = side => Math.max(6, 40 + side * fNow.value * 0.3)
const fmt = v => (Math.abs(v) < 0.05 ? 0 : v).toFixed(1)
</script>

<template>
  <div class="lab">
    <div class="top">
      <!-- the drone on a pivot, seen from behind; positive θ = right side up -->
      <svg width="270" height="250" viewBox="-135 -125 270 250">
        <line x1="-125" x2="125" y1="0" y2="0" stroke="#bbb" stroke-dasharray="5 4" />
        <g :transform="`rotate(${-theta})`">
          <line x1="-90" x2="90" y1="0" y2="0" stroke="#333" stroke-width="6" stroke-linecap="round" />
          <rect x="-22" y="-11" width="44" height="22" rx="6" fill="#f8bbd0" stroke="#333" stroke-width="2" />
          <g v-for="side in [-1, 1]" :key="side">
            <rect :x="side * 90 - 7" y="-14" width="14" height="14" rx="2" fill="#ffecb3" stroke="#333" stroke-width="1.5" />
            <ellipse :cx="side * 90" cy="-17" rx="30" ry="4" fill="#90a4ae" opacity="0.7" />
            <line
              :x1="side * 90" :x2="side * 90" y1="-24" :y2="-24 - thrust(side)"
              stroke="#e65100" stroke-width="4"
            />
            <polygon
              :points="`${side * 90 - 7},${-22 - thrust(side)} ${side * 90 + 7},${-22 - thrust(side)} ${side * 90},${-34 - thrust(side)}`"
              fill="#e65100"
            />
          </g>
        </g>
        <!-- pivot stand -->
        <polygon points="0,0 -16,40 16,40" fill="#cfd8dc" stroke="#555" stroke-width="1.5" />
        <circle cx="0" cy="0" r="5" fill="#555" />
        <text x="0" y="75" text-anchor="middle" class="angle">{{ fmt(theta) }}°</text>
        <text v-if="atStop" x="0" y="103" text-anchor="middle" class="stop">הגיע למעצור</text>
      </svg>

      <!-- three live strips -->
      <div class="strips">
        <svg :width="SW" :height="3 * SH + 2 * GAP">
          <g v-for="(st, i) in strips" :key="st.key">
            <rect :x="pad.l" :y="top(i)" :width="sw" :height="SH" fill="#fafaf5" stroke="#ccc" />
            <line :x1="pad.l" :x2="pad.l + sw" :y1="top(i) + SH / 2" :y2="top(i) + SH / 2" stroke="#ddd" />
            <path :d="paths[i]" fill="none" :stroke="st.color" stroke-width="2.5" />
            <path v-if="compare" :d="forcePaths[i]" fill="none" stroke="#e65100" stroke-width="2" stroke-dasharray="6 4" />
          </g>
        </svg>
        <div class="labels">
          <div v-for="(st, i) in strips" :key="st.key" class="label" :style="{ top: `${top(i) + 4}px`, color: st.color }">
            {{ st.name }}
            <span class="num">{{ `\u2066${fmt(values[i])}${st.unit}\u2069` }}</span>
          </div>
        </div>
      </div>
    </div>

    <div class="controls">
      <label class="slider" style="direction: ltr;">
        <span class="end">שמאל חזק יותר</span>
        <input v-model.number="force" type="range" min="-100" max="100" step="1" @change="blur">
        <span class="end">ימין חזק יותר</span>
      </label>
      <div class="row">
        <button @click="zero">⏸ הפרש אפס</button>
        <button @click="pulse">👆 דחיפה קצרה</button>
        <button :class="{ on: compare }" @click="toggleCompare">🟧 השווה לכוח</button>
        <button @click="doReset">⟲ התחל מחדש</button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.lab {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
}
.top {
  direction: ltr;
  display: flex;
  align-items: center;
  gap: 20px;
}
.strips {
  position: relative;
}
.labels {
  position: absolute;
  inset: 0;
  pointer-events: none;
}
.label {
  position: absolute;
  right: 16px;
  direction: rtl;
  font-size: 15px;
  font-weight: 700;
  background: rgba(250, 250, 245, 0.9);
  padding: 0 4px;
  border-radius: 4px;
}
.num {
  direction: ltr;
  unicode-bidi: isolate;
  font-weight: 400;
  font-variant-numeric: tabular-nums;
  margin-right: 6px;
}
.controls {
  direction: rtl;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
}
.slider {
  direction: ltr;
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 16px;
}
.slider input {
  width: 380px;
}
.end {
  color: #e65100;
  font-weight: 600;
}
.row {
  display: flex;
  gap: 8px;
}
button {
  font-size: 15px;
  padding: 4px 12px;
  border: 1px solid #999;
  border-radius: 6px;
  background: #f4f4f4;
  cursor: pointer;
}
button:hover {
  background: #e6eefc;
}
button.on {
  background: #e65100;
  color: white;
  border-color: #e65100;
}
.angle {
  font-size: 22px;
  font-weight: 700;
  fill: #1e5fd9;
}
.stop {
  font-size: 14px;
  fill: #c62828;
}
</style>
