"use client";
import React, { useState } from "react";
import { Upload, X } from "lucide-react";
import Header from "../components/Header";
import Sidebar from "../components/Sidebar";
import axios from "axios";

export default function UploadReports() {
  const [patientId, setPatientId] = useState("");
  const [file, setFile] = useState(null);
  const [patientDetails, setPatientDetails] = useState(null);

  // ✅ Search Patient
  const handleSearch = async () => {
    if (!patientId.trim()) {
      alert("Please enter a valid Patient ID");
      return;
    }

    try {
      // Simulated Patient Data (You can replace with real API)
      const mockData = {
        P1001: { name: "Ravi Sharma", email: "ravi.sharma@gmail.com", phone: "9876543210" },
        P1002: { name: "Priya Das", email: "priya.das@gmail.com", phone: "9123456780" },
        P1003: { name: "Amit Roy", email: "amit.roy@gmail.com", phone: "9988776655" },
      };

      if (mockData[patientId]) setPatientDetails(mockData[patientId]);
      else {
        alert("No record found for this Patient ID!");
        setPatientDetails(null);
      }
    } catch (error) {
      console.error("Error fetching patient:", error);
    }
  };

  const handleFileChange = (e) => setFile(e.target.files[0]);
  const handleClear = () => {
    setPatientId("");
    setFile(null);
    setPatientDetails(null);
  };

  const handleUpload = () => {
    if (!patientId || !file) {
      alert("Please enter a Patient ID and choose a report file!");
      return;
    }
    alert(`Report for ${patientId} uploaded successfully!`);
    handleClear();
  };

  return (
    <div className="min-h-screen bg-[#f6f6f6] font-[Poppins] flex flex-col">
      {/* HEADER */}
      <Header />

      <div className="flex flex-1">
        {/* SIDEBAR */}
        <Sidebar />

        {/* MAIN CONTENT */}
        <main className="flex-1 flex justify-center items-center p-8">
          <div className="relative bg-white border border-[#00b3a4] rounded-2xl shadow-lg w-full max-w-lg p-10 flex flex-col items-center transition-all duration-300">
            {/* Close Button */}
            <button
              onClick={handleClear}
              className="absolute top-4 right-4 text-gray-500 hover:text-red-500 transition"
            >
              <X size={20} />
            </button>

            {/* Title */}
            <h2 className="text-[#00b3a4] text-2xl font-semibold mb-6 tracking-wide">
              Upload Patient Report
            </h2>

            {/* Input and Search */}
            <div className="flex w-full items-center justify-center mb-4 gap-3">
              <input
                type="text"
                placeholder="Enter Patient ID"
                value={patientId}
                onChange={(e) => setPatientId(e.target.value)}
                className="flex-1 rounded-full border border-gray-300 px-5 py-2.5 text-sm focus:ring-2 focus:ring-[#00b3a4] text-gray-700 placeholder-gray-400 transition"
              />
              <button
                onClick={handleSearch}
                className="bg-[#00b3a4] hover:bg-[#009c8f] text-white px-5 py-2.5 rounded-full text-sm font-medium transition-all"
              >
                Search
              </button>
            </div>

            {/* Patient Info */}
            {patientDetails && (
              <div className="w-full bg-[#00b3a4]/10 border border-[#00b3a4]/20 rounded-xl p-4 text-gray-700 text-sm mb-4">
                <p>
                  <strong>Name:</strong> {patientDetails.name}
                </p>
                <p>
                  <strong>Email:</strong> {patientDetails.email}
                </p>
                <p>
                  <strong>Phone:</strong> {patientDetails.phone}
                </p>
              </div>
            )}

            {/* Upload Box */}
            <label
              htmlFor="fileUpload"
              className="flex flex-col justify-center items-center border-2 border-dashed border-[#00b3a4]/40 rounded-xl w-40 h-40 cursor-pointer hover:bg-[#00b3a4]/5 transition mb-4"
            >
              <Upload size={40} className="text-[#00b3a4]" />
              <p className="text-xs mt-2 text-gray-600">Upload Report</p>
            </label>
            <input
              id="fileUpload"
              type="file"
              className="hidden"
              onChange={handleFileChange}
            />

            {/* Filename */}
            {file && (
              <p className="text-xs text-gray-500 italic mb-2">
                {file.name.length > 30 ? file.name.substring(0, 30) + "..." : file.name}
              </p>
            )}

            {/* Upload Button */}
            <button
              onClick={handleUpload}
              className="bg-[#00b3a4] hover:bg-[#009c8f] text-white text-sm font-medium px-8 py-2.5 rounded-md mt-2 transition-all shadow-sm"
            >
              Upload Report →
            </button>
          </div>
        </main>
      </div>
    </div>
  );
}
