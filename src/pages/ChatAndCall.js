// src/pages/ChatAndCall.js
import { useEffect, useState, useRef } from "react";
import { useParams } from "react-router-dom";

export default function ChatAndCall() {
  const { roomId } = useParams();
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const ws = useRef(null);

  const [coins, setCoins] = useState(parseInt(localStorage.getItem("coins") || "0"));
  const [calling, setCalling] = useState(false);

  useEffect(() => {
    ws.current = new WebSocket(`ws://localhost:8000/ws/chat/${roomId}`);

    ws.current.onmessage = (event) => {
      setMessages((prev) => [...prev, event.data]);
    };

    return () => {
      ws.current.close();
    };
  }, [roomId]);

  const sendMessage = () => {
    if (!input.trim()) return;
    // Use format "userId:message"
    ws.current.send(`${localStorage.getItem("user_id")}:${input}`);
    setInput("");
  };

  const startCall = () => {
    if (coins < 100) {
      alert("Not enough coins to start a call (100 coins/min)");
      return;
    }
    setCalling(true);
    const newCoins = coins - 100;
    setCoins(newCoins);
    localStorage.setItem("coins", newCoins);
  };

  const endCall = () => {
    setCalling(false);
  };

  return (
    <div className="center">
      <h2>Chat & Call - Room {roomId}</h2>
      <div className="chat-box">
        {messages.map((msg, i) => (
          <p key={i}>{msg}</p>
        ))}
      </div>

      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Type message..."
      />
      <button onClick={sendMessage}>Send</button>

      <div style={{ marginTop: "20px" }}>
        {calling ? (
          <button className="end-call" onClick={endCall}>
            End Call
          </button>
        ) : (
          <button className="start-call" onClick={startCall}>
            Start Call (100 🪙/min)
          </button>
        )}
      </div>

      <p>Available Coins: {coins} 🪙</p>
    </div>
  );
}