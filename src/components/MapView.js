// src/components/MapView.js
import { useEffect } from "react";

export default function MapView({ users }) {
  useEffect(() => {
    // Placeholder for map integration
    console.log("Map should display user locations", users);
  }, [users]);

  return (
    <div className="map-view">
      <h3>Map View (Coming Soon)</h3>
      <p>Locations of matches will appear here.</p>
    </div>
  );
}