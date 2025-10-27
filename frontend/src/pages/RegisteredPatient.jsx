"use client";
import React, { useState, useEffect } from "react";
import { Search, Plus, Trash2 } from "lucide-react";
import Header from "../components/Header";
import Sidebar from "../components/Sidebar";

export default function RegisteredPatient() {
  const [patientId, setPatientId] = useState("");
  const [patientDetails, setPatientDetails] = useState(null);
  const [patientType, setPatientType] = useState("in");
  const [showTestSection, setShowTestSection] = useState(false);
  const [tests, setTests] = useState([]);
  const [totalCost, setTotalCost] = useState(0);

  const [newTest, setNewTest] = useState({
    category: "",
    name: "",
    code: "",
    date: "",
    cost: "",
  });

  // ✅ Mock API data
  const mockPatients = {
    P1001: {
      fullName: "John Doe",
      gender: "Male",
      dob: "11/02/2004",
      age: 21,
      bloodGroup: "O+",
      address: "Kolkata, NewTown, DG Block 101, 700156",
      email: "ayanchakraborty2004@gmail.com",
      phone: "7435937213",
    },
    P1002: {
      fullName: "Priya Sen",
      gender: "Female",
      dob: "06/05/2003",
      age: 22,
      bloodGroup: "A+",
      address: "Salt Lake, Kolkata, 700091",
      email: "priya.sen@gmail.com",
      phone: "9876543210",
    },
  };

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

  // ✅ Auto total calculation
  useEffect(() => {
    const total = tests.reduce((sum, t) => sum + (parseFloat(t.cost) || 0), 0);
    setTotalCost(total);
  }, [tests]);

  // ✅ Search Function
  const handleSearch = () => {
    if (!patientId.trim()) {
      alert("Please enter a valid Patient ID");
      return;
    }

    if (mockPatients[patientId]) {
      setPatientDetails(mockPatients[patientId]);
    } else {
      alert("No record found for this Patient ID");
      setPatientDetails(null);
    }
  };

  // ✅ Test Dropdown Logic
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
      {/* HEADER */}
      <Header />

      <div className="flex flex-1">
        {/* SIDEBAR */}
        <Sidebar />

        {/* MAIN CONTENT */}
        <main className="flex-1 p-10 space-y-6">
          <div className="bg-white rounded-3xl shadow p-8 space-y-6">
            <h2 className="text-[#00b3a4] text-2xl font-semibold">
              Already Registered Patient
            </h2>

            {/* Search Section */}
            <div className="flex items-center gap-3">
              <div className="relative w-80">
                <Search
                  size={18}
                  className="absolute left-3 top-2.5 text-gray-500"
                />
                <input
                  type="text"
                  placeholder="Enter Patient ID"
                  value={patientId}
                  onChange={(e) => setPatientId(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 rounded-full border border-gray-300 text-sm focus:ring-2 focus:ring-[#00b3a4] outline-none"
                />
              </div>
              <button
                onClick={handleSearch}
                className="bg-[#00b3a4] hover:bg-[#009c8f] text-white px-5 py-2 rounded-md text-sm transition"
              >
                Search
              </button>
            </div>

            {/* Patient Details */}
            {patientDetails && (
              <>
                <div className="bg-[#00b3a4] text-white p-6 rounded-md w-full md:w-[90%] mx-auto space-y-2 text-sm mt-5">
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    <p>
                      <span className="bg-white/20 px-2 py-0.5 rounded text-xs">
                        Patient ID
                      </span>{" "}
                      {patientId}
                    </p>
                    <p>
                      <span className="bg-white/20 px-2 py-0.5 rounded text-xs">
                        Full Name
                      </span>{" "}
                      {patientDetails.fullName}
                    </p>
                    <p>
                      <span className="bg-white/20 px-2 py-0.5 rounded text-xs">
                        Gender
                      </span>{" "}
                      {patientDetails.gender}
                    </p>
                    <p>
                      <span className="bg-white/20 px-2 py-0.5 rounded text-xs">
                        DOB
                      </span>{" "}
                      {patientDetails.dob}
                    </p>
                    <p>
                      <span className="bg-white/20 px-2 py-0.5 rounded text-xs">
                        Age
                      </span>{" "}
                      {patientDetails.age}
                    </p>
                    <p>
                      <span className="bg-white/20 px-2 py-0.5 rounded text-xs">
                        Blood Group
                      </span>{" "}
                      {patientDetails.bloodGroup}
                    </p>
                    <p className="col-span-2">
                      <span className="bg-white/20 px-2 py-0.5 rounded text-xs">
                        Address
                      </span>{" "}
                      {patientDetails.address}
                    </p>
                    <p>
                      <span className="bg-white/20 px-2 py-0.5 rounded text-xs">
                        Email
                      </span>{" "}
                      {patientDetails.email}
                    </p>
                    <p>
                      <span className="bg-white/20 px-2 py-0.5 rounded text-xs">
                        Phone
                      </span>{" "}
                      {patientDetails.phone}
                    </p>
                  </div>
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
                    <select className="inputBox w-35">
                      <option>Select Category</option>
                      <option>Category A</option>
                      <option>Category B</option>
                      <option>Category C</option>
                    </select>
                  )}

                  {patientType === "out" && (
                    <select className="inputBox w-35">
                      <option>Select Lab</option>
                      <option>Lab A</option>
                      <option>Lab B</option>
                      <option>Lab C</option>
                    </select>
                  )}
                </div>

                {/* ✅ Next Button */}
                <div className="flex justify-end">
                  <button
                    onClick={() => setShowTestSection(true)}
                    className="bg-[#00b3a4] text-white px-6 py-2 rounded-md mt-4 hover:bg-[#009c8f]"
                  >
                    Next →
                  </button>
                </div>
              </>
            )}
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

              {/* Generate Bill */}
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
