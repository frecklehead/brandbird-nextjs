"use client";
import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
export const SuccessStories = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const stories = [{
    quote: "BrandBird didn't just market our product—they gave our brand wings to soar above the competition.",
    author: "Sarah Chen",
    company: "TechNova",
    role: "CEO"
  }, {
    quote: "From a small startup to industry leader. Their 'Nest.Hatch.Fly' approach transformed everything.",
    author: "Marcus Rodriguez",
    company: "GreenLeaf Co.",
    role: "Founder"
  }, {
    quote: "They understood that every brand has its unique flight pattern. Exceptional personalized strategy.",
    author: "Emma Thompson",
    company: "UrbanFit",
    role: "Marketing Director"
  }];
  const nextSlide = () => {
    setCurrentIndex(prev => (prev + 1) % stories.length);
  };
  const prevSlide = () => {
    setCurrentIndex(prev => (prev - 1 + stories.length) % stories.length);
  };
  useEffect(() => {
    const timer = setInterval(nextSlide, 5000);
    return () => clearInterval(timer);
  }, []);
  return <section className="bg-[#E4DCC9]/5 py-[60px]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">Stories of Flight</h2>
          <div className="w-24 h-1 bg-[#e72212] mx-auto mb-8"></div>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">Brands that spread their wings with us, And are soaring new heights everyday</p>
        </div>
        
        <div className="max-w-4xl mx-auto relative">
          <div className="bg-black/30 backdrop-blur-sm border border-gray-800 rounded-xl p-12 text-center min-h-[300px] flex flex-col justify-center">
            <blockquote className="text-2xl text-gray-300 mb-8 italic leading-relaxed">
              "{stories[currentIndex].quote}"
            </blockquote>
            
            <div className="space-y-2">
              <div className="text-white font-semibold text-xl">{stories[currentIndex].author}</div>
              <div className="text-[#E4DCC9]">{stories[currentIndex].role}</div>
              <div className="text-gray-400">{stories[currentIndex].company}</div>
            </div>
          </div>

          {/* Navigation */}
          <button onClick={prevSlide} className="absolute left-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-all duration-200">
            <ChevronLeft className="w-6 h-6 text-white" />
          </button>
          
          <button onClick={nextSlide} className="absolute right-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-all duration-200">
            <ChevronRight className="w-6 h-6 text-white" />
          </button>

          {/* Dots indicator */}
          <div className="flex justify-center mt-8 space-x-2">
            {stories.map((_, index) => <button key={index} onClick={() => setCurrentIndex(index)} className={`w-3 h-3 rounded-full transition-all duration-200 ${index === currentIndex ? 'bg-[#E4DCC9]' : 'bg-gray-600'}`} />)}
          </div>
        </div>
      </div>
    </section>;
};