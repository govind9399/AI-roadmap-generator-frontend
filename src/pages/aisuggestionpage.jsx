import { useState } from "react";

export default function AISuggestions({ onBack }) {
  const [suggestions] = useState({
    summary:
      "Based on your progress, you are strong in HTML & CSS but need improvement in JavaScript fundamentals.",
    weakAreas: ["Closures", "Async/Await", "Array Methods"],
    recommendations: [
      "Build 2 mini JavaScript projects",
      "Practice 20 coding problems on arrays",
      "Watch an advanced JS tutorial",
    ],
    resources: [
      { title: "JavaScript Crash Course", link: "#" },
      { title: "Async JavaScript Guide", link: "#" },
      { title: "React Beginner Playlist", link: "#" },
    ],
  });

  return (
    <div className="min-h-screen bg-gray-100 p-10">

      {/* Back Button */}
      <button
        onClick={onBack}
        className="mb-6 text-blue-600 hover:underline"
      >
        ← Back to Dashboard
      </button>

      <h1 className="text-3xl font-bold mb-8">
        🤖 AI Learning Insights
      </h1>

      {/* AI Summary Card */}
      <div className="bg-white p-6 rounded-xl shadow-md mb-8">
        <h2 className="text-xl font-semibold mb-3">
          📊 Performance Summary
        </h2>
        <p className="text-gray-700">{suggestions.summary}</p>
      </div>

      {/* Weak Areas */}
      <div className="bg-white p-6 rounded-xl shadow-md mb-8">
        <h2 className="text-xl font-semibold mb-4">
          ⚠ Areas to Improve
        </h2>

        <div className="flex flex-wrap gap-3">
          {suggestions.weakAreas.map((area, index) => (
            <span
              key={index}
              className="bg-red-100 text-red-700 px-4 py-2 rounded-full text-sm"
            >
              {area}
            </span>
          ))}
        </div>
      </div>

      {/* Recommendations */}
      <div className="bg-white p-6 rounded-xl shadow-md mb-8">
        <h2 className="text-xl font-semibold mb-4">
          🚀 Recommended Actions
        </h2>

        <ul className="list-disc list-inside text-gray-700 space-y-2">
          {suggestions.recommendations.map((rec, index) => (
            <li key={index}>{rec}</li>
          ))}
        </ul>
      </div>

      {/* Learning Resources */}
      <div className="bg-white p-6 rounded-xl shadow-md">
        <h2 className="text-xl font-semibold mb-4">
          📚 Suggested Resources
        </h2>

        <div className="space-y-3">
          {suggestions.resources.map((resource, index) => (
            <div
              key={index}
              className="flex justify-between items-center p-4 border rounded-lg hover:bg-gray-50"
            >
              <span>{resource.title}</span>
              <a
                href={resource.link}
                className="text-blue-600 hover:underline"
              >
                View →
              </a>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
