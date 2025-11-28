import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Login(){
  const [form, setForm] = useState({ username:'', password:'' });
  const nav = useNavigate();

  async function handleSubmit(e){
    e.preventDefault();
    const res = await fetch('http://localhost:4000/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type':'application/json' },
      body: JSON.stringify(form)
    });
    const data = await res.json();
    if (data.token){
      localStorage.setItem('token', data.token);
      alert('Welcome!');
      nav('/crud');
    }
  }

  return (
    <div className="p-6 max-w-md mx-auto">
      <h2 className="text-2xl font-bold text-center mb-4" style={{ color:'#ff8c42' }}>Login</h2>
      <form onSubmit={handleSubmit} className="space-y-3">
        <input placeholder="Username" value={form.username} onChange={e=>setForm({...form, username:e.target.value})} className="w-full border p-2 rounded"/>
        <input placeholder="Password" type="password" value={form.password} onChange={e=>setForm({...form, password:e.target.value})} className="w-full border p-2 rounded"/>
        <button className="w-full py-2 text-white rounded" style={{ background:'linear-gradient(90deg,#ff6b9f,#ff8c42)' }}>Login</button>
      </form>
    </div>
  )
}