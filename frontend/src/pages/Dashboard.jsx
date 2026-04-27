import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { FcClock } from "react-icons/fc";
import { IoBookOutline } from "react-icons/io5";
import { IoCalendarOutline } from "react-icons/io5";
import { GiMedicines } from "react-icons/gi";
import { GoClock } from "react-icons/go";



function Dashboard() {
  const navigate = useNavigate();

  const [activeCards, setActiveCards] = useState({});

  const toggleCard = (index) => {
    setActiveCards((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  const routineCards = [
    {
      title: "Keep a Daily Routine",
      desc: "Maintain consistent daily habits.",
      icon: GoClock,
    },
    {
      title: "Use Written Reminders",
      desc: "Write down tasks and events.",
      icon: IoBookOutline,
    },
    {
      title: "Plan Enjoyable Activities",
      desc: "Engage in enjoyable daily tasks.",
      icon: IoCalendarOutline,
    },
    {
      title: "Medication Reminders",
      desc: "Ensure timely medication intake.",
      icon: GiMedicines,
    },
  ];

  const tips = [
    "Remind the person who you are if he or she doesn't remember, but try not to say, 'Don't you remember?'",
    "Add music to exercises or activities if it helps motivate the person.",
    "Be realistic about how much activity can be done at one time.",
    "Take a walk together each day. Exercise is good for caregivers, too!",
    "Get exercise as often as you can. Try doing yoga or going for a walk.",
  ];

  return (
    <div className="p-8 bg-gray-50 min-h-screen">

      {/* HEADER */}
      <h1 className="text-2xl font-bold mb-6">NeuroInsight</h1>

      {/* MRI SECTION */}
      <div className="flex justify-between items-center p-6 rounded-xl bg-blue-50 border border-blue-200 shadow-sm">
        <div>
          <h2 className="text-lg font-semibold">
            Dementia Risk Assessment
          </h2>
          <p className="text-gray-600 text-sm">
            Upload an MRI brain scan to get AI-powered insights.
          </p>
        </div>

        <button
          onClick={() => navigate("/upload")}
          className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg shadow"
        >
          Upload MRI Scan
        </button>
      </div>

      {/* CARE MANAGEMENT */}
      <div className="flex justify-between items-center p-6 mt-6 rounded-xl bg-green-50 border border-green-200 shadow-sm">
        <div>
          <h2 className="text-lg font-semibold">Care Management</h2>
          <p className="text-gray-600 text-sm">
            Manage reminders and schedules.
          </p>
        </div>

        <button
          onClick={() => navigate("/todo")}
          className="px-5 py-2 border border-gray-300 rounded-lg hover:bg-gray-100"
        >
          Open To-Do Lists
        </button>
      </div>

      {/* DAILY ROUTINE */}
      <div className="mt-8">
        <h2 className="text-xl font-semibold mb-4">
          Daily Routine Management
        </h2>

        <div className="grid grid-cols-2 gap-5">
          {routineCards.map((card, index) => {
            const Icon = card.icon;
            return (  
              <div
                key={index}
                onClick={() => toggleCard(index)}
                className={`cursor-pointer p-5 rounded-xl border transition-all duration-200 flex gap-6 items-center
                ${
                  activeCards[index]
                    ? "border-blue-400 bg-blue-50 shadow"
                    : "border-gray-200 bg-white shadow-sm"
                }`}
              >
                <div className="flex align-center text-2xl text-blue-500">
                  <Icon />
                </div>
                <div>
                  <h3 className="font-semibold">{card.title}</h3>
                  <p className="text-gray-500 text-sm">{card.desc}</p>
                </div>
              </div>
            )}
          )}
        </div>
      </div>

      {/* TIPS SECTION */}
      <div className="mt-10">
        <h2 className="text-xl font-semibold mb-4">
          Tips for Interacting
        </h2>

        <div className="bg-white border border-gray-300 rounded-xl shadow-sm divide-y">
          {tips.map((tip, i) => (
            <div key={i} className="flex items-center gap-4 p-4 border-gray-300">
              <div className="text-gray-400 text-xl">💙</div>
              <p className="text-gray-700 text-sm">{tip}</p>
            </div>
          ))}
        </div>
      </div>

      {/* FOOTER */}
      <div className="text-center text-gray-400 text-xs mt-10">
        © 2024 NeuroInsight. For educational purposes only.
        <br />
        Not a substitute for professional medical advice.
      </div>
    </div>
  );
}

export default Dashboard;