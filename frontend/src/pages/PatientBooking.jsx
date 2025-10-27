"use client";
import React, { useState, useEffect } from "react";
import axios from "axios";
import { Plus, Trash2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import Header from "../components/Header";
import Sidebar from "../components/Sidebar";

export default function PatientBooking() {
  const navigate = useNavigate();

  const [showTestSection, setShowTestSection] = useState(false);
  const [patientType, setPatientType] = useState("in");
  const [tests, setTests] = useState([]);
  const [totalCost, setTotalCost] = useState(0);

  const [newTest, setNewTest] = useState({
    category: "",
    name: "",
    code: "",
    date: "",
    cost: "",
  });

  // ✅ Test Data
  const testOptions = {
    "Blood Test": [
      { name: "Complete Blood Count", code: "CBC", cost: 1200 },
      { name: "Hemoglobin Test", code: "HB", cost: 500 },
      { name: "Platelet Count", code: "PLT", cost: 700 },
    ],
    "Sugar Test": [
      { name: "Fasting Blood Sugar", code: "FBS", cost: 600 },
      { name: "Postprandial Blood Sugar", code: "PPBS", cost: 650 },
    ],
    "Urine Test": [
      { name: "Urine Routine", code: "URT", cost: 400 },
      { name: "Urine Culture", code: "UC", cost: 900 },
    ],
    "Liver Function Test": [
      { name: "SGPT", code: "LFT1", cost: 900 },
      { name: "SGOT", code: "LFT2", cost: 950 },
    ],
  };

  // ✅ Calculate Total Cost
  useEffect(() => {
    const total = tests.reduce((sum, t) => sum + (parseFloat(t.cost) || 0), 0);
    setTotalCost(total);
  }, [tests]);

  // ✅ Dropdown Logic
  const handleCategoryChange = (category) => {
    setNewTest({ category, name: "", code: "", cost: "", date: "" });
  };

  const handleTestNameChange = (name) => {
    const selected = testOptions[newTest.category]?.find((t) => t.name === name);
    setNewTest({
      ...newTest,
      name,
      code: selected?.code || "",
      cost: selected?.cost?.toString() || "",
    });
  };

  const handleAddTest = () => {
    if (!newTest.category || !newTest.name || !newTest.code || !newTest.date || !newTest.cost)
      return alert("Please fill all fields before adding test.");
    setTests([...tests, newTest]);
    setNewTest({ category: "", name: "", code: "", date: "", cost: "" });
  };

  const handleRemoveTest = (index) => {
    const updated = [...tests];
    updated.splice(index, 1);
    setTests(updated);
  };

  return (
    <div className="min-h-screen bg-[#f6f6f6] font-[Poppins] flex flex-col">
      {/* ✅ Header */}
      <Header />

      <div className="flex flex-1">
        {/* ✅ Sidebar */}
        <Sidebar />

        {/* ✅ MAIN CONTENT */}
        <main className="flex-1 p-8 space-y-6">
          {/* PATIENT INFORMATION SECTION */}
          <div className="bg-white rounded-3xl shadow p-6 space-y-5">
            <h2 className="text-[#00b3a4] text-xl font-semibold">
              Patient Information
            </h2>

            {/* Tabs */}
            <div className="flex gap-4">
              <button
                className="px-6 py-3 rounded-md font-medium shadow transition bg-[#00b3a4] text-white"
              >
                New Patient
              </button>

              <button
                onClick={() => navigate("/registeredpatient")}
                className="px-6 py-3 rounded-md font-medium shadow transition bg-white border border-[#00b3a4] text-[#00b3a4] hover:bg-[#00b3a4] hover:text-white"
              >
                Already Registered
              </button>
            </div>

            {/* ✅ New Patient Form */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-3">
              <input type="text" placeholder="Patient Name" className="inputBox" />
              <input type="text" placeholder="Age" className="inputBox" />
              <input type="text" placeholder="Gender" className="inputBox" />
              <input type="date" className="inputBox" />
              <input type="text" placeholder="Mobile Number" className="inputBox" />
              <input type="email" placeholder="Email (Optional)" className="inputBox" />
            </div>

            {/* ✅ Patient Type & Lab/Category */}
            <div className="flex flex-wrap items-center gap-4 pt-3 text-sm">
              <label className="flex items-center space-x-2">
                <input
                  type="radio"
                  name="type"
                  checked={patientType === "in"}
                  onChange={() => setPatientType("in")}
                />
                <span>In-Patient</span>
              </label>

              <label className="flex items-center space-x-2">
                <input
                  type="radio"
                  name="type"
                  checked={patientType === "out"}
                  onChange={() => setPatientType("out")}
                />
                <span>Out-Patient</span>
              </label>

              {patientType === "in" && (
                <select className="inputBox w-40">
                  <option>Select Category</option>
                  <option>Category A</option>
                  <option>Category B</option>
                  <option>Category C</option>
                </select>
              )}

              {patientType === "out" && (
                <select className="inputBox w-40">
                  <option>Select Lab</option>
                  <option>Lab A</option>
                  <option>Lab B</option>
                  <option>Lab C</option>
                </select>
              )}

              <label className="flex items-center space-x-2">
                <input type="checkbox" />
                <span>Clear</span>
              </label>
            </div>

            {/* Next Button */}
            <div className="flex justify-end">
              <button
                onClick={() => setShowTestSection(true)}
                className="bg-[#00b3a4] text-white px-6 py-2 rounded-md mt-4 hover:bg-[#009c8f]"
              >
                Add Patient →
              </button>
            </div>
          </div>

          {/* ✅ TEST INFORMATION SECTION */}
          {showTestSection && (
            <div className="bg-white border border-[#00b3a4] rounded-3xl shadow-sm p-6 mt-4">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-[#00b3a4] text-xl font-semibold">
                  Test Information
                </h2>
                <button
                  onClick={handleAddTest}
                  className="bg-[#00b3a4] text-white px-5 py-2 rounded-md flex items-center gap-2 hover:bg-[#009c8f]"
                >
                  Add New Test <Plus size={16} />
                </button>
              </div>

              {/* Input Row */}
              <div className="grid grid-cols-5 gap-3 mb-6">
                <select
                  value={newTest.category}
                  onChange={(e) => handleCategoryChange(e.target.value)}
                  className="rounded-full border border-gray-300 px-4 py-2 text-sm focus:ring-2 focus:ring-[#00b3a4]"
                >
                  <option value="">Select Test Category</option>
                  {Object.keys(testOptions).map((cat) => (
                    <option key={cat}>{cat}</option>
                  ))}
                </select>

                <select
                  value={newTest.name}
                  onChange={(e) => handleTestNameChange(e.target.value)}
                  disabled={!newTest.category}
                  className="rounded-full border border-gray-300 px-4 py-2 text-sm focus:ring-2 focus:ring-[#00b3a4]"
                >
                  <option value="">Select Test Name</option>
                  {newTest.category &&
                    testOptions[newTest.category]?.map((t) => (
                      <option key={t.name}>{t.name}</option>
                    ))}
                </select>

                <input
                  type="text"
                  placeholder="Test Code"
                  value={newTest.code}
                  readOnly
                  className="rounded-full border border-gray-300 px-4 py-2 text-sm bg-gray-100"
                />

                <input
                  type="date"
                  value={newTest.date}
                  onChange={(e) =>
                    setNewTest({ ...newTest, date: e.target.value })
                  }
                  className="rounded-full border border-gray-300 px-4 py-2 text-sm focus:ring-2 focus:ring-[#00b3a4]"
                />

                <input
                  type="number"
                  placeholder="Cost (Rs)"
                  value={newTest.cost}
                  readOnly
                  className="rounded-full border border-gray-300 px-4 py-2 text-sm bg-gray-100"
                />
              </div>

              {/* Added Tests */}
              <div className="space-y-2">
                {tests.map((test, index) => (
                  <div
                    key={index}
                    className="flex justify-between items-center bg-[#f8f8f8] rounded-md py-2 px-4 hover:shadow transition"
                  >
                    <div className="grid grid-cols-5 w-full text-sm text-gray-800">
                      <span>{test.category}</span>
                      <span>{test.name}</span>
                      <span>{test.code}</span>
                      <span>{test.date}</span>
                      <span>{test.cost} Rs</span>
                    </div>
                    <button
                      onClick={() => handleRemoveTest(index)}
                      className="bg-red-400 hover:bg-red-500 text-white rounded-md p-2 ml-4"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))}
              </div>

              {/* Total */}
              <div className="mt-6 flex justify-end">
                <h2 className="text-[#00b3a4] text-lg font-semibold">
                  Total Cost: {totalCost} Rs
                </h2>
              </div>

              {/* Generate Bill Button */}
              <div className="flex justify-end pt-4">
                <button className="bg-[#00b3a4] text-white px-6 py-2 rounded-md hover:bg-[#009c8f]">
                  Generate Bill →
                </button>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
