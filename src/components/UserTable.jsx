import React from "react";

const UserTable = ({ users, onEdit, onDelete }) => {
  return (
    <table className="w-full border-collapse border border-gray-300 mt-4">
      <thead>
        <tr className="bg-gray-100">
          <th className="border p-2 text-left">ID</th>
          <th className="border p-2 text-left">First Name</th>
          <th className="border p-2 text-left">Last Name</th>
          <th className="border p-2 text-left">Email</th>
          <th className="border p-2 text-left">Department</th>
          <th className="border p-2 text-left">Actions</th>
        </tr>
      </thead>
      <tbody>
        {users.length === 0 ? (
          <tr>
            <td colSpan={6} className="border p-2 text-center">
              No users found
            </td>
          </tr>
        ) : (
          users.map((user) => {
            const [firstName, ...lastParts] = (user.name || "").split(" ");
            const lastName = lastParts.join(" ");

            return (
              <tr key={user.id} className="hover:bg-gray-50">
                <td className="border p-2">{user.id}</td>
                <td className="border p-2">{firstName}</td>
                <td className="border p-2">{lastName}</td>
                <td className="border p-2">{user.email}</td>
                <td className="border p-2">{user.company?.name || "-"}</td>
                <td className="border p-2 flex gap-2">
                  <button
                    onClick={() => onEdit(user.id)}
                    className="bg-blue-500 text-white px-2 py-1 rounded"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => onDelete(user.id)}
                    className="bg-red-500 text-white px-2 py-1 rounded"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            );
          })
        )}
      </tbody>
    </table>
  );
};

export default UserTable;
