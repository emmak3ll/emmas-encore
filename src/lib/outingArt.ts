/**
 * Poster art for exhibitions, galleries and museums, in the same flat style as showArt.ts: a 100×100 box and the
 * poster's three colours. The drawing comes from the best match, in order: a well-known London place (a diplodocus
 * for the Natural History Museum), a subject in the title ("Van Gogh" gets sunflowers), the type (Photography,
 * Fashion…), then the kind itself. These evoke a place or subject; they never copy a logo or an artwork.
 */
import { normKey } from './format'
import { outingKind, type Outing } from './outings'
import { circ, ell, f1, g, ln, p, range, rect, ring, sparkle, type Art } from './showArt'

// ——— Kinds ———

/** A landscape in a chunky gilt frame, hanging from its wire. */
const frame: Art = ({ fill, accent, bg }) =>
  ln('M28 22L50 6L72 22', accent, 2.5) +
  circ(50, 6, 3.5, accent) +
  rect(8, 20, 84, 68, fill, 3) +
  rect(17, 29, 66, 50, bg) +
  circ(66, 43, 7, accent) +
  p('M17 79V66L36 46L52 64L62 55L83 72V79Z', fill) +
  ln('M9.500 21.500L16 28M90.500 21.500L84 28M9.500 86.500L16 80M90.500 86.500L84 80', bg, 1.5)

/** A columned museum front with steps. */
const portico: Art = ({ fill, accent, bg }) =>
  p('M50 8L94 32H6Z', fill) +
  circ(50, 23, 5, accent) +
  rect(10, 35, 80, 6, accent) +
  [16, 34, 56, 74].map((x) => rect(x, 43, 10, 34, fill) + ln(`M${x + 3.5} 47V73M${x + 6.5} 47V73`, bg, 1)).join('') +
  rect(10, 79, 80, 5, accent) +
  rect(4, 86, 92, 7, fill)

/** A great jewel on a plinth behind a rope: something worth queuing for. */
const exhibit: Art = ({ fill, accent, bg }) =>
  p('M34 10H66L78 24L50 50L22 24Z', accent) +
  ln('M24 24H76M34 10L42 24L50 48L58 24L66 10M42 24L50 10L58 24', bg, 1.8) +
  rect(30, 52, 40, 6, fill, 1) +
  rect(34, 58, 32, 34, fill) +
  rect(42, 68, 16, 9, bg, 1) +
  ln('M10 62V92M90 62V92', accent, 4) +
  circ(10, 58, 4.5, accent) +
  circ(90, 58, 4.5, accent) +
  ln('M10 66Q21 84 32 68M68 68Q79 84 90 66', accent, 3)

// ——— Types and subjects ———

const palette: Art = ({ fill, accent, bg }) =>
  p('M48 14C22 14 6 32 6 54C6 76 24 88 44 88C56 88 54 78 52 72C50 64 56 60 66 60H76C88 60 92 52 90 42C86 24 70 14 48 14Z', fill) +
  circ(28, 40, 7, accent) +
  circ(46, 29, 6, bg) +
  circ(66, 34, 7, accent) +
  circ(24, 60, 6, bg) +
  ln('M60 94L92 66', accent, 4) +
  p('M92 66L99 56L96 70Z', accent)

const abstract: Art = ({ fill, accent, bg }) =>
  rect(12, 12, 76, 76, fill) + rect(12, 12, 46, 30, accent) + rect(64, 58, 24, 30, accent) + ln('M61 12V88M12 45H88M34 45V88M61 66H88', bg, 5)

const camera: Art = ({ fill, accent, bg }) =>
  p('M34 30L40 18H60L66 30Z', accent) +
  rect(8, 28, 84, 54, fill, 8) +
  circ(50, 55, 20, bg) +
  circ(50, 55, 14, accent) +
  circ(50, 55, 7, bg) +
  rect(74, 36, 11, 6, bg, 2) +
  rect(16, 23, 12, 6, accent, 2)

const dress: Art = ({ fill, accent, bg }) =>
  p('M38 10L42 24H58L62 10L67 13L64 32L59 44L84 84Q50 96 16 84L41 44L36 32L33 13Z', fill) +
  rect(40, 41, 20, 6, accent, 2) +
  ln('M44 52L34 85M50 52V88M56 52L66 85', bg, 1.8) +
  sparkle(84, 26, 8, accent) +
  sparkle(16, 42, 6, accent)

