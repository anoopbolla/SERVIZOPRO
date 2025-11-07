// src/components/wallet.js
import React, { useEffect, useState } from "react";
import { getWalletBalance, addMoneyToWallet } from "../services/api";

function Wallet() {
  const stored = localStorage.getItem("userId");
  const userId = stored ? Number(stored) : null;
  const [balance, setBalance] = useState(null);
  const [amount, setAmount] = useState("");

  const fetchBalance = async () => {
    if (!userId) return;
    try {
      const res = await getWalletBalance(userId);
      setBalance(res.data.wallet_balance);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => { fetchBalance(); }, [userId]);

  const add = async () => {
    if (!userId || !amount) return alert("enter amount");
    try {
      const res = await addMoneyToWallet({ user_id: userId, amount: Number(amount) });
      setBalance(res.data.wallet_balance);
      setAmount("");
      alert("Money added");
    } catch (err) {
      console.error(err);
      alert("failed to add money");
    }
  };

  return (
    <div className="card" style={{ maxWidth:720, margin:"20px auto" }}>
      <h3>Wallet</h3>
      {!userId ? <p>Please login to use wallet.</p> : (
        <>
          <p>Balance: {balance === null ? "—" : `₹ ${balance}`}</p>
          <div style={{ display:"flex", gap:8 }}>
            <input placeholder="amount" value={amount} onChange={(e)=>setAmount(e.target.value)} />
            <button className="button" onClick={add}>Add</button>
            <button onClick={fetchBalance}>Refresh</button>
          </div>
        </>
      )}
    </div>
  );
}

export default Wallet;