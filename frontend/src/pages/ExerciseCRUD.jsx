import React, { useEffect, useState } from 'react';

export default function ExerciseCRUD(){
  const [exercises, setExercises] = useState([]);
  const [form, setForm] = useState({ name:'', description:'', imageUrl:'' });
  const token = localStorage.getItem('token');

  async function load(){
    const res = await fetch('http://localhost:4000/api/exercises');
    const data = await res.json();
    setExercises(data);
  }

  useEffect(()=>{ load(); },[]);

  async function handleAdd(e){
    e.preventDefault();
    await fetch('http://localhost:4000/api/exercises', {
      method:'POST',
      headers:{ 'Content-Type':'application/json', Authorization:'Bearer '+token },
      body: JSON.stringify(form)
    });
    setForm({ name:'', description:'', imageUrl:'' });
    load();
  }

  async function handleDelete(id){
    if(!confirm('Delete this exercise?')) return;
    await fetch(`http://localhost:4000/api/exercises/${id}`, {
      method:'DELETE', headers:{ Authorization:'Bearer '+token }
    });
    load();
  }

  return (
    <div className="p-6">
      <h2 className="text-2xl mb-4" style={{ color:'#ff6b9f' }}>Manage Exercises</h2>

      <form onSubmit={handleAdd} className="space-y-2 mb-6">
        <input placeholder="Name" value={form.name} onChange={e=>setForm({...form, name:e.target.value})} className="border p-2 rounded w-full" />
        <textarea placeholder="Description" value={form.description} onChange={e=>setForm({...form, description:e.target.value})} className="border p-2 rounded w-full" />
        <input placeholder="Image URL" value={form.imageUrl} onChange={e=>setForm({...form, imageUrl:e.target.value})} className="border p-2 rounded w-full" />
        <button className="py-2 px-4 text-white rounded" style={{ background:'linear-gradient(90deg,#ff6b9f,#ff8c42)' }}>Add Exercise</button>
      </form>

      <div className="grid grid-cols-3 gap-4">
        {exercises.map(ex => (
          <div key={ex.id} className="p-3 border rounded shadow-sm">
            <img src={ex.imageUrl || 'https://via.placeholder.com/200'} className="w-full h-32 object-cover rounded" />
            <h3 className="font-bold mt-2">{ex.name}</h3>
            <p className="text-sm">{ex.description}</p>
            <button onClick={()=>handleDelete(ex.id)} className="mt-2 py-1 px-3 rounded text-white" style={{ background:'#ff6b9f' }}>Delete</button>
          </div>
        ))}
      </div>
    </div>
  )
}