function SearchBar({ value, onChange }) {
  return (
    <label className="search-bar">
      <span aria-hidden="true">⌕</span>
      <input
        type="search"
        placeholder="Search transactions..."
        aria-label="Search transactions"
        value={value}
        onChange={onChange}
      />
    </label>
  );
}

export default SearchBar;
