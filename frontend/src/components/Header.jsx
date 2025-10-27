"use client";
import React from "react";
import { Search } from "lucide-react";

export default function Header() {
  return (
    <header className="bg-[#004d46] w-full flex justify-between items-center px-4 sm:px-8 md:px-10 py-3 shadow-md">
      {/* Logo Section */}
      <div className="flex items-center space-x-3">
        <img
          src="/logo.png"
          className="h-8 sm:h-9 object-contain"
        />
        <h1 className="text-white font-semibold text-sm sm:text-base tracking-wide uppercase leading-tight">
          RAMKRISHNA DIAGNOSTICS
        </h1>
      </div>

      {/* Search Button */}
      <button
        type="button"
        className="bg-white rounded-md flex items-center justify-center w-7 h-7 sm:w-8 sm:h-8 hover:bg-gray-100 cursor-pointer transition-all"
      >
        <Search className="text-gray-700" size={14} />
      </button>
    </header>
  );
}
