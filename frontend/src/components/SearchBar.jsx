// This component only shows the search box.
const SearchBar = ({ search, onSearchChange }) => {
  return (
    <input
      className="search-input"
      type="text"
      placeholder="Search notes..."
      value={search}
      onChange={(event) => onSearchChange(event.target.value)}
    />
  );
};

export default SearchBar;
