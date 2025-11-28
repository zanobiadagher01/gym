import React, { useState, useEffect } from 'react';
import { useUser } from '../context/UserContext';


export default function Exercises() {
const { token } = useUser();
const [exercises, setExercises] = useState([]);
const [editing, setEditing] = useState(null);
const [newData, setNewData] = useState({ name: '', description: '', imageUrl: '' });



/**
 * Fetches the list of exercises from the server and updates the state with the response.
 * This function is called when the component mounts and whenever the user deletes or edits an exercise.
 * It is also called when the user saves their changes to an exercise.
 * @memberof Exercises
 */
async function fetchExercises() {
const res = await fetch('http://localhost:4000/api/exercises');
const data = await res.json();
setExercises(data);
}

useEffect(() => {
fetchExercises();
}, []);

async function handleDelete(id) {
await fetch(`http://localhost:4000/api/exercises/${id}`, {
method: 'DELETE',
headers: { Authorization: 'Bearer ' + token }
});
fetchExercises();
}

async function handleEdit(ex) {
setEditing(ex.id);
setNewData(ex);
}

async function handleSave(id) {
await fetch(`http://localhost:4000/api/exercises/${id}`, {
method: 'PUT',
headers: {
'Content-Type': 'application/json',
Authorization: 'Bearer ' + token
},
body: JSON.stringify(newData)
});
setEditing(null);
fetchExercises();
}

return (
<div className="p-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
{exercises.map(ex => (
<div key={ex.id} className="border rounded-2xl p-4 bg-white shadow">
{editing === ex.id ? (
<>
<input className="border p-1 w-full mb-1" value={newData.name} onChange={e=>setNewData({...newData, name:e.target.value})} />
<textarea className="border p-1 w-full mb-1" value={newData.description} onChange={e=>setNewData({...newData, description:e.target.value})}></textarea>
<input className="border p-1 w-full mb-1" value={newData.imageUrl} onChange={e=>setNewData({...newData, imageUrl:e.target.value})} />
<button onClick={()=>handleSave(ex.id)} className="bg-orange-400 text-white px-2 py-1 rounded">Save</button>
</>
) : (
<>
<img src={ex.imageUrl} alt={ex.name} className="w-full h-40 object-cover rounded mb-2" />
<h2 className="font-bold text-lg text-pink-600">{ex.name}</h2>
<p className="text-sm text-gray-700">{ex.description}</p>
<div className="flex gap-2 mt-2">
<button onClick={()=>handleEdit(ex)} className="bg-pink-400 text-white px-2 py-1 rounded">Edit</button>
<button onClick={()=>handleDelete(ex.id)} className="bg-red-400 text-white px-2 py-1 rounded">Delete</button>
</div>
</>
)}
</div>
))}
</div>
);
}