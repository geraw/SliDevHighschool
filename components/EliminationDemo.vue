<script setup>
import { useNav } from '@slidev/client'
import { computed } from 'vue'
import EquationMatrix from './EquationMatrix.vue'

const nav = useNav()
const idx = computed(() => nav.clicks.value)

function mkRow(signs, coefs, rhs, label, changed) {
  const ids = ['v1', 'v2', 'v3', 'v4']
  return {
    rhs,
    label: label || '',
    changed: !!changed,
    terms: ids.map((id, i) => ({ id, sign: signs[i], coef: String(coefs[i]), paren: null })),
  }
}

// S0: original, with parens, unsorted
const S0 = {
  rows: [
    { rhs: '-1', label: '', changed: false, terms: [
      { id: 'v1', sign: '+', paren: 'open' },
      { id: 'v2', sign: '+', paren: 'close' },
      { id: 'v3', sign: '-', paren: 'open' },
      { id: 'v4', sign: '+', paren: 'close' },
    ] },
    { rhs: '2', label: '', changed: false, terms: [
      { id: 'v2', sign: '+', paren: 'open' },
      { id: 'v3', sign: '+', paren: 'close' },
      { id: 'v1', sign: '-', paren: 'open' },
      { id: 'v4', sign: '+', paren: 'close' },
    ] },
    { rhs: '1', label: '', changed: false, terms: [
      { id: 'v1', sign: '+', paren: 'open' },
      { id: 'v3', sign: '+', paren: 'close' },
      { id: 'v2', sign: '-', paren: 'open' },
      { id: 'v4', sign: '+', paren: 'close' },
    ] },
    { rhs: '-3', label: '', changed: false, terms: [
      { id: 'v1', sign: '+', paren: null },
      { id: 'v2', sign: '+', paren: null },
      { id: 'v3', sign: '+', paren: null },
      { id: 'v4', sign: '+', paren: null },
    ] },
  ],
}

// S1: parens removed, still unsorted (order unchanged from S0).
// Removing the parens distributes each group's leading sign onto both of
// its terms, so this is written out explicitly rather than derived from S0.
const S1 = {
  rows: [
    { rhs: '-1', label: '', changed: false, terms: [
      { id: 'v1', sign: '+', paren: null },
      { id: 'v2', sign: '+', paren: null },
      { id: 'v3', sign: '-', paren: null },
      { id: 'v4', sign: '-', paren: null },
    ] },
    { rhs: '2', label: '', changed: false, terms: [
      { id: 'v2', sign: '+', paren: null },
      { id: 'v3', sign: '+', paren: null },
      { id: 'v1', sign: '-', paren: null },
      { id: 'v4', sign: '-', paren: null },
    ] },
    { rhs: '1', label: '', changed: false, terms: [
      { id: 'v1', sign: '+', paren: null },
      { id: 'v3', sign: '+', paren: null },
      { id: 'v2', sign: '-', paren: null },
      { id: 'v4', sign: '-', paren: null },
    ] },
    { rhs: '-3', label: '', changed: false, terms: [
      { id: 'v1', sign: '+', paren: null },
      { id: 'v2', sign: '+', paren: null },
      { id: 'v3', sign: '+', paren: null },
      { id: 'v4', sign: '+', paren: null },
    ] },
  ],
}

// S2: sorted into v1,v2,v3,v4 order, implicit coefficient
const S2 = {
  rows: [
    mkRow(['+', '+', '-', '-'], ['', '', '', ''], '-1'),
    mkRow(['-', '+', '+', '-'], ['', '', '', ''], '2'),
    mkRow(['+', '-', '+', '-'], ['', '', '', ''], '1'),
    mkRow(['+', '+', '+', '+'], ['', '', '', ''], '-3'),
  ],
}

// S3: eliminate v1 using row 1 (explicit coefficients from here on)
const S3 = {
  rows: [
    mkRow(['+', '+', '-', '-'], [1, 1, 1, 1], '-1', 'שורה 1', false),
    mkRow(['+', '+', '+', '-'], [0, 2, 0, 2], '1', 'שורה 1 + שורה 2', true),
    mkRow(['+', '-', '+', '+'], [0, 2, 2, 0], '2', 'שורה 1 - שורה 3', true),
    mkRow(['+', '+', '+', '+'], [0, 0, 2, 2], '-2', 'שורה 1 - שורה 4', true),
  ],
}

