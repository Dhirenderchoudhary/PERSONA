"use client";
import React from 'react';
import { useRouter } from 'next/navigation';

const HeroSection: React.FC = () => {
  const router = useRouter();

  return (
    <div className="relative pt-32 pb-8 md:pt-40 md:pb-12 lg:pt-48 flex flex-col items-center justify-center overflow-hidden">
      {/* Background ambient light */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-[500px] bg-white opacity-[0.03] blur-[120px] rounded-full pointer-events-none mix-blend-screen"></div>

      {/* Main Hero Content */}
      <main className="relative z-10 flex-1 flex flex-col items-center justify-center px-6 text-center max-w-5xl mx-auto">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-gray-300 text-sm font-medium mb-8 backdrop-blur-md shadow-2xl">
          <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
          Experience AI Mentorship
        </div>

        <h1 className="text-5xl md:text-7xl lg:text-[5.5rem] font-bold text-white mb-8 leading-[1.1] tracking-tighter">
          Master Your Skills with{' '}
          <br className="hidden md:block" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-200 via-gray-400 to-gray-600 animate-gradient bg-[length:200%_auto]">
            Tech Mentors
          </span>
          , Powered by AI
        </h1>
        
        <p className="text-lg md:text-xl text-gray-400 mb-12 max-w-2xl leading-relaxed tracking-wide font-light mx-auto">
          Persona brings India's top tech educators directly to you. Have interactive, AI-driven conversations with industry leaders to accelerate your learning journey.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center gap-4">
          <button 
            onClick={() => router.push('/persona')}
            className="group relative flex items-center justify-center gap-3 bg-white text-black px-8 py-4 rounded-full font-semibold text-lg hover:bg-gray-100 transition-all duration-300 shadow-[0_0_40px_rgba(255,255,255,0.15)] hover:shadow-[0_0_60px_rgba(255,255,255,0.3)] hover:-translate-y-1 w-full sm:w-auto"
          >
            Start Chatting Now
            <svg className="w-5 h-5 group-hover:translate-x-1.5 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M13 7l5 5m0 0l-5 5m5-5H6"></path></svg>
          </button>
          <a href="#HowItWorksSection" className="px-8 py-4 rounded-full text-white font-medium hover:bg-white/5 transition-colors duration-300 w-full sm:w-auto">
            Learn More
          </a>
        </div>
      </main>
      
      {/* Decorative Grid */}
      <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center opacity-[0.03] pointer-events-none" style={{ maskImage: 'linear-gradient(to bottom, black, transparent)' }}></div>
    </div>
  );
};

export default HeroSection;
