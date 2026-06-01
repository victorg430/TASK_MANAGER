export default function SearchBar({ query, onChange }) {
  return (
    <div className="search-wrapper">
      <span className="search-icon">⌕</span>
      <input
        className="search-input"
        type="text"
        placeholder="Search by title, category, or tag…"
        value={query}
        onChange={(e) => onChange(e.target.value)}
        aria-label="Search projects"
      />
      {query && (
        <button className="search-clear" onClick={() => onChange("")} aria-label="Clear search">
          ✕
        </button>
      )}
    </div>
  );
}