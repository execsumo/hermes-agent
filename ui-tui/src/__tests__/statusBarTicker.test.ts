import { describe, expect, it } from 'vitest'

import { DEFAULT_BUSY_LABEL, padBusyLabel, padVerb, VERB_PAD_LEN } from '../components/appChrome.js'
import { VERBS } from '../content/verbs.js'

describe('FaceTicker verb padding', () => {
  it('uses a stable busy label', () => {
    expect(DEFAULT_BUSY_LABEL).toBe('working')
    expect(padBusyLabel(DEFAULT_BUSY_LABEL).trimEnd()).toBe('working')
    expect(padBusyLabel(DEFAULT_BUSY_LABEL)).not.toContain('…')
  })

  it('pads every verb to the same width', () => {
    for (const verb of VERBS) {
      expect(padVerb(verb)).toHaveLength(VERB_PAD_LEN)
    }
  })

  it('keeps trailing ellipsis attached', () => {
    for (const verb of VERBS) {
      expect(padVerb(verb).startsWith(`${verb}…`)).toBe(true)
    }
  })
})
