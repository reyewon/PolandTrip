import { useEffect, useState } from "react";
import Header from "@/components/Header";
import DaySection from "@/components/DaySection";
import Sidebar from "@/components/Sidebar";
import { itineraryData } from "@/data/itinerary";
import { useScrollspy } from "@/hooks/useScrollspy";
import { ArrowUp } from "lucide-react";

export default function Itinerary() {
  const [showBackToTop, setShowBackToTop] = useState(false);
  const activeSection = useScrollspy();

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.pageYOffset > 300);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="bg-white text-gray-800 font-merriweather">
      <Header activeSection={activeSection} />
      
      {/* Hero Banner */}
      <div className="relative h-96 overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1920&h=800" 
          alt="Kraków Main Square with historic architecture" 
          className="w-full h-full object-cover" 
        />
        <div className="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center">
          <div className="text-center text-white px-4">
            <h2 className="text-4xl md:text-6xl font-playfair font-bold mb-4">Poland Adventure</h2>
            <p className="text-xl md:text-2xl font-lato">September 9-15, 2025 • Kraków & Wrocław</p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Main Content Area */}
          <main className="lg:col-span-3 space-y-12">
            {itineraryData.days.map((day) => (
              <DaySection key={day.id} day={day} />
            ))}
          </main>

          {/* Sidebar */}
          <Sidebar />
        </div>
      </div>

      {/* Back to Top Button */}
      <button
        onClick={scrollToTop}
        className={`fixed bottom-6 right-6 bg-sienna text-white p-3 rounded-full shadow-lg hover:bg-sienna-dark transition-all duration-200 no-print ${
          showBackToTop ? 'opacity-100 visible' : 'opacity-0 invisible'
        }`}
      >
        <ArrowUp className="w-5 h-5" />
      </button>

      {/* Footer */}
      <footer className="bg-gray-50 border-t border-gray-200 py-8 mt-16 no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gray-600 font-lato">Poland Adventure • September 9-15, 2025</p>
          <p className="text-sm text-gray-500 mt-2">Safe travels and enjoy your journey! 🇵🇱</p>
        </div>
      </footer>
    </div>
  );
}