// S4: scale rows 2-4 by 1/2
const S4 = {
  rows: [
    mkRow(['+', '+', '-', '-'], [1, 1, 1, 1], '-1', 'שורה 1', false),
    mkRow(['+', '+', '+', '-'], [0, 1, 0, 1], '1/2', 'שורה 2 כפול 1/2', true),
    mkRow(['+', '-', '+', '+'], [0, 1, 1, 0], '1', 'שורה 3 כפול 1/2', true),
    mkRow(['+', '+', '+', '+'], [0, 0, 1, 1], '-1', 'שורה 4 כפול 1/2', true),
  ],
}

// S5: eliminate v2 using row 2 (affects rows 1 and 3)
const S5 = {
  rows: [
    mkRow(['+', '+', '-', '+'], [1, 0, 1, 0], '-3/2', 'שורה 1 - שורה 2', true),
    mkRow(['+', '+', '+', '-'], [0, 1, 0, 1], '1/2', 'שורה 2', false),
    mkRow(['+', '+', '+', '-'], [0, 0, 1, 1], '3/2', 'שורה 2 + שורה 3', true),
    mkRow(['+', '+', '+', '+'], [0, 0, 1, 1], '-1', 'שורה 4', false),
  ],
}

// S6: eliminate v3 using row 3 (affects rows 1 and 4)
const S6 = {
  rows: [
    mkRow(['+', '+', '+', '-'], [1, 0, 0, 1], '0', 'שורה 3 + שורה 1', true),
    mkRow(['+', '+', '+', '-'], [0, 1, 0, 1], '1/2', 'שורה 2', false),
    mkRow(['+', '+', '+', '-'], [0, 0, 1, 1], '3/2', 'שורה 3', false),
    mkRow(['+', '+', '+', '+'], [0, 0, 0, 2], '-5/2', 'שורה 3 - שורה 4', true),
  ],
}

// S7: scale row 4 by 1/2
const S7 = {
  rows: [
    mkRow(['+', '+', '+', '-'], [1, 0, 0, 1], '0', 'שורה 1', false),
    mkRow(['+', '+', '+', '-'], [0, 1, 0, 1], '1/2', 'שורה 2', false),
    mkRow(['+', '+', '+', '-'], [0, 0, 1, 1], '3/2', 'שורה 3', false),
    mkRow(['+', '+', '+', '+'], [0, 0, 0, 1], '-5/4', 'שורה 4 כפול 1/2', true),
  ],
}

// S8: eliminate v4 using row 4 (final, affects rows 1-3)
const S8 = {
  rows: [
    mkRow(['+', '+', '+', '+'], [1, 0, 0, 0], '-5/4', 'שורה 4 + שורה 1', true),
    mkRow(['+', '+', '+', '+'], [0, 1, 0, 0], '-3/4', 'שורה 4 + שורה 2', true),
    mkRow(['+', '+', '+', '+'], [0, 0, 1, 0], '1/4', 'שורה 4 + שורה 3', true),
    mkRow(['+', '+', '+', '+'], [0, 0, 0, 1], '-5/4', 'שורה 4', false),
  ],
}

const states = [S0, S1, S2, S3, S4, S5, S6, S7, S8]

const captions = [
  'המערכת המקורית',
  'מורידים את הסוגריים',
  'מסדרים את המשתנים לפי הסדר',
  'מחברים ומחסרים שורות כדי לאפס את v1 בשורות 2-4',
  'מכפילים שורות 2-4 בחצי',
  'מחברים ומחסרים כדי לאפס את v2 בשורות 1 ו-3',
  'מחברים ומחסרים כדי לאפס את v3 בשורות 1 ו-4',
  'מכפילים שורה 4 בחצי',
  'מחברים כדי לאפס את v4 בשורות 1-3 — זהו הפתרון!',
]

const current = computed(() => states[Math.min(idx.value, states.length - 1)])
const explicitCoef = computed(() => idx.value >= 3)
const caption = computed(() => captions[Math.min(idx.value, captions.length - 1)])
</script>

<template>
  <div class="elim-demo">
    <div class="elim-caption">{{ caption }}</div>
    <EquationMatrix :state="current" :explicit-coef="explicitCoef" />
  </div>
</template>

<style scoped>
.elim-demo {
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 24px;
}

.elim-caption {
  font-size: 22px;
  font-weight: 600;
  direction: rtl;
  min-height: 1.4em;
}
</style>
