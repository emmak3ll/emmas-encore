import { describe, expect, it } from 'vitest'
import { canonicalise } from './canonical'
import { buildCatalogue, fillAllMissing, lookupShow } from './catalogue'
import { googleShowLink } from './calendar'
import { normaliseCategory } from './categories'
import { fromCSV, toCSV } from './csv'
import { fromParsed } from './importer'
import { subScoreLabel, subScoresFor } from './kinds'
import { milestones } from './milestones'
import { countEntries, isPlace, outingKind, withPlaceVenue } from './outings'
import { countdown, isOver } from './plans'
import { buildRecap } from './recap'
import { visit } from '../test/fixtures'

const museum = (p = {}) => visit({ title: 'British Museum', venue: 'British Museum', category: 'Museum', time: null, ...p })
const exhibition = (p = {}) => visit({ title: 'Van Gogh', venue: 'National Gallery', category: 'Exhibition', time: null, ...p })

describe('galleries, museums and exhibitions', () => {
  it('are recognised however the category is typed, and shows are not', () => {
    expect(['museums', 'Art Gallery', 'galleries', 'exhibit', 'Theatre', 'Immersive'].map(outingKind)).toEqual([
      'Museum',
      'Gallery',
      'Gallery',
      'Exhibition',
      null,
      null,
    ])
    expect(normaliseCategory('exhibitions')).toBe('Exhibition')
    expect(isPlace('Museum')).toBe(true)
    expect(isPlace('Exhibition')).toBe(false)
  })

  it('counts them apart from shows', () => {
    expect(countEntries([visit()])).toBe('1 show')
    expect(countEntries([museum(), exhibition()])).toBe('2 visits')
    expect(countEntries([visit(), visit(), museum()])).toBe('2 shows · 1 visit')
    expect(countEntries([])).toBe('0 shows')
  })

  it('gives a museum typed without a venue its own name as the venue', () => {
    expect(withPlaceVenue(museum({ venue: '' })).venue).toBe('British Museum')
    expect(withPlaceVenue(exhibition({ venue: '' })).venue).toBe('')
    expect(withPlaceVenue(visit({ venue: '' })).venue).toBe('')
  })

  it('tidies place names, but doesn’t turn an exhibition into a show of the same name', () => {
    expect(canonicalise({ title: 'the V&A', venue: 'v&a', category: 'Museum' })).toMatchObject({
      title: 'V&A South Kensington',
      venue: 'V&A South Kensington',
    })
    expect(canonicalise({ title: 'Oliver', venue: 'tate modern', category: 'Exhibition' })).toMatchObject({ title: 'Oliver', venue: 'Tate Modern' })
    expect(canonicalise({ title: 'Oliver', category: 'Theatre' }).title).toBe('Oliver!')
  })

  it('keeps the details of a show and an exhibition with the same name apart', () => {
    const cat = buildCatalogue([exhibition({ title: 'Wicked', venue: 'V&A South Kensington' })])
    expect(lookupShow(cat, 'Wicked', 'Theatre')?.venue).toBe('Apollo Victoria Theatre')
    expect(lookupShow(cat, 'Wicked', 'Exhibition')?.venue).toBe('V&A South Kensington')
    // How long she stayed isn't a fact about the exhibition.
    expect(fillAllMissing([exhibition({ id: 'a', runtime: 60 }), exhibition({ id: 'b', venue: '' })]).get('b')).toEqual({ venue: 'National Gallery' })
  })

  it('leaves her goal, year in review and show milestones to the shows', () => {
    const vs = [visit(), museum(), exhibition({ tenPlus: true, rating: 10 })]
    const r = buildRecap(vs, 2026, { name: 'Emma', includeMoney: true, includePeople: true })!
    expect(r).toMatchObject({ count: 1, tenPlus: 0, outings: 2 })
    expect(buildRecap([museum()], 2026, { name: 'Emma', includeMoney: true, includePeople: true })).toBeNull()

    const ms = milestones(vs)
    const get = (id: string) => ms.find((m) => m.id === id)!
    expect(get('count-10').progress).toEqual([1, 10])
    expect(get('first-ten-plus').at).toBeNull()
    expect(get('outings-1').at?.title).toBe('British Museum')
    expect(get('outings-10').progress).toEqual([2, 10])
    expect(get('outing-ten-plus').at?.title).toBe('Van Gogh')
    expect(get('outing-places-10').progress).toEqual([2, 10])
  })

  it('talks about the day rather than the night, and goes in the calendar as a whole day', () => {
    const plan = exhibition({ status: 'booked', date: '2026-12-08' })
    expect(countdown('2026-12-08', new Date('2026-12-08T10:00:00'), true)).toBe('Today')
    expect(isOver(plan, new Date('2026-12-08T17:00:00'))).toBe(false)
    expect(isOver(plan, new Date('2026-12-08T18:30:00'))).toBe(true)
    const link = new URL(googleShowLink(plan)!)
    expect(link.searchParams.get('text')).toBe('🎨 Van Gogh')
    expect(link.searchParams.get('dates')).toBe('20261208/20261209')
  })

  it('scores the collection and the display, not the music', () => {
    expect(subScoresFor('Museum').map((s) => subScoreLabel(s.key, 'Museum'))).toEqual(['Collection', 'Display'])
    expect(subScoresFor('Exhibition').map((s) => subScoreLabel(s.key, 'Exhibition'))).toEqual(['The works', 'Display'])
  })

  it('keeps the favourite piece through a backup and a spreadsheet', () => {
    const v = museum({ highlight: 'The Rosetta Stone' })
    expect(fromParsed({ visits: [v] }).visits[0].highlight).toBe('The Rosetta Stone')
    expect(fromCSV(toCSV([v])).visits[0]).toMatchObject({ category: 'Museum', highlight: 'The Rosetta Stone' })
  })
})
