import { Drama, Laugh, Music, Mic, Footprints, Crown, Ticket, Palette, Frame, Landmark, type LucideIcon } from 'lucide-react'
import { outingKind } from './outings'

// Musicals are logged as Theatre. Exhibition, Gallery and Museum aren't listed: the form always offers them (outings.ts).
export const DEFAULT_CATEGORIES = ['Theatre', 'Comedy', 'Music', 'Dance', 'Opera', 'Other']

/**
 * Category colours, in a fixed order. Validated for colour-blind separation on both the
 * light (#fff) and dark (#2A1A2C) surfaces. Custom categories fold into the neutral "Other" grey.
 */
const COLOURS: Record<string, string> = {
  Theatre: '#E8457A',
  Comedy: '#C98A12',
  Music: '#1C93B0',
  Dance: '#F06A3B',
  Opera: '#A8418F',
  Exhibition: '#7A68E0',
  Gallery: '#2E9C6A',
  Museum: '#94623F',
}
export const OTHER_COLOUR = '#8A7F8C'

const ICONS: Record<string, LucideIcon> = {
  Theatre: Drama,
  Comedy: Laugh,
  Music: Music,
  Dance: Footprints,
  Opera: Crown,
  Exhibition: Palette,
  Gallery: Frame,
  Museum: Landmark,
  Other: Ticket,
}

export function categoryColour(c: string): string {
  return COLOURS[outingKind(c) ?? c] ?? OTHER_COLOUR
}

export function categoryIcon(c: string): LucideIcon {
  return ICONS[outingKind(c) ?? c] ?? (/(stand.?up|comed)/i.test(c) ? Laugh : /(gig|concert|band)/i.test(c) ? Mic : Ticket)
}

const SYNONYMS: [RegExp, string][] = [
  [/^(theat(re|er)|musicals?|plays?|drama|panto(mime)?|cabaret|immersive|show)$/i, 'Theatre'],
  [/^(comedy|stand[\s-]?up|improv|comedian|sketch)$/i, 'Comedy'],
  [/^(music|gigs?|concerts?|orchestra(l)?|classical|jazz|recital|festival)$/i, 'Music'],
  [/^(dance|ballet|contemporary dance)$/i, 'Dance'],
  [/^(opera|operetta)$/i, 'Opera'],
  [/^(other|misc(ellaneous)?)$/i, 'Other'],
]

/** Map imported category text onto Emma's categories; unknown values become their own (title-cased) category. */
export function normaliseCategory(raw: string, fallback = 'Theatre'): string {
  const t = raw.trim()
  if (!t) return fallback
  const outing = outingKind(t)
  if (outing) return outing
  for (const [re, cat] of SYNONYMS) if (re.test(t)) return cat
  return t.replace(/\b\w/g, (c) => c.toUpperCase())
}
