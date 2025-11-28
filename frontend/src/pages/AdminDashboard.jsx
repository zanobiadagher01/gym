import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function AdminDashboard() {
  const [exercises, setExercises] = useState([]);

  useEffect(() => {
    fetch("http://localhost:4000/api/exercises")
      .then((res) => res.json())
      .then((data) => setExercises(data))
      .catch((err) => console.error("Error fetching exercises:", err));
  }, []);

  return (
    <div className="w-full min-h-screen bg-gradient-to-br from-pink-200 via-white to-orange-100 p-6">
      <header className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-pink-600">Admin Dashboard</h1>
        <Link
          to="/add-exercise"
          className="bg-pink-500 text-white px-4 py-2 rounded-xl shadow hover:bg-pink-600"
        >
          + Add Exercise
        </Link>
      </header>

      <div className="bg-white p-6 rounded-xl shadow-lg">
        <h2 className="text-2xl font-semibold text-orange-600 mb-4">All Exercises</h2>
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-pink-100 text-left">
              <th className="p-3">Image</th>
              <th className="p-3">Name</th>
              <th className="p-3">Description</th>
              <th className="p-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {exercises.map((ex) => (
              <tr key={ex.id} className="border-b hover:bg-orange-50">
                <td className="p-3">
                  <img src={ex.imageUrl} alt={ex.name} className="w-16 h-16 rounded-md object-cover" />
                </td>
                <td className="p-3 font-semibold">{ex.name}</td>
                <td className="p-3 text-sm text-gray-600">{ex.description}</td>
                <td className="p-3">
                  <div className="flex gap-2">
                    <Link
                      to={`/edit-exercise/${ex.id}`}
                      className="px-3 py-1 bg-orange-400 text-white rounded hover:bg-orange-500"
                    >
                      Edit
                    </Link>
                    <button
                      className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600"
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
