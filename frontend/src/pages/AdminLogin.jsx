// "use client";
// import React, { useState } from "react";
// import axios from "axios";
// import { Search, UserCog } from "lucide-react";
// import { useNavigate } from "react-router-dom"; // ✅ for redirect after login

// export default function AdminLogin() {
//   const [adminId, setAdminId] = useState("");
//   const [password, setPassword] = useState("");
//   const [message, setMessage] = useState("");
//   const [loading, setLoading] = useState(false);

//   const navigate = useNavigate(); // ✅ Hook for navigation

//   const handleLogin = async (e) => {
//     e.preventDefault();
//     setLoading(true);
//     setMessage("");

//     try {
//       const res = await axios.post("http://localhost:5000/api/admin/login", {
//         adminId,
//         password,
//       });

//       if (res.data.success) {
//         // ✅ Save auth flag to localStorage
//         localStorage.setItem("adminAuth", "true");

//         // ✅ Redirect to dashboard
//         navigate("/dashboard");
//       } else {
//         setMessage(res.data.message || "Invalid credentials");
//       }
//     } catch (err) {
//       console.error(err);
//       setMessage("Login failed. Please check your credentials.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="min-h-screen bg-white flex flex-col font-[Raleway]">
//       {/* HEADER */}
//       <header className="bg-[#004d46] w-full flex justify-between items-center px-4 sm:px-8 py-3">
//         <div className="flex items-center space-x-3">
//           <img
//             src="/logo.png"
//             alt="Logo"
//             className="h-7 sm:h-8 w-auto object-contain"
//           />
//           <h1 className="text-white font-semibold text-xs sm:text-sm md:text-base tracking-wide uppercase">
//             RAMKRISHNA DIAGNOSTICS
//           </h1>
//         </div>

//         <div className="bg-white rounded-md flex items-center justify-center w-7 h-7 sm:w-8 sm:h-8 hover:bg-gray-100 cursor-pointer transition-all">
//           <Search className="text-gray-700" size={13} />
//         </div>
//       </header>

//       {/* MAIN LOGIN SECTION */}
//       <main className="flex flex-1 justify-center items-center bg-white px-4 py-10 sm:py-16">
//         <div className="bg-[#00b3a4] w-full max-w-5xl rounded-3xl shadow-xl text-center py-10 sm:py-16 px-6 sm:px-10 md:px-16 flex flex-col items-center justify-center transition-all duration-300">
//           {/* ICON + TITLE */}
//           <div className="flex justify-center items-center space-x-3 sm:space-x-4 mb-8 sm:mb-10">
//             <UserCog className="text-white" size={44} />
//             <h2 className="text-white text-3xl sm:text-5xl md:text-6xl font-light tracking-wide">
//               Admin Login
//             </h2>
//           </div>

//           {/* FORM */}
//           <form
//             onSubmit={handleLogin}
//             className="flex flex-col items-center space-y-4 sm:space-y-6 w-full"
//           >
//             <input
//               type="text"
//               placeholder="Enter Admin ID"
//               value={adminId}
//               onChange={(e) => setAdminId(e.target.value)}
//               className="w-64 sm:w-80 md:w-96 p-3 rounded-full bg-white text-gray-800 placeholder-gray-500 shadow-sm focus:outline-none focus:ring-2 focus:ring-[#004d46] transition-all"
//               required
//             />
//             <input
//               type="password"
//               placeholder="Enter Password"
//               value={password}
//               onChange={(e) => setPassword(e.target.value)}
//               className="w-64 sm:w-80 md:w-96 p-3 rounded-full bg-white text-gray-800 placeholder-gray-500 shadow-sm focus:outline-none focus:ring-2 focus:ring-[#004d46] transition-all"
//               required
//             />

//             <button
//               type="submit"
//               disabled={loading}
//               className={`${
//                 loading ? "opacity-70 cursor-not-allowed" : ""
//               } bg-[#004d46] hover:bg-[#003a36] text-white px-8 sm:px-10 py-2 sm:py-2.5 rounded-md mt-4 transition-all text-sm sm:text-base shadow-sm`}
//             >
//               {loading ? "Logging in..." : "Login →"}
//             </button>
//           </form>

