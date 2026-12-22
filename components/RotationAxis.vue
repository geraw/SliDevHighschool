<script setup>
// One of the three rotation axes of a drone, drawn in 3D.
// All three cards use the same camera (behind, to the left and above), so
// pitch, roll and yaw look different: the drone rocks around a red axis line.
// Body frame: x = right, y = forward, z = up.
import { useIsSlideActive } from '@slidev/client'
import { computed, onMounted, onUnmounted, ref } from 'vue'

const props = defineProps({
  kind: { type: String, default: 'pitch' },
})

const info = {
  pitch: { name: 'עלרוד', en: 'Pitch', motion: 'נטייה קדימה ואחורה', axis: 'ציר ימין-שמאל', dir: [1, 0, 0], swing: 22 },
  roll: { name: 'גלגול', en: 'Roll', motion: 'נטייה ימינה ושמאלה', axis: 'ציר קדימה-אחורה', dir: [0, 1, 0], swing: 22 },
  yaw: { name: 'סבסוב', en: 'Yaw', motion: 'סיבוב במקום', axis: 'הציר האנכי', dir: [0, 0, 1], swing: 35 },
}
const i = computed(() => info[props.kind])

// ---- 3D helpers ----
const AZ = (-110 * Math.PI) / 180 // camera in front-right: forward points right, slightly toward us
const EL = (30 * Math.PI) / 180 // camera elevation
const cAz = Math.cos(AZ)
const sAz = Math.sin(AZ)
const cEl = Math.cos(EL)
const sEl = Math.sin(EL)

// world point -> [screenX, screenY, depth]; bigger depth = farther away
function project([x, y, z]) {
  const x1 = x * cAz - y * sAz
  const y1 = x * sAz + y * cAz
  const up = z * cEl + y1 * sEl
  const depth = y1 * cEl - z * sEl
  return [x1, -up, depth]
}

// rotation of the drone around its own axis by angle a (radians)
function rotator(kind, a) {
  const c = Math.cos(a)
  const s = Math.sin(a)
  if (kind === 'pitch') // around x: positive = nose down
    return ([x, y, z]) => [x, y * c + z * s, -y * s + z * c]
  if (kind === 'roll') // around y: positive = right side down
    return ([x, y, z]) => [x * c - z * s, y, x * s + z * c]
  return ([x, y, z]) => [x * c - y * s, x * s + y * c, z] // around z
}

const f1 = v => v.toFixed(1)
const pts = list => list.map(p => `${f1(p[0])},${f1(p[1])}`).join(' ')
const avgDepth = list => list.reduce((t, p) => t + p[2], 0) / list.length

// ---- the drone model, in body coordinates ----
const ARM = 58
const ROTOR_R = 25
const motors = [
  { x: ARM, y: ARM, front: true },
  { x: -ARM, y: ARM, front: true },
  { x: -ARM, y: -ARM, front: false },
  { x: ARM, y: -ARM, front: false },
]
const BOX = { x: 15, y: 24, z: 7 }
const boxFaces = (() => {
  const v = (sx, sy, sz) => [sx * BOX.x, sy * BOX.y, sz * BOX.z]
  return [
    { p: [v(-1, -1, 1), v(1, -1, 1), v(1, 1, 1), v(-1, 1, 1)], fill: '#f8bbd0' }, // top
    { p: [v(-1, -1, -1), v(-1, 1, -1), v(1, 1, -1), v(1, -1, -1)], fill: '#c48b9f' }, // bottom
    { p: [v(-1, 1, -1), v(-1, 1, 1), v(1, 1, 1), v(1, 1, -1)], fill: '#e1a3b8' }, // front
    { p: [v(-1, -1, -1), v(1, -1, -1), v(1, -1, 1), v(-1, -1, 1)], fill: '#d796ab' }, // back
    { p: [v(1, -1, -1), v(1, 1, -1), v(1, 1, 1), v(1, -1, 1)], fill: '#dc9db1' }, // right
    { p: [v(-1, -1, -1), v(-1, -1, 1), v(-1, 1, 1), v(-1, 1, -1)], fill: '#dc9db1' }, // left
  ]
})()
const circle = (cx, cy, cz, r, n = 28) =>
  Array.from({ length: n }, (_, k) => {
    const t = (k / n) * 2 * Math.PI
    return [cx + r * Math.cos(t), cy + r * Math.sin(t), cz]
  })

