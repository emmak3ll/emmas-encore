import type { SubScoreKey, Visit } from './types'
import { isPlace, OUTING_WORDS, outingKind } from './outings'

/**
 * What can be recorded for each kind of show. Formats are a second level under the category;
 * custom categories get the "Other" set, and she can always type her own format.
 */
export const FORMATS: Record<string, string[]> = {
  Theatre: ['Musical', 'Play', 'Panto', 'Immersive', 'Cabaret', 'Improv'],
  Comedy: ['Stand-up', 'Comedy night', 'Improv', 'Sketch', 'Live podcast'],
  Music: ['Gig', 'Festival', 'Orchestral', 'Jazz', 'Secret gig'],
  Dance: ['Ballet', 'Contemporary', 'Tap', 'Ballroom'],
  Opera: ['Opera', 'Operetta'],
  Exhibition: ['Art', 'Photography', 'Fashion', 'Design', 'History', 'Science', 'Immersive'],
  Gallery: ['Art', 'Modern art', 'Photography', 'Sculpture'],
  Museum: ['History', 'Natural history', 'Science', 'Design', 'Transport', 'Historic house'],
  Other: [],
}

export const formatsFor = (category: string) => FORMATS[outingKind(category) ?? category] ?? FORMATS.Other

export const ORIGINS = ['New writing', 'Revival', 'West End transfer', 'Broadway import', 'Fringe', 'Preview', 'Press night'] as const

export const TICKET_SOURCES = ['Full price', 'Rush', 'Lottery', 'TodayTix', 'Day seat', 'Discount', 'Members', 'Comp', 'Resale'] as const

/** How she got into an exhibition, gallery or museum. */
export const OUTING_TICKETS = ['Free entry', 'Full price', 'Discount', 'Members', 'Art Pass', 'Comp'] as const
export const FREE_ENTRY = 'Free entry'

export const ticketsFor = (category: string): readonly string[] => (outingKind(category) ? OUTING_TICKETS : TICKET_SOURCES)

export const SUB_SCORES: { key: SubScoreKey; label: string }[] = [
  { key: 'story', label: 'Story' },
  { key: 'music', label: 'Music' },
  { key: 'performances', label: 'Performances' },
  { key: 'staging', label: 'Staging' },
]

/** Which sub-scores make sense for a category (comedy has no "music" or "staging" to speak of). */
export function subScoresFor(category: string): typeof SUB_SCORES {
  if (category === 'Comedy' || outingKind(category))
    return SUB_SCORES.filter((s) => s.key === 'story' || s.key === (outingKind(category) ? 'staging' : 'performances'))
  if (category === 'Music') return SUB_SCORES.filter((s) => s.key !== 'story')
  return SUB_SCORES
}

export const subScoreLabel = (key: SubScoreKey, category: string) => {
  if (category === 'Comedy') return key === 'story' ? 'Material' : 'Delivery'
  // Outings use the same two stored scores (and sheet columns) under names that suit them.
  if (outingKind(category)) return key === 'story' ? (isPlace(category) ? 'Collection' : 'The works') : 'Display'
  return SUB_SCORES.find((s) => s.key === key)!.label
}

type TextField = 'performer' | 'tour' | 'support' | 'cast' | 'setlist' | 'highlight'
type Toggle = 'understudy' | 'wip' | 'recorded'

export interface KindFields {
  text: { key: TextField; label: string; placeholder: string }[]
  toggles: { key: Toggle; label: string; hint: string }[]
}

const RECORDED = { key: 'recorded', label: 'Screening', hint: 'NT Live, cinema or a stream, not live in the room' } as const

/** The extra fields shown in the form for each category. */
export function fieldsFor(category: string): KindFields {
  const outing = outingKind(category)
  if (outing)
    return {
      text: [
        ...(outing === 'Exhibition' ? [{ key: 'performer', label: 'Artist or subject', placeholder: 'e.g. Yayoi Kusama' } as const] : []),
        { key: 'highlight', label: 'Favourite piece', placeholder: OUTING_WORDS[outing].highlight },
      ],
      toggles: [],
    }
  switch (category) {
    case 'Theatre':
      return {
        text: [{ key: 'cast', label: 'Cast you saw', placeholder: 'e.g. Jonathan Bailey, Sharon D Clarke' }],
        toggles: [{ key: 'understudy', label: 'Understudy on', hint: 'An understudy or cover played a lead' }, RECORDED],
      }
    case 'Comedy':
      return {
        text: [
          { key: 'performer', label: 'Comedian', placeholder: 'e.g. Phil Wang' },
          { key: 'tour', label: 'Show or tour', placeholder: 'e.g. Peach Fuzz' },
          { key: 'support', label: 'Support act', placeholder: '' },
        ],
        toggles: [{ key: 'wip', label: 'Work in progress', hint: 'A try-out of new material' }],
      }
    case 'Music':
      return {
        text: [
          { key: 'performer', label: 'Artist', placeholder: 'e.g. Maisie Peters' },
          { key: 'support', label: 'Support act', placeholder: '' },
          { key: 'tour', label: 'Tour', placeholder: '' },
          { key: 'setlist', label: 'Setlist link', placeholder: 'setlist.fm link' },
        ],
        toggles: [RECORDED],
      }
    case 'Dance':
    case 'Opera':
      return {
        text: [
          { key: 'performer', label: 'Company', placeholder: category === 'Opera' ? 'e.g. English National Opera' : 'e.g. Royal Ballet' },
          { key: 'cast', label: 'Principals', placeholder: '' },
        ],
        toggles: [RECORDED],
      }
    default:
      return { text: [{ key: 'performer', label: 'Performer', placeholder: '' }], toggles: [RECORDED] }
  }
}

/** Visits that are diary entries (not plans). */
export const isSeen = (v: Pick<Visit, 'status'>) => !v.status || v.status === 'seen'