//           {/* MESSAGE */}
//           {message && (
//             <p className="mt-6 text-white/80 bg-white/10 px-3 py-2 rounded-md w-64 sm:w-80 md:w-96 mx-auto text-xs sm:text-sm">
//               {message}
//             </p>
//           )}
//         </div>
//       </main>
//     </div>
//   );
// }


"use client";
import React, { useState } from "react";
import { Search, UserCog } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function AdminLogin() {
  const [adminId, setAdminId] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    setTimeout(() => {
      // ✅ Frontend-only check (no backend call)
      if (adminId === "abcd" && password === "1234") {
        localStorage.setItem("adminAuth", "true"); // save login
        navigate("/dashboard"); // redirect
      } else {
        setMessage("Invalid Admin ID or Password");
      }
      setLoading(false);
    }, 800); // small delay for smooth UX
  };

  return (
    <div className="min-h-screen bg-white flex flex-col font-[Raleway]">
      {/* HEADER */}
      <header className="bg-[#004d46] w-full flex justify-between items-center px-4 sm:px-8 py-3">
        <div className="flex items-center space-x-3">
          <img
            src="/logo.png"
            alt="Logo"
            className="h-7 sm:h-8 w-auto object-contain"
          />
          <h1 className="text-white font-semibold text-xs sm:text-sm md:text-base tracking-wide uppercase">
            RAMKRISHNA DIAGNOSTICS
          </h1>
        </div>

        <div className="bg-white rounded-md flex items-center justify-center w-7 h-7 sm:w-8 sm:h-8 hover:bg-gray-100 cursor-pointer transition-all">
          <Search className="text-gray-700" size={13} />
        </div>
      </header>

      {/* MAIN LOGIN SECTION */}
      <main className="flex flex-1 justify-center items-center bg-white px-4 py-10 sm:py-16">
        <div className="bg-[#00b3a4] w-full max-w-5xl rounded-3xl shadow-xl text-center py-10 sm:py-16 px-6 sm:px-10 md:px-16 flex flex-col items-center justify-center transition-all duration-300">
          {/* ICON + TITLE */}
          <div className="flex justify-center items-center space-x-3 sm:space-x-4 mb-8 sm:mb-10">
            <UserCog className="text-white" size={44} />
            <h2 className="text-white text-3xl sm:text-5xl md:text-6xl font-light tracking-wide">
              Admin Login
            </h2>
          </div>

          {/* FORM */}
          <form
            onSubmit={handleLogin}
            className="flex flex-col items-center space-y-4 sm:space-y-6 w-full"
          >
            <input
              type="text"
              placeholder="Enter Admin ID"
              value={adminId}
              onChange={(e) => setAdminId(e.target.value)}
              className="w-64 sm:w-80 md:w-96 p-3 rounded-full bg-white text-gray-800 placeholder-gray-500 shadow-sm focus:outline-none focus:ring-2 focus:ring-[#004d46] transition-all"
              required
            />
            <input
              type="password"
              placeholder="Enter Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-64 sm:w-80 md:w-96 p-3 rounded-full bg-white text-gray-800 placeholder-gray-500 shadow-sm focus:outline-none focus:ring-2 focus:ring-[#004d46] transition-all"
              required
            />

            <button
              type="submit"
              disabled={loading}
              className={`${
                loading ? "opacity-70 cursor-not-allowed" : ""
              } bg-[#004d46] hover:bg-[#003a36] text-white px-8 sm:px-10 py-2 sm:py-2.5 rounded-md mt-4 transition-all text-sm sm:text-base shadow-sm`}
            >
              {loading ? "Verifying..." : "Login →"}
            </button>
          </form>

          {/* MESSAGE */}
          {message && (
            <p className="mt-6 text-white/80 bg-white/10 px-3 py-2 rounded-md w-64 sm:w-80 md:w-96 mx-auto text-xs sm:text-sm">
              {message}
            </p>
          )}
        </div>
      </main>
    </div>
  );
}
