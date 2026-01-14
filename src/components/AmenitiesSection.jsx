import React from 'react';
import { 
  Wifi, Car, Shield, Tv, Wind, Utensils, Dumbbell, Droplets, 
  Sparkles, Key, Wine, ChefHat, Coffee, Headphones, Briefcase,
  Waves, Sun, Zap, CheckCircle
} from 'lucide-react';

const AmenitiesSection = () => {
  const amenities = [
    { 
      icon: <Wifi />, 
      name: 'Fiber Optic WiFi', 
      description: 'Ultra-high-speed internet with dedicated bandwidth',
      exclusive: true 
    },
    { 
      icon: <Shield />, 
      name: '24/7 Security', 
      description: 'Armed personnel & AI surveillance systems',
      premium: true 
    },
    { 
      icon: <ChefHat />, 
      name: 'Private Chef', 
      description: 'On-demand culinary service with curated menus',
      exclusive: true 
    },
    { 
      icon: <Wine />, 
      name: 'Wine Cellar', 
      description: 'Temperature-controlled selection of fine wines',
      premium: true 
    },
    { 
      icon: <Droplets />, 
      name: 'Infinity Pool', 
      description: 'Heated pool with panoramic city views',
      exclusive: true 
    },
    { 
      icon: <Dumbbell />, 
      name: 'Spa & Wellness', 
      description: 'Fully-equipped gym and spa treatment rooms',
      premium: true 
    },
    { 
      icon: <Headphones />, 
      name: 'Theater Room', 
      description: 'Dolby Atmos cinema with luxury seating',
      exclusive: true 
    },
    { 
      icon: <Key />, 
      name: 'Valet Service', 
      description: 'Professional valet and concierge services',
      premium: true 
    },
    { 
      icon: <Utensils />, 
      name: 'Gourmet Kitchen', 
      description: 'Miele appliances and professional-grade equipment',
      premium: true 
    },
    { 
      icon: <Briefcase />, 
      name: 'Business Center', 
      description: 'Private office space with video conferencing',
      premium: true 
    },
    { 
      icon: <Car />, 
      name: 'Chauffeur Service', 
      description: 'Mercedes-Benz fleet with professional drivers',
      exclusive: true 
    },
    { 
      icon: <Coffee />, 
      name: 'Coffee Concierge', 
      description: 'Artisanal coffee bar with certified baristas',
      premium: true 
    },
  ];

  return (
    <section className="relative py-24 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-gradient-to-br from-amber-500/5 via-transparent to-transparent rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-gradient-to-tl from-amber-400/5 via-transparent to-transparent rounded-full blur-3xl" />
        <div className="absolute inset-0 bg-gradient-to-b from-black via-black to-gray-900" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="text-center mb-16">
          
          <h2 className="text-5xl md:text-6xl font-light text-white mb-6 leading-tight">
            <span className="text-amber-300">Unrivaled</span> Amenities
          </h2>
          
          <p className="text-xl text-gray-400 max-w-3xl mx-auto font-light leading-relaxed">
            Experience world-class facilities and services curated for the most discerning guests. 
            Every detail meticulously designed for your comfort and convenience.
          </p>
        </div>

        {/* Amenities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {amenities.map((amenity, index) => (
            <div 
              key={index}
              className="group relative overflow-hidden"
            >
              {/* Hover Glow Effect */}
              <div className={`absolute inset-0 bg-gradient-to-br ${
                amenity.exclusive 
                  ? 'from-amber-600/10 via-amber-500/5 to-transparent' 
                  : 'from-amber-500/5 via-transparent to-transparent'
              } opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500`} />
              
              {/* Card */}
              <div className="relative bg-gradient-to-b from-white/5 to-white/3 backdrop-blur-sm border border-white/10 rounded-2xl p-6 transition-all duration-500 group-hover:border-amber-500/30 group-hover:scale-[1.02]">
                {/* Icon & Badge */}
                <div className="flex items-start justify-between mb-6">
                  <div className="relative">
                    <div className={`absolute inset-0 ${
                      amenity.exclusive 
                        ? 'bg-gradient-to-r from-amber-600/20 to-amber-700/20' 
                        : 'bg-amber-500/10'
                    } rounded-xl blur-md`} />
                    <div className={`relative p-4 rounded-xl border ${
                      amenity.exclusive 
                        ? 'border-amber-500/30 bg-gradient-to-r from-amber-600/10 to-amber-700/10' 
                        : 'border-amber-500/20 bg-amber-500/5'
                    }`}>
                      {React.cloneElement(amenity.icon, { 
                        size: 28, 
                        className: amenity.exclusive ? 'text-amber-300' : 'text-amber-400/80'
                      })}
                    </div>
                  </div>
                  
                  {/* Exclusive Badge */}
                  {amenity.exclusive && (
                    <div className="flex items-center space-x-1 bg-gradient-to-r from-amber-600 to-amber-700 px-3 py-1.5 rounded-full">
                      <Sparkles className="h-3.5 w-3.5 text-white" />
                      <span className="text-xs font-light text-white tracking-wider">EXCLUSIVE</span>
                    </div>
                  )}
                  {amenity.premium && !amenity.exclusive && (
                    <div className="flex items-center space-x-1 bg-gradient-to-r from-amber-500/20 to-amber-600/20 border border-amber-500/30 px-3 py-1.5 rounded-full">
                      <CheckCircle className="h-3.5 w-3.5 text-amber-300" />
                      <span className="text-xs font-light text-amber-300 tracking-wider">PREMIUM</span>
                    </div>
                  )}
                </div>
                
                {/* Content */}
                <h3 className={`text-xl font-light mb-3 ${
                  amenity.exclusive ? 'text-amber-300' : 'text-white'
                } group-hover:text-amber-300 transition-colors`}>
                  {amenity.name}
                </h3>
                
                <p className="text-gray-400 text-sm font-light leading-relaxed mb-4">
                  {amenity.description}
                </p>
                
                {/* Hover Indicator */}
                <div className="flex items-center text-amber-500/70 text-xs font-light tracking-wider opacity-0 group-hover:opacity-100 transition-opacity">
                  <span>INCLUDED</span>
                  <div className="w-4 h-px bg-amber-500/50 ml-2 flex-1" />
                  <Zap className="h-3 w-3" />
                </div>
              </div>
              
              {/* Corner Accent */}
              <div className={`absolute top-0 right-0 w-16 h-16 overflow-hidden ${
                amenity.exclusive ? 'opacity-100' : 'opacity-30'
              }`}>
                <div className="absolute top-0 right-0 w-16 h-16 border-t-2 border-r-2 border-amber-500/30 rounded-tr-2xl" />
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center">
          <div className="inline-flex flex-col items-center space-y-6">
            <div className="flex items-center space-x-4 text-gray-400">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-amber-400 rounded-full" />
                <span className="text-sm font-light">All amenities included</span>
              </div>
              <div className="w-4 h-px bg-gray-700" />
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-amber-500 rounded-full" />
                <span className="text-sm font-light">Premium upgrades available</span>
              </div>
              <div className="w-4 h-px bg-gray-700" />
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-amber-600 rounded-full" />
                <span className="text-sm font-light">Exclusive services</span>
              </div>
            </div>
            
            <p className="text-gray-500 text-sm font-light max-w-2xl mx-auto">
              Our commitment to excellence extends to every amenity. 
              Experience unparalleled luxury with our curated selection of world-class facilities and services.
            </p>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute left-0 right-0 bottom-0 h-px">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-amber-500/20 to-transparent" />
      </div>
    </section>
  );
};

export default AmenitiesSection;