import React, { useEffect, useState } from "react";
import ShowUsers from "./ShowUsers";
import "./styles.css";

export default function App() {
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({ name: "", email: "", phone: "" });
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    async function loadUsers() {
      const requests = [...Array(10)].map((_, i) =>
        fetch(`https://jsonplaceholder.typicode.com/users/${i + 1}`).then(r =>
          r.json()
        )
      );
      const results = await Promise.all(requests);
      setUsers(results);
    }
    loadUsers();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    if (!form.name || !form.email || !form.phone)
      return alert("All fields are required");

    if (editId) {
      const updatedUsers = users.map((u) =>
        u.id === editId ? { ...u, ...form } : u
      );
      setUsers(updatedUsers);
      setEditId(null);
    } else {
      const newUser = {
        id: users.length + 1,
        name: form.name,
        email: form.email,
        phone: form.phone,
      };
      setUsers([...users, newUser]);
    }

    setForm({ name: "", email: "", phone: "" });
  };

  const deleteUser = (id) => {
    setUsers(users.filter((u) => u.id !== id));
  };

  const editUser = (user) => {
    setForm({ name: user.name, email: user.email, phone: user.phone });
    setEditId(user.id);
  };

  return (
    <div className="container">
      <div className="form-card">
        <h2 className="form-title">User Form</h2>

        <input
          name="name"
          className="input-box"
          placeholder="Enter Name"
          value={form.name}
          onChange={handleChange}
        />

        <input
          name="email"
          className="input-box"
          placeholder="Enter Email"
          value={form.email}
          onChange={handleChange}
        />

        <input
          name="phone"
          className="input-box"
          placeholder="Enter Phone"
          value={form.phone}
          onChange={handleChange}
        />

        <button className="btn-primary" onClick={handleSubmit}>
          {editId ? "Update User" : "Create User"}
        </button>
      </div>

      <ShowUsers users={users} onEdit={editUser} onDelete={deleteUser} />
    </div>
  );
}
