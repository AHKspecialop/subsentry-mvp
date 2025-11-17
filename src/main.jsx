import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Login from './components/Login.jsx'
import Dashboard from './components/Dashboard.jsx'
import AddSubscription from './components/AddSubscription.jsx'
import './styles.css'
import { auth } from './firebase.js'
import { onAuthStateChanged } from 'firebase/auth'
import { useState, useEffect } from 'react'

function AppWrapper() {
  const [user, setUser] = useState(null)
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, u => setUser(u))
    return () => unsub()
  }, [])
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={ user ? <Navigate to='/dashboard'/> : <Login /> } />
        <Route path='/dashboard' element={ user ? <Dashboard /> : <Navigate to='/'/> } />
        <Route path='/add' element={ user ? <AddSubscription /> : <Navigate to='/'/> } />
      </Routes>
    </BrowserRouter>
  )
}

createRoot(document.getElementById('root')).render(<AppWrapper />)
