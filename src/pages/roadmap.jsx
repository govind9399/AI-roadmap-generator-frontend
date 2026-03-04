import { useLocation } from "react-router-dom";

export default function Roadmap() {
  const location = useLocation();
  const roadmap = location.state?.roadmap || [];

  return (
    <div className="p-10">
      <h1 className="text-2xl font-bold mb-6">Your Roadmap</h1>

      {roadmap.length === 0 ? (
        <p>No roadmap data found.</p>
      ) : (
        <div className="space-y-4">
          {roadmap.map((step) => (
            <div
              key={step.order}
              className="p-4 border rounded-lg bg-white shadow"
            >
              <h2 className="font-semibold">
                Step {step.order}: {step.title}
              </h2>
              <p className="text-gray-600">
                Duration: {step.duration}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
