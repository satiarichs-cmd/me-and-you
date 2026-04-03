// src/pages/Admin.js
import { useEffect,useState } from "react";

export default function Admin(){
  const [reports,setReports] = useState([]);
  useEffect(()=>{fetch("http://localhost:8000/reports").then(r=>r.json()).then(setReports)},[]);
  return (
    <div className="center">
      <h2>Reports</h2>
      {reports.map(r=><div key={r.id}>{r.reporter_id} reported {r.reported_id}: {r.reason}</div>)}
    </div>
  );
}