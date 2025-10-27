"use client";
import React, { useState } from "react";
import { Search, Plus } from "lucide-react";
import Header from "../components/Header";
import Sidebar from "../components/Sidebar";

export default function ReportGenerator() {
  const [patientId, setPatientId] = useState("");
  const [patientDetails, setPatientDetails] = useState(null);
  const [tests, setTests] = useState([]);

  // 🔹 Mock Patient Data
  const mockData = {
    P1001: {
      fullName: "John Doe",
      gender: "Male",
      dob: "11/02/2004",
      age: "21",
      bloodGroup: "O+",
      address: "Kolkata, NewTown, DG Block 101, 700156",
      email: "john.doe@gmail.com",
      phone: "7435937213",
    },
    P1002: {
      fullName: "Priya Sen",
      gender: "Female",
      dob: "03/05/2003",
      age: "22",
      bloodGroup: "A+",
      address: "Salt Lake, Kolkata",
      email: "priya.sen@gmail.com",
      phone: "9876543210",
    },
    P1003: {
      fullName: "Ayan Chakraborty",
      gender: "Male",
      dob: "07/08/2002",
      age: "23",
      bloodGroup: "B+",
      address: "Howrah, WB, India",
      email: "ayan.chakraborty@gmail.com",
      phone: "9334567890",
    },
  };

  // 🔹 Test Data Options
  const testOptions = {
    "Liver Function Test": [
      { name: "SERUM BILIRUBIN TOTAL", code: "LFT01" },
      { name: "SERUM BILIRUBIN CONJ", code: "LFT02" },
      { name: "SERUM PROTEIN", code: "LFT03" },
    ],
    "Kidney Function Test": [
      { name: "SERUM CREATININE", code: "KFT01" },
      { name: "BLOOD UREA", code: "KFT02" },
    ],
    "Thyroid Test": [
      { name: "TSH", code: "TH01" },
      { name: "T3", code: "TH02" },
      { name: "T4", code: "TH03" },
    ],
  };

  const resultOptions = ["Normal", "High", "Low", "Positive", "Negative"];
  const unitOptions = ["mg/dL", "g/L", "IU/L"];
  const methodOptions = ["BIO REF INTV", "ELISA", "PCR", "Spectrometry"];

  // ✅ Search Handler
  const handleSearch = () => {
    if (!patientId.trim()) {
      alert("Please enter a valid Patient ID");
      return;
    }

    const details = mockData[patientId.toUpperCase()];
    if (details) {
      setPatientDetails(details);
    } else {
      alert("No record found for this Patient ID!");
      setPatientDetails(null);
      setTests([]); // Clear previous test data
    }
  };

  // ✅ Add Test
  const handleAddTest = () => {
    setTests([
      ...tests,
      {
        category: "",
        name: "",
        code: "",
        result: "",
        unit: "",
        method: "",
      },
    ]);
  };

  // ✅ Change Handler for Dropdowns
  const handleTestChange = (index, field, value) => {
    const updated = [...tests];
    updated[index][field] = value;

    if (field === "name" && updated[index].category) {
      const selected = testOptions[updated[index].category]?.find(
        (t) => t.name === value
      );
      updated[index].code = selected?.code || "";
    }

    setTests(updated);
  };

  // ✅ Generate Report
  const handleGenerateReport = () => {
    if (tests.length === 0) {
      alert("Please add at least one test before generating report!");
      return;
    }
    alert("✅ Report Generated Successfully!");
  };

  return (
    <div className="min-h-screen bg-[#f6f6f6] font-[Poppins] flex flex-col">
      <Header />

      <div className="flex flex-1">
        <Sidebar />

        <main className="flex-1 p-10 space-y-6">
          <div className="bg-white rounded-3xl shadow p-8">
            <h2 className="text-[#00b3a4] text-2xl font-semibold mb-6">
              Report Generator
            </h2>

            {/* 🔍 Search Section */}
            <div className="flex items-center gap-3 mb-6">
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

            {/* 🧾 Patient Info */}
            {patientDetails && (
              <div className="bg-[#00b3a4] text-white p-6 rounded-md w-full md:w-[90%] mx-auto space-y-2 text-sm mb-8">
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  <p>
                    <span className="bg-white/20 px-2 py-0.5 rounded text-xs">
                      Patient ID
                    </span>{" "}
                    {patientId.toUpperCase()}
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
                </div>
              </div>
            )}

            {/* 🧪 Test Section */}
            <div className="border border-[#00b3a4] rounded-3xl shadow-sm p-6 mt-4">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-[#00b3a4] text-xl font-semibold">
                  Test Informations
                </h2>

                {/* ✅ Add Test Button Enabled Only After Valid Search */}
                <button
                  onClick={handleAddTest}
                  disabled={!patientDetails}
                  className={`px-5 py-2 rounded-md flex items-center gap-2 text-sm transition ${
                    patientDetails
                      ? "bg-[#00b3a4] text-white hover:bg-[#009c8f]"
                      : "bg-gray-300 text-gray-500 cursor-not-allowed"
                  }`}
                >
                  Add Test <Plus size={16} />
                </button>
              </div>

              {/* Dynamic Test Rows */}
              {tests.map((test, index) => (
                <div
                  key={index}
                  className="grid grid-cols-6 gap-3 mb-4 border border-[#00b3a4]/40 rounded-xl p-3"
                >
                  {/* Test Category */}
                  <select
                    value={test.category}
                    onChange={(e) =>
                      handleTestChange(index, "category", e.target.value)
                    }
                    className="rounded-full border border-gray-300 px-3 py-2 text-sm focus:ring-2 focus:ring-[#00b3a4]"
                  >
                    <option value="">Select Category</option>
                    {Object.keys(testOptions).map((cat) => (
                      <option key={cat}>{cat}</option>
                    ))}
                  </select>

                  {/* Test Name */}
                  <select
                    value={test.name}
                    onChange={(e) =>
                      handleTestChange(index, "name", e.target.value)
                    }
                    disabled={!test.category}
                    className="rounded-full border border-gray-300 px-3 py-2 text-sm focus:ring-2 focus:ring-[#00b3a4]"
                  >
                    <option value="">Select Test</option>
                    {test.category &&
                      testOptions[test.category]?.map((t) => (
                        <option key={t.name}>{t.name}</option>
                      ))}
                  </select>

                  {/* Test Code */}
                  <input
                    type="text"
                    placeholder="Code"
                    value={test.code}
                    readOnly
                    className="rounded-full border border-gray-300 px-3 py-2 text-sm bg-gray-100"
                  />

                  {/* Result */}
                  <select
                    value={test.result}
                    onChange={(e) =>
                      handleTestChange(index, "result", e.target.value)
                    }
                    className="rounded-full border border-gray-300 px-3 py-2 text-sm focus:ring-2 focus:ring-[#00b3a4]"
                  >
                    <option value="">Result</option>
                    {resultOptions.map((r) => (
                      <option key={r}>{r}</option>
                    ))}
                  </select>

                  {/* Unit */}
                  <select
                    value={test.unit}
                    onChange={(e) =>
                      handleTestChange(index, "unit", e.target.value)
                    }
                    className="rounded-full border border-gray-300 px-3 py-2 text-sm focus:ring-2 focus:ring-[#00b3a4]"
                  >
                    <option value="">Unit</option>
                    {unitOptions.map((u) => (
                      <option key={u}>{u}</option>
                    ))}
                  </select>

                  {/* Method */}
                  <select
                    value={test.method}
                    onChange={(e) =>
                      handleTestChange(index, "method", e.target.value)
                    }
                    className="rounded-full border border-gray-300 px-3 py-2 text-sm focus:ring-2 focus:ring-[#00b3a4]"
                  >
                    <option value="">Method</option>
                    {methodOptions.map((m) => (
                      <option key={m}>{m}</option>
                    ))}
                  </select>
                </div>
              ))}

              {/* Generate Button */}
              {tests.length > 0 && (
                <div className="flex justify-end mt-6">
                  <button
                    onClick={handleGenerateReport}
                    className="bg-[#00b3a4] text-white px-6 py-2 rounded-md hover:bg-[#009c8f] transition"
                  >
                    Generate →
                  </button>
                </div>
              )}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
