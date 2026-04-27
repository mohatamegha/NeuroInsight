import { FaBrain } from "react-icons/fa";
import { FiShield } from "react-icons/fi";
import { useState } from "react";
import { PiHandHeartBold } from "react-icons/pi";
import { FaRegUser } from "react-icons/fa";
import { useNavigate } from "react-router-dom";


function Header() {
  const [active, setActive] = useState("caregiver");
  const navigate = useNavigate();

  return (
    <div onClick={()=>navigate('/')} className="cursor-pointer sticky top-0 flex justify-between items-center px-6 py-3 bg-white shadow-sm border border-gray-300">

      {/* LEFT */}
      <div className="flex items-center gap-3">
        <div className="bg-blue-100 p-4 rounded-lg">
          <FaBrain className="text-blue-600 text-xl" />
        </div>

        <div>
          <h1 className="font-semibold text-lg">NeuroInsight</h1>
          <p className="text-xs text-gray-500">
            AI-Powered Brain Health
          </p>
        </div>
      </div>

      {/* CENTER TOGGLE */}
      <div className="flex bg-gray-100 rounded-full p-1">
        <button
          onClick={() => setActive("caregiver")}
          className={`px-4 py-1 rounded-full text-m flex items-center gap-2 transition
          ${
            active === "caregiver"
              ? "bg-white shadow font-medium"
              : "text-gray-500"
          }`}
        >
          <div className="h-9 flex items-center gap-2">
            <PiHandHeartBold/>
            Caregiver 
          </div>
        </button>

        <button
          onClick={() => setActive("user")}
          className={`px-4 py-1 rounded-full text-sm flex items-center gap-2 transition
          ${
            active === "user"
              ? "bg-white shadow font-medium"
              : "text-gray-500"
          }`}
        >
          <div className="h-9 flex items-center gap-2">
            <FaRegUser/>
            User
          </div> 
        </button>
      </div>

      {/* RIGHT */}
      <div className="flex items-center gap-2 text-gray-500 text-sm">
        <FiShield />
        <span>Secure & Private</span>
      </div>

    </div>
  );
}

export default Header;