const SearchBar = ({ value, onChange }) => (
  <input
    type="text"
    placeholder="Search..."
    value={value}
    onChange={(e) => onChange(e.target.value)}
    className="border p-2"
  />
);

export default SearchBar;
