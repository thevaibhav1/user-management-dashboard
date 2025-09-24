const SortControl = ({ sortField, onFieldChange }) => (
  <div className="flex items-center gap-2">
    <select
      value={sortField}
      onChange={(e) => onFieldChange(e.target.value)}
      className="border p-2"
    >
      <option value="id">ID</option>
      <option value="name">Name</option>
      <option value="email">Email</option>
      <option value="department">Department</option>
    </select>
  </div>
);

export default SortControl;
