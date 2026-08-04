import React, {useState} from 'react'
import { api } from '../api'
import { useNavigate } from 'react-router-dom'

export default function Register(){
  const [name,setName]=useState('')
  const [email,setEmail]=useState('')
  const [password,setPassword]=useState('')
  const [err,setErr]=useState(null)
  const nav = useNavigate()

  const submit = async (e) => {
    e.preventDefault();
    setErr(null)
    try{
      const res = await api.post('/api/auth/register', { name, email, password })
      localStorage.setItem('token', res.data.token)
      nav('/')
    }catch(err){ setErr(err?.response?.data?.error || 'Register failed') }
  }

  return (
    <div>
      <h2>Register</h2>
      <form onSubmit={submit}>
        <input placeholder="Name" value={name} onChange={e=>setName(e.target.value)} />
        <input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
        <input placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
        <button type="submit">Create account</button>
      </form>
      {err && <p style={{color:'red'}}>{err}</p>}
    </div>
  )
}