const chair: Art = ({ fill, accent }) =>
  p('M26 8H62Q68 8 68 16L70 50H24L22 14Q22 8 26 8Z', fill) +
  p('M20 52H76Q82 52 80 60H18Q14 52 20 52Z', accent) +
  ln('M26 62L16 94M70 62L84 94M38 62L42 88M60 62L56 88', fill, 4)

const vase: Art = ({ fill, accent, bg }) =>
  rect(36, 6, 28, 6, accent, 2) +
  p('M41 12H59V24C76 32 82 46 74 62C68 74 60 80 60 88H40C40 80 32 74 26 62C18 46 24 32 41 24Z', fill) +
  ln('M40 16C22 12 14 28 25 36M60 16C78 12 86 28 75 36', fill, 4) +
  rect(34, 88, 32, 6, accent, 2) +
  ln('M26 42H33V50H40V42H47V50H54V42H61V50H68V42H75', bg, 2.2) +
  ln('M30 60H70', accent, 3)

const atom: Art = ({ fill, accent }) =>
  [0, 60, 120]
    .map((r) => `<ellipse cx="50" cy="50" rx="43" ry="16" fill="none" stroke="${fill}" stroke-width="4" transform="rotate(${r} 50 50)"/>`)
    .join('') +
  circ(50, 50, 8, accent) +
  circ(93, 50, 5, accent) +
  circ(28.5, 12.8, 5, accent) +
  circ(28.5, 87.2, 5, accent)

const bust: Art = ({ fill, accent, bg }) =>
  p('M34 34C32 16 44 8 54 9C68 10 74 22 71 34L75 44L70 46C71 56 66 60 59 59V68C72 70 80 76 82 84H18C20 76 30 70 41 68V56C36 50 34 42 34 34Z', fill) +
  ln('M35 30C42 34 46 26 52 28S62 24 70 26', accent, 4) +
  ell(60, 36, 3.5, 2, bg) +
  rect(28, 86, 44, 8, accent, 1)

const ammonite: Art = ({ fill, accent, bg }) =>
  circ(50, 50, 42, fill) +
  ln('M50 50C50 45 57 45 57 51C57 60 43 61 41 50C39 36 56 31 65 42C77 58 60 76 43 72C20 66 19 36 37 24C60 10 86 26 88 50', bg, 4) +
  range(9)
    .map((i) => {
      const a = ((i * 36 - 40) * Math.PI) / 180
      return ln(`M${f1(50 + 34 * Math.cos(a))} ${f1(50 + 34 * Math.sin(a))}L${f1(50 + 40 * Math.cos(a))} ${f1(50 + 40 * Math.sin(a))}`, accent, 3)
    })
    .join('')

const bus: Art = ({ fill, accent, bg }) =>
  rect(8, 14, 84, 64, fill, 7) +
  [14, 33, 52, 71].map((x) => rect(x, 22, 15, 14, bg, 2)).join('') +
  rect(8, 41, 84, 5, accent) +
  [14, 33, 52].map((x) => rect(x, 51, 15, 13, bg, 2)).join('') +
  rect(72, 51, 14, 27, bg, 2) +
  circ(27, 80, 10, accent) +
  circ(64, 80, 10, accent) +
  circ(27, 80, 4, bg) +
  circ(64, 80, 4, bg)

const townhouse: Art = ({ fill, accent, bg }) =>
  p('M14 34L50 10L86 34Z', accent) +
  rect(70, 10, 8, 16, accent) +
  rect(18, 36, 64, 54, fill) +
  [25, 43, 61].map((x) => rect(x, 42, 14, 15, bg, 1) + ln(`M${x + 7} 42V57`, fill, 1.5)).join('') +
  rect(25, 65, 14, 15, bg, 1) +
  rect(61, 65, 14, 15, bg, 1) +
  p('M43 90V71A7 7 0 0 1 57 71V90Z', accent) +
  circ(53.5, 80, 1.4, bg) +
  rect(12, 90, 76, 5, accent)

/** A mirrored room of lights. */
const lights: Art = ({ fill, accent }) =>
  range(5)
    .map((r) =>
      range(5)
        .map((c) => circ(12 + c * 19, 12 + r * 19, [3, 5.5, 8, 5.5, 3][c] * [0.7, 0.9, 1, 0.9, 0.7][r], (r + c) % 2 ? accent : fill))
        .join(''),
    )
    .join('')

