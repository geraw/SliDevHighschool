<script setup>
// One of the three rotation axes of a drone, drawn so that the axis always
// points out of the screen (the red ⊙) and the drone rocks around it.
//   pitch: side view, nose to the right
//   roll:  rear view
//   yaw:   top view, nose up
import { computed } from 'vue'

const props = defineProps({
  kind: { type: String, default: 'pitch' },
})

const info = {
  pitch: { name: 'עלרוד', motion: 'נטייה קדימה ואחורה', axis: 'ציר ימין-שמאל', view: 'מבט מהצד', swing: 18 },
  roll: { name: 'גלגול', motion: 'נטייה ימינה ושמאלה', axis: 'ציר קדימה-אחורה', view: 'מבט מאחור', swing: 18 },
  yaw: { name: 'סבסוב', motion: 'סיבוב במקום', axis: 'הציר האנכי', view: 'מבט מלמעלה', swing: 30 },
}
const i = computed(() => info[props.kind])
const values = computed(() => {
  const a = i.value.swing
  return `0;${a};0;${-a};0`
})

// arc with arrowheads at both ends, around the axis
const R = 112
const arc = (from, to) => {
  const p = d => [R * Math.sin((d * Math.PI) / 180), -R * Math.cos((d * Math.PI) / 180)]
  const [x1, y1] = p(from)
  const [x2, y2] = p(to)
  return `M${x1.toFixed(1)},${y1.toFixed(1)} A${R},${R} 0 0,1 ${x2.toFixed(1)},${y2.toFixed(1)}`
}
</script>

<template>
  <div class="axis-card">
    <svg width="250" height="250" viewBox="-125 -130 250 250">
      <defs>
        <marker :id="`ah-${kind}`" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" fill="#8e24aa" />
        </marker>
      </defs>

      <!-- static references -->
      <line v-if="kind !== 'yaw'" x1="-120" x2="120" y1="0" y2="0" stroke="#ccc" stroke-dasharray="5 4" />
      <g v-if="kind === 'pitch'" class="ref">
        <line x1="40" x2="100" y1="95" y2="95" stroke="#777" stroke-width="3" />
        <polygon points="108,95 98,89 98,101" fill="#777" />
        <text x="70" y="115" text-anchor="middle">קדימה</text>
      </g>
      <g v-if="kind === 'roll'" class="ref">
        <text x="-105" y="105" text-anchor="middle">שמאל</text>
        <text x="105" y="105" text-anchor="middle">ימין</text>
      </g>
      <g v-if="kind === 'yaw'" class="ref">
        <line x1="-108" x2="-108" y1="-60" y2="-110" stroke="#777" stroke-width="3" />
        <polygon points="-108,-120 -114,-108 -102,-108" fill="#777" />
        <text x="-108" y="-40" text-anchor="middle">קדימה</text>
      </g>

      <!-- the drone, rocking around the axis -->
      <g>
        <animateTransform attributeName="transform" type="rotate" :values="values" dur="4s" repeatCount="indefinite" />
        <template v-if="kind !== 'yaw'">
          <line x1="-80" x2="80" y1="0" y2="0" stroke="#333" stroke-width="6" stroke-linecap="round" />
          <rect x="-24" y="-12" width="48" height="24" rx="7" fill="#f8bbd0" stroke="#333" stroke-width="2" />
          <!-- a camera on the nose, so front and back are told apart in the side view -->
          <circle v-if="kind === 'pitch'" cx="26" cy="6" r="6" fill="#455a64" />
          <g v-for="side in [-1, 1]" :key="side">
            <rect :x="side * 80 - 6" y="-14" width="12" height="12" rx="2" fill="#ffecb3" stroke="#333" stroke-width="1.5" />
            <ellipse :cx="side * 80" cy="-17" rx="28" ry="4" fill="#90a4ae" opacity="0.8" />
          </g>
        </template>
        <template v-else>
          <line x1="-62" y1="-62" x2="62" y2="62" stroke="#333" stroke-width="6" stroke-linecap="round" />
          <line x1="62" y1="-62" x2="-62" y2="62" stroke="#333" stroke-width="6" stroke-linecap="round" />
          <circle v-for="(c, k) in [[-62, -62], [62, -62], [62, 62], [-62, 62]]" :key="k" :cx="c[0]" :cy="c[1]" r="26" fill="#90a4ae" opacity="0.55" stroke="#607d8b" />
          <rect x="-18" y="-26" width="36" height="52" rx="8" fill="#f8bbd0" stroke="#333" stroke-width="2" />
          <polygon points="0,-22 -8,-10 8,-10" fill="#455a64" />
        </template>
      </g>

      <!-- rotation arrow and the axis, pointing out of the screen -->
      <path :d="arc(-38, 38)" fill="none" stroke="#8e24aa" stroke-width="3.5" :marker-start="`url(#ah-${kind})`" :marker-end="`url(#ah-${kind})`" />
      <circle cx="0" cy="0" r="9" fill="white" stroke="#c62828" stroke-width="2.5" />
      <circle cx="0" cy="0" r="3.2" fill="#c62828" />
    </svg>

    <div class="name">{{ i.name }}</div>
    <div class="motion">{{ i.motion }}</div>
    <div class="axis"><span class="dot">⊙</span> סביב {{ i.axis }}</div>
    <div class="view">{{ i.view }}</div>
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
  margin-top: 2px;
}
.motion {
  font-size: 19px;
}
.axis {
  font-size: 16px;
  color: #c62828;
}
.dot {
  font-size: 18px;
}
.view {
  font-size: 13px;
  color: #888;
  margin-top: 2px;
}
.ref text {
  font-size: 15px;
  fill: #777;
}
</style>
