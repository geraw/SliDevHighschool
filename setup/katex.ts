import { defineKatexSetup } from '@slidev/types'
import katex from 'katex'
// KaTeX ships its font metrics only as source; the package "exports" map hides it.
import fontMetricsData from '../node_modules/katex/src/fontMetricsData.js'

// KaTeX has no metrics for Hebrew, so every Hebrew letter inside \text{...}
// prints a "No character metrics" warning and gets zero height.
// Give Hebrew the metrics of 'M', which is what KaTeX itself does for the
// scripts it supports (Cyrillic, CJK, ...). The browser still draws the glyphs
// with its fallback font, so only the vertical layout box changes.
const HEBREW_FIRST = 0x0590
const HEBREW_LAST = 0x05FF
const M = 77

for (const [font, metrics] of Object.entries(fontMetricsData as Record<string, Record<string, number[]>>)) {
  const m = metrics[M]
  if (!m)
    continue
  const patched = { ...metrics }
  for (let ch = HEBREW_FIRST; ch <= HEBREW_LAST; ch++)
    patched[ch] ??= m
  katex.__setFontMetrics(font, patched)
}

export default defineKatexSetup(() => ({}))
