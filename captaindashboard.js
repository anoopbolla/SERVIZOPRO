// src/pages/captaindashboard.js
import React, { useEffect, useState } from "react";
import { getOrdersAssignedToCaptain } from "../services/api";

function Captaindashboard() {
  const cid = Number(localStorage.getItem("userId"));
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchAssigned = async () => {
    setLoading(true);
    try {
      const res = await getOrdersAssignedToCaptain(cid);
      setOrders(res.data);
    } catch (err) {
      console.warn("assigned endpoint missing or error", err);
      setOrders([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { if (cid) fetchAssigned(); }, [cid]);

  return (
    <div>
      <h2>Captain dashboard</h2>
      <p>captain id: {cid}</p>
      {loading ? <p>loading...</p> : (
        <div className="card">
          {orders.length === 0 ? <p>No assigned orders</p> : (
            <ul>
              {orders.map(o => (
                <li key={o.id}><strong>#{o.id}</strong> {o.service_name} — {o.status} — customer {o.customer_id}</li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}

export default Captaindashboard;