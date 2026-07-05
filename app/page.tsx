import HeroSection from '@/components/hero';
import Navbar from '@/components/navbar';
import HowItWorksSection from '@/components/how-it-work';
import PersonaCards from '@/components/cardPersona';

export default function HomePage() {
  return (
    <div className="bg-[#050505] min-h-screen relative overflow-hidden text-white selection:bg-white/20">
      <Navbar />
      <div className="relative z-10 pt-20"> {/* Add padding to offset fixed navbar */}
        <HeroSection />
        
        {/* Features Section */}
        <div id="HowItWorksSection" className="relative">
          <HowItWorksSection />
        </div>
        
        {/* Personas Section */}
        <div id="personas" className="relative pb-24">
          <PersonaCards />
        </div>
      </div>
    </div>
  );
}
