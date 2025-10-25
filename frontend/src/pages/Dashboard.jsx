"use client";
import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import {
  LogOut,
  IndianRupee,
  Search,
} from "lucide-react";
import { useNavigate, Link, useLocation } from "react-router-dom";

export default function Dashboard() {
  const navigate = useNavigate();
  const location = useLocation();

  const [dashboardData, setDashboardData] = useState({
    bookings: [],
    chartData: [],
    totalTests: 0,
    totalCollected: 0,
    totalDue: 0,
    totalRevenue: 0,
    revenueA: 0,
    revenueB: 0,
    revenueC: 0,
  });

  const fetchDashboardData = async () => {
    try {
      const response = await axios.get("http://localhost:5000/api/dashboard");
      setDashboardData(response.data);
    } catch (error) {
      console.error("Error fetching dashboard data:", error);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("adminAuth");
    navigate("/");
  };

  // Sidebar Menu Items
  const sidebarItems = [
    { path: "/dashboard", label: "Admin Dashboard", icon: "/icons/admin.png" },
    { path: "/patientbooking", label: "Patient Booking", icon: "/icons/patient.png" },
    { path: "/past-history", label: "Past History", icon: "/icons/history.png" },
    { path: "/upload-reports", label: "Upload Reports", icon: "/icons/upload.png" },
    { path: "/lab-management", label: "Lab Management", icon: "/icons/lab.png" },
    { path: "/analysis-finance", label: "Analysis & Finance", icon: "/icons/finance.png" },
    { path: "/report-generator", label: "Report Generator", icon: "/icons/report.png" },
  ];

  return (
    <div className="min-h-screen bg-[#f6f6f6] font-[Poppins] flex flex-col">
      {/* HEADER */}
      <header className="bg-[#004d46] w-full flex justify-between items-center px-8 py-3 shadow-md">
        <div className="flex items-center space-x-3">
          <img src="/logo.png" alt="Logo" className="h-8 object-contain" />
          <h1 className="text-white font-semibold text-base tracking-wide uppercase">
            RAMKRISHNA DIAGNOSTICS
          </h1>
        </div>
        <div className="bg-white rounded-md flex items-center justify-center w-8 h-8 hover:bg-gray-100 cursor-pointer transition-all">
          <Search className="text-gray-700" size={16} />
        </div>
      </header>

      {/* MAIN SECTION */}
      <div className="flex flex-1 overflow-hidden">
        {/* SIDEBAR */}
        <aside className="w-64 bg-white rounded-r-3xl shadow-md flex flex-col justify-between py-8">
          <nav className="flex flex-col space-y-8 px-8 text-gray-600 text-sm">
            {sidebarItems.map((item) => (
              <Link key={item.path} to={item.path}>
                <SidebarItem
                  icon={<img src={item.icon} alt="" className="h-6 w-6 opacity-80" />}
                  label={item.label}
                  active={location.pathname === item.path}
                />
              </Link>
            ))}
          </nav>

          <button
            onClick={handleLogout}
            className="flex items-center justify-center space-x-2 text-[#004d46] hover:bg-[#e8f5f3] py-2 mx-6 rounded-md mt-10 transition-all"
          >
            <LogOut size={18} />
            <span className="text-sm font-medium">Logout</span>
          </button>
        </aside>

        {/* MAIN CONTENT */}
        <main className="flex-1 overflow-y-auto p-8 space-y-8">
          {/* TOP SECTION: BOOKINGS + CHART */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* TODAY'S BOOKINGS */}
            <div className="bg-white rounded-3xl shadow p-6">
              <h2 className="text-[#00b3a4] text-xl font-semibold mb-4">
                Today’s Bookings
              </h2>
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-gray-700">
                  <thead>
                    <tr className="border-b text-left text-gray-500">
                      <th className="pb-2">Booking ID</th>
                      <th className="pb-2">Tests</th>
                      <th className="pb-2">Status</th>
                      <th className="pb-2">Amount</th>
                    </tr>
                  </thead>
                  <tbody>
                    {dashboardData.bookings.length > 0 ? (
                      dashboardData.bookings.map((b, i) => (
                        <tr
                          key={i}
                          className="border-b last:border-none hover:bg-gray-50 transition"
                        >
                          <td className="py-2">{b.bookingId}</td>
                          <td className="py-2">{b.tests}</td>
                          <td
                            className={`py-2 font-medium ${
                              b.status === "Paid"
                                ? "text-green-600"
                                : "text-red-500"
                            }`}
                          >
                            {b.status}
                          </td>
                          <td className="py-2">{b.amount}</td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td
                          colSpan="4"
                          className="text-center py-4 text-gray-500"
                        >
                          No bookings available
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            {/* CHART SECTION */}
            <div className="bg-[#00b3a4] rounded-3xl shadow p-6 text-white">
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={dashboardData.chartData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="day" tick={{ fill: "white" }} />
                  <YAxis tick={{ fill: "white" }} />
                  <Tooltip />
                  <Bar dataKey="value" fill="white" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>

              <div className="flex justify-around text-white mt-4 text-sm">
                <div>
                  <p className="text-lg font-bold">
                    {dashboardData.totalTests}
                  </p>
                  <p>Total Tests</p>
                </div>
                <div>
                  <p className="text-lg font-bold">
                    {dashboardData.totalCollected} Rs
                  </p>
                  <p>Total Collected</p>
                </div>
                <div>
                  <p className="text-lg font-bold">
                    {dashboardData.totalDue} Rs
                  </p>
                  <p>Total Due</p>
                </div>
              </div>
            </div>
          </div>

          {/* REVENUE CARDS */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-[#00b3a4] text-white rounded-2xl p-6 flex flex-col items-center justify-center shadow">
              <IndianRupee size={28} />
              <h3 className="text-2xl font-bold mt-2">
                {dashboardData.totalRevenue} Rs
              </h3>
              <p className="text-sm opacity-90">Total Revenue This Month</p>
            </div>
            <RevenueCard
              label="Total revenue from Lab A"
              amount={dashboardData.revenueA}
            />
            <RevenueCard
              label="Total revenue from Lab B"
              amount={dashboardData.revenueB}
            />
            <RevenueCard
              label="Total revenue from Lab C"
              amount={dashboardData.revenueC}
            />
          </div>
        </main>
      </div>
    </div>
  );
}

/* Reusable Components */
const SidebarItem = ({ icon, label, active }) => (
  <div
    className={`flex items-center space-x-3 cursor-pointer hover:text-[#00b3a4] transition ${
      active ? "text-[#00b3a4] font-semibold" : ""
    }`}
  >
    <span>{icon}</span>
    <span>{label}</span>
  </div>
);

const RevenueCard = ({ label, amount }) => (
  <div className="bg-white rounded-2xl p-6 text-center shadow">
    <h3 className="text-[#00b3a4] text-xl font-bold">{amount} Rs</h3>
    <p className="text-sm text-gray-600">{label}</p>
  </div>
);
