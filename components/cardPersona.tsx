"use client";
import React from 'react';
import { useRouter } from 'next/navigation';
import { MessageCircle, Sparkles, User, ArrowRight } from 'lucide-react';
import { PERSONAS } from "@/types/personaInfo";

export default function PersonaCards() {
  const router = useRouter();

  const handlePersonaSelect = (personaKey: string, persona: any) => {
    // Store persona info in localStorage for the chat page
    const personaData = {
      key: personaKey,
      name: persona.name || personaKey,
      role: persona.role || '',
      personality: persona.personality || '',
      image: persona.image || '',
      communicationStyle: persona.communicationStyle || 'Engaging and thoughtful',
      tone: persona.tone || 'Professional yet approachable',
      expertise: persona.expertise || 'Various fields of knowledge',
      additionalContext: persona.additionalContext || ''
    };

    localStorage.setItem('selectedPersona', JSON.stringify(personaData));
    
    // Navigate to chat page
    router.push('/chat');
  };

  return (
    <div className="relative py-8 px-8 flex flex-col">
      {/* Header */}
      <div className="text-center mb-10">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tighter">
          Meet Your{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-b from-gray-100 to-gray-500">
            Mentors
          </span>
        </h2>
        <p className="text-lg text-gray-400 max-w-2xl mx-auto">
          Note: All conversations and responses on this platform are AI-generated and are not authored by the real individuals they represent. The personas are simulated for educational and entertainment purposes only.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto w-full">
        {Object.entries(PERSONAS).map(([key, persona]) => (
          <div
            key={key}
            className="group relative bg-[#0a0a0a] border border-white/10 rounded-3xl overflow-hidden hover:border-white/20 transition-all duration-300 w-full flex flex-col shadow-2xl hover:shadow-[0_0_40px_rgba(255,255,255,0.05)]"
          >
            {/* Subtle background gradient on hover */}
            <div className="absolute inset-0 bg-gradient-to-b from-white/[0.03] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
            {/* Image Section */}
            {persona.image && (
              <div className="relative h-[400px] md:h-[480px] overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-[#111] via-[#111]/60 to-transparent z-10 opacity-80 group-hover:opacity-100 transition-opacity duration-500"></div>
                <img
                  src={persona.image}
                  alt={persona.name || key}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
            )}

            {/* Content + Button Wrapper (Floating over image) */}
            <div className="flex flex-col flex-grow absolute inset-0 z-20 justify-end p-6 translate-y-12 group-hover:translate-y-0 transition-transform duration-500">
              {/* Content Section */}
              <div className="flex flex-col gap-2">
                {/* Name & Role */}
                <div>
                  <h3 className="text-2xl font-bold text-white tracking-tight">
                    {persona.name}
                  </h3>
                  {persona.role && (
                    <p className="text-[15px] font-medium text-gray-300 mt-1 leading-relaxed line-clamp-1 group-hover:line-clamp-none transition-all duration-300">
                      {persona.role}
                    </p>
                  )}
                </div>

                {/* Personality Description */}
                {persona.personality && (
                  <p className="text-sm text-gray-400 leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                    {persona.personality}
                  </p>
                )}

                {/* Stats/Info */}
                <div className="flex items-center gap-4 text-xs text-gray-500 pt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-200">
                  <div className="flex items-center gap-1.5">
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>AI Chat</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Interactive</span>
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-5 opacity-0 group-hover:opacity-100 transition-all duration-500 delay-300 transform translate-y-4 group-hover:translate-y-0">
                <button
                  onClick={() => handlePersonaSelect(key, persona)}
                  className="group/btn relative w-full flex items-center justify-center gap-2 bg-white text-black py-3.5 rounded-xl font-medium text-base hover:bg-gray-200 transition-all duration-300 shadow-xl"
                >
                  <span>Start Chat</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover/btn:translate-x-1" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Decorative Grid */}
      <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center opacity-[0.02] pointer-events-none"></div>
    </div>
  );
}