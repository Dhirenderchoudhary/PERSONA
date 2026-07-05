"use client";
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Bot } from 'lucide-react';

const Navbar: React.FC = () => {
  const router = useRouter();

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-[#0a0a0a]/80 backdrop-blur-xl border-b border-white/5 transition-all duration-300">
      <div className="flex items-center justify-between px-6 py-4 max-w-7xl mx-auto w-full">
        <div className="flex items-center space-x-3 cursor-pointer group"
        onClick={() => router.push('/')}>
          <div className="w-9 h-9 bg-white text-black rounded-xl flex items-center justify-center transition-all duration-300 group-hover:scale-105 group-hover:rotate-3 shadow-[0_0_15px_rgba(255,255,255,0.3)]">
            <Bot size={22} />
          </div>
          <span className="md:inline-block text-xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400 tracking-wide">Persona</span>
        </div>
        
        {/* Navigation */}
        <div className="flex items-center space-x-4">
          <button
            onClick={() => router.push('/persona')}
            className="group bg-white text-black px-6 py-2 rounded-full font-medium shadow-[0_0_20px_rgba(255,255,255,0.15)] hover:shadow-[0_0_30px_rgba(255,255,255,0.3)] hover:scale-105 transition-all duration-300 flex items-center gap-2"
          >
            Try Demo
            <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H6"></path></svg>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
