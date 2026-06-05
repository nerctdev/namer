import { useState, useMemo } from 'react'
import namesData, { origins, genders } from './data/names.js'
import NameCard from './components/NameCard.jsx'

export default function App() {
  const [search, setSearch] = useState('')
  const [selectedOrigin, setSelectedOrigin] = useState('')
  const [selectedGender, setSelectedGender] = useState('')

  const filtered = useMemo(() => {
    return namesData.filter(n => {
      if (search && !n.name.toLowerCase().includes(search.toLowerCase()) &&
          !n.meaning.toLowerCase().includes(search.toLowerCase())) return false
      if (selectedOrigin && n.origin !== selectedOrigin) return false
      if (selectedGender && n.gender !== selectedGender) return false
      return true
    })
  }, [search, selectedOrigin, selectedGender])

  return (
    <div className="app">
      <header className="page-header">
        <div className="page-header__inner">
          <h1 className="page-title">Namer</h1>
          <p className="page-subtitle">A field guide to baby names from around the world</p>
        </div>
      </header>

      <section className="filters" aria-label="Filter names">
        <div className="filters__inner">
          <div className="filter-group">
            <label htmlFor="search-input" className="filter-label">
              <span className="filter-icon">🔍</span>
              <span className="filter-label-text">Search</span>
            </label>
            <input
              id="search-input"
              className="filter-input"
              type="text"
              placeholder="Name or meaning…"
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>

          <div className="filter-group">
            <label htmlFor="origin-select" className="filter-label">
              <span className="filter-icon">🌍</span>
              <span className="filter-label-text">Origin</span>
            </label>
            <select
              id="origin-select"
              className="filter-select"
              value={selectedOrigin}
              onChange={e => setSelectedOrigin(e.target.value)}
            >
              <option value="">All cultures</option>
              {origins.map(o => <option key={o} value={o}>{o}</option>)}
            </select>
          </div>

          <div className="filter-group">
            <label htmlFor="gender-select" className="filter-label">
              <span className="filter-icon">⚥</span>
              <span className="filter-label-text">Gender</span>
            </label>
            <select
              id="gender-select"
              className="filter-select"
              value={selectedGender}
              onChange={e => setSelectedGender(e.target.value)}
            >
              <option value="">All</option>
              {genders.map(g => (
                <option key={g} value={g}>
                  {g === 'masculine' ? '♂ Masculine' : g === 'feminine' ? '♀ Feminine' : '⚥ Unisex'}
                </option>
              ))}
            </select>
          </div>
        </div>
      </section>

      <section className="results" aria-label="Name results">
        <div className="results__inner">
          <p className="results__count">
            {filtered.length} name{filtered.length !== 1 ? 's' : ''}
            {(selectedOrigin || selectedGender || search) ? ' found' : ''}
          </p>
          <div className="results__grid">
            {filtered.map(n => (
              <NameCard key={n.name + n.origin} nameData={n} />
            ))}
          </div>
          {filtered.length === 0 && (
            <p className="results__empty">No names match your filters. Try widening your search.</p>
          )}
        </div>
      </section>

      <footer className="page-footer">
        <div className="page-footer__inner">
          <p>Namer — a field guide for the name-finding journey.</p>
        </div>
      </footer>
    </div>
  )
}
