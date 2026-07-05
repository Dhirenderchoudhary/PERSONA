"use client";

import React from 'react';
import { useRouter } from 'next/navigation';


import { UserSearch, Code2, Lightbulb } from 'lucide-react';

interface Step {
  title: string;
  description: string;
  icon: React.ReactNode;
  colSpan?: string;
}

const HowItWorksSection: React.FC = () => {
  const router = useRouter();
  const steps: Step[] = [
    {
      title: "Choose Your Mentor",
      description: "Select between Hitesh Choudhary or Piyush Garg to start your personalized learning conversation.",
      icon: <UserSearch className="w-6 h-6 text-gray-300 group-hover:text-white transition-colors" />,
      colSpan: "md:col-span-1"
    },
    {
      title: "Start Coding Chats",
      description: "Ask questions, seek code reviews, or explore system design concepts with AI mentors trained on their actual content.",
      icon: <Code2 className="w-6 h-6 text-gray-300 group-hover:text-white transition-colors" />,
      colSpan: "md:col-span-2"
    },
    {
      title: "Gain Expert Insights",
      description: "Get practical advice, real-world examples, and guidance tailored to modern software engineering.",
      icon: <Lightbulb className="w-6 h-6 text-gray-300 group-hover:text-white transition-colors" />,
      colSpan: "md:col-span-3"
    }
  ];

  return (
    <section className="relative py-8 flex flex-col m-0">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-10">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tighter">
            Elevate Your{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-b from-gray-100 to-gray-500">
              Learning
            </span>
          </h2>
          <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto font-light">
            Skip the generic tutorials. Have engaging, tailored conversations directly with the digital twins of top educators.
          </p>
        </div>

        {/* Steps Grid - Bento Style */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {steps.map((step, index) => (
            <div key={index} className={`group relative p-8 rounded-[2rem] bg-[#111] border border-white/5 hover:border-white/20 transition-all duration-500 overflow-hidden shadow-2xl hover:shadow-[0_0_40px_rgba(255,255,255,0.05)] hover:-translate-y-1 ${step.colSpan || ''}`}>
              {/* Subtle background gradient on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/[0.05] via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              <div className="relative z-10 flex flex-col h-full">
                <div className="mb-8 w-14 h-14 bg-[#1a1a1a] rounded-2xl flex items-center justify-center border border-white/10 group-hover:scale-110 group-hover:bg-[#222] group-hover:shadow-[0_0_20px_rgba(255,255,255,0.1)] transition-all duration-300">
                  {step.icon}
                </div>
                
                <h3 className="text-2xl font-semibold text-white mb-3 tracking-wide">
                  {step.title}
                </h3>
                <p className="text-[15px] text-gray-400 leading-relaxed font-light mt-auto">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <button  
            onClick={() => router.push('/persona')}
            className="group relative inline-flex items-center gap-3 bg-white text-black px-8 py-4 rounded-full font-medium text-lg hover:bg-gray-100 transition-all duration-300 shadow-[0_0_30px_rgba(255,255,255,0.1)] hover:shadow-[0_0_50px_rgba(255,255,255,0.2)] hover:-translate-y-0.5"
          >
            Start Your First Conversation
          </button>
        </div>
      </div>

      {/* Decorative Grid */}
      <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center opacity-[0.02] pointer-events-none"></div>
    </section>
    
  );
};

export default HowItWorksSection;