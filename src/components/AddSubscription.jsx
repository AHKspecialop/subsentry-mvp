import React, { useState } from "react";
import { addDoc, collection } from "firebase/firestore";
import { db, auth } from "../firebase.js";
import { useNavigate } from "react-router-dom";

export default function AddSubscription() {
  const [name, setName] = useState("");
  const [amount, setAmount] = useState("");
  const [cycle, setCycle] = useState("monthly");
  const [nextRenewal, setNextRenewal] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const save = async () => {
    if (!name || !amount || !nextRenewal) {
      alert("Please fill all fields");
      return;
    }

    try {
      setLoading(true);

      await addDoc(collection(db, "subscriptions"), {
        userId: auth.currentUser.uid,
        name,
        amount: Number(amount),
        cycle,
        nextRenewal,
        createdAt: new Date().toISOString()
      });

      navigate("/dashboard");
    } catch (e) {
      alert("Error: " + e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page fade">
      <div className="card bigcard">
        <h2>Add Subscription</h2>

        <input
          placeholder="Service Name (e.g., Netflix)"
          value={name}
          onChange={e => setName(e.target.value)}
        />

        <input
          placeholder="Amount"
          type="number"
          value={amount}
          onChange={e => setAmount(e.target.value)}
        />

        <select value={cycle} onChange={e => setCycle(e.target.value)}>
          <option value="monthly">Monthly</option>
          <option value="annual">Annual</option>
        </select>

        <label>Next Renewal Date</label>
        <input
          type="date"
          value={nextRenewal}
          onChange={e => setNextRenewal(e.target.value)}
        />

        <div className="row">
          <button onClick={() => navigate("/dashboard")}>Cancel</button>
          <button className="primary" onClick={save} disabled={loading}>
            {loading ? "Adding..." : "Add Subscription →"}
          </button>
        </div>
      </div>
    </div>
  );
}
