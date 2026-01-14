import React, { useState, useEffect } from 'react';
import { Search, Star, ChevronRight, Sparkles, Shield, Globe } from 'lucide-react';

const HeroSection = () => {
  const [currentImage, setCurrentImage] = useState(0);
  
  const backgroundImages = [
    'https://images.unsplash.com/photo-1613977257363-707ba9348227?ixlib=rb-1.2.1&auto=format&fit=crop&w=3000&q=80',
    'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?ixlib=rb-1.2.1&auto=format&fit=crop&w=3000&q=80',
    'https://images.unsplash.com/photo-1560185007-5f0bb1866cab?ixlib=rb-1.2.1&auto=format&fit=crop&w=3000&q=80',
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % backgroundImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Animated Background Images */}
      <div className="absolute inset-0">
        {backgroundImages.map((img, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              currentImage === index ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <img
              src={img}
              alt="Luxury Interior"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-black/40" />
          </div>
        ))}
      </div>

      {/* Animated Gold Accents */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-br from-amber-500/5 to-transparent rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gradient-to-tl from-amber-400/5 to-transparent rounded-full blur-3xl" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-24">
        <div className="max-w-4xl mx-auto">
          {/* Brand Badge */}

          {/* Main Headline */}
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-light text-center mb-8 leading-tight">
            <span className="text-white">ULTIMATE</span>
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-amber-200 to-amber-400">
              LUXURY SHORTLETS
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-xl md:text-2xl text-gray-300 text-center font-light mb-12 max-w-2xl mx-auto leading-relaxed">
            Curated residences for the discerning traveler. Where timeless elegance meets modern sophistication in Nigeria's most exclusive locations.
          </p>

          {/* Search Bar */}
          <div className="relative max-w-3xl mx-auto mb-16">
            <div className="absolute inset-0 bg-gradient-to-r from-amber-500/10 to-transparent rounded-2xl blur-xl" />
            <div className="relative bg-black/40 backdrop-blur-xl border border-white/10 rounded-2xl p-1 shadow-2xl">
              <div className="grid grid-cols-1 lg:grid-cols-5 gap-2 p-2">
                <div className="lg:col-span-2">
                  <div className="relative group">
                    <div className="absolute inset-0 bg-gradient-to-r from-amber-500/0 via-amber-500/5 to-amber-500/0 rounded-xl transition-all duration-300 group-hover:via-amber-500/10" />
                    <input
                      type="text"
                      placeholder="Destination"
                      className="relative w-full bg-transparent border border-white/5 rounded-xl p-4 text-white placeholder-gray-400 focus:outline-none focus:border-amber-500/30 transition-all"
                    />
                    <div className="absolute left-4 top-1/2 transform -translate-y-1/2">
                    </div>
                  </div>
                </div>
                
                <div>
                  <input
                    type="date"
                    className="w-full bg-transparent border border-white/5 rounded-xl p-4 text-white placeholder-gray-400 focus:outline-none focus:border-amber-500/30 transition-all"
                  />
                </div>
                
                <div>
                  <select className="w-full bg-transparent border border-white/5 rounded-xl p-4 text-white focus:outline-none focus:border-amber-500/30 transition-all">
                    <option value="" className="bg-gray-900">Guests</option>
                    <option value="1" className="bg-gray-900">1 Guest</option>
                    <option value="2" className="bg-gray-900">2 Guests</option>
                    <option value="4" className="bg-gray-900">4 Guests</option>
                    <option value="6+" className="bg-gray-900">6+ Guests</option>
                  </select>
                </div>
                
                <div>
                  <button className="group relative w-full h-full bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-500 hover:to-amber-600 rounded-xl overflow-hidden transition-all duration-300">
                    <div className="absolute inset-0 bg-gradient-to-r from-amber-400/0 via-amber-400/20 to-amber-400/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
                    <div className="relative flex items-center justify-center p-4">
                      <Search className="h-5 w-5 mr-2 text-white" />
                      <span className="text-white font-medium">Explore</span>
                      <ChevronRight className="h-5 w-5 ml-2 text-white group-hover:translate-x-1 transition-transform" />
                    </div>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Stats */}

          {/* Scroll Indicator */}
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
            <div className="animate-bounce">
              <div className="w-px h-16 bg-gradient-to-b from-amber-400 to-transparent mx-auto" />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black to-transparent" />
    </div>
  );
};

export default HeroSection;