const sunflowers: Art = ({ fill, accent, bg }) =>
  ln('M36 46V66M62 32V66M72 56L58 70', fill, 3) +
  [
    [34, 36, 1],
    [62, 24, 0.95],
    [74, 52, 0.75],
  ]
    .map(([x, y, s]) => g(`translate(${x} ${y}) scale(${s})`, ring(0, 0, 12, 13, 3.6, 8, accent) + circ(0, 0, 8.5, fill) + circ(0, 0, 4, bg)))
    .join('') +
  p('M34 64H70L66 94H38Z', fill) +
  ln('M36 76H68', bg, 2.5)

const waterLilies: Art = ({ fill, accent, bg }) =>
  p('M6 44Q50 4 94 44L88 48Q50 16 12 48Z', accent) +
  ln('M26 32V40M38 24V33M50 22V30M62 24V33M74 32V40', accent, 3) +
  ell(34, 66, 26, 9, fill) +
  ell(74, 82, 20, 7, fill) +
  p('M34 66L54 58L58 64Z', bg) +
  p('M74 82L92 76L94 81Z', bg) +
  p('M34 64C22 60 20 50 22 46C28 48 31 52 34 46C37 52 40 48 46 46C48 50 46 60 34 64Z', accent) +
  p('M74 80C66 77 65 70 66 67C70 69 72 71 74 67C76 71 78 69 82 67C83 70 82 77 74 80Z', accent)

const pyramids: Art = ({ fill, accent, bg }) =>
  circ(76, 24, 12, accent) +
  p('M40 20L78 84H2Z', fill) +
  p('M40 20L54 84H78Z', bg, ' opacity="0.35"') +
  p('M74 48L98 84H54Z', accent) +
  rect(2, 86, 96, 5, fill) +
  ln('M28 48H46M20 62H50M12 75H53', bg, 1.6)

const diplodocus: Art = ({ fill, accent, bg }) =>
  p(
    'M4 30C5 24 13 22 18 26C26 34 29 47 38 49C52 45 64 48 72 57C80 64 90 62 98 52C94 69 84 74 75 71L77 88H69L65 73C58 75 51 75 46 73L43 88H35L34 69C25 62 21 47 14 35L6 35Z',
    fill,
  ) +
  circ(12, 28.5, 1.5, bg) +
  ln('M42 54L41 66M50 52V68M58 53L59 67M66 57L67 68', bg, 2.2) +
  rect(8, 89, 84, 5, accent, 2)

const rocket: Art = ({ fill, accent, bg }) =>
  g(
    'rotate(35 50 50)',
    p('M50 4C64 16 67 36 65 66H35C33 36 36 16 50 4Z', fill) +
      circ(50, 34, 8, accent) +
      circ(50, 34, 4, bg) +
      p('M35 48L22 68V76L36 66ZM65 48L78 68V76L64 66Z', accent) +
      p('M41 69H59L50 92Z', accent),
  ) +
  sparkle(18, 22, 7, accent) +
  sparkle(84, 76, 6, fill)

const pumpkin: Art = ({ fill, accent, bg }) =>
  p('M46 26C46 16 50 10 58 8L60 14C55 16 54 20 54 26Z', accent) +
  ell(26, 58, 20, 28, fill) +
  ell(74, 58, 20, 28, fill) +
  ell(50, 58, 20, 33, fill) +
  ln('M37 33C30 48 30 68 37 84M63 33C70 48 70 68 63 84', bg, 2) +
  [
    [50, 38, 3],
    [50, 50, 4.5],
    [50, 64, 5],
    [50, 78, 3.5],
    [24, 44, 2.5],
    [22, 56, 4],
    [24, 70, 3],
    [76, 44, 2.5],
    [78, 56, 4],
    [76, 70, 3],
  ]
    .map(([x, y, r]) => circ(x, y, r, bg))
    .join('')

const ship: Art = ({ fill, accent, bg }) =>
  ln('M28 12V72M50 6V72M72 12V72', fill, 3) +
  [
    [28, 18],
    [50, 12],
    [72, 18],
  ]
    .map(([x, y]) =>
      [0, 17, 34]
        .map((d, i) => p(`M${x - 8 - i} ${y + d}H${x + 8 + i}Q${x + 11 + i} ${y + d + 8} ${x + 8 + i} ${y + d + 14}H${x - 8 - i}Z`, accent))
        .join(''),
    )
    .join('') +
  p('M4 70L96 66L84 86H16Z', fill) +
  ln('M12 77H88', bg, 2) +
  ln('M4 94q8-5 16 0t16 0 16 0 16 0 16 0 12 0', accent, 3)

