// src/pages/login.js
import React, { useState } from "react";
import { loginUser } from "../services/api";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: "", password: "" });
  const [loading, setLoading] = useState(false);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await loginUser(form);

      // ✅ Use logical OR (||) to handle multiple possible field names
      const role = res.data.role || res.data.user?.role;
      const id = res.data.id || res.data.user_id || res.data.user?.id;

      if (!role || !id) {
        alert("Login succeeded but response missing role/id");
        return;
      }

      // ✅ Save user info in localStorage
      localStorage.setItem("userId", id);
      localStorage.setItem("role", role);
      localStorage.setItem("username", form.username);

      // ✅ Redirect user based on role
      if (role === "customer") navigate("/customerdashboard");
      else if (role === "captain" || role === "cap") navigate("/captaindashboard");
      else navigate("/admindashboard");

    } catch (err) {
      alert(err?.response?.data?.error || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container card">
      <h2>Welcome back</h2>
      <form onSubmit={submit}>
        <input
          name="username"
          placeholder="Username"
          value={form.username}
          onChange={change}
        />
        <input
          name="password"
          placeholder="Password"
          type="password"
          value={form.password}
          onChange={change}
        />
        <button className="button" type="submit" disabled={loading}>
          {loading ? "..." : "Login"}
        </button>
      </form>
    </div>
  );
}

export default Login;