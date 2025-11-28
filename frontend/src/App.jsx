import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Link } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import Exercises from './pages/Exercises';
import AddExercise from './pages/AddExercise';
import LandingPage from './pages/LandingPage';
import { UserProvider, useUser } from './context/UserContext';
import { ProtectedRoute, RoleRoute } from './components/ProtectedRoute';
import AdminDashboard from './pages/AdminDashboard';


function Navbar() {
const { user, logout } = useUser();
return (
<nav className="flex justify-between items-center p-4 bg-pink-200">
<Link to="/" className="font-bold text-pink-600">🏋️ Gym App</Link>
<div className="flex gap-4">
{user && <Link to="/exercises">Exercises</Link>}
{user && <Link to="/add-exercise">Add Exercise</Link>}
{!user && <Link to="/login">Login</Link>}
{!user && <Link to="/register">Register</Link>}
{user && <button onClick={logout} className="text-red-600">Logout</button>}
</div>
</nav>
);
}


// function ProtectedRoute({ children }) {
// const { user } = useUser();
// if (!user) return <Navigate to="/" />;
// return children;
// }


export default function App() {
  return (
    <UserProvider>
      <Router>

        {window.location.pathname !== "/" && <Navbar />}

        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          <Route
            path="/exercises"
            element={<ProtectedRoute><Exercises /></ProtectedRoute>}
          />
          <Route
            path="/add-exercise"
            element={<ProtectedRoute><AddExercise /></ProtectedRoute>}
          />
          <Route
            path="/admin-dashboard"
            element={<RoleRoute allowedRoles={['admin']}><AdminDashboard /></RoleRoute>}
          />
        </Routes>
      </Router>
    </UserProvider>
  );
}