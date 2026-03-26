import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const UserTable = ({ users }) => {
  const [search, setSearch] = useState("");
  const [sortField, setSortField] = useState("");
  const [asc, setAsc] = useState(true);

  const navigate = useNavigate();

  // Filter users
  const filteredUsers = users.filter(
    (user) =>
      user.name.toLowerCase().includes(search.toLowerCase()) ||
      user.email.toLowerCase().includes(search.toLowerCase())
  );

  // Sort users
  const sortedUsers = [...filteredUsers].sort((a, b) => {
    if (!sortField) return 0;

    let valA =
      sortField === "company" ? a.company.name : a[sortField];
    let valB =
      sortField === "company" ? b.company.name : b[sortField];

    return asc
      ? valA.localeCompare(valB)
      : valB.localeCompare(valA);
  });

  const handleSort = (field) => {
    setAsc(field === sortField ? !asc : true);
    setSortField(field);
  };

  return (
    <div className="container">
      <h2>User Directory</h2>

      <input
        type="text"
        placeholder="Search by name or email..."
        className="search"
        onChange={(e) => setSearch(e.target.value)}
      />

      <table>
        <thead>
          <tr>
            <th onClick={() => handleSort("name")}>Name ⬍</th>
            <th>Email</th>
            <th>Phone</th>
            <th onClick={() => handleSort("company")}>Company ⬍</th>
          </tr>
        </thead>

        <tbody>
          {sortedUsers.map((user) => (
            <tr
              key={user.id}
              onClick={() => navigate(`/user/${user.id}`)}
            >
              <td>{user.name}</td>
              <td>{user.email}</td>
              <td>{user.phone}</td>
              <td>{user.company.name}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default UserTable;