import { NavLink } from "react-router-dom";

 export default function LandingPage({ onGetStarted }) {
     
  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-600 to-indigo-700 text-white">

      {/* Navbar */}
      <div className="flex justify-between items-center px-10 py-6">
        <h1 className="text-2xl font-bold">AI Roadmap</h1>
        <div className="space-x-4">
          <button className="hover:underline">Login</button>
          <button className="bg-white text-blue-700 px-4 py-2 rounded-lg font-medium">
            Signup
          </button>
        </div>
      </div>

      {/* Hero Section */}
      <div className="flex flex-col items-center text-center mt-20 px-6">
        <h2 className="text-5xl font-bold mb-6 leading-tight">
          Generate Your Personalized <br /> Learning Roadmap
        </h2>

        <p className="text-lg max-w-2xl mb-8 text-blue-100">
          Enter your career goal and skill level. Our AI will generate a
          structured step-by-step roadmap to achieve it faster.
        </p>

        <NavLink to="/dashboard"
          onClick={onGetStarted}
          className="bg-white text-blue-700 px-8 py-4 rounded-xl font-semibold text-lg hover:scale-105 transition"
        >
          🚀 Get Started
        </NavLink>
      </div>

      {/* Features Section */}
      <div className="mt-28 bg-white text-gray-800 py-20 px-10 rounded-t-3xl">
        <h3 className="text-3xl font-bold text-center mb-14">
          Why Use AI Roadmap Generator?
        </h3>

        <div className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto">
          
          <div className="shadow-lg p-8 rounded-xl text-center">
            <h4 className="text-xl font-semibold mb-3">🎯 Personalized Plans</h4>
            <p className="text-gray-600">
              Roadmaps tailored to your goal and experience level.
            </p>
          </div>

          <div className="shadow-lg p-8 rounded-xl text-center">
            <h4 className="text-xl font-semibold mb-3">📊 Progress Tracking</h4>
            <p className="text-gray-600">
              Track your learning journey step-by-step.
            </p>
          </div>

          <div className="shadow-lg p-8 rounded-xl text-center">
            <h4 className="text-xl font-semibold mb-3">🤖 AI Suggestions</h4>
            <p className="text-gray-600">
              Smart recommendations based on your progress.
            </p>
          </div>

        </div>
      </div>

      {/* Footer */}
      <div className="bg-gray-900 text-gray-400 text-center py-6">
        © 2026 AI Roadmap Generator. Built by Govind 🚀
      </div>
    </div>
  );
}
