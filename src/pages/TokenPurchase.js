// src/pages/TokenPurchase.js
import { useState } from "react";

export default function TokenPurchase() {
  const [selectedCoins, setSelectedCoins] = useState(1000);
  const user_id = localStorage.getItem("user_id");
  const [phoneNumber, setPhoneNumber] = useState(""); // input user phone

  const coinPacks = [
    { coins: 1000, price: 100 },
    { coins: 2000, price: 180 },
    { coins: 3000, price: 250 },
    { coins: 5000, price: 350 },
    { coins: 7000, price: 500 }
  ];

  const purchase = async () => {
    if (!phoneNumber) return alert("Enter phone number for payment");
    try {
      const res = await fetch("http://localhost:8000/purchase-tokens", {
        method: "POST",
        headers: {"Content-Type":"application/json"},
        body: JSON.stringify({ user_id, coins: selectedCoins, phone: phoneNumber })
      });
      const data = await res.json();
      localStorage.setItem("coins", data.coins);
      alert(`Purchase successful! Coins: ${data.coins}`);
    } catch (err) {
      alert("Error processing purchase");
    }
  };

  return (
    <div className="center">
      <h2>Purchase Tokens</h2>
      <div className="grid">
        {coinPacks.map(p => (
          <div className="token-card" key={p.coins}>
            <h3>{p.coins} 🪙</h3>
            <p>{p.price} Ksh</p>
            <button onClick={() => setSelectedCoins(p.coins)}>Select</button>
          </div>
        ))}
      </div>
      <input
        value={phoneNumber}
        onChange={e => setPhoneNumber(e.target.value)}
        placeholder="Enter your phone number"
      />
      <button onClick={purchase}>Purchase</button>
    </div>
  );
}