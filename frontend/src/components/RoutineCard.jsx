import { useState } from "react";

function RoutineCard({ title, desc }) {
  const [active, setActive] = useState(false);

  return (
    <div
      onClick={() => setActive(!active)}
      className={`cursor-pointer p-5 rounded-xl border transition-all duration-200 
      ${
        active
          ? "border-blue-500 bg-blue-50"
          : "border-gray-200 bg-white"
      }`}
    >
      <h3 className="font-semibold text-lg">{title}</h3>
      <p className="text-gray-500 text-sm mt-1">{desc}</p>
    </div>
  );
}

export default RoutineCard;