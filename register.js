// src/pages/register.js
import React, { useState } from "react";
import { registerUser } from "../services/api";
import { useNavigate } from "react-router-dom";

function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: "", password: "", role: "customer" });
  const [loading, setLoading] = useState(false);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await registerUser(form);
      alert(res.data.message + "Registered");
      navigate("/login");
    } catch (err) {
      alert(err?.response?.data?.error || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container card">
      <h2>Create account</h2>
      <form onSubmit={submit}>
        <input name="username" placeholder="username" value={form.username} onChange={change} />
        <input name="password" placeholder="password" type="password" value={form.password} onChange={change} />
        <select name="role" value={form.role} onChange={change}>
          <option value="customer">customer</option>
          <option value="captain">captain</option>
          <option value="admin">admin</option>
        </select>
        <button className="button" type="submit" disabled={loading}>{loading ? "..." : "register"}</button>
      </form>
    </div>
  );
}

export default Register;