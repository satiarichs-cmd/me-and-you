// src/pages/Home.js
import { useEffect, useState } from "react";
import ProfileCard from "../components/ProfileCard";

export default function Home() {
  const [matches, setMatches] = useState([]);
  const userId = localStorage.getItem("user_id");

  useEffect(() => {
    if (!userId) return; // safety check
    const fetchMatches = async () => {
      try {
        const res = await fetch(`http://localhost:8000/matches/${userId}`);
        const data = await res.json();
        setMatches(Array.isArray(data) ? data : []); // safety check
      } catch (err) {
        console.error("Error fetching matches:", err);
      }
    };
    fetchMatches();
  }, [userId]);

  if (!userId) return <p>Please login to see matches.</p>;

  return (
    <div className="home-container">
      <h2>Matches for you</h2>
      <div className="match-grid">
        {matches.length === 0 && <p>No matches yet</p>}
        {matches.map((user) => (
          <ProfileCard key={user.id} user={user} />
        ))}
      </div>
    </div>
  );
}