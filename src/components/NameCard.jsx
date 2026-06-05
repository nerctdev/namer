import { useState } from 'react'

const trendLabel = {
  rising: '↑ Rising',
  stable: '→ Stable',
  rare: '↓ Rare',
}

export default function NameCard({ nameData }) {
  const [expanded, setExpanded] = useState(false)

  return (
    <article
      className={`name-card ${expanded ? 'is-expanded' : ''}`}
      onClick={() => setExpanded(e => !e)}
      role="button"
      tabIndex={0}
      onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setExpanded(e => !e) } }}
      aria-expanded={expanded}
    >
      <div className="name-card__header">
        <h2 className="name-card__name">{nameData.name}</h2>
        <span className="name-card__gender" data-gender={nameData.gender}>
          {nameData.gender === 'masculine' ? '♂' : nameData.gender === 'feminine' ? '♀' : '⚥'}
        </span>
      </div>
      <p className="name-card__meaning">{nameData.meaning}</p>
      <div className="name-card__meta">
        <span className="name-card__origin">{nameData.origin}</span>
        <span className={`name-card__trend name-card__trend--${nameData.popularityTrend}`}>
          {trendLabel[nameData.popularityTrend]}
        </span>
      </div>
      {expanded && (
        <div className="name-card__cultural">
          <p>{nameData.culturalNotes}</p>
        </div>
      )}
      {!expanded && (
        <span className="name-card__hint">tap to learn more</span>
      )}
    </article>
  )
}
