import React, { useState } from 'react'
import { addDoc, collection } from 'firebase/firestore'
import { db, auth } from '../firebase.js'
import { useNavigate } from 'react-router-dom'

export default function AddSubscription() {
  const [name, setName] = useState('')
  const [amount, setAmount] = useState('')
  const [cycle, setCycle] = useState('monthly')
  const [nextRenewal, setNextRenewal] = useState('')
  const navigate = useNavigate()

  const save = async () => {
    if (!name || !amount || !nextRenewal) return alert('Please fill in required fields')
    try {
      await addDoc(collection(db, 'subscriptions'), {
        userId: auth.currentUser.uid,
        name,
        amount: Number(amount),
        cycle,
        nextRenewal,
        createdAt: new Date().toISOString()
      })
      navigate('/dashboard')
    } catch (e) {
      alert('Failed to add: ' + e.message)
    }
  }

  return (
    <div className="page">
      <div className="card">
        <h2>Add Subscription</h2>
        <input placeholder="Service Name (e.g., Netflix)" value={name} onChange={e=>setName(e.target.value)} />
        <input placeholder="Amount (numbers only)" value={amount} onChange={e=>setAmount(e.target.value)} />
        <select value={cycle} onChange={e=>setCycle(e.target.value)}>
          <option value="monthly">Monthly</option>
          <option value="annual">Annual</option>
        </select>
        <label>Next renewal date</label>
        <input type="date" value={nextRenewal} onChange={e=>setNextRenewal(e.target.value)} />
        <div className="row">
          <button onClick={()=>navigate('/dashboard')}>Cancel</button>
          <button className="primary" onClick={save}>Add in Seconds →</button>
        </div>
      </div>
    </div>
  )
}
