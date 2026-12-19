/**
 * Exhibitions, galleries and museums: the things in her diary that aren't shows. They're ordinary diary entries
 * told apart by their category, so they're stored and synced like any show. But they're counted separately: her show
 * stats, goal and year in review stay about shows.
 *
 * An exhibition has a name of its own and a venue ("Van Gogh" at the National Gallery). A gallery or museum visit is
 * to the place itself, so its name is also its venue.
 */
import type { Visit } from './types'
import type { LatLng } from './places'
import { normKey, plural } from './format'

export const OUTINGS = ['Exhibition', 'Gallery', 'Museum'] as const
export type Outing = (typeof OUTINGS)[number]

/** Which kind of outing a category is, however it was typed ("museums", "Art gallery"), or null for a show. */
export function outingKind(category: string): Outing | null {
  const c = category.trim()
  if (/^(exhibitions?|exhibits?)$/i.test(c)) return 'Exhibition'
  if (/^(art )?galler(y|ies)$/i.test(c)) return 'Gallery'
  if (/^museums?$/i.test(c)) return 'Museum'
  return null
}

type HasCategory = Pick<Visit, 'category'>
export const isOuting = (v: HasCategory) => outingKind(v.category) !== null
export const isShow = (v: HasCategory) => !isOuting(v)

/** A visit to a gallery or museum itself, whose name is also its venue. */
export const isPlace = (category: string) => {
  const k = outingKind(category)
  return k === 'Gallery' || k === 'Museum'
}

/** A gallery or museum typed into the sheet may have no venue: it's the place itself. Everything else is unchanged. */
export const withPlaceVenue = (v: Visit): Visit => (!v.venue.trim() && isPlace(v.category) ? { ...v, venue: v.title } : v)

/** The words for each kind in the form and on its pages. */
export const OUTING_WORDS: Record<
  Outing,
  { log: string; book: string; placeholder: string; missing: string; emoji: string; highlight: string; notes: string }
> = {
  Exhibition: {
    log: 'Log an exhibition',
    book: 'Book an exhibition',
    placeholder: 'e.g. Van Gogh: Poets and Lovers',
    missing: 'What did you see?',
    emoji: '🎨',
    highlight: 'e.g. Sunflowers',
    notes: 'What stayed with you, what you’d go back for…',
  },
  Gallery: {
    log: 'Log a gallery',
    book: 'Book a gallery',
    placeholder: 'e.g. Tate Modern',
    missing: 'Where did you go?',
    emoji: '🖼️',
    highlight: 'e.g. The Rothko room',
    notes: 'Favourite rooms, what to see next time…',
  },
  Museum: {
    log: 'Log a museum',
    book: 'Book a museum',
    placeholder: 'e.g. Natural History Museum',
    missing: 'Where did you go?',
    emoji: '🏛️',
    highlight: 'e.g. The Rosetta Stone',
    notes: 'Favourite rooms, what to see next time…',
  },
}

/** The emoji for a diary entry in calendars and reminders. */
export const entryEmoji = (category: string) => {
  const k = outingKind(category)
  return k ? OUTING_WORDS[k].emoji : '🎭'
}

/** "4 shows", "2 visits", or "4 shows · 2 visits" for a mixture. */
export function countEntries(vs: HasCategory[]): string {
  const visits = vs.filter(isOuting).length
  const shows = vs.length - visits
  return [shows || !visits ? plural(shows, 'show') : null, visits ? plural(visits, 'visit') : null].filter(Boolean).join(' · ')
}

