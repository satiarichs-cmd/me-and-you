// src/components/ProfileCard.js
export default function ProfileCard({ user }) {
  return (
    <div className="profile-card">
      <img
        src={user.profile_image || "https://via.placeholder.com/200"}
        alt={user.username}
        style={{ width: "100%", borderRadius: "12px", marginBottom: "10px" }}
      />
      <h3>{user.username}</h3>
      <p>Coins: {user.coins}</p>
      <button
        onClick={() => alert(`Starting chat with ${user.username}`)}
      >
        Chat / Call
      </button>
    </div>
  );
}