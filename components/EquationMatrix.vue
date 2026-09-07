<script setup>
import katex from 'katex'
import 'katex/dist/katex.min.css'
import { computed } from 'vue'

const props = defineProps({
  state: { type: Object, required: true },
  explicitCoef: { type: Boolean, default: false },
})

function renderTex(src) {
  return katex.renderToString(src, { throwOnError: false })
}

const eqHtml = computed(() => renderTex('='))

function termTex(term, index) {
  const num = term.id.slice(1)
  const coefText = props.explicitCoef ? (term.coef ?? '') : ''
  let body = `${coefText}v_{${num}}`
  if (term.paren === 'open') body = '(' + body
  if (term.paren === 'close') body = body + ')'
  const signStr = index === 0
    ? (term.sign === '-' ? '-' : '')
    : (term.sign === '-' ? '-' : '+')
  return signStr + body
}

function termHtml(term, index) {
  return renderTex(termTex(term, index))
}

function rhsHtml(rhs) {
  return renderTex(rhs)
}
</script>

<template>
  <div class="eq-matrix">
    <div
      v-for="(row, ri) in state.rows"
      :key="ri"
      class="eq-row"
      :class="{ changed: row.changed }"
    >
      <div class="eq-label">{{ row.label || '' }}</div>

      <TransitionGroup tag="div" name="term" class="eq-terms">
        <span
          v-for="(term, ti) in row.terms"
          :key="term.id"
          class="eq-term"
          v-html="termHtml(term, ti)"
        />
      </TransitionGroup>

      <span class="eq-eq" v-html="eqHtml" />
      <span class="eq-rhs" v-html="rhsHtml(row.rhs)" />
    </div>
  </div>
</template>

<style scoped>
.eq-matrix {
  direction: ltr;
  background-color: rgb(241, 241, 221);
  padding: 14px 20px;
  border-radius: 4px;
  font-size: 26px;
}

.eq-row {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 6px 0;
  color: black;
}

.eq-row.changed {
  color: #1e5fd9;
}

.eq-label {
  width: 150px;
  flex-shrink: 0;
  font-size: 12px;
  text-align: right;
  direction: rtl;
  color: inherit;
  opacity: 0.8;
}

.eq-terms {
  position: relative;
  display: flex;
  flex-direction: row;
}

.eq-term {
  display: inline-flex;
  width: 92px;
  justify-content: center;
}

.eq-eq {
  margin: 0 6px;
}

.eq-rhs {
  width: 60px;
}

.term-move {
  transition: transform 0.6s ease;
}
</style>