const butterfly: Art = ({ fill, accent, bg }) =>
  p('M48 48C40 20 14 10 8 22C4 34 14 52 48 54ZM52 48C60 20 86 10 92 22C96 34 86 52 52 54Z', fill) +
  p('M48 56C28 54 16 66 22 78C30 90 46 78 48 58ZM52 56C72 54 84 66 78 78C70 90 54 78 52 58Z', accent) +
  ell(50, 54, 3.5, 22, bg) +
  ln('M49 33Q44 22 38 20M51 33Q56 22 62 20', fill, 2) +
  circ(24, 30, 5, bg) +
  circ(76, 30, 5, bg)

// ——— Places ———

const rosettaStone: Art = ({ fill, accent, bg }) =>
  p('M24 18L60 8L78 26L80 84H18L16 34Z', fill) +
  range(4)
    .map((i) => ln(`M${26 + (i % 2) * 2} ${26 + i * 5}H${[58, 64, 70, 72][i]}`, bg, 2, ' stroke-dasharray="3 4"'))
    .join('') +
  range(4)
    .map((i) => ln(`M25 ${48 + i * 4.5}H73`, bg, 1.8, ' stroke-dasharray="7 3"'))
    .join('') +
  range(4)
    .map((i) => ln(`M25 ${68 + i * 4}H74`, bg, 1.6, ' stroke-dasharray="2 2.500"'))
    .join('') +
  rect(12, 86, 76, 7, accent, 1)

const powerStation: Art = ({ fill, accent, bg }) =>
  p('M43 6H57V50H43Z', accent) +
  ln('M47 12V46M53 12V46', bg, 1.6) +
  rect(4, 50, 92, 36, fill) +
  rect(8, 43, 84, 6, accent) +
  [12, 22, 32, 64, 74, 84].map((x) => rect(x, 56, 4, 24, bg)).join('') +
  rect(43, 62, 14, 24, bg) +
  ln('M4 94q8-5 16 0t16 0 16 0 16 0 16 0 12 0', accent, 3)

const portrait: Art = ({ fill, accent, bg }) =>
  ell(50, 50, 38, 45, fill) +
  ell(50, 50, 31, 38, bg) +
  circ(50, 40, 12, fill) +
  p('M27 74C28 60 38 55 50 55S72 60 73 74C67 83 59 88 50 88S33 83 27 74Z', accent) +
  p('M36 40C34 24 44 22 50 22S66 24 64 40C60 34 56 32 50 32S40 34 36 40Z', accent)

const castle: Art = ({ fill, accent, bg }) =>
  [10, 76].map((x) => rect(x, 28, 14, 62, fill) + p(`M${x - 1} 28L${x + 7} 12L${x + 15} 28Z`, accent) + rect(x + 5, 38, 4, 9, bg, 2)).join('') +
  [30, 60].map((x) => rect(x, 20, 10, 24, fill) + p(`M${x - 1} 20L${x + 5} 6L${x + 11} 20Z`, accent)).join('') +
  p('M24 44V38H31V44H37V38H44V44H56V38H63V44H69V38H76V44V90H24Z', fill) +
  p('M40 90V72A10 10 0 0 1 60 72V90Z', bg) +
  rect(34, 52, 5, 10, bg, 2) +
  rect(61, 52, 5, 10, bg, 2) +
  rect(4, 90, 92, 5, accent)

const telescope: Art = ({ fill, accent, bg }) =>
  g(
    'rotate(-28 50 44)',
    rect(10, 36, 34, 14, fill, 2) +
      rect(44, 33, 40, 20, fill, 2) +
      rect(84, 30, 7, 26, accent, 2) +
      rect(40, 32, 6, 22, accent) +
      ln('M50 39H78', bg, 2),
  ) +
  ln('M50 52L30 94M50 52V92M50 52L70 94', accent, 4) +
  circ(50, 50, 6, fill) +
  sparkle(18, 18, 8, accent) +
  sparkle(42, 10, 5, fill) +
  sparkle(88, 62, 6, fill)