/** London's galleries and museums, offered as she types and placed on the map (approximately, like the venues in places.ts). */
export const LONDON_OUTINGS: { name: string; kind: 'Gallery' | 'Museum'; at: LatLng }[] = [
  { name: 'Barbican Art Gallery', kind: 'Gallery', at: [51.5202, -0.0948] },
  { name: 'Camden Art Centre', kind: 'Gallery', at: [51.5513, -0.1845] },
  { name: 'Courtauld Gallery', kind: 'Gallery', at: [51.5115, -0.1175] },
  { name: 'Dulwich Picture Gallery', kind: 'Gallery', at: [51.4461, -0.0863] },
  { name: 'Guildhall Art Gallery', kind: 'Gallery', at: [51.5155, -0.0916] },
  { name: 'Hayward Gallery', kind: 'Gallery', at: [51.5062, -0.1167] },
  { name: 'Institute of Contemporary Arts', kind: 'Gallery', at: [51.5064, -0.1306] },
  { name: 'National Gallery', kind: 'Gallery', at: [51.5089, -0.1283] },
  { name: 'National Portrait Gallery', kind: 'Gallery', at: [51.5094, -0.1281] },
  { name: 'Newport Street Gallery', kind: 'Gallery', at: [51.4932, -0.1182] },
  { name: 'Photographers’ Gallery', kind: 'Gallery', at: [51.5147, -0.1388] },
  { name: 'Queen’s House', kind: 'Gallery', at: [51.4812, -0.0038] },
  { name: 'Royal Academy of Arts', kind: 'Gallery', at: [51.5093, -0.1395] },
  { name: 'Saatchi Gallery', kind: 'Gallery', at: [51.4906, -0.1589] },
  { name: 'Serpentine Galleries', kind: 'Gallery', at: [51.5046, -0.175] },
  { name: 'South London Gallery', kind: 'Gallery', at: [51.4742, -0.0799] },
  { name: 'Tate Britain', kind: 'Gallery', at: [51.4911, -0.1278] },
  { name: 'Tate Modern', kind: 'Gallery', at: [51.5076, -0.0994] },
  { name: 'The King’s Gallery', kind: 'Gallery', at: [51.4994, -0.1428] },
  { name: 'Wallace Collection', kind: 'Gallery', at: [51.5175, -0.153] },
  { name: 'White Cube Bermondsey', kind: 'Gallery', at: [51.4994, -0.0813] },
  { name: 'Whitechapel Gallery', kind: 'Gallery', at: [51.5161, -0.0701] },
  { name: 'William Morris Gallery', kind: 'Gallery', at: [51.5913, -0.0202] },
  { name: 'Bank of England Museum', kind: 'Museum', at: [51.5141, -0.0873] },
  { name: 'British Library', kind: 'Museum', at: [51.53, -0.1277] },
  { name: 'British Museum', kind: 'Museum', at: [51.5194, -0.127] },
  { name: 'Charles Dickens Museum', kind: 'Museum', at: [51.5236, -0.1163] },
  { name: 'Churchill War Rooms', kind: 'Museum', at: [51.5022, -0.1293] },
  { name: 'Cutty Sark', kind: 'Museum', at: [51.4828, -0.0096] },
  { name: 'Design Museum', kind: 'Museum', at: [51.4996, -0.1997] },
  { name: 'Fashion and Textile Museum', kind: 'Museum', at: [51.5015, -0.0818] },
  { name: 'Foundling Museum', kind: 'Museum', at: [51.5253, -0.1212] },
  { name: 'Freud Museum', kind: 'Museum', at: [51.5484, -0.1777] },
  { name: 'Garden Museum', kind: 'Museum', at: [51.4951, -0.1202] },
  { name: 'Hampton Court Palace', kind: 'Museum', at: [51.4036, -0.3378] },
  { name: 'Horniman Museum', kind: 'Museum', at: [51.4407, -0.0608] },
  { name: 'Imperial War Museum', kind: 'Museum', at: [51.4958, -0.1087] },
  { name: 'Kensington Palace', kind: 'Museum', at: [51.5058, -0.1877] },
  { name: 'London Museum Docklands', kind: 'Museum', at: [51.5075, -0.0238] },
  { name: 'London Transport Museum', kind: 'Museum', at: [51.512, -0.1215] },
  { name: 'Museum of the Home', kind: 'Museum', at: [51.5317, -0.0766] },
  { name: 'National Maritime Museum', kind: 'Museum', at: [51.4809, -0.0055] },
  { name: 'Natural History Museum', kind: 'Museum', at: [51.4967, -0.1764] },
  { name: 'Postal Museum', kind: 'Museum', at: [51.5248, -0.114] },
  { name: 'Royal Observatory Greenwich', kind: 'Museum', at: [51.4769, -0.0005] },
  { name: 'Science Museum', kind: 'Museum', at: [51.4978, -0.1745] },
  { name: 'Sherlock Holmes Museum', kind: 'Museum', at: [51.5238, -0.1586] },
  { name: 'Sir John Soane’s Museum', kind: 'Museum', at: [51.517, -0.1174] },
  { name: 'Tower of London', kind: 'Museum', at: [51.5081, -0.0759] },
  { name: 'V&A East Storehouse', kind: 'Museum', at: [51.5467, -0.0222] },
  { name: 'V&A South Kensington', kind: 'Museum', at: [51.4966, -0.1722] },
  { name: 'Wellcome Collection', kind: 'Museum', at: [51.5259, -0.1339] },
  { name: 'Young V&A', kind: 'Museum', at: [51.5291, -0.0553] },
]

/** Common short names → the full name above. */
export const OUTING_ALIASES: Record<string, string> = {
  nhm: 'Natural History Museum',
  'natural history': 'Natural History Museum',
  'v and a': 'V&A South Kensington',
  'victoria and albert museum': 'V&A South Kensington',
  'v and a museum': 'V&A South Kensington',
  'v and a east': 'V&A East Storehouse',
  'museum of childhood': 'Young V&A',
  'v and a museum of childhood': 'Young V&A',
  npg: 'National Portrait Gallery',
  ica: 'Institute of Contemporary Arts',
  'royal academy': 'Royal Academy of Arts',
  hayward: 'Hayward Gallery',
  courtauld: 'Courtauld Gallery',
  serpentine: 'Serpentine Galleries',
  'serpentine gallery': 'Serpentine Galleries',
  saatchi: 'Saatchi Gallery',
  whitechapel: 'Whitechapel Gallery',
  'queens gallery': 'The King’s Gallery',
  'queens gallery buckingham palace': 'The King’s Gallery',
  'kings gallery buckingham palace': 'The King’s Gallery',
  iwm: 'Imperial War Museum',
  'iwm london': 'Imperial War Museum',
  'imperial war museum london': 'Imperial War Museum',
  horniman: 'Horniman Museum',
  'horniman museum and gardens': 'Horniman Museum',
  'transport museum': 'London Transport Museum',
  'museum of london docklands': 'London Museum Docklands',
  'royal observatory': 'Royal Observatory Greenwich',
  'geffrye museum': 'Museum of the Home',
  'hampton court': 'Hampton Court Palace',
  'sir john soane museum': 'Sir John Soane’s Museum',
  'dickens museum': 'Charles Dickens Museum',
}

const KIND_BY_NAME = new Map(LONDON_OUTINGS.map((o) => [normKey(o.name), o.kind]))
/** Gallery or Museum for a known London place, so typing its name can pick the right kind. */
export const knownPlaceKind = (name: string) => KIND_BY_NAME.get(normKey(name)) ?? null
