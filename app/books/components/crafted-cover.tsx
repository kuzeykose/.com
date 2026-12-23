import type { CSSProperties } from 'react'
import type { Cloth } from '../lib/shelf'

export function CraftedCover({
  title,
  author,
  cloth,
  className,
}: {
  title: string
  author: string
  cloth: Cloth
  className?: string
}) {
  return (
    <div
      className={className}
      style={
        {
          '--cloth': cloth.cloth,
          '--ink': cloth.ink,
          '--muted': cloth.muted,
        } as CSSProperties
      }
      aria-hidden="true"
    >
      <div className="crafted-title">{title}</div>
      {author ? <div className="crafted-author">{author}</div> : <span />}
    </div>
  )
}
