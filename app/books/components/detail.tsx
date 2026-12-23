import {
  formatFinishedMonthYear,
  progressSlash,
} from '../lib/map'
import type { StyledBook } from '../lib/shelf'
import { CraftedCover } from './crafted-cover'

export function BookDetail({
  item,
  onClose,
}: {
  item: StyledBook
  onClose: () => void
}) {
  const { book, cloth } = item
  const meta =
    book.status === 'Reading'
      ? progressSlash(book.currentPage, book.totalPages)
      : book.finishedDate
        ? formatFinishedMonthYear(book.finishedDate)
        : null

  return (
    <div className="book-detail" role="region" aria-label={book.title} id="book-detail">
      {item.cover ? (
        // Notion-proxied or external cover.
        // eslint-disable-next-line @next/next/no-img-element
        <img src={item.cover} alt="" width={52} height={78} />
      ) : (
        <CraftedCover
          className="crafted-thumb"
          title={book.title}
          author={book.author}
          cloth={cloth}
        />
      )}
      <div className="min-w-0">
        <div className="detail-title text-neutral-900 dark:text-neutral-100">{book.title}</div>
        {book.author ? <div className="detail-author">{book.author}</div> : null}
        {meta ? <div className="detail-meta">{meta}</div> : null}
      </div>
      <button type="button" className="detail-close" onClick={onClose} aria-label="Close">
        <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
          <path
            d="M3 3l8 8M11 3l-8 8"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </svg>
      </button>
    </div>
  )
}
