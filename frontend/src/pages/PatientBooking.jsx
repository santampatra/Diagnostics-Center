"use client";
import React, { useState, useEffect } from "react";
import axios from "axios";
import { Plus, Trash2, Search, LogOut } from "lucide-react";
import { useNavigate, Link, useLocation } from "react-router-dom";

export default function PatientBooking() {
  const navigate = useNavigate();
  const location = useLocation();

  const [activeTab, setActiveTab] = useState("new");
  const [showTestSection, setShowTestSection] = useState(false); // ✅ Controls test section visibility
  const [patientId, setPatientId] = useState("");
  const [patientDetails, setPatientDetails] = useState(null);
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

  // ✅ Auto calculate total
  useEffect(() => {
    const total = tests.reduce((sum, t) => sum + (parseFloat(t.cost) || 0), 0);
    setTotalCost(total);
  }, [tests]);

  // ✅ Sidebar items
  const sidebarItems = [
    { path: "/dashboard", label: "Admin Dashboard", icon: "/icons/admin.png" },
    { path: "/patientbooking", label: "Patient Booking", icon: "/icons/patient.png" },
    { path: "/past-history", label: "Past History", icon: "/icons/history.png" },
    { path: "/upload-reports", label: "Upload Reports", icon: "/icons/upload.png" },
    { path: "/lab-management", label: "Lab Management", icon: "/icons/lab.png" },
    { path: "/analysis-finance", label: "Analysis & Finance", icon: "/icons/finance.png" },
    { path: "/report-generator", label: "Report Generator", icon: "/icons/report.png" },
  ];

  // ✅ Fetch patient info
  const handleSearch = async () => {
    if (!patientId.trim()) return;
    try {
      const res = await axios.get(`http://localhost:5000/api/patient/${patientId}`);
      setPatientDetails(res.data);
    } catch {
      setPatientDetails({
        name: "John Deo",
        email: "johnabcdeaton204@gmail.com",
        phone: "7456123123",
      });
    }
  };

  // ✅ Dropdown logic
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

  const handleLogout = () => {
    localStorage.removeItem("adminAuth");
    navigate("/");
  };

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
      <div className="flex flex-1">
        {/* SIDEBAR */}
        <aside className="w-64 bg-white rounded-r-3xl shadow-md flex flex-col justify-between py-8">
          <nav className="flex flex-col space-y-8 px-8 text-gray-700 text-sm">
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
        <main className="flex-1 p-8 space-y-6">
          {/* PATIENT INFORMATION */}
          <div className="bg-white rounded-3xl shadow p-6 space-y-5">
            <h2 className="text-[#00b3a4] text-xl font-semibold">Patient Information</h2>

            {/* Patient Tabs */}
            <div className="flex gap-4">
              <button
                onClick={() => {
                  setActiveTab("new");
                  setPatientDetails(null);
                }}
                className={`px-6 py-3 rounded-md font-medium shadow transition ${
                  activeTab === "new"
                    ? "bg-[#00b3a4] text-white"
                    : "bg-white border border-[#00b3a4] text-[#00b3a4]"
                }`}
              >
                New Patient
              </button>
              <button
                onClick={() => {
                  setActiveTab("registered");
                  setPatientDetails(null);
                }}
                className={`px-6 py-3 rounded-md font-medium shadow transition ${
                  activeTab === "registered"
                    ? "bg-[#00b3a4] text-white"
                    : "bg-white border border-[#00b3a4] text-[#00b3a4]"
                }`}
              >
                Already Registered
              </button>
            </div>

            {/* Registered Patient Section */}
            {activeTab === "registered" && (
              <>
                <div className="flex items-center gap-3 mt-3">
                  <div className="relative w-80">
                    <Search className="absolute left-3 top-2.5 text-gray-500" size={16} />
                    <input
                      type="text"
                      placeholder="Enter Patient ID"
                      value={patientId}
                      onChange={(e) => setPatientId(e.target.value)}
                      className="w-full pl-10 pr-4 py-2 rounded-md border border-gray-300 text-sm focus:ring-2 focus:ring-[#00b3a4]"
                    />
                  </div>
                  <button
                    onClick={handleSearch}
                    className="bg-[#00b3a4] text-white px-5 py-2 rounded-md hover:bg-[#009c8f]"
                  >
                    Search
                  </button>
                </div>

                {patientDetails && (
                  <div className="bg-[#00b3a4] text-white w-72 p-3 rounded-md mt-3 space-y-2 text-sm shadow-md">
                    <p><strong>Name:</strong> {patientDetails.name}</p>
                    <p><strong>Email:</strong> {patientDetails.email}</p>
                    <p><strong>Phone:</strong> {patientDetails.phone}</p>
                  </div>
                )}
              </>
            )}

            {/* New Patient Section */}
            {activeTab === "new" && (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-3">
                  <input type="text" placeholder="Patient Name" className="inputBox" />
                  <input type="text" placeholder="Age" className="inputBox" />
                  <input type="text" placeholder="Gender" className="inputBox" />
                  <input type="date" className="inputBox" />
                  <input type="text" placeholder="Mobile Number" className="inputBox" />
                  <input type="email" placeholder="Email (Optional)" className="inputBox" />
                </div>

                {/* ✅ In/Out Patient & Lab Options */}
                <div className="flex flex-wrap items-center gap-4 pt-3 text-sm">
                  <label className="flex items-center space-x-2">
                    <input type="radio" name="type" defaultChecked />
                    <span>In-House Patient</span>
                  </label>
                  <label className="flex items-center space-x-2">
                    <input type="radio" name="type" />
                    <span>Out Patient</span>
                  </label>
                  <select className="inputBox w-40">
                    <option>Select Lab</option>
                    <option>Lab A</option>
                    <option>Lab B</option>
                  </select>
                  <label className="flex items-center space-x-2">
                    <input type="checkbox" />
                    <span>Clear</span>
                  </label>
                </div>
              </>
            )}

            {/* Next Button */}
            <div className="flex justify-end">
              <button
                onClick={() => setShowTestSection(true)}
                className="bg-[#00b3a4] text-white px-6 py-2 rounded-md mt-4 hover:bg-[#009c8f]"
              >
                Next →
              </button>
            </div>
          </div>

          {/* TEST INFORMATION (appears below after Next click) */}
          {showTestSection && (
            <div className="bg-white border border-[#00b3a4] rounded-3xl shadow-sm p-6 mt-4">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-[#00b3a4] text-xl font-semibold">Test Information</h2>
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
                  onChange={(e) => setNewTest({ ...newTest, date: e.target.value })}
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

              {/* BILL BUTTON */}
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

/* Sidebar */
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
