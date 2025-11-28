import { motion } from "framer-motion";
import { Link } from "react-router-dom";

function LandingNavbar() {
  return (
    <nav className="w-full flex justify-between items-center p-4 bg-white shadow-md fixed top-0 left-0 z-50">
      <h1 className="text-2xl font-bold text-pink-500">FitPink</h1>
      <div className="flex gap-4 text-orange-500 font-semibold">
        <a href="#hero" className="hover:text-pink-500">Home</a>
        <a href="#about" className="hover:text-pink-500">About</a>
        <Link to="/exercises" className="hover:text-pink-500">Exercises</Link>
        <Link to="/login" className="hover:text-pink-500">Login</Link>
        <Link to="/register" className="hover:text-pink-500">Register</Link>
      </div>
    </nav>
  );
}

function LandingFooter() {
  return (
    <footer className="w-full bg-white py-6 mt-20 shadow-inner text-center text-sm text-orange-500">
      <p>© 2025 FitPink Gym. All Rights Reserved.</p>
    </footer>
  );
}

export default function LandingPage() {
  return (
    <div className="w-full min-h-screen bg-gradient-to-br from-pink-200 via-white to-orange-100 pt-20">
      <div className="w-10 h-4 bg-red-600"></div>
      <LandingNavbar />

      {/* HERO SECTION */}
      <section
        id="hero"
        className="w-full min-h-screen flex flex-col md:flex-row items-center justify-between px-6 md:px-16"
      >
        <div className="max-w-xl text-center md:text-left">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl font-extrabold text-pink-600"
          >
            Build Your Dream Body
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="mt-4 text-lg text-orange-600"
          >
            Track your workouts, choose your exercises, and stay motivated with a clean and pretty interface.
          </motion.p>

          <div className="flex justify-center md:justify-start gap-4 mt-6">
            <Link
              to="/login"
              className="bg-pink-500 text-white px-6 py-3 rounded-xl shadow-md hover:bg-pink-600"
            >
              Login
            </Link>
            <Link
              to="/register"
              className="bg-orange-400 text-white px-6 py-3 rounded-xl shadow-md hover:bg-orange-500"
            >
              Register
            </Link>
          </div>
        </div>

        {/* IMAGE */}
        <motion.img
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4 }}
          src="https://i.pinimg.com/1200x/fd/0c/31/fd0c3151962097dcf762b82017224627.jpg"
          alt="Workout Girl"
          className="w-72 md:w-96 drop-shadow-xl mt-10 md:mt-0"
        />
      </section>

      {/* ABOUT SECTION */}
      <section id="about" className="py-20 px-6 md:px-16 text-center md:text-left">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl font-bold text-pink-600"
        >
          About FitPink
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mt-4 text-lg text-orange-700 max-w-2xl"
        >
          FitPink is your personal workout assistant. Choose exercises for every day of the week, track your routine, and stay consistent with a beautiful, motivating interface.
        </motion.p>
      </section>

      <LandingFooter />
    </div>
  );
}