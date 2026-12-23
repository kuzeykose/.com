import assert from 'node:assert/strict'
import test from 'node:test'
import {
  formatFinishedMonthYear,
  progressSlash,
  sortLibrary,
  type Book,
} from './map.ts'
import { FIXTURE_BOOKS } from './fixtures.ts'
import {
  PHOTO_SPINE_HEIGHT,
  fitSpineType,
  packShelves,
  photoSpineSize,
  spineHeight,
  spineWidth,
  styleBooks,
} from './shelf.ts'

function book(partial: Partial<Book> & Pick<Book, 'id' | 'title' | 'status'>): Book {
  return {
    author: '',
    currentPage: null,
    totalPages: null,
    finishedDate: null,
    coverKind: null,
    coverUrl: null,
    spineKind: null,
    spineUrl: null,
    ...partial,
  }
}

test('spine width follows page count and falls back when pages are missing', () => {
  const thick = book({ id: 'a', title: 'A', status: 'Finished', totalPages: 512 })
  const thin = book({ id: 'b', title: 'B', status: 'Finished', totalPages: 96 })
  const missing = book({ id: 'fixture-winter', title: 'Winter', status: 'Finished' })

  assert.equal(spineWidth(thick), 40)
  assert.equal(spineWidth(thin), 20)
  const fallback = spineWidth(missing)
  assert.ok(fallback >= 18 && fallback <= 33)
  assert.equal(spineWidth(missing), fallback)
})

test('spine height uses compact, trade, and hardcover bands', () => {
  const compact = spineHeight(book({ id: 'c', title: 'C', status: 'Reading', totalPages: 112 }))
  const trade = spineHeight(book({ id: 'd', title: 'D', status: 'Reading', totalPages: 286 }))
  const hard = spineHeight(book({ id: 'e', title: 'E', status: 'Reading', totalPages: 448 }))

  assert.ok(compact < trade && trade < hard)
  assert.ok(compact >= 157 && compact <= 164)
  assert.ok(hard >= 207 && hard <= 214)
})

test('spine type shrinks so the full title fits the board', () => {
  const fitted = fitSpineType('A Field Guide to Fog', 176, 30, 0.14, false)
  assert.ok(fitted.size * (1 + fitted.track) * 20 <= 176 - 34 + 0.5)
  assert.ok(fitted.size >= 6.5)
})

test('neighboring spines do not share cloth or type treatment', () => {
  const books = [
    book({ id: '1', title: 'One', status: 'Reading' }),
    book({ id: '2', title: 'Two', status: 'Finished' }),
    book({ id: '3', title: 'Three', status: 'Finished' }),
    book({ id: '4', title: 'Four', status: 'Finished' }),
  ]
  const styled = styleBooks(books)
  for (let i = 1; i < styled.length; i++) {
    assert.notEqual(styled[i].cloth.id, styled[i - 1].cloth.id)
    assert.notEqual(styled[i].treatment.id, styled[i - 1].treatment.id)
  }
})

test('packShelves wraps to the next board and leans the last book when there is room', () => {
  const styled = styleBooks([
    book({ id: 'p1', title: 'P1', status: 'Reading', totalPages: 340 }),
    book({ id: 'p2', title: 'P2', status: 'Reading', totalPages: 412 }),
    book({ id: 'p3', title: 'P3', status: 'Finished', totalPages: 286 }),
    book({ id: 'p4', title: 'P4', status: 'Finished', totalPages: 176 }),
    book({ id: 'p5', title: 'P5', status: 'Finished', totalPages: 448 }),
  ])
  const packed = packShelves(styled, 90)
  assert.ok(packed.length >= 2)
  assert.equal(
    packed.reduce((sum, row) => sum + row.length, 0),
    styled.length
  )
  const wide = packShelves(styled, 480)
  assert.equal(wide.length, 1)
  assert.equal(wide[0][wide[0].length - 1].lean, true)
  assert.equal(wide[0].slice(0, -1).every((item) => item.lean === false), true)

  const photos = packShelves(styleBooks(FIXTURE_BOOKS), 480)
  assert.equal(photos.length, 1)
  assert.equal(photos[0].every((item) => item.lean === false), true)
})

test('detail copy is page X / Y or finished Month YYYY', () => {
  assert.equal(progressSlash(212, 340), 'page 212 / 340')
  assert.equal(progressSlash(12, null), 'page 12')
  assert.equal(progressSlash(null, null), null)
  assert.equal(formatFinishedMonthYear('2026-10-09'), 'finished October 2026')
  assert.equal(formatFinishedMonthYear('2025-12-28'), 'finished December 2025')
})

test('photographic spines keep native aspect and skip cloth width rules', () => {
  const ddia = FIXTURE_BOOKS.find((item) => item.id === 'fixture-ddia')!
  const sdi1 = FIXTURE_BOOKS.find((item) => item.id === 'fixture-sdi-1')!
  const sdi2 = FIXTURE_BOOKS.find((item) => item.id === 'fixture-sdi-2')!
  const photo = photoSpineSize(ddia)!
  assert.ok(photo.width >= 14 && photo.width <= 36)
  assert.ok(Math.abs(photo.height / photo.width - (ddia.spineAspect ?? 0)) < 0.08)
  assert.ok(photo.height >= PHOTO_SPINE_HEIGHT - 20)
  assert.ok(spineWidth(sdi2) > spineWidth(sdi1))
  assert.equal(styleBooks([ddia])[0].spine, '/books/ddia-spine.webp')
  assert.equal(styleBooks([ddia])[0].cover, '/books/ddia-cover.jpg')

  const cloth = book({ id: 'cloth', title: 'Cloth', status: 'Reading', totalPages: 96 })
  assert.equal(photoSpineSize(cloth), null)
  assert.equal(styleBooks([cloth])[0].spine, null)
})

test('fixture shelf is DDIA currently reading, then the two finished SDI volumes', () => {
  assert.deepEqual(
    sortLibrary(FIXTURE_BOOKS).map((item) => item.id),
    ['fixture-ddia', 'fixture-sdi-1', 'fixture-sdi-2']
  )
})

test('library order is currently reading, then finished newest first', () => {
  const books: Book[] = [
    book({ id: 'f', title: 'Old', status: 'Finished', finishedDate: '2025-01-01' }),
    book({ id: 'r', title: 'Now', status: 'Reading', currentPage: 10, totalPages: 100 }),
    book({ id: 'n', title: 'New', status: 'Finished', finishedDate: '2026-09-01' }),
  ]
  assert.deepEqual(
    sortLibrary(books).map((item) => item.title),
    ['Now', 'New', 'Old']
  )
})
