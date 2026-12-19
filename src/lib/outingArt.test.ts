import { describe, expect, it } from 'vitest'
import { FORMATS } from './kinds'
import { OUTING_ART, outingArt, PLACES_WITH_ART } from './outingArt'
import { LONDON_OUTINGS, OUTINGS } from './outings'
import { normKey } from './format'
import { posterSvg } from './poster'

const paint = { fill: '#111111', accent: '#222222', bg: '#333333' }

describe('gallery, museum and exhibition art', () => {
  it('picks the place, then the subject, then the type, then the kind', () => {
    const nhm = outingArt('Natural History Museum', 'Museum', 'Science')
    expect(nhm).toBe(OUTING_ART['natural history museum'])
    expect(outingArt('Van Gogh: Poets and Lovers', 'Exhibition', 'Art')).toBe(outingArt('National Gallery', 'Gallery'))
    expect(outingArt('Something New', 'Exhibition', 'Photography')).toBe(OUTING_ART.photography)
    expect(outingArt('Something New', 'Exhibition')).toBe(OUTING_ART.Exhibition)
    expect(outingArt('Somewhere New', 'Museum')).toBe(OUTING_ART.Museum)
  })

  it('leaves shows alone, and never gives an exhibition a show’s drawing', () => {
    expect(outingArt('Wicked', 'Theatre')).toBeUndefined()
    const at = (category: string) => posterSvg({ title: 'Wicked', category }, 'thumb', 'x')
    expect(at('Exhibition')).toContain(OUTING_ART.Exhibition({ fill: 'F', accent: 'A', bg: 'B' }).slice(0, 20))
    expect(at('Theatre')).not.toBe(at('Exhibition'))
  })

  it('has a drawing for every type on the form, and a real place behind every place drawing', () => {
    for (const kind of OUTINGS) for (const f of FORMATS[kind]) expect(OUTING_ART[f.toLowerCase()], f).toBeDefined()
    const known = new Set(LONDON_OUTINGS.map((o) => normKey(o.name)))
    expect(PLACES_WITH_ART.filter((k) => !known.has(k))).toEqual([])
  })

  it('draws everything in the poster’s own colours, as well-formed shapes', () => {
    for (const [key, art] of Object.entries(OUTING_ART)) {
      const svg = art(paint)
      expect(svg, key).not.toMatch(/NaN|undefined/)
      expect(
        (svg.match(/#[0-9a-fA-F]{6}/g) ?? []).every((c) => Object.values(paint).includes(c)),
        key,
      ).toBe(true)
      const doc = new DOMParser().parseFromString(`<svg xmlns="http://www.w3.org/2000/svg">${svg}</svg>`, 'image/svg+xml')
      expect(doc.querySelector('parsererror'), key).toBeNull()
    }
  })
})