// ---- static scene parts ----
const GROUND_Z = -62
const shadow = pts(circle(0, 0, GROUND_Z, 82, 40).map(project))
const fwdTail = project([0, 66, GROUND_Z])
const fwdTip = project([0, 122, GROUND_Z])
const fwdHead = (() => {
  const l = project([-9, 108, GROUND_Z])
  const r = project([9, 108, GROUND_Z])
  return pts([fwdTip, l, r])
})()
const fwdLabel = project([0, 94, GROUND_Z])

// ---- per-frame drawing ----
const shapes = ref([])

function frame(angle) {
  const R = rotator(props.kind, angle)
  const P = p => project(R(p))
  const out = []

  // arms
  for (const m of motors) {
    const a = P([0, 0, 0])
    const b = P([m.x, m.y, 0])
    out.push({ t: 'line', d: [a, b], depth: (a[2] + b[2]) / 2 + 0.5, stroke: '#333', w: 6 })
  }
  // motors and rotor disks
  for (const m of motors) {
    const base = P([m.x, m.y, 0])
    const top = P([m.x, m.y, 9])
    out.push({ t: 'line', d: [base, top], depth: (base[2] + top[2]) / 2, stroke: '#795548', w: 8 })
    const disk = circle(m.x, m.y, 10, ROTOR_R).map(P)
    out.push({
      t: 'poly',
      d: disk,
      depth: avgDepth(disk) - 1,
      fill: m.front ? '#ef5350' : '#90a4ae',
      stroke: m.front ? '#c62828' : '#607d8b',
      opacity: 0.55,
    })
  }
  // body
  for (const f of boxFaces) {
    const q = f.p.map(P)
    out.push({ t: 'poly', d: q, depth: avgDepth(q), fill: f.fill, stroke: '#333', opacity: 1 })
  }
  // nose camera
  const cam = P([0, BOX.y + 3, 0])
  out.push({ t: 'dot', d: [cam], depth: cam[2] - 2, r: 5, fill: '#37474f' })

  // the rotation axis: fixed in space, split in pieces so it sorts with the drone
  const [ax, ay, az] = i.value.dir
  const L = 115
  const N = 14
  for (let k = 0; k < N; k++) {
    const s0 = -L + (2 * L * k) / N
    const s1 = -L + (2 * L * (k + 1)) / N
    const a = project([ax * s0, ay * s0, az * s0])
    const b = project([ax * s1, ay * s1, az * s1])
    out.push({ t: 'line', d: [a, b], depth: (a[2] + b[2]) / 2 - 3, stroke: '#c62828', w: 3.5, dash: true })
  }

  out.sort((p, q) => q.depth - p.depth)
  shapes.value = out
}

