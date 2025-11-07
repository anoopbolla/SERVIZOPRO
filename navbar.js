// src/components/navbar.js
import React from "react";
import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const role = localStorage.getItem("role");
  const username = localStorage.getItem("username");
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("userId");
    localStorage.removeItem("role");
    localStorage.removeItem("username");
    navigate("/login");
  };

  return (
    <div className="navbar">
      <div className="logo">servizopro</div>
      <div className="right">
        <Link to="/customerdashboard">services</Link>
        <Link to="/wallet">wallet</Link>
        <Link to="/chat">chat</Link>
        {role === "cap" || role === "captain" ? <Link to="/captaindashboard">captain</Link> : null}
        {role === "admin" ? <Link to="/admindashboard">admin</Link> : null}
        {!username ? <>
          <Link to="/login">login</Link>
          <Link to="/register">register</Link>
        </> : <>
          <span style={{ color:"#cfe8ff", marginLeft:8 }}>{username}</span>
          <button className="button" onClick={logout}>logout</button>
        </>}
      </div>
    </div>
  );
}

export default Navbar;