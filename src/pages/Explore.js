// src/pages/Explore.js
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import ProfileCard from "../components/ProfileCard";

export default function Explore() {
  const [users, setUsers] = useState([]);
  const navigate = useNavigate();
  const userId = localStorage.getItem("user_id");

  // Redirect to login if not logged in
  useEffect(() => {
    if (!userId) {
      navigate("/login");
      return;
    }

    const fetchUsers = async () => {
      try {
        const res = await fetch(`http://localhost:8000/matches/${userId}`);
        const data = await res.json();
        setUsers(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error("Error fetching users:", err);
      }
    };
    fetchUsers();
  }, [userId, navigate]);

  return (
    <div className="home-container">
      <h2>Explore Users</h2>
      <div className="match-grid">
        {users.length === 0 && <p>No users found</p>}
        {users.map((user) => (
          <ProfileCard key={user.id} user={user} />
        ))}
      </div>
    </div>
  );
}