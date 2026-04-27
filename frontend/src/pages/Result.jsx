import { useLocation, useNavigate } from "react-router-dom";

function Result() {
  const location = useLocation();
  const navigate = useNavigate();
  const state = location.state || JSON.parse(localStorage.getItem("result"));

  if (!state || !state.gpt) {
    return <div className="p-8">No data available</div>;
  }

  const { prediction, confidence, gpt } = state;

  return (
    <div className="p-8 bg-gray-50 min-h-screen">

      {/* BACK BUTTON */}
      <button
        onClick={() => navigate("/upload")}
        className="text-gray-600 text-sm mb-6 hover:underline"
      >
        ← Analyze Another Scan
      </button>

      {/* TITLE */}
      <h1 className="text-2xl font-bold mb-2">
        Alzheimer's Risk Assessment Results
      </h1>

      <p className="text-gray-500 mb-6">
        Based on MRI scan analysis and AI-powered insights
      </p>

      {/* RISK BOX */}
      <div className="p-6 rounded-xl bg-yellow-100 border border-yellow-300 mb-6">
        <h2 className="text-xl font-bold text-orange-600">
          {gpt.risk_level} Risk
        </h2>
        <p className="text-gray-700 mt-2">{gpt.summary}</p>
      </div>

      {/* GRID SECTIONS */}
      <div className="grid grid-cols-2 gap-6">

        <Card
          title="Beneficial Activities"
          items={gpt.beneficial}
          color="green"
        />

        <Card
          title="Sleep & Rest"
          items={gpt.sleep}
          color="green"
        />

        <Card
          title="Activities to Avoid"
          items={gpt.avoid}
          color="red"
        />

        <Card
          title="Precautions"
          items={gpt.precautions}
          color="yellow"
        />

      </div>

      {/* MODEL INFO (optional but nice) */}
      <div className="mt-8 text-center text-sm text-gray-500">
        Prediction: {prediction} | Confidence: {(confidence * 100).toFixed(2)}%
      </div>
    </div>
  );
}

function Card({ title, items, color }) {
  const colorMap = {
    green: "bg-green-50 border-green-200",
    red: "bg-red-50 border-red-200",
    yellow: "bg-yellow-50 border-yellow-200"
  };

  return (
    <div className={`p-5 rounded-xl border ${colorMap[color]}`}>
      <h3 className="font-semibold mb-3">{title}</h3>

      <ul className="space-y-2 text-sm text-gray-700">
        {items.map((item, i) => (
          <li key={i} className="flex gap-2">
            <span>•</span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Result;