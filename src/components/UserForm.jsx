import React, { useEffect, useState } from "react";

const UserForm = ({ onSave, editingUser, onCancel }) => {
  const [user, setUser] = useState({
    name: "",
    email: "",
    company: { name: "" },
  });

  useEffect(() => {
    if (editingUser) {
      setUser(editingUser);
    } else {
      setUser({ name: "", email: "", company: { name: "" } });
    }
  }, [editingUser]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "department") {
      setUser({ ...user, company: { name: value } });
    } else {
      setUser({ ...user, [name]: value });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!user.name || !user.email || !user.company.name) {
      alert("Please fill all fields");
      return;
    }
    onSave(user);
    setUser({ name: "", email: "", company: { name: "" } });
  };

  return (
    <div className="border p-4 rounded mt-4">
      <h3 className="text-lg font-bold mb-2">
        {editingUser ? "Edit User" : "Add User"}
      </h3>
      <form onSubmit={handleSubmit} className="flex flex-col gap-2">
        <input
          name="name"
          placeholder="Full Name"
          value={user.name}
          onChange={handleChange}
          className="border p-2"
        />
        <input
          name="email"
          placeholder="Email"
          value={user.email}
          onChange={handleChange}
          className="border p-2"
        />
        <input
          name="department"
          placeholder="Department"
          value={user.company.name}
          onChange={handleChange}
          className="border p-2"
        />

        <div className="flex gap-2 mt-2">
          <button
            type="submit"
            className="bg-blue-500 text-white px-3 py-1 rounded"
          >
            {editingUser ? "Update" : "Add"}
          </button>
          {editingUser && (
            <button
              type="button"
              onClick={onCancel}
              className="bg-gray-400 text-white px-3 py-1 rounded"
            >
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
};

export default UserForm;
