// src/components/chatassistant.js
import React, { useState } from "react";

function Chatassistant() {
  const [messages, setMessages] = useState([
    { from: "bot", text: "Hi — I can help you pick a service. What do you need?" }
  ]);
  const [text, setText] = useState("");

  const send = () => {
    if (!text.trim()) return;
    setMessages((m) => [...m, { from: "user", text }]);
    setText("");
    // temporary local reply - replace with actual backend call to /chatbot
    setTimeout(() => {
      setMessages((m) => [...m, { from: "bot", text: "I recommend home cleaning. Would you like to book?" }]);
    }, 700);
  };

  return (
    <div className="card" style={{ maxWidth:720, margin:"20px auto" }}>
      <h3>AI Assistant</h3>
      <div style={{ minHeight:200, padding:12, borderRadius:8, border:"1px solid #eef6ff" }}>
        {messages.map((m,i) => (
          <div key={i} style={{ textAlign: m.from === "bot" ? "left" : "right", margin:"8px 0" }}>
            <span style={{ display:"inline-block", padding:"8px 12px", borderRadius:12, background: m.from === "bot" ? "#f1f5f9" : "#0ea5e9", color: m.from === "bot" ? "#0f172a" : "#fff" }}>
              {m.text}
            </span>
          </div>
        ))}
      </div>

      <div style={{ display:"flex", gap:8, marginTop:12 }}>
        <input value={text} onChange={(e)=>setText(e.target.value)} placeholder="Ask about services..." style={{ flex:1, padding:8, borderRadius:8 }} />
        <button className="button" onClick={send}>Send</button>
      </div>
    </div>
  );
}

export default Chatassistant;