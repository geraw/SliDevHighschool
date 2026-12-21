<script setup>
// Live one-axis PID simulator: a drone seen from behind, tilting left/right,
// with sliders for Kp / Ki / Kd and buttons for disturbances.
import { useIsSlideActive } from '@slidev/client'
import { onMounted, onUnmounted, reactive, ref } from 'vue'
import { makeState, step, U_MAX } from '../utils/pid.js'

const props = defineProps({
  kp: { type: Number, default: 10 },
  ki: { type: Number, default: 0 },
  kd: { type: Number, default: 0 },
  theta0: { type: Number, default: 15 },
})

const isActive = useIsSlideActive()

const gains = reactive({ kp: props.kp, ki: props.ki, kd: props.kd })
const WIND = 30 // constant wind torque, deg/s²
const GUST = 160 // gust torque, deg/s²
const GUST_LEN = 0.15 // s
const WINDOW = 10 // seconds of history in the plot
const Y_MAX = 30 // plot range, degrees

const windOn = ref(false)
const target = ref(0)
let gustUntil = -1
let s = makeState(props.theta0)
let hist = [] // [t, θ, target]

// display refs (updated once per frame)
const theta = ref(s.theta)
const u = ref(0)
const pathD = ref('')
const targetD = ref('')
const gusting = ref(false)

// plot geometry
const PW = 540
const PH = 220
const pad = { l: 40, r: 10, t: 10, b: 26 }
const pw = PW - pad.l - pad.r
const ph = PH - pad.t - pad.b
const py = v => pad.t + ph / 2 - (Math.max(-Y_MAX, Math.min(Y_MAX, v)) / Y_MAX) * (ph / 2)
const yTicks = [-30, -15, 0, 15, 30]

function redraw() {
  const t0 = s.t - WINDOW
  const px = t => pad.l + ((t - t0) / WINDOW) * pw
  let d = ''
  let td = ''
  for (let i = 0; i < hist.length; i++) {
    const [t, th, tg] = hist[i]
    if (t < t0) continue
    const X = px(t).toFixed(1)
    d += `${d ? 'L' : 'M'}${X},${py(th).toFixed(1)}`
    td += `${td ? 'L' : 'M'}${X},${py(tg).toFixed(1)}`
  }
  pathD.value = d
  targetD.value = td
  theta.value = s.theta
  u.value = s.u
  gusting.value = s.t < gustUntil
}

function reset() {
  s = makeState(props.theta0)
  hist = [[0, s.theta, target.value]]
  gustUntil = -1
  redraw()
}

let raf = 0
let last = 0
let sinceSample = 0
const DT = 0.002

