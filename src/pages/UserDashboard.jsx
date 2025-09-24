import React, { useEffect, useState } from "react";
import {
  getUsers,
  getUserById,
  addUser,
  updateUser,
  deleteUser,
} from "../services/userService";

import UserTable from "../components/UserTable";
import UserForm from "../components/UserForm";
import Pagination from "../components/Pagination";
import SearchBar from "../components/SearchBar";
import SortControl from "../components/SortControl";
import FilterModal from "../components/FilterModal";

const UserDashboard = () => {
  const [users, setUsers] = useState([]);
  const [editingUser, setEditingUser] = useState(null);
  const [search, setSearch] = useState("");
  const [filters, setFilters] = useState(null);
  const [showFilter, setShowFilter] = useState(false);
  const [sortField, setSortField] = useState("id");
  const [pageSize, setPageSize] = useState(10);
  const [page, setPage] = useState(1);

  // Fetch users
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const data = await getUsers();
        setUsers(data);
      } catch (error) {
        console.error("Error fetching users:", error);
      }
    };
    fetchUsers();
  }, []);

  // Add or Edit user
  const handleSave = async (user) => {
    if (user.id) {
      const updated = await updateUser(user.id, user);
      setUsers(users.map((u) => (u.id === user.id ? updated : u)));
      setEditingUser(null);
    } else {
      const added = await addUser(user);
      setUsers([...users, { ...user, id: added.id || users.length + 1 }]);
    }
  };

  // Delete user
  const handleDelete = async (id) => {
    await deleteUser(id);
    setUsers(users.filter((u) => u.id !== id));
  };

  // Edit user
  const handleEdit = async (id) => {
    const user = await getUserById(id);
    setEditingUser(user);
  };

  // Clear filters
  const clearFilter = () => {
    setFilters(null);
    setPage(1);
  };

  // Apply search and filters
  let filtered = users.filter((u) => {
    const [firstName, ...lastParts] = (u.name || "").split(" ");
    const lastName = lastParts.join(" ");
    const fullName = `${firstName} ${lastName}`.toLowerCase();

    let matches = true;

    // Search
    if (search) {
      matches =
        fullName.includes(search.toLowerCase()) ||
        u.email?.toLowerCase().includes(search.toLowerCase()) ||
        u.company?.name?.toLowerCase().includes(search.toLowerCase());
    }

    // Filter
    if (filters) {
      if (
        filters.firstName &&
        !firstName.toLowerCase().includes(filters.firstName.toLowerCase())
      )
        matches = false;
      if (
        filters.lastName &&
        !lastName.toLowerCase().includes(filters.lastName.toLowerCase())
      )
        matches = false;
      if (
        filters.email &&
        !u.email?.toLowerCase().includes(filters.email.toLowerCase())
      )
        matches = false;
      if (
        filters.department &&
        !u.company?.name
          ?.toLowerCase()
          .includes(filters.department.toLowerCase())
      )
        matches = false;
    }

    return matches;
  });

  // Sort ascending only
  filtered.sort((a, b) => {
    let aVal, bVal;
    if (sortField === "name") {
      aVal = a.name;
      bVal = b.name;
    } else if (sortField === "email") {
      aVal = a.email;
      bVal = b.email;
    } else if (sortField === "department") {
      aVal = a.company?.name || "";
      bVal = b.company?.name || "";
    } else {
      aVal = a.id;
      bVal = b.id;
    }
    if (aVal < bVal) return -1;
    if (aVal > bVal) return 1;
    return 0;
  });

  // Pagination
  const startIdx = (page - 1) * pageSize;
  const paginated = filtered.slice(startIdx, startIdx + pageSize);
  const totalPages = Math.ceil(filtered.length / pageSize);

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">User Management</h2>

      <div className="flex gap-4 mb-4 flex-wrap">
        <SearchBar value={search} onChange={setSearch} />

        <SortControl sortField={sortField} onFieldChange={setSortField} />

        <button
          onClick={() => setShowFilter(true)}
          className="bg-gray-300 px-3 py-1 rounded"
        >
          Filter
        </button>

        <button
          onClick={clearFilter}
          className="bg-yellow-500 text-white px-3 py-1 rounded"
        >
          Clear Filter
        </button>

        <select
          value={pageSize}
          onChange={(e) => {
            setPageSize(Number(e.target.value));
            setPage(1);
          }}
          className="border p-2"
        >
          <option value={10}>10</option>
          <option value={25}>25</option>
          <option value={50}>50</option>
          <option value={100}>100</option>
        </select>
      </div>

      <UserTable
        users={paginated}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

      <Pagination
        page={page}
        totalPages={totalPages}
        onPrev={() => setPage((p) => Math.max(p - 1, 1))}
        onNext={() => setPage((p) => Math.min(p + 1, totalPages))}
      />

      <UserForm
        onSave={handleSave}
        editingUser={editingUser}
        onCancel={() => setEditingUser(null)}
      />

      <FilterModal
        isOpen={showFilter}
        onFilter={(f) => {
          setFilters(f);
          setPage(1);
        }}
        onClose={() => setShowFilter(false)}
      />
    </div>
  );
};

export default UserDashboard;
