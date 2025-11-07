// src/pages/customerdashboard.js
import React, { useEffect, useState } from "react";
import { createOrder, getOrdersByCustomer } from "../services/api";

const services = [
  { id: "plumbing", title: "Plumbing", price: 499, desc: "Fix pipes, leaks & taps" },
  { id: "cleaning", title: "Home Cleaning", price: 699, desc: "Thorough home cleaning" },
  { id: "electrical", title: "Electrical", price: 599, desc: "Minor electrical repairs" },
];

function Customerdashboard() {
  const uid = Number(localStorage.getItem("userId"));
  const [selected, setSelected] = useState(services[0].id);
  const [orders, setOrders] = useState([]);
  const [address, setAddress] = useState("");

  const fetchOrders = async () => {
    if (!uid) return;
    try {
      const res = await getOrdersByCustomer(uid);
      setOrders(res.data);
    } catch (err) {
      console.error("Error fetching orders:", err);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, [uid]);

  const bookNow = async () => {
    if (!uid) return alert("Please login first!");
    const svc = services.find((s) => s.id === selected);
    try {
      await createOrder({
        customer_id: uid,
        service_name: svc.title,
        address,
      });
      alert("Order placed successfully!");
      setAddress("");
      fetchOrders();
    } catch (err) {
      console.error("Error creating order:", err);
      alert("Order failed, please try again.");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Book a Service</h2>

      {/* Service Selection */}
      <div className="services-grid">
        {services.map((s) => (
          <div key={s.id} className="service-card card">
            <h3>{s.title}</h3>
            <p className="small">{s.desc}</p>
            <p>
              <strong>₹{s.price}</strong>
            </p>
            <button
              className="button"
              onClick={() => setSelected(s.id)}
              style={{
                marginTop: 8,
                backgroundColor: selected === s.id ? "#007bff" : "",
                color: selected === s.id ? "#fff" : "",
              }}
            >
              {selected === s.id ? "Selected" : "Select"}
            </button>
          </div>
        ))}
      </div>

      {/* Booking Section */}
      <div className="card" style={{ marginTop: 16 }}>
        <h3>Booking Details</h3>
        <p>
          Selected:{" "}
          <strong>{services.find((s) => s.id === selected).title}</strong>
        </p>
        <input
          placeholder="Enter your address"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
        />
        <button className="button" onClick={bookNow}>
          Book Now
        </button>
      </div>

      {/* Orders Section */}
      <div className="card" style={{ marginTop: 16 }}>
        <h3>Your Orders</h3>
        {orders.length === 0 ? (
          <p>No orders yet.</p>
        ) : (
          <ul>
            {orders.map((o) => (
              <li key={o.id}><strong>#{o.id}</strong> {o.service_name} — {o.status} {o.captain_id ? '(captain $ {o.captain_id})' : "" } </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default Customerdashboard;