const magnifier: Art = ({ fill, accent, bg }) =>
  circ(40, 40, 32, fill) +
  circ(40, 40, 24, bg) +
  g('rotate(45 40 40)', rect(72, 34, 34, 12, accent, 5)) +
  // A fingerprint under the glass.
  ln('M40 42V50M33 50V41A7 7 0 0 1 47 41V49M26 46V41A14 14 0 0 1 54 41V46', accent, 3)

const couch: Art = ({ fill, accent, bg }) =>
  p('M8 32C8 22 24 20 28 32L34 54H88Q94 54 94 60V74H8Z', fill) +
  p('M14 36C22 32 30 38 32 46L34 54H16Z', accent) +
  ln('M40 62H88M14 62H32', bg, 2, ' stroke-dasharray="5 5"') +
  rect(8, 74, 86, 5, accent) +
  ln('M16 80V90M86 80V90', accent, 5)

const walrus: Art = ({ fill, accent, bg }) =>
  p('M20 92C12 60 22 20 50 18C78 20 88 60 80 92Z', fill) +
  circ(39, 38, 3.5, bg) +
  circ(61, 38, 3.5, bg) +
  p('M41 60H48L45 86ZM52 60H59L55 86Z', accent) +
  ell(40, 55, 12, 9, fill) +
  ell(60, 55, 12, 9, fill) +
  ell(50, 48, 6, 4, bg) +
  [34, 40, 60, 66].map((x) => circ(x, 55, 1.3, bg) + circ(x + (x < 50 ? 3 : -3), 59, 1.3, bg)).join('') +
  ln('M28 56L14 52M28 60L14 62M72 56L86 52M72 60L86 62', accent, 1.8)

const bowler: Art = ({ fill, accent, bg }) =>
  p('M24 44C24 18 34 10 50 10S76 18 76 44Z', fill) +
  rect(24, 36, 52, 9, accent) +
  p('M6 42Q50 56 94 42Q92 56 50 56T6 42Z', fill) +
  rect(26, 72, 44, 9, accent, 4) +
  rect(62, 72, 8, 9, bg) +
  ln('M78 74q6-5 2-10t4-9', fill, 2.5)

const postbox: Art = ({ fill, accent, bg }) =>
  p('M26 22C26 10 38 6 50 6S74 10 74 22Z', fill) +
  rect(22, 21, 56, 7, accent, 2) +
  rect(27, 28, 46, 56, fill) +
  rect(34, 35, 32, 5, bg, 2) +
  rect(39, 47, 22, 18, accent, 1) +
  ln('M43 52H57M43 56H57M43 60H52', bg, 1.6) +
  ln('M31 72H69', bg, 1.6) +
  rect(22, 84, 56, 9, accent, 2)

const books: Art = ({ fill, accent, bg }) =>
  rect(12, 74, 76, 15, fill, 2) +
  rect(18, 58, 66, 14, accent, 2) +
  rect(14, 42, 70, 14, fill, 2) +
  ln('M22 74V89M78 74V89M24 42V56M74 42V56', bg, 2) +
  p('M50 36C42 28 30 26 20 28V10C30 8 42 10 50 18C58 10 70 8 80 10V28C70 26 58 28 50 36Z', accent) +
  ln('M50 19V34', bg, 2)

const helmet: Art = ({ fill, accent, bg }) =>
  p('M30 40C30 14 70 14 70 40V66L60 84H40L30 66Z', fill) +
  p('M47 20C44 8 56 -2 84 8C76 12 72 18 58 22Z', accent) +
  p('M32 42H68V49H32Z', bg) +
  ln('M50 50V82M38 60V70M44 60V74M56 60V74M62 60V70', bg, 2) +
  p('M22 94C24 86 32 84 40 84H60C68 84 76 86 78 94Z', accent)

const flower: Art = ({ fill, accent, bg }) =>
  ln('M50 46V94', accent, 4) +
  p('M50 82C36 82 28 74 26 62C40 62 50 70 50 82ZM50 74C64 74 72 66 74 54C60 54 50 62 50 74Z', accent) +
  ring(50, 32, 6, 15, 9, 13, fill) +
  circ(50, 32, 8, accent) +
  circ(50, 32, 3, bg)

