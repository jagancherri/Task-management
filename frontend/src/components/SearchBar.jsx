function SearchBar({ search, setSearch }) {
  return (
    <input
      className="search-input"
      placeholder="Search tasks..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
    />
  );
}

export default SearchBar;