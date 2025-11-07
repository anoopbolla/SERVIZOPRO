// src/pages/admindashboard.js
import React, { useEffect, useState } from "react";
import { getAllUsers } from "../services/api";
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from "chart.js";
import { Bar } from "react-chartjs-2";
ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

function Admindashboard() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await getAllUsers();
        setUsers(res.data || []);
      } catch (err) {
        console.error(err);
      }
    };
    load();
  }, []);

  const counts = users.reduce((acc, u) => { acc[u.role] = (acc[u.role] || 0) + 1; return acc; }, {});
  const labels = Object.keys(counts);
  const data = { labels, datasets: [{ label: "users by role", data: labels.map(l => counts[l]), backgroundColor: "rgba(14,165,233,0.7)" }] };

  return (
    <div>
      <h2>Admin dashboard</h2>
      <div className="stat-grid">
        <div className="stat-card card">
          <h3>Total users</h3>
          <p style={{ fontSize:20 }}>{users.length}</p>
        </div>
        <div className="stat-card card">
          <h3>User roles</h3>
          {labels.length === 0 ? <p>No data</p> : <Bar data={data} />}
        </div>
      </div>
      <div className="card" style={{ marginTop:12 }}>
        <h3>Users list</h3>
        <ul>
          {users.map(u => <li key={u.id}>{u.username} — {u.role} — ₹{u.wallet_balance ?? 0}</li>)}
        </ul>
      </div>
    </div>
  );
}

export default Admindashboard;