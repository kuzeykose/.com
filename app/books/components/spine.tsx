import type { CSSProperties } from 'react'
import { faceStack, fitSpineType, type StyledBook } from '../lib/shelf'
import { CraftedCover } from './crafted-cover'

function FootMark({ kind, letter }: { kind: StyledBook['treatment']['mark']; letter: string }) {
  if (kind === 'dot') {
    return (
      <svg width="6" height="6" viewBox="0 0 6 6" aria-hidden="true">
        <circle cx="3" cy="3" r="1.7" fill="currentColor" />
      </svg>
    )
  }
  if (kind === 'diamond') {
    return (
      <svg width="7" height="7" viewBox="0 0 7 7" aria-hidden="true">
        <path d="M3.5 0.7 6.3 3.5 3.5 6.3 0.7 3.5Z" fill="currentColor" />
      </svg>
    )
  }
  if (kind === 'lines') {
    return (
      <svg width="8" height="8" viewBox="0 0 8 8" aria-hidden="true">
        <path d="M1 2h6M1 4h6M1 6h6" stroke="currentColor" strokeWidth="1" fill="none" />
      </svg>
    )
  }
  if (kind === 'rule') {
    return (
      <svg width="8" height="6" viewBox="0 0 8 6" aria-hidden="true">
        <path d="M0 3h8" stroke="currentColor" strokeWidth="1" />
      </svg>
    )
  }
  return (
    <span
      style={{
        fontSize: 7,
        letterSpacing: '0.12em',
        fontFamily: faceStack('serif'),
        lineHeight: 1,
      }}
    >
      {letter}
    </span>
  )
}

export function Spine({
  item,
  selected,
  onSelect,
}: {
  item: StyledBook
  selected: boolean
  onSelect: () => void
}) {
  const { book, cloth, treatment, width, height } = item
  const photo = Boolean(item.spine)
  const showAuthor =
    Boolean(book.author) &&
    width >= 22 &&
    book.title.length <= 14 &&
    treatment.layout !== 'banded' &&
    treatment.layout !== 'plain'
  const type = fitSpineType(book.title, height, width, treatment.tracking, showAuthor)
  const letter = (book.author || book.title).replace(/[^A-Za-z]/g, '').slice(0, 1).toUpperCase() || 'K'
  const label = book.author ? `${book.title} by ${book.author}` : book.title

  return (
    <button
      type="button"
      className={`book${item.lean ? ' is-lean' : ''}${selected ? ' is-on' : ''}${
        photo ? ' is-photo' : ''
      }`}
      aria-pressed={selected}
      aria-label={label}
      onClick={onSelect}
      style={
        {
          '--book-w': `${width}px`,
          '--book-h': `${height}px`,
          '--cloth': cloth.cloth,
          '--ink': cloth.ink,
          '--muted': cloth.muted,
          '--band': cloth.band,
          '--foil': cloth.foil,
          '--head-a': item.head[0],
          '--head-b': item.head[1],
          '--title-size': `${type.size}px`,
          '--title-track': `${type.track}em`,
          width,
          height: photo ? height : height + 3,
        } as CSSProperties
      }
    >
      {book.status === 'Reading' ? <span className="bookmark" aria-hidden="true" /> : null}
      {photo ? null : <span className="pages-top" aria-hidden="true" />}
      <span className="book-3d">
        <span className={`spine${photo ? ' is-photo' : ''}`}>
          {photo ? (
            <>
              {/* Local fixture or Notion-proxied photographic spine. */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="spine-photo" src={item.spine!} alt="" />
              <span className="spine-round" aria-hidden="true" />
            </>
          ) : (
            <>
              <svg className="spine-grain" aria-hidden="true" preserveAspectRatio="none">
                <rect width="100%" height="100%" />
              </svg>
              <span className="headband" aria-hidden="true" />
              {treatment.layout === 'rules' ? <span className="spine-rules" aria-hidden="true" /> : null}
              {treatment.layout === 'banded' ? <span className="spine-band" aria-hidden="true" /> : null}
              <span
                className={`lettering${
                  treatment.layout === 'author-foot' || treatment.layout === 'mono'
                    ? ' is-foot'
                    : ' is-center'
                }`}
              >
                {showAuthor && treatment.layout === 'author-head' ? (
                  <span
                    className="spine-author"
                    style={{ fontFamily: faceStack(treatment.authorFace) }}
                  >
                    {book.author}
                  </span>
                ) : null}
                <span
                  className="spine-title"
                  style={{
                    fontFamily: faceStack(treatment.titleFace),
                    textTransform: treatment.titleTransform,
                  }}
                >
                  {book.title}
                </span>
                {showAuthor && treatment.layout !== 'author-head' ? (
                  <span
                    className="spine-author"
                    style={{ fontFamily: faceStack(treatment.authorFace) }}
                  >
                    {book.author}
                  </span>
                ) : null}
              </span>
              <span className="foot-mark" aria-hidden="true">
                <FootMark kind={treatment.mark} letter={letter} />
              </span>
            </>
          )}
        </span>
        <span className="cover-face" aria-hidden="true">
          {item.cover ? (
            // Notion-proxied or external cover.
            // eslint-disable-next-line @next/next/no-img-element
            <img src={item.cover} alt="" />
          ) : (
            <CraftedCover
              className="crafted"
              title={book.title}
              author={book.author}
              cloth={cloth}
            />
          )}
        </span>
      </span>
    </button>
  )
}