/** A crown over a column, for the museum named after a queen and her prince. */
const crownAndPillar: Art = ({ fill, accent, bg }) =>
  p('M26 40L20 14L36 26L50 8L64 26L80 14L74 40Z', accent) +
  circ(20, 12, 3.5, fill) +
  circ(50, 7, 3.5, fill) +
  circ(80, 12, 3.5, fill) +
  rect(26, 44, 48, 7, fill, 1) +
  rect(33, 51, 34, 34, fill) +
  ln('M41 55V81M50 55V81M59 55V81', bg, 2.4) +
  rect(24, 86, 52, 8, accent, 1)

const PLACES: Record<string, Art> = {
  'natural history museum': diplodocus,
  'british museum': rosettaStone,
  'science museum': rocket,
  'v a south kensington': crownAndPillar,
  'tate modern': powerStation,
  'national gallery': sunflowers,
  'national portrait gallery': portrait,
  'photographers gallery': camera,
  'design museum': chair,
  'fashion and textile museum': dress,
  'london transport museum': bus,
  'cutty sark': ship,
  'national maritime museum': ship,
  'tower of london': castle,
  'hampton court palace': castle,
  'royal observatory greenwich': telescope,
  'sherlock holmes museum': magnifier,
  'freud museum': couch,
  'horniman museum': walrus,
  'churchill war rooms': bowler,
  'postal museum': postbox,
  'british library': books,
  'charles dickens museum': books,
  'wallace collection': helmet,
  'garden museum': flower,
  'museum of the home': townhouse,
  'sir john soanes museum': bust,
}

/** Subjects spotted in an exhibition's title. The first match wins. */
const SUBJECTS: [RegExp, Art][] = [
  [/\bvan gogh\b|\bsunflowers?\b/, sunflowers],
  [/\bmonet\b|\bimpressionis(m|ts?)\b|\bwater ?lil(y|ies)\b/, waterLilies],
  [/\bkusama\b/, pumpkin],
  [/\begypt(ian|ians)?\b|\btutankhamun\b|\bpharaohs?\b|\brames(s)?es\b/, pyramids],
  [/\bdinosaurs?\b|\bjurassic\b|\btitanosaurs?\b/, diplodocus],
  [/\bfossils?\b/, ammonite],
  [/\bbutterfl(y|ies)\b|\binsects?\b|\bwildlife\b/, butterfly],
  [/\bphotograph(y|s|er|ers|ic)?\b/, camera],
  [/\bfashion\b|\bcouture\b|\bdress(es)?\b|\bdior\b|\bchanel\b|\bschiaparelli\b|\bmcqueen\b/, dress],
  [/\bspace\b|\bmoon\b|\bcosmonauts?\b|\bastronauts?\b/, rocket],
  [/\bvikings?\b|\bships?\b|\bpirates?\b|\bturner\b/, ship],
  [/\bknights?\b|\barmou?r\b/, helmet],
  [/\broman\b|\bromans\b|\bgree(k|ks|ce)\b|\bpompeii\b/, vase],
  [/\bportraits?\b/, portrait],
  [/\brodin\b|\bsculptures?\b/, bust],
  [/\bflowers?\b|\bbotanical\b|\bgardens?\b/, flower],
]

/** One drawing per type offered in the form (FORMATS in kinds.ts). */
const TYPES: Record<string, Art> = {
  art: palette,
  'modern art': abstract,
  photography: camera,
  sculpture: bust,
  fashion: dress,
  design: chair,
  history: vase,
  'natural history': ammonite,
  science: atom,
  transport: bus,
  'historic house': townhouse,
  immersive: lights,
}

const KINDS: Record<Outing, Art> = { Exhibition: exhibit, Gallery: frame, Museum: portico }

/** The drawing for an exhibition, gallery or museum, or undefined for a show. */
export function outingArt(title: string, category: string, format = ''): Art | undefined {
  const kind = outingKind(category)
  if (!kind) return undefined
  const key = normKey(title)
  const subject = kind === 'Exhibition' ? SUBJECTS.find(([re]) => re.test(key))?.[1] : undefined
  return PLACES[key] ?? subject ?? TYPES[normKey(format)] ?? KINDS[kind]
}

/** Every drawing, by name, for tests and the preview sheet. */
export const OUTING_ART: Record<string, Art> = {
  ...KINDS,
  ...TYPES,
  ...PLACES,
  ...Object.fromEntries(SUBJECTS.map(([re, art]) => [String(re), art])),
}

/** The places with a drawing of their own (normalised names), for tests. */
export const PLACES_WITH_ART = Object.keys(PLACES)
