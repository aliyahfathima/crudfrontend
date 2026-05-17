import { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const API = "http://localhost:8080/users";

  const [user, setUser] = useState({
    id: null,
    name: "",
    email: "",
    age: ""
  });

  const [users, setUsers] = useState([]);

  // 🔹 Load all users
  const getUsers = async () => {
    try {
      const res = await axios.get(`${API}/all`);
      setUsers(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    getUsers();
  }, []);

  // 🔹 Handle input
  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };
 

  // 🔹 Save (Create / Update)
  const saveUser = async () => {
    if (!user.name || !user.email || !user.age) {
      alert("Please fill all fields");
      return;
    }

    const payload = {
  name: user.name,
  email: user.email,
  age: Number(user.age)
};
  

  try {
    if (user.id === null) {
      await axios.post(API, payload);
    } else {
      await axios.put(`${API}/${user.id}`, payload);
    }

      setUser({ id: null, name: "", email: "", age: "" });
      getUsers();
    } catch (err) {
      console.error(err);
    }
  };

  // 🔹 Delete
  const deleteUser = async (id) => {
    try {
      await axios.delete(`${API}/${id}`);
      getUsers();
    } catch (err) {
      console.error(err);
    }
  };

  // 🔹 Edit
  const editUser = (u) => {
    setUser(u);
  };

  return (
    <div className="container">
      <h1>User crud operation</h1>

      {/* FORM */}
      <div className="form-card">
        <h2>{user.id ? "Update User" : "Create User"}</h2>

        <input
          type="text"
          name="name"
          placeholder="Enter Name"
          value={user.name}
          onChange={handleChange}
        />

        <input
          type="email"
          name="email"
          placeholder="Enter Email"
          value={user.email}
          onChange={handleChange}
        />

        <input
          type="number"
          name="age"
          placeholder="Enter Age"
          value={user.age}
          onChange={handleChange}
        />

        <button onClick={saveUser}>
          {user.id ? "Update User" : "Add User"}
        </button>
      </div>

      {/* TABLE */}
      <div className="table-card">
        <h2>User List</h2>

        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Age</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {users.map((u) => (
              <tr key={u.id}>
                <td>{u.id}</td>
                <td>{u.name}</td>
                <td>{u.email}</td>
                <td>{u.age}</td>
                <td>
                  <button className="edit" onClick={() => editUser(u)}>
                    Edit
                  </button>
                  <button className="delete" onClick={() => deleteUser(u.id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default App;