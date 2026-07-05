import PersonaCards from "@/components/cardPersona";
import Navbar from "@/components/navbar";

export default function HomePage() {
  return (
    <div className="bg-[#0a0a0a] min-h-screen text-white">
      <div className="pb-25">
        <Navbar />
      </div>
      <PersonaCards />
    </div>
  );
}