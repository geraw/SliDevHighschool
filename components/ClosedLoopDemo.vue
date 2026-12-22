<script setup>
// Closed-loop control in slow motion.
// A dot runs around four stations: measure -> compare -> decide -> correct.
// While the computer "thinks" (measure .. correct) time is frozen, because in a
// real drone that takes about a millisecond. Then the drone flies for one
// control period with the new motor command, and the next lap starts.
// With the sensors cut (open loop) nobody checks, and a gust flips the drone.
import { useIsSlideActive } from '@slidev/client'
import { computed, onMounted, onUnmounted, ref } from 'vue'

const isActive = useIsSlideActive()

// physics: I·θ'' = u (I = 1, degrees and seconds); θ > 0 = right side down
const KP = 8
const KD = 4
const T_SIM = 0.25 // control period, seconds of drone time
const GUST = 100 // deg/s kick
const LIMIT = 70 // the drone has flipped
const THETA0 = 20

// animation timing, real seconds
const STEP = 0.45 // per "thinking" station
const FLY = 1.2 // per flight segment
const LAP = 3 * STEP + FLY
const SIM_RATE = T_SIM / FLY // drone seconds per real second while flying

const closed = ref(true)
const s = { theta: THETA0, omega: 0, u: 0 }
let lapTime = 0 // real seconds into the current lap
let pendingGust = false

// shown values
const theta = ref(THETA0)
const u = ref(0)
const phase = ref(0) // 0 measure, 1 compare, 2 decide, 3 correct, 4 fly
const dotAngle = ref(-90)
const measured = ref(THETA0)
const err = ref(-THETA0)
const decided = ref(0)
const flipped = ref(false)

function reset() {
  Object.assign(s, { theta: THETA0, omega: 0, u: 0 })
  lapTime = 0
  pendingGust = false
  flipped.value = false
  measured.value = THETA0
  err.value = -THETA0
  decided.value = 0
  sync()
}

function sync() {
  theta.value = s.theta
  u.value = s.u
}

function fly(dtReal) {
  if (flipped.value)
    return
  if (pendingGust) {
    s.omega += GUST
    pendingGust = false
  }
  const dt = dtReal * SIM_RATE
  const n = Math.max(1, Math.round(dt / 0.001))
  for (let k = 0; k < n; k++) {
    s.omega += s.u * (dt / n)
    s.theta += s.omega * (dt / n)
  }
  if (Math.abs(s.theta) >= LIMIT) {
    s.theta = Math.sign(s.theta) * LIMIT
    s.omega = 0
    flipped.value = true
  }
}

function tick(dtReal) {
  if (!closed.value) {
    // open loop: no laps, no corrections, the drone just flies
    phase.value = 4
    s.u = 0
    fly(dtReal)
    sync()
    return
  }
  const before = lapTime
  lapTime += dtReal
  // crossing into a new station triggers its job
  const crossed = mark => before < mark && lapTime >= mark
  if (before === 0 || crossed(0)) {
    measured.value = s.theta
  }
  if (crossed(STEP)) {
    err.value = 0 - measured.value
  }
  if (crossed(2 * STEP)) {
    decided.value = KP * err.value - KD * s.omega
  }
  if (crossed(3 * STEP)) {
    s.u = decided.value
  }
  if (lapTime >= 3 * STEP)
    fly(Math.min(dtReal, lapTime - 3 * STEP))
  if (lapTime >= LAP) {
    lapTime -= LAP
    measured.value = s.theta
  }
  phase.value = lapTime < 3 * STEP ? Math.floor(lapTime / STEP) : 4
  // dot: top (-90°) -> right (0°) -> bottom (90°) -> left (180°) while thinking,
  // then left -> top while flying
  dotAngle.value = lapTime < 3 * STEP
    ? -90 + (lapTime / (3 * STEP)) * 270
    : 180 + ((lapTime - 3 * STEP) / FLY) * 90
  sync()
}

let raf = 0
let last = 0
function loop(now) {
  raf = requestAnimationFrame(loop)
  const dt = Math.min(0.05, (now - last) / 1000)
  last = now
  if (isActive.value)
    tick(dt)
}
onMounted(() => {
  reset()
  last = performance.now()
  raf = requestAnimationFrame(loop)
})
onUnmounted(() => cancelAnimationFrame(raf))

// keep Slidev's keyboard navigation working after clicking a button
const blur = e => e?.currentTarget?.blur?.()
function gust(e) {
  if (closed.value && lapTime < 3 * STEP)
    pendingGust = true // time is frozen while thinking: hit at the next flight
  else s.omega += GUST
  blur(e)
}
function toggleLoop(e) {
  closed.value = !closed.value
  lapTime = 0
  measured.value = s.theta
  blur(e)
}
function doReset(e) {
  reset()
  blur(e)
}

// ---- drawing ----
const RX = 205
const RY = 150
const at = deg => [RX * Math.cos((deg * Math.PI) / 180), RY * Math.sin((deg * Math.PI) / 180)]
const dot = computed(() => at(dotAngle.value))
const stations = [
  { k: 0, deg: -90, name: 'מודדים', color: '#0288d1' },
  { k: 1, deg: 0, name: 'משווים ליעד', color: '#6a1b9a' },
  { k: 2, deg: 90, name: 'מחליטים', color: '#2e7d32' },
  { k: 3, deg: 180, name: 'מתקנים', color: '#e65100' },
]
const deg1 = v => `\u2066${(Math.abs(v) < 0.05 ? 0 : v).toFixed(1)}°\u2069`
const value = k => {
  if (k === 0)
    return closed.value ? `\u2066θ = ${deg1(measured.value)}\u2069` : 'אין מדידה'
  if (k === 1)
    return closed.value ? `שגיאה = ${deg1(err.value)}` : '?'
  if (k === 2) {
    if (!closed.value || Math.abs(decided.value) < 0.5)
      return 'לא לשנות'
    // opposite sign to the error: the drone is already turning back fast, so brake
    const brake = Math.sign(decided.value) !== Math.sign(err.value)
    const side = decided.value < 0 ? 'ימין' : 'שמאל'
    return brake ? `בולמים: להגביר ${side}` : `להגביר ${side}`
  }
  if (Math.abs(u.value) < 0.5)
    return 'מנועים שווים'
  return u.value < 0 ? 'ימני ↑  שמאלי ↓' : 'שמאלי ↑  ימני ↓'
}
const active = k => closed.value && phase.value === k

