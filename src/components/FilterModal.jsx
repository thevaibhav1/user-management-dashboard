import React, { useState, useEffect } from "react";

const FilterModal = ({ isOpen, onFilter, onClose }) => {
  const [filters, setFilters] = useState({
    firstName: "",
    lastName: "",
    email: "",
    department: "",
  });

  useEffect(() => {
    if (!isOpen) {
      setFilters({ firstName: "", lastName: "", email: "", department: "" });
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleChange = (e) =>
    setFilters({ ...filters, [e.target.name]: e.target.value });

  const applyFilter = () => {
    onFilter(filters);
    onClose();
  };

  const clearFilter = () => {
    const emptyFilters = {
      firstName: "",
      lastName: "",
      email: "",
      department: "",
    };
    setFilters(emptyFilters);
    onFilter(null);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50"
      onClick={onClose}
    >
      <div
        className="bg-white p-6 rounded shadow-lg w-80"
        onClick={(e) => e.stopPropagation()}
      >
        <h3 className="text-lg font-bold mb-3">Filter Users</h3>

        <input
          name="firstName"
          placeholder="First Name"
          value={filters.firstName}
          onChange={handleChange}
          className="border p-2 mb-2 w-full"
        />
        <input
          name="lastName"
          placeholder="Last Name"
          value={filters.lastName}
          onChange={handleChange}
          className="border p-2 mb-2 w-full"
        />
        <input
          name="email"
          placeholder="Email"
          value={filters.email}
          onChange={handleChange}
          className="border p-2 mb-2 w-full"
        />
        <input
          name="department"
          placeholder="Department"
          value={filters.department}
          onChange={handleChange}
          className="border p-2 mb-4 w-full"
        />

        <div className="flex justify-end gap-2">
          <button
            onClick={applyFilter}
            className="bg-green-500 text-white px-3 py-1 rounded"
          >
            Apply
          </button>
          <button
            onClick={clearFilter}
            className="bg-yellow-500 text-white px-3 py-1 rounded"
          >
            Clear Filter
          </button>
          <button
            onClick={onClose}
            className="bg-gray-400 text-white px-3 py-1 rounded"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default FilterModal;
