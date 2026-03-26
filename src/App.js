import React, { useEffect, useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import UserTable from "./components/UserTable";
import UserDetail from "./components/UserDetail";
import "./App.css";

function App() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => setUsers(data));
  }, []);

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