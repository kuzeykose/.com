import type { Metadata } from 'next'
import { Library } from './components/library'
import { getBooks } from './lib/data'
import { sortLibrary } from './lib/map'

export const revalidate = 3600

export const metadata: Metadata = {
  title: 'Books',
  description: 'What I like to read.',
  robots: {
    index: false,
    follow: false,
    googleBot: {
      index: false,
      follow: false,
    },
  },
}

export default async function Page() {
  const books = sortLibrary(await getBooks())

  return (
    <section>
      <h1 className="font-semibold text-2xl tracking-tighter">Books</h1>
      <p className="text-neutral-600 dark:text-neutral-400 mt-2">
        What I like to read.
      </p>
      <Library books={books} />
    </section>
  )
}