// arrowheads in the middle of each quarter
const mids = [-45, 45, 135, 225].map((d) => {
  const [x, y] = at(d)
  const [x2, y2] = at(d + 1)
  return { x, y, a: (Math.atan2(y2 - y, x2 - x) * 180) / Math.PI }
})

// thrust arrows on the drone (u < 0 means the right motor is stronger)
const thrust = side => Math.max(6, 34 - side * u.value * 0.35)
</script>

<template>
  <div class="loop">
    <svg width="600" height="390" viewBox="-300 -195 600 390">
      <!-- the loop -->
      <ellipse cx="0" cy="0" :rx="RX" :ry="RY" fill="none" stroke="#bbb" stroke-width="3" />
      <polygon
        v-for="(m, k) in mids" :key="k"
        points="8,0 -6,-7 -6,7" fill="#999"
        :transform="`translate(${m.x},${m.y}) rotate(${m.a})`"
      />
      <!-- the flight segment, and the cut when the sensors are disconnected -->
      <text v-if="closed" :x="at(225)[0] - 14" :y="at(225)[1] - 12" text-anchor="end" class="seg">הרחפן זז</text>
      <text v-else :x="at(225)[0]" :y="at(225)[1] + 8" text-anchor="middle" class="cut">✂️</text>

      <!-- the drone, seen from behind -->
      <g :transform="`rotate(${theta})`">
        <line x1="-80" x2="80" y1="0" y2="0" stroke="#333" stroke-width="6" stroke-linecap="round" />
        <rect x="-22" y="-11" width="44" height="22" rx="6" fill="#f8bbd0" stroke="#333" stroke-width="2" />
        <g v-for="side in [-1, 1]" :key="side">
          <rect :x="side * 80 - 7" y="-14" width="14" height="14" rx="2" fill="#ffecb3" stroke="#333" stroke-width="1.5" />
          <ellipse :cx="side * 80" cy="-17" rx="28" ry="4" fill="#90a4ae" opacity="0.7" />
          <line :x1="side * 80" :x2="side * 80" y1="-24" :y2="-24 - thrust(side)" stroke="#e65100" stroke-width="4" />
          <polygon
            :points="`${side * 80 - 7},${-22 - thrust(side)} ${side * 80 + 7},${-22 - thrust(side)} ${side * 80},${-34 - thrust(side)}`"
            fill="#e65100"
          />
        </g>
      </g>
      <line x1="-95" x2="95" y1="0" y2="0" stroke="#ccc" stroke-dasharray="4 4" />
      <text x="0" y="52" text-anchor="middle" class="angle">{{ deg1(theta) }}</text>
      <text v-if="flipped" x="0" y="78" text-anchor="middle" class="flip">💥 הרחפן התהפך</text>
      <text v-else-if="closed && phase < 4" x="0" y="78" text-anchor="middle" class="frozen">⏸ המחשב חושב (באמת: אלפית שנייה)</text>

      <!-- stations -->
      <g v-for="st in stations" :key="st.k" :transform="`translate(${at(st.deg)[0]},${at(st.deg)[1]})`">
        <rect
          x="-78" y="-28" width="156" height="56" rx="10"
          :fill="active(st.k) ? st.color : 'white'"
          :stroke="(!closed && st.k < 3) ? '#ccc' : st.color" stroke-width="2.5"
        />
        <text
          x="0" y="-6" text-anchor="middle" class="st-name"
          :fill="active(st.k) ? 'white' : ((!closed && st.k < 3) ? '#bbb' : st.color)"
        >{{ st.name }}</text>
        <text
          x="0" y="17" text-anchor="middle" direction="rtl" class="st-val"
          :fill="active(st.k) ? 'white' : ((!closed && st.k < 3) ? '#bbb' : '#333')"
        >{{ value(st.k) }}</text>
      </g>

      <!-- the travelling pulse -->
      <circle v-if="closed" :cx="dot[0]" :cy="dot[1]" r="9" fill="#c62828" stroke="white" stroke-width="2" />
    </svg>

    <div class="row">
      <button @click="gust">💨 משב רוח</button>
      <button :class="{ off: !closed }" @click="toggleLoop">{{ closed ? '✂️ נתק את החיישנים' : '🔗 חבר את החיישנים' }}</button>
      <button @click="doReset">⟲ התחל מחדש</button>
    </div>
  </div>
</template>

<style scoped>
.loop {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
}
.row {
  direction: rtl;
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
button.off {
  background: #c62828;
  color: white;
  border-color: #c62828;
}
.st-name {
  font-size: 17px;
  font-weight: 800;
}
.st-val {
  font-size: 15px;
  font-variant-numeric: tabular-nums;
}
.angle {
  font-size: 22px;
  font-weight: 700;
  fill: #1e5fd9;
}
.frozen {
  font-size: 14px;
  fill: #888;
}
.flip {
  font-size: 16px;
  fill: #c62828;
  font-weight: 700;
}
.seg {
  font-size: 14px;
  fill: #888;
}
.cut {
  font-size: 26px;
}
</style>
