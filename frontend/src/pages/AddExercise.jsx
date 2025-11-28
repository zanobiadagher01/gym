import React, { useState } from "react";
import { useUser } from "../context/UserContext";

// Mocking useUser context and token since external files/contexts are not supported in single-file output
// const useUser = () => ({
//   token: "mock-auth-token-12345", // Simulate an authenticated user token
// });

// Themed AddExercise Component (now named App to be the default export)
const App = () => {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [message, setMessage] = useState(null); // State for success/error message
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const { token } = useUser();

  async function handleAdd(e) {
    e.preventDefault();
    setIsSubmitting(true);
    setMessage(null);
    
    const res = await fetch("http://localhost:4000/api/exercises", {
    method: "POST",
    headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + token,
      },
      body: JSON.stringify({ name, description, imageUrl }),
    });

    const success = res.ok;

    if (success) { 
      const data = await res.json();
      console.log("Exercise added:",data);

      setMessage({ type: 'success', text: "✅ Exercise added successfully! Ready for the next one." });
      setName("");
      setDescription("");
      setImageUrl("");
    } else {
      setMessage({ type: 'error', text: "❌ Failed to add exercise. Please check your network or token." });
    }
    
    setIsSubmitting(false);
  }

  // Tailwind classes for the message box
  const messageClasses = message 
    ? (message.type === 'success' ? 'bg-pink-100 text-pink-700 border-pink-300' : 'bg-red-100 text-red-700 border-red-300')
    : '';

  return (
    <div className="min-h-screen bg-gray-50 font-sans p-4 sm:p-8 flex items-center justify-center">
        <div className="w-full max-w-md p-8 bg-white rounded-2xl shadow-xl transition-all duration-300 transform hover:shadow-2xl">
          
          <h1 className="text-3xl font-extrabold text-center mb-6">
            <span className="text-pink-500">Add New </span> 
            <span className="text-orange-400">Movement</span>
          </h1>

          {/* Message Box (replacing alert()) */}
          {message && (
            <div className={`p-3 mb-4 rounded-lg border-l-4 ${messageClasses} font-medium`}>
                {message.text}
            </div>
          )}

          <form onSubmit={handleAdd} className="flex flex-col gap-5">
            
            {/* Exercise Name Input */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
              <input
                type="text"
                className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 transition duration-150"
                placeholder="e.g., Dumbbell Bicep Curl"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
            
            {/* Description Textarea */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
              <textarea
                className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 transition duration-150 resize-y"
                placeholder="Detailed instructions, muscles targeted, etc."
                rows="4"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                required
              />
            </div>
            
            {/* Image URL Input */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Image/GIF URL (Optional)</label>
              <input
                type="url"
                className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 transition duration-150"
                placeholder="https://example.com/bicep_curl.gif"
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
              />
            </div>
            
            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting || !name || !description}
              className="w-full px-6 py-3 bg-orange-400 text-white font-bold rounded-xl shadow-md transition duration-200 hover:bg-pink-500 hover:shadow-lg focus:outline-none focus:ring-4 focus:ring-orange-300 transform active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
            >
              {isSubmitting ? (
                <>
                  <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  <span>Adding Exercise...</span>
                </>
              ) : (
                <>
                  <span>✨ Add Exercise</span>
                </>
              )}
            </button>
            
          </form>
        </div>
    </div>
  );
};

export default App;