import { coverSrc, spineSrc, type Book } from './map'

export type Cloth = {
  id: string
  cloth: string
  ink: string
  muted: string
  band: string
  foil: string
}

export type Face = 'sans' | 'serif' | 'mono'

export type Treatment = {
  id: string
  titleFace: Face
  authorFace: Face
  titleTransform: 'none' | 'uppercase'
  tracking: number
  layout: 'plain' | 'author-head' | 'author-foot' | 'banded' | 'rules' | 'mono'
  mark: 'dot' | 'diamond' | 'lines' | 'letter' | 'rule'
}

export type StyledBook = {
  book: Book
  width: number
  height: number
  cloth: Cloth
  treatment: Treatment
  head: [string, string]
  cover: string | null
  spine: string | null
  lean: boolean
}

const CLOTHS: Cloth[] = [
  { id: 'navy', cloth: '#1c2a45', ink: '#f3ead8', muted: '#c9bba3', band: '#c4a35a', foil: '#d4b87a' },
  { id: 'burgundy', cloth: '#6a2432', ink: '#f4e6d0', muted: '#d8c3a8', band: '#1c2a45', foil: '#d4b87a' },
  { id: 'forest', cloth: '#2a4738', ink: '#e7efe4', muted: '#c3d2c4', band: '#c4a35a', foil: '#d6c08a' },
  { id: 'charcoal', cloth: '#2a2a2a', ink: '#ece8e0', muted: '#c2bbb0', band: '#6a2432', foil: '#c9b48a' },
  { id: 'sand', cloth: '#cbb89a', ink: '#2a2118', muted: '#5a4a38', band: '#6a2432', foil: '#7a5a28' },
  { id: 'terracotta', cloth: '#8c3c2c', ink: '#f6e8d8', muted: '#e0c8b0', band: '#2a2118', foil: '#d4b87a' },
  { id: 'olive', cloth: '#58562f', ink: '#efe9d4', muted: '#d0c9ae', band: '#2a2118', foil: '#c9b48a' },
  { id: 'slate', cloth: '#3d4e62', ink: '#e8eef4', muted: '#c3ced8', band: '#c4a35a', foil: '#d4b87a' },
  { id: 'bone', cloth: '#e4d9c4', ink: '#2c2416', muted: '#5c4e3a', band: '#2a4738', foil: '#7a5a28' },
  { id: 'teal', cloth: '#1d3d40', ink: '#dcecea', muted: '#b5cdc8', band: '#c4a35a', foil: '#d4b87a' },
  { id: 'aubergine', cloth: '#3c2a3e', ink: '#f0e4ea', muted: '#d3c0c8', band: '#c4a35a', foil: '#d4b87a' },
  { id: 'steel', cloth: '#5a5d64', ink: '#f2f2f0', muted: '#d0d0cc', band: '#1c2a45', foil: '#d4b87a' },
]

const TREATMENTS: Treatment[] = [
  { id: 'serif-plain', titleFace: 'serif', authorFace: 'serif', titleTransform: 'none', tracking: 0.04, layout: 'plain', mark: 'rule' },
  { id: 'sans-caps', titleFace: 'sans', authorFace: 'sans', titleTransform: 'uppercase', tracking: 0.14, layout: 'author-foot', mark: 'dot' },
  { id: 'mono', titleFace: 'mono', authorFace: 'mono', titleTransform: 'uppercase', tracking: 0.1, layout: 'mono', mark: 'lines' },
  { id: 'banded', titleFace: 'sans', authorFace: 'serif', titleTransform: 'uppercase', tracking: 0.12, layout: 'banded', mark: 'letter' },
  { id: 'rules', titleFace: 'serif', authorFace: 'sans', titleTransform: 'none', tracking: 0.06, layout: 'rules', mark: 'diamond' },
  { id: 'author-head', titleFace: 'serif', authorFace: 'sans', titleTransform: 'uppercase', tracking: 0.08, layout: 'author-head', mark: 'dot' },
]

const HEADBANDS: [string, string][] = [
  ['#7a1f1f', '#d4b87a'],
  ['#1c2a45', '#ece8e0'],
  ['#2a4738', '#d4b87a'],
  ['#6a2432', '#e4d9c4'],
  ['#2a2a2a', '#c4a35a'],
  ['#8c3c2c', '#ece8e0'],
]

const HEIGHTS = {
  compact: 160,
  trade: 184,
  hardcover: 210,
} as const

/** Board height for photographic spines. Width follows the image aspect. */
export const PHOTO_SPINE_HEIGHT = 292
const DEFAULT_PHOTO_ASPECT = 16

export function hashString(input: string) {
  let hash = 2166136261
  for (let i = 0; i < input.length; i++) {
    hash ^= input.charCodeAt(i)
    hash = Math.imul(hash, 16777619)
  }
  return hash >>> 0
}

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value))
}

