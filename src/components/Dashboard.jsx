import React, { useEffect, useState } from "react";
import {
  collection,
  query,
  where,
  onSnapshot,
  deleteDoc,
  doc
} from "firebase/firestore";
import { db, auth } from "../firebase.js";
import { useNavigate } from "react-router-dom";
import { signOut } from "firebase/auth";

// Simple toast system
const Toast = ({ message }) => (
  <div className="toast">{message}</div>
);

export default function Dashboard() {
  const [subs, setSubs] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [search, setSearch] = useState("");
  const [toast, setToast] = useState("");
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  useEffect(() => {
    if (!auth.currentUser) return;

    const q = query(
      collection(db, "subscriptions"),
      where("userId", "==", auth.currentUser.uid)
    );

    const unsub = onSnapshot(q, snap => {
      const data = snap.docs.map(d => ({ id: d.id, ...d.data() }));
      setSubs(data);
      setFiltered(data);
      setLoading(false);
    });

    return () => unsub();
  }, []);

  // Filtering logic
  useEffect(() => {
    setFiltered(
      subs.filter(s =>
        s.name.toLowerCase().includes(search.toLowerCase())
      )
    );
  }, [search, subs]);

  const deleteSubscription = async id => {
    await deleteDoc(doc(db, "subscriptions", id));
    triggerToast("Subscription deleted");
  };

  const triggerToast = msg => {
    setToast(msg);
    setTimeout(() => setToast(""), 2500);
  };

  const monthlyTotal = filtered
    .filter(s => s.cycle === "monthly")
    .reduce((a, c) => a + (c.amount || 0), 0);

  const annualTotal = filtered
    .filter(s => s.cycle === "annual")
    .reduce((a, c) => a + (c.amount || 0), 0);

  return (
    <div className="page fade">

      {toast && <Toast message={toast} />}

      <div className="topbar">
        <div className="brand">SubSentry</div>
        <div className="actions">
          <button onClick={() => navigate("/add")}>+ Add</button>
          <button onClick={() => { signOut(auth); navigate("/"); }}>Logout</button>
        </div>
      </div>

      <div className="searchbar">
        <input
          placeholder="Search subscriptions…"
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </div>

      <div className="stats">
        <div className="card stat-card">
          <div className="label">Monthly Spend</div>
          <div className="value">₹{monthlyTotal}</div>
        </div>
        <div className="card stat-card">
          <div className="label">Annual Spend</div>
          <div className="value">₹{annualTotal}</div>
        </div>
      </div>

      <div className="list card">

        <h3>Your Subscriptions</h3>

        {/* Loading shimmer */}
        {loading && (
          <div className="shimmer-wrapper">
            {[1, 2, 3].map(i => (
              <div key={i} className="shimmer"></div>
            ))}
          </div>
        )}

        {!loading && filtered.length === 0 && (
          <div className="empty">
            <p>No subscriptions match your search.</p>
            <p>Add your first one to get started!</p>
          </div>
        )}

        <ul>
          {!loading &&
            filtered.map(s => (
              <li key={s.id} className="sub-item fade">
                <div className="left">
                  <div className="name">{s.name}</div>
                  <div className="meta">
                    {s.cycle} • Next: {s.nextRenewal}
                  </div>
                </div>

                <div className="right">
                  <div className="amount">₹{s.amount}</div>
                  <button
                    className="delete-btn"
                    onClick={() => deleteSubscription(s.id)}
                  >
                    ✕
                  </button>
                </div>
              </li>
            ))}
        </ul>
      </div>
    </div>
  );
}
