import React from "react";
import { useParams, useNavigate } from "react-router-dom";

const UserDetail = ({ users }) => {
  const { id } = useParams();
  const navigate = useNavigate();

  const user = users.find((u) => u.id === Number(id));

  if (!user) return <h2>Loading...</h2>;

  return (
    <div className="detail-container">
      <button onClick={() => navigate("/")}>⬅ Back</button>

      <h2>{user.name}</h2>

      <p><strong>Email:</strong> {user.email}</p>
      <p><strong>Phone:</strong> {user.phone}</p>
      <p><strong>Website:</strong> {user.website}</p>

      <h3>Company</h3>
      <p>{user.company.name}</p>

      <h3>Address</h3>
      <p>
        {user.address.street}, {user.address.city}
      </p>
    </div>
  );
};

export default UserDetail;