function loop(now) {
  raf = requestAnimationFrame(loop)
  const frame = Math.min(0.05, (now - last) / 1000)
  last = now
  if (!isActive.value)
    return
  const steps = Math.round(frame / DT)
  for (let i = 0; i < steps; i++) {
    const w = (windOn.value ? WIND : 0) + (s.t < gustUntil ? GUST : 0)
    step(s, gains, target.value, w, DT)
    sinceSample += DT
    if (sinceSample >= 1 / 60) {
      sinceSample = 0
      hist.push([s.t, s.theta, target.value])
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
function preset(kp, ki, kd, e) {
  Object.assign(gains, { kp, ki, kd })
  reset()
  blur(e)
}
function gust(e) {
  gustUntil = s.t + GUST_LEN
  blur(e)
}
function toggleWind(e) {
  windOn.value = !windOn.value
  blur(e)
}
function toggleTarget(e) {
  target.value = target.value === 0 ? 10 : 0
  blur(e)
}
function doReset(e) {
  reset()
  blur(e)
}

// thrust arrows (in the drone's own frame): u > 0 means more thrust on the left
const thrust = side => Math.max(6, 42 + side * u.value * 0.12)
</script>

<template>
  <div class="sim">
    <div class="top">
      <!-- the drone, seen from behind -->
      <svg width="250" height="230" viewBox="-125 -115 250 230">
        <line x1="-115" x2="115" y1="0" y2="0" stroke="#bbb" stroke-dasharray="5 4" />
        <g :transform="`rotate(${Math.max(-80, Math.min(80, theta))})`">
          <line x1="-85" x2="85" y1="0" y2="0" stroke="#333" stroke-width="6" stroke-linecap="round" />
          <rect x="-22" y="-11" width="44" height="22" rx="6" fill="#f8bbd0" stroke="#333" stroke-width="2" />
          <g v-for="side in [-1, 1]" :key="side">
            <rect :x="side * 85 - 7" y="-14" width="14" height="14" rx="2" fill="#ffecb3" stroke="#333" stroke-width="1.5" />
            <ellipse :cx="side * 85" cy="-17" rx="30" ry="4" fill="#90a4ae" opacity="0.7" />
            <line
              :x1="side * 85" :x2="side * 85" y1="-24" :y2="-24 - thrust(-side)"
              stroke="#e65100" stroke-width="4"
            />
            <polygon
              :points="`${side * 85 - 7},${-22 - thrust(-side)} ${side * 85 + 7},${-22 - thrust(-side)} ${side * 85},${-34 - thrust(-side)}`"
              fill="#e65100"
            />
          </g>
        </g>
        <text x="0" y="70" text-anchor="middle" class="angle">{{ theta.toFixed(1) }}°</text>
        <text v-if="windOn || gusting" x="-118" y="-85" class="wind">💨</text>
        <text v-if="Math.abs(u) >= U_MAX - 0.01" x="0" y="100" text-anchor="middle" class="sat">המנועים בקצה היכולת</text>
      </svg>

      <!-- θ(t) over the last WINDOW seconds -->
      <div>
      <svg :width="PW" :height="PH">
        <rect :x="pad.l" :y="pad.t" :width="pw" :height="ph" fill="#fafaf5" stroke="#ccc" />
        <g v-for="v in yTicks" :key="v">
          <line :x1="pad.l" :x2="pad.l + pw" :y1="py(v)" :y2="py(v)" stroke="#e8e8e8" />
          <text :x="pad.l - 5" :y="py(v) + 4" text-anchor="end" class="tick">{{ v }}°</text>
        </g>
        <path :d="targetD" fill="none" stroke="#888" stroke-width="1.5" stroke-dasharray="6 4" />
        <path :d="pathD" fill="none" stroke="#1e5fd9" stroke-width="2.5" />
      </svg>
      <div class="caption">זווית הרחפן ב-10 השניות האחרונות</div>
      </div>
    </div>

    <div class="controls">
      <div class="sliders">
        <label>
          <span class="name">P</span>
          <input v-model.number="gains.kp" type="range" min="0" max="40" step="0.5" @change="blur">
          <span class="val">{{ gains.kp.toFixed(1) }}</span>
        </label>
        <label>
          <span class="name">I</span>
          <input v-model.number="gains.ki" type="range" min="0" max="30" step="0.5" @change="blur">
          <span class="val">{{ gains.ki.toFixed(1) }}</span>
        </label>
        <label>
          <span class="name">D</span>
          <input v-model.number="gains.kd" type="range" min="0" max="15" step="0.25" @change="blur">
          <span class="val">{{ gains.kd.toFixed(2) }}</span>
        </label>
      </div>
      <div class="buttons">
        <div class="row">
          <button @click="preset(10, 0, 0, $event)">P בלבד</button>
          <button @click="preset(10, 0, 5, $event)">PD</button>
          <button @click="preset(10, 8, 5, $event)">PID</button>
          <button @click="doReset">⟲ התחל מחדש</button>
        </div>
        <div class="row">
          <button @click="gust">💨 משב רוח</button>
          <button :class="{ on: windOn }" @click="toggleWind">🌬️ רוח קבועה</button>
          <button :class="{ on: target !== 0 }" @click="toggleTarget">🎯 יעד: {{ target }}°</button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.sim {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
}
.top {
  direction: ltr;
  display: flex;
  align-items: center;
  gap: 16px;
}
.controls {
  direction: rtl;
  display: flex;
  gap: 36px;
  align-items: center;
}
.sliders {
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.sliders label {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 18px;
}
.name {
  font-weight: 700;
  width: 18px;
  direction: ltr;
}
.val {
  width: 48px;
  direction: ltr;
  font-variant-numeric: tabular-nums;
}
.sliders input {
  width: 220px;
  direction: ltr;
}
.buttons {
  display: flex;
  flex-direction: column;
  gap: 8px;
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
  background: #1e5fd9;
  color: white;
  border-color: #1e5fd9;
}
.caption {
  direction: rtl;
  text-align: center;
  font-size: 13px;
  color: #666;
  margin-top: -14px;
}
.tick {
  font-size: 11px;
  fill: #666;
}
.angle {
  font-size: 22px;
  font-weight: 700;
  fill: #1e5fd9;
}
.wind {
  font-size: 30px;
}
.sat {
  font-size: 13px;
  fill: #c62828;
}
</style>
