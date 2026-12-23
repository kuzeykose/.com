'use client'

import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { packShelves, shelfMaxHeight, styleBooks } from '../lib/shelf'
import type { Book } from '../lib/map'
import { BookDetail } from './detail'
import { Spine } from './spine'
import '../library.css'

export function Library({ books }: { books: Book[] }) {
  const bay = useRef<HTMLDivElement>(null)
  const [width, setWidth] = useState(512)
  const [selected, setSelected] = useState<string | null>(null)

  useLayoutEffect(() => {
    const node = bay.current
    if (!node) return
    const sync = () => setWidth(node.clientWidth)
    sync()
    const observer = new ResizeObserver(sync)
    observer.observe(node)
    return () => observer.disconnect()
  }, [books.length])

  useEffect(() => {
    if (!selected) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelected(null)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [selected])

  const styled = useMemo(() => styleBooks(books), [books])
  const shelves = useMemo(() => packShelves(styled, width), [styled, width])
  const active = styled.find((item) => item.book.id === selected) ?? null

  if (books.length === 0) {
    return (
      <div className="library">
        <p className="library-empty">Nothing here right now.</p>
      </div>
    )
  }

  return (
    <div className="library" ref={bay}>
      <svg className="library-filters" aria-hidden="true">
        <filter id="book-cloth" x="0" y="0" width="100%" height="100%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.78"
            numOctaves="3"
            seed="2"
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
      </svg>
      {shelves.map((row, index) => (
        <div className="shelf" key={index}>
          <div className="shelf-bay" style={{ minHeight: shelfMaxHeight(row) + 18 }}>
            {row.map((item) => (
              <Spine
                key={item.book.id}
                item={item}
                selected={selected === item.book.id}
                onSelect={() =>
                  setSelected((current) => (current === item.book.id ? null : item.book.id))
                }
              />
            ))}
          </div>
          <div className="shelf-board" aria-hidden="true" />
        </div>
      ))}
      {active ? <BookDetail item={active} onClose={() => setSelected(null)} /> : null}
    </div>
  )
}
