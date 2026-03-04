import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { generateRoadmap } from "../services/api";

export default function Dashboard() {
  const [goal, setGoal] = useState("");
  const [skillLevel, setSkillLevel] = useState("Beginner");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleGenerate = async () => {
    if (!goal) return alert("Please enter a goal");

    try {
      setLoading(true);

      const roadmap = await generateRoadmap(goal, skillLevel);

      // Pass roadmap to next page
      navigate("/roadmap", { state: { roadmap } });

    } catch (error) {
      console.error(error);
      alert("Failed to generate roadmap");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-10">
      <h1 className="text-2xl font-bold mb-6">Generate Roadmap</h1>

      <input
        type="text"
        placeholder="Enter your goal"
        value={goal}
        onChange={(e) => setGoal(e.target.value)}
        className="border p-3 rounded w-full mb-4"
      />

      <select
        value={skillLevel}
        onChange={(e) => setSkillLevel(e.target.value)}
        className="border p-3 rounded w-full mb-4"
      >
        <option>Beginner</option>
        <option>Intermediate</option>
        <option>Advanced</option>
      </select>

      <button
        onClick={handleGenerate}
        className="bg-blue-600 text-white px-6 py-3 rounded"
      >
        {loading ? "Generating..." : "Generate Roadmap"}
      </button>
    </div>
  );
}
