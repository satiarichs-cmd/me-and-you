// src/pages/Register.js
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [gender, setGender] = useState("male");
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:8000/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, email, password, gender }),
      });
      const data = await res.json();
      if (data.user_id) {
        localStorage.setItem("user_id", data.user_id);
        navigate("/login");
      } else {
        alert("Registration failed");
      }
    } catch (err) {
      alert("Error registering user");
    }
  };

  const images = [
    "/images/bg1.jpg",
    "/images/bg2.jpg",
    "/images/bg3.jpg",
    "/images/bg4.jpg",
    "/images/bg5.jpg",
    "/images/bg6.jpg",
  ];

  return (
    <div className="register-container">
      <div className="register-background">
        {images.map((src, idx) => (
          <img key={idx} src={src} alt={`bg${idx}`} />
        ))}
      </div>

      <form className="register-form" onSubmit={handleRegister}>
        <h2>Create Account</h2>
        <label>Username</label>
        <input type="text" value={username} onChange={e=>setUsername(e.target.value)} required />

        <label>Email</label>
        <input type="email" value={email} onChange={e=>setEmail(e.target.value)} required />

        <label>Password</label>
        <input type="password" value={password} onChange={e=>setPassword(e.target.value)} required />

        <label>Gender</label>
        <select value={gender} onChange={e=>setGender(e.target.value)}>
          <option value="male">Male</option>
          <option value="female">Female</option>
        </select>

        <button type="submit">Register</button>
      </form>
    </div>
  );
}