// src/pages/Login.js
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:8000/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      const data = await res.json();
      if (data.user_id) {
        localStorage.setItem("user_id", data.user_id);
        localStorage.setItem("coins", data.coins);
        localStorage.setItem("gender", data.gender);
        navigate("/"); // go to Home
      } else {
        alert(data.error || "Login failed");
      }
    } catch (err) {
      alert("Error logging in");
    }
  };

  const images = [
    "/images/bg1.jpg",
    "/images/bg2.jpg",
    "/images/bg3.jpg",
    "/images/bg4.jpg",
    "/images/bg5.jpg",
  ];

  return (
    <div className="login-container">
      <div className="login-background">
        {images.map((src, idx) => (
          <img key={idx} src={src} alt={`bg${idx}`} />
        ))}
      </div>

      <form className="login-form" onSubmit={handleLogin}>
        <h2>Login</h2>
        <label>Username</label>
        <input
          type="text"
          value={username}
          onChange={e => setUsername(e.target.value)}
          required
        />

        <label>Password</label>
        <input
          type="password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          required
        />

        <button type="submit">Login</button>
      </form>
    </div>
  );
}