import React, { useEffect, useState } from 'react'
import { collection, query, where, onSnapshot } from 'firebase/firestore'
import { db, auth } from '../firebase.js'
import { useNavigate } from 'react-router-dom'
import { signOut } from 'firebase/auth'

export default function Dashboard() {
  const [subs, setSubs] = useState([])
  const navigate = useNavigate()

  useEffect(()=>{
    if (!auth.currentUser) return
    const q = query(collection(db, 'subscriptions'), where('userId', '==', auth.currentUser.uid))
    const unsub = onSnapshot(q, snap => {
      setSubs(snap.docs.map(d => ({ id: d.id, ...d.data() })))
    })
    return ()=>unsub()
  },[])

  const monthlyTotal = subs.filter(s=>s.cycle==='monthly').reduce((a,c)=>a + (c.amount||0), 0)
  const annualTotal = subs.filter(s=>s.cycle==='annual').reduce((a,c)=>a + (c.amount||0), 0)

  return (
    <div className="page">
      <div className="topbar">
        <div className="brand">SubSentry</div>
        <div className="actions">
          <button onClick={()=>navigate('/add')}>+ Add Subscription</button>
          <button onClick={()=>{ signOut(auth); navigate('/') }}>Logout</button>
        </div>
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
        {subs.length===0 && <p>No subscriptions yet. Click Add to create one.</p>}
        <ul>
          {subs.map(s=> (
            <li key={s.id}>
              <div className="left">
                <div className="name">{s.name}</div>
                <div className="meta">{s.cycle} • Next: {s.nextRenewal}</div>
              </div>
              <div className="right">₹{s.amount}</div>
            </li>
          ))}
        </ul>
      </div>

    </div>
  )
}
