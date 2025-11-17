import React, { useState } from 'react'
import { signInWithEmailAndPassword, createUserWithEmailAndPassword, signInWithPopup } from 'firebase/auth'
import { auth, googleProvider } from '../firebase.js'
import { useNavigate } from 'react-router-dom'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [mode, setMode] = useState('login') // login | signup
  const [error, setError] = useState(null)
  const navigate = useNavigate()

  const handleEmailAuth = async () => {
    setError(null)
    try {
      if (mode === 'login') {
        await signInWithEmailAndPassword(auth, email, password)
      } else {
        await createUserWithEmailAndPassword(auth, email, password)
      }
      navigate('/dashboard')
    } catch (e) {
      setError(e.message)
    }
  }

  const handleGoogle = async () => {
    try {
      await signInWithPopup(auth, googleProvider)
      navigate('/dashboard')
    } catch (e) {
      setError(e.message)
    }
  }

  return (
    <div className="page auth-page">
      <div className="card auth-card">
        <h1 className="brand">SubSentry</h1>
        <p className="tag">Bold • Fast • Efficient</p>

        <div className="toggle">
          <button onClick={()=>setMode('login')} className={mode==='login' ? 'active':''}>Login</button>
          <button onClick={()=>setMode('signup')} className={mode==='signup' ? 'active':''}>Sign up</button>
        </div>

        <input type="email" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
        <input type="password" placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} />

        <button className="primary" onClick={handleEmailAuth}>{mode==='login' ? 'Login' : 'Create Account'}</button>

        <div className="or">OR</div>
        <button className="google" onClick={handleGoogle}>Sign in with Google</button>

        {error && <div className="error">{error}</div>}
        <p className="small">By continuing you agree to the terms. This is a demo app for academic purposes.</p>
      </div>
    </div>
  )
}
