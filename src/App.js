import React, { useEffect, useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import UserTable from "./components/UserTable";
import UserDetail from "./components/UserDetail";
import "./App.css";

function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await fetch("https://jsonplaceholder.typicode.com/users");

        if (!res.ok) {
          throw new Error("Failed to fetch users");
        }

        const data = await res.json();
        setUsers(data);
      } catch (err) {
        console.error("API Error:", err);
        setError("Something went wrong while fetching users");
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  // 🔄 Loading UI
  if (loading) {
    return <h2 style={{ textAlign: "center" }}>Loading users...</h2>;
  }

  
  if (error) {
    return <h2 style={{ textAlign: "center", color: "red" }}>{error}</h2>;
  }

  return (
    <Router>
      <Routes>
        <Route path="/" element={<UserTable users={users} />} />
        <Route path="/user/:id" element={<UserDetail users={users} />} />
      </Routes>
    </Router>
  );
}

export default App;