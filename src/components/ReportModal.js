// src/components/ReportModal.js
import { useState } from "react";

export default function ReportModal({ reporterId, reportedId, onClose }) {
  const [reason, setReason] = useState("");

  const submitReport = async () => {
    await fetch("http://localhost:8000/report", {
      method: "POST",
      headers: {"Content-Type":"application/json"},
      body: JSON.stringify({ reporter_id: reporterId, reported_id: reportedId, reason })
    });
    alert("User reported");
    onClose();
  };

  return (
    <div className="modal-backdrop">
      <div className="modal">
        <h3>Report User</h3>
        <textarea value={reason} onChange={e=>setReason(e.target.value)} placeholder="Reason"></textarea>
        <button onClick={submitReport}>Submit</button>
        <button onClick={onClose} className="cancel-btn">Cancel</button>
      </div>
    </div>
  );
}