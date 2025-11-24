import React from "react";

export default function ShowUsers({ users, onEdit, onDelete }) {
  return (
    <div className="table-card">
      <h2 className="table-title">User List</h2>

      <table className="styled-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th style={{ textAlign: "center" }}>Actions</th>
          </tr>
        </thead>

        <tbody>
          {users.map((u) => (
            <tr key={u.id}>
              <td>{u.id}</td>
              <td>{u.name}</td>
              <td>{u.email}</td>
              <td>{u.phone}</td>

              <td className="action-col">
                <button className="btn-edit" onClick={() => onEdit(u)}>
                  Edit
                </button>
                <button className="btn-delete" onClick={() => onDelete(u.id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
