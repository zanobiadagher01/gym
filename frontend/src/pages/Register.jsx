import React, { useState } from 'react';

export default function Register(){
  const [form, setForm] = useState({ username:'', email:'', password:'' });

  async function handleSubmit(e){
    e.preventDefault();
    await fetch('http://localhost:4000/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type':'application/json' },
      body: JSON.stringify(form)
    });
    alert('Registered! Now log in.');
  }

  return (
    <div className="p-6 max-w-md mx-auto">
      <h2 className="text-2xl font-bold text-center mb-4" style={{ color:'#ff6b9f' }}>Register</h2>
      <form onSubmit={handleSubmit} className="space-y-3">
        <input placeholder="Username" value={form.username} onChange={e=>setForm({...form, username:e.target.value})} className="w-full border p-2 rounded"/>
        <input placeholder="Email" value={form.email} onChange={e=>setForm({...form, email:e.target.value})} className="w-full border p-2 rounded"/>
        <input placeholder="Password" type="password" value={form.password} onChange={e=>setForm({...form, password:e.target.value})} className="w-full border p-2 rounded"/>
        <button className="w-full py-2 text-white rounded" style={{ background:'linear-gradient(90deg,#ff6b9f,#ff8c42)' }}>Register</button>
      </form>
    </div>
  )
}