// src/components/UserCard.js
export default function UserCard({ user }) {
  return (
    <div className="user-card">
      <img src={`http://localhost:8000/${user.profile_image}`} alt={user.username} />
      <h4>{user.username}</h4>
      <p>Coins: {user.coins}</p>
    </div>
  );
}