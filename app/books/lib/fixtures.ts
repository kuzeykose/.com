import type { Book } from './map'

export const FIXTURE_BOOKS: Book[] = [
  {
    id: 'fixture-ddia',
    title: 'Designing Data-Intensive Applications',
    author: 'Martin Kleppmann',
    status: 'Reading',
    currentPage: 80,
    totalPages: 611,
    finishedDate: null,
    coverKind: 'external',
    coverUrl: '/books/ddia-cover.jpg',
    spineKind: 'external',
    spineUrl: '/books/ddia-spine.webp',
    spineAspect: 1389 / 92,
  },
  {
    id: 'fixture-sdi-1',
    title: "System Design Interview – An Insider's Guide",
    author: 'Alex Xu',
    status: 'Finished',
    currentPage: null,
    totalPages: null,
    finishedDate: null,
    coverKind: 'external',
    coverUrl: '/books/sdi-1-cover.jpg',
    spineKind: 'external',
    spineUrl: '/books/sdi-1-spine.webp',
    spineAspect: 1346 / 72,
  },
  {
    id: 'fixture-sdi-2',
    title: "System Design Interview – An Insider's Guide: Volume 2",
    author: 'Alex Xu & Sahn Lam',
    status: 'Finished',
    currentPage: null,
    totalPages: null,
    finishedDate: null,
    coverKind: 'external',
    coverUrl: '/books/sdi-2-cover.jpg',
    spineKind: 'external',
    spineUrl: '/books/sdi-2-spine.webp',
    spineAspect: 1569 / 90,
  },
]

export function fixtureBooksEnabled() {
  return process.env.BOOKS_FIXTURE === '1'
}