export function photoSpineSize(book: Book) {
  if (!spineSrc(book)) return null
  const aspect =
    book.spineAspect && book.spineAspect > 4 ? book.spineAspect : DEFAULT_PHOTO_ASPECT
  const width = clamp(Math.round(PHOTO_SPINE_HEIGHT / aspect), 14, 36)
  return { width, height: Math.round(width * aspect) }
}

export function spineWidth(book: Book, hash = hashString(book.id)) {
  const photo = photoSpineSize(book)
  if (photo) return photo.width
  if (book.totalPages != null && book.totalPages > 0) {
    return Math.round(clamp(15 + book.totalPages * 0.048, 16, 40))
  }
  return 18 + (hash % 16)
}

export function spineHeight(book: Book, hash = hashString(book.id)) {
  const photo = photoSpineSize(book)
  if (photo) return photo.height
  const pages = book.totalPages
  let base: number
  if (pages != null && pages > 0) {
    if (pages < 180) base = HEIGHTS.compact
    else if (pages > 380) base = HEIGHTS.hardcover
    else base = HEIGHTS.trade
  } else {
    const bin = hash % 3
    base = bin === 0 ? HEIGHTS.compact : bin === 1 ? HEIGHTS.trade : HEIGHTS.hardcover
  }
  return base + ((hash >>> 8) % 7) - 3
}

function pickAvoiding<T extends { id: string }>(
  items: T[],
  hash: number,
  previousId: string | null
) {
  let index = hash % items.length
  if (previousId && items[index].id === previousId) {
    index = (index + 1 + (hash % (items.length - 1))) % items.length
  }
  return items[index]
}

export function styleBooks(books: Book[]): StyledBook[] {
  let previousCloth: string | null = null
  let previousType: string | null = null

  return books.map((book) => {
    const hash = hashString(book.id + book.title)
    const cloth = pickAvoiding(CLOTHS, hash, previousCloth)
    const treatment = pickAvoiding(TREATMENTS, hash >>> 5, previousType)
    previousCloth = cloth.id
    previousType = treatment.id
    return {
      book,
      width: spineWidth(book, hash),
      height: spineHeight(book, hash),
      cloth,
      treatment,
      head: HEADBANDS[hash % HEADBANDS.length],
      cover: coverSrc(book),
      spine: spineSrc(book),
      lean: false,
    }
  })
}

const BAY_PAD = 10
const BOOK_GAP = 1
const LEAN_ROOM = 22

export function packShelves(items: StyledBook[], shelfWidth: number): StyledBook[][] {
  const inner = Math.max(72, shelfWidth - BAY_PAD * 2)
  const shelves: StyledBook[][] = []
  let current: StyledBook[] = []
  let used = 0

  const finish = (row: StyledBook[], occupied: number) => {
    if (!row.length) return row
    const leftover = inner - occupied
    const last = row[row.length - 1]
    const canLean = row.length > 2 && leftover > LEAN_ROOM && !last.spine
    return row.map((item, index) =>
      index === row.length - 1 ? { ...last, lean: canLean } : { ...item, lean: false }
    )
  }

  for (const item of items) {
    const width = item.width + BOOK_GAP
    if (current.length && used + width > inner) {
      shelves.push(finish(current, used))
      current = []
      used = 0
    }
    current.push(item)
    used += width
  }
  if (current.length) shelves.push(finish(current, used))
  return shelves
}

export function shelfMaxHeight(row: StyledBook[]) {
  return row.reduce((max, item) => Math.max(max, item.height), HEIGHTS.trade)
}

export function faceStack(face: Face) {
  if (face === 'mono') {
    return 'var(--font-geist-mono), ui-monospace, "SFMono-Regular", Menlo, monospace'
  }
  if (face === 'serif') {
    return '"Iowan Old Style", "Palatino Linotype", Palatino, Georgia, "Times New Roman", serif'
  }
  return 'var(--font-geist-sans), ui-sans-serif, system-ui, sans-serif'
}

export function fitSpineType(
  title: string,
  height: number,
  width: number,
  tracking: number,
  showAuthor: boolean
) {
  const available = height - (showAuthor ? 52 : 34)
  const chars = Math.max(title.length, 1)
  const max = width >= 28 ? 11 : width >= 22 ? 10 : 8
  let size = Math.min(max, available / (chars * (1 + tracking)))
  size = clamp(size, 6.5, max)
  let track = tracking
  if (size * (1 + track) * chars > available) {
    track = Math.max(0, available / (size * chars) - 1)
  }
  return { size: Math.round(size * 10) / 10, track: Math.round(track * 100) / 100 }
}
