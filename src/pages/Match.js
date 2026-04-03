// src/pages/Match.js
import ProfileCard from "../components/ProfileCard";
import { useEffect, useState } from "react";

export default function Match() {
  const [matches,setMatches] = useState([]);
  const user_id = localStorage.getItem("user_id");

  useEffect(()=>{
    fetch(`http://localhost:8000/matches/${user_id}`)
      .then(res=>res.json())
      .then(setMatches);
  },[user_id]);

  return (
    <div className="grid">
      {matches.map(u => <ProfileCard key={u.id} user={u} />)}
    </div>
  );
}