// curl arrow around the tip of the axis (static)
const curl = computed(() => {
  const [ax, ay, az] = i.value.dir
  // two unit vectors perpendicular to the axis
  const u = az ? [1, 0, 0] : [0, 0, 1]
  const w = [ay * u[2] - az * u[1], az * u[0] - ax * u[2], ax * u[1] - ay * u[0]]
  const C = 100
  const r = 20
  const ring = []
  for (let k = 0; k <= 30; k++) {
    const t = -0.25 * Math.PI + (k / 30) * 1.5 * Math.PI
    ring.push(project([
      ax * C + r * (u[0] * Math.cos(t) + w[0] * Math.sin(t)),
      ay * C + r * (u[1] * Math.cos(t) + w[1] * Math.sin(t)),
      az * C + r * (u[2] * Math.cos(t) + w[2] * Math.sin(t)),
    ]))
  }
  const d = `M${ring.map(p => `${f1(p[0])},${f1(p[1])}`).join(' L')}`
  const head = (a, b) => {
    const ang = Math.atan2(b[1] - a[1], b[0] - a[0])
    const s = 9
    const p = da => [b[0] - s * Math.cos(ang + da), b[1] - s * Math.sin(ang + da)]
    return pts([b, p(0.5), p(-0.5)])
  }
  const tip = project([ax * (C + 14), ay * (C + 14), az * (C + 14)])
  const tipHead = (() => {
    const base = project([ax * (C + 2), ay * (C + 2), az * (C + 2)])
    return head(base, tip)
  })()
  return { d, h1: head(ring[1], ring[0]), h2: head(ring[ring.length - 2], ring[ring.length - 1]), tipHead }
})

// ---- animation ----
const isActive = useIsSlideActive()
let raf = 0
let t0 = 0
function loop(now) {
  raf = requestAnimationFrame(loop)
  if (!isActive.value)
    return
  const t = (now - t0) / 1000
  frame(((i.value.swing * Math.PI) / 180) * Math.sin((2 * Math.PI * t) / 4))
}
onMounted(() => {
  frame(0)
  t0 = performance.now()
  raf = requestAnimationFrame(loop)
})
onUnmounted(() => cancelAnimationFrame(raf))
</script>

<template>
  <div class="axis-card">
    <svg width="290" height="270" viewBox="-122 -118 244 228">
      <!-- ground: shadow disk and a "forward" arrow -->
      <polygon :points="shadow" fill="#eceff1" stroke="#cfd8dc" />
      <line :x1="fwdTail[0]" :y1="fwdTail[1]" :x2="fwdTip[0]" :y2="fwdTip[1]" stroke="#888" stroke-width="3" />
      <polygon :points="fwdHead" fill="#888" />
      <text :x="fwdLabel[0]" :y="fwdLabel[1] + 22" text-anchor="middle" class="fwd">קדימה</text>

      <template v-for="(s, k) in shapes" :key="k">
        <line
          v-if="s.t === 'line'"
          :x1="s.d[0][0]" :y1="s.d[0][1]" :x2="s.d[1][0]" :y2="s.d[1][1]"
          :stroke="s.stroke" :stroke-width="s.w" stroke-linecap="round"
        />
        <polygon
          v-else-if="s.t === 'poly'"
          :points="pts(s.d)" :fill="s.fill" :stroke="s.stroke" stroke-width="1" :fill-opacity="s.opacity"
          stroke-linejoin="round"
        />
        <circle v-else :cx="s.d[0][0]" :cy="s.d[0][1]" :r="s.r" :fill="s.fill" />
      </template>

      <!-- axis tip and curl arrow -->
      <polygon :points="curl.tipHead" fill="#c62828" />
      <path :d="curl.d" fill="none" stroke="#8e24aa" stroke-width="3" />
      <polygon :points="curl.h1" fill="#8e24aa" />
      <polygon :points="curl.h2" fill="#8e24aa" />
    </svg>

    <div class="name">{{ i.name }} <span class="en">{{ i.en }}</span></div>
    <div class="motion">{{ i.motion }}</div>
    <div class="axis">סביב {{ i.axis }}</div>
  </div>
</template>

<style scoped>
.axis-card {
  direction: rtl;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
}
.name {
  font-size: 30px;
  font-weight: 800;
  color: #8e24aa;
}
.en {
  font-size: 20px;
  font-weight: 600;
  opacity: 0.6;
  direction: ltr;
  unicode-bidi: isolate;
}
.motion {
  font-size: 19px;
}
.axis {
  font-size: 16px;
  color: #c62828;
}
.fwd {
  font-size: 14px;
  fill: #777;
}
</style>
