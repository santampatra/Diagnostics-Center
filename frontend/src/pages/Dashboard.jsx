"use client";
import React, { useEffect, useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { IndianRupee } from "lucide-react";
import Header from "../components/Header"; // ✅ Import Header
import Sidebar from "../components/Sidebar"; // ✅ Import Sidebar

export default function Dashboard() {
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

  useEffect(() => {
    // ✅ STATIC SAMPLE DATA
    const staticData = {
      bookings: [
        { bookingId: "#B1001", tests: "CBC, HB", status: "Paid", amount: 1700 },
        { bookingId: "#B1002", tests: "LFT, Urine Culture", status: "Unpaid", amount: 1850 },
        { bookingId: "#B1003", tests: "FBS, PPBS", status: "Paid", amount: 1250 },
        { bookingId: "#B1004", tests: "Platelet Count", status: "Paid", amount: 700 },
      ],
      chartData: [
        { day: "Mon", value: 8 },
        { day: "Tue", value: 12 },
        { day: "Wed", value: 10 },
        { day: "Thu", value: 15 },
        { day: "Fri", value: 9 },
        { day: "Sat", value: 14 },
        { day: "Sun", value: 7 },
      ],
      totalTests: 75,
      totalCollected: 45000,
      totalDue: 6500,
      totalRevenue: 51500,
      revenueA: 18000,
      revenueB: 22000,
      revenueC: 11500,
    };

    setDashboardData(staticData);
  }, []);

  return (
    <div className="min-h-screen bg-[#f6f6f6] font-[Poppins] flex flex-col">
      {/* ✅ Header */}
      <Header />

      <div className="flex flex-1 overflow-hidden">
        {/* ✅ Sidebar */}
        <Sidebar />

        {/* MAIN CONTENT */}
        <main className="flex-1 overflow-y-auto p-8 space-y-8">
          {/* BOOKINGS + CHART SECTION */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* TODAY’S BOOKINGS */}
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
                              b.status === "Paid" ? "text-green-600" : "text-red-500"
                            }`}
                          >
                            {b.status}
                          </td>
                          <td className="py-2">{b.amount} Rs</td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="4" className="text-center py-4 text-gray-500">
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
                  <p className="text-lg font-bold">{dashboardData.totalTests}</p>
                  <p>Total Tests</p>
                </div>
                <div>
                  <p className="text-lg font-bold">{dashboardData.totalCollected} Rs</p>
                  <p>Total Collected</p>
                </div>
                <div>
                  <p className="text-lg font-bold">{dashboardData.totalDue} Rs</p>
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
            <RevenueCard label="Total revenue from Lab A" amount={dashboardData.revenueA} />
            <RevenueCard label="Total revenue from Lab B" amount={dashboardData.revenueB} />
            <RevenueCard label="Total revenue from Lab C" amount={dashboardData.revenueC} />
          </div>
        </main>
      </div>
    </div>
  );
}

/* ✅ Revenue Card Component */
const RevenueCard = ({ label, amount }) => (
  <div className="bg-white rounded-2xl p-6 text-center shadow">
    <h3 className="text-[#00b3a4] text-xl font-bold">{amount} Rs</h3>
    <p className="text-sm text-gray-600">{label}</p>
  </div>
);
