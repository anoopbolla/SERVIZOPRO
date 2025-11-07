// src/app.js
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import navbar from "./components/navbar";
import Navbar from "./components/navbar";
import Login from "./pages/login";
import Register from "./pages/register";
import Customerdashboard from "./pages/customerdashboard";
import Captaindashboard from "./pages/captaindashboard";
import Admindashboard from "./pages/admindashboard";
import Wallet from "./components/wallet";
import Chatassistant from "./components/chatassistant";

function App() {
  return (
    <Router>
      <Navbar />
      <div className="container">
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/customerdashboard" element={<Customerdashboard />} />
          <Route path="/captaindashboard" element={<Captaindashboard />} />
          <Route path="/admindashboard" element={<Admindashboard />} />
          <Route path="/wallet" element={<Wallet />} />
          <Route path="/chat" element={<Chatassistant />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;