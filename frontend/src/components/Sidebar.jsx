"use client";
import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { LogOut } from "lucide-react";

export default function Sidebar() {
  const location = useLocation();
  const navigate = useNavigate();

  const sidebarItems = [
    { path: "/dashboard", label: "Admin Dashboard", icon: "/icons/admin.png" },
    { path: "/patientbooking", label: "Patient Booking", icon: "/icons/patient.png" },
    { path: "/past-history", label: "Past History", icon: "/icons/history.png" },
    { path: "/uploadreports", label: "Upload Reports", icon: "/icons/upload.png" },
    { path: "/lab-management", label: "Lab Management", icon: "/icons/lab.png" },
    { path: "/analysis-finance", label: "Analysis & Finance", icon: "/icons/finance.png" },
    { path: "/reportgenerator", label: "Report Generator", icon: "/icons/report.png" },
  ];

  // ✅ Logout Function
  const handleLogout = () => {
    localStorage.removeItem("adminAuth");
    navigate("/"); // redirect to login
  };

  return (
    <aside className="w-64 bg-white rounded-r-3xl shadow-md flex flex-col justify-between py-8">
      {/* Sidebar Items */}
      <nav className="flex flex-col space-y-8 px-8 text-gray-700 text-sm">
        {sidebarItems.map((item) => (
          <Link key={item.path} to={item.path}>
            <SidebarItem
              icon={item.icon}
              label={item.label}
              active={location.pathname === item.path}
            />
          </Link>
        ))}
      </nav>

      {/* Logout Button */}
      <div className="px-8 mt-8">
        <button
          onClick={handleLogout}
          className="w-full flex items-center justify-center space-x-2 text-[#004d46] hover:bg-[#e8f5f3] py-2 rounded-md transition-all"
        >
          <LogOut size={18} />
          <span className="text-sm font-medium">Logout</span>
        </button>
      </div>
    </aside>
  );
}

/* Sidebar Item Component */
const SidebarItem = ({ icon, label, active }) => (
  <div
    className={`flex items-center space-x-3 cursor-pointer transition ${
      active ? "text-[#00b3a4] font-semibold" : "text-gray-600 hover:text-[#00b3a4]"
    }`}
  >
    <img src={icon} alt={label} className="h-5 w-5 opacity-80" />
    <span>{label}</span>
  </div>
);
