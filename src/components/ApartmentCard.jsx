import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Bed, Bath, Users, Star, MapPin, ChevronRight, Sparkles, Crown, Eye } from 'lucide-react';

const ApartmentCard = ({ apartment }) => {
  const [isHovered, setIsHovered] = useState(false);

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-NG', {
      style: 'currency',
      currency: 'NGN',
      minimumFractionDigits: 0,
    }).format(price);
  };

  const getTierColor = (price) => {
    if (price >= 200000) return 'from-amber-500 to-amber-600'; // Premium
    if (price >= 100000) return 'from-amber-400 to-amber-500'; // Luxury
    return 'from-amber-300 to-amber-400'; // Executive
  };

  return (
    <div 
      className="group relative overflow-hidden"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Glow Effect */}
      <div className={`absolute inset-0 bg-gradient-to-br ${getTierColor(apartment.price)} opacity-0 group-hover:opacity-5 blur-xl transition-opacity duration-500`} />
      
      {/* Card Container */}
      <div className="relative bg-gradient-to-b from-black/60 to-black/80 backdrop-blur-sm border border-white/10 rounded-2xl overflow-hidden transition-all duration-500 group-hover:border-amber-500/30 group-hover:scale-[1.02]">
        {/* Image Section */}
        <div className="relative overflow-hidden">
          <div className="relative h-72 overflow-hidden">
            <img 
              src={apartment.images[0]} 
              alt={apartment.name}
              className={`w-full h-full object-cover transition-transform duration-700 ${
                isHovered ? 'scale-110' : 'scale-100'
              }`}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
            
            {/* Premium Badge */}
            {apartment.price >= 200000 && (
              <div className="absolute top-4 left-4">
                <div className="flex items-center space-x-1 bg-gradient-to-r from-amber-600 to-amber-700 px-3 py-1.5 rounded-full">
                  <Crown className="h-3.5 w-3.5 text-white" />
                  <span className="text-xs font-light text-white tracking-wider">PREMIUM</span>
                </div>
              </div>
            )}
            
            {/* Price Tag */}
            <div className="absolute top-4 right-4">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-amber-600 to-amber-700 rounded-full blur-md opacity-50" />
                <div className="relative bg-gradient-to-r from-amber-600 to-amber-700 text-white px-4 py-2 rounded-full">
                  <div className="text-sm font-light tracking-wide">{formatPrice(apartment.price)}</div>
                  <div className="text-xs text-amber-200/70 font-light">per night</div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Image Overlay Info */}
          <div className="absolute bottom-0 left-0 right-0 p-6">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-2">
                <div className="flex items-center bg-black/40 backdrop-blur-sm px-3 py-1.5 rounded-lg">
                  <Star className="h-4 w-4 fill-amber-400 text-amber-400 mr-1" />
                  <span className="text-amber-300 font-light text-sm">{apartment.rating}</span>
                  <span className="text-gray-300 text-xs ml-1">({apartment.reviews})</span>
                </div>
              </div>
              
              {/* Exclusive Badge */}
              {apartment.reviews > 100 && (
                <div className="flex items-center space-x-1 bg-black/40 backdrop-blur-sm px-3 py-1.5 rounded-lg">
                  <Sparkles className="h-3.5 w-3.5 text-amber-300" />
                  <span className="text-xs text-amber-300 font-light">EXCLUSIVE</span>
                </div>
              )}
            </div>
            
            <h3 className="text-2xl font-light text-white mb-2 group-hover:text-amber-300 transition-colors">
              {apartment.name}
            </h3>
            
            <div className="flex items-center text-gray-300">
              <MapPin className="h-4 w-4 text-amber-400/70 mr-2" />
              <span className="text-sm font-light">{apartment.location}</span>
            </div>
          </div>
        </div>
        
        {/* Details Section */}
        <div className="p-6">
          {/* Description */}
          <p className="text-gray-400 mb-6 line-clamp-2 text-sm font-light leading-relaxed">
            {apartment.description}
          </p>
          
          {/* Features Grid */}
          <div className="grid grid-cols-3 gap-4 mb-6">
            <div className="text-center group/feature">
              <div className="relative mb-2">
                <div className="absolute inset-0 bg-amber-500/10 rounded-lg blur group-hover/feature:blur-md transition-all" />
                <div className="relative flex flex-col items-center p-3 border border-white/5 rounded-lg bg-black/30">
                  <Bed className="h-5 w-5 text-amber-400/70 mb-1" />
                  <div className="text-white font-light text-lg">{apartment.bedrooms}</div>
                  <div className="text-xs text-gray-400 font-light">Bedrooms</div>
                </div>
              </div>
            </div>
            
            <div className="text-center group/feature">
              <div className="relative mb-2">
                <div className="absolute inset-0 bg-amber-500/10 rounded-lg blur group-hover/feature:blur-md transition-all" />
                <div className="relative flex flex-col items-center p-3 border border-white/5 rounded-lg bg-black/30">
                  <Bath className="h-5 w-5 text-amber-400/70 mb-1" />
                  <div className="text-white font-light text-lg">{apartment.bathrooms}</div>
                  <div className="text-xs text-gray-400 font-light">Bathrooms</div>
                </div>
              </div>
            </div>
            
            <div className="text-center group/feature">
              <div className="relative mb-2">
                <div className="absolute inset-0 bg-amber-500/10 rounded-lg blur group-hover/feature:blur-md transition-all" />
                <div className="relative flex flex-col items-center p-3 border border-white/5 rounded-lg bg-black/30">
                  <Users className="h-5 w-5 text-amber-400/70 mb-1" />
                  <div className="text-white font-light text-lg">{apartment.guests}</div>
                  <div className="text-xs text-gray-400 font-light">Guests</div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Action Buttons */}
          <div className="flex space-x-3">
            <Link 
              to={`/apartments/${apartment.id}`}
              className="group/btn relative flex-1"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-amber-600/20 to-amber-700/20 rounded-xl blur-md opacity-0 group-hover/btn:opacity-100 transition-opacity" />
              <div className="relative flex items-center justify-center space-x-2 py-4 border border-amber-500/30 rounded-xl group-hover/btn:border-amber-400/50 transition-colors">
                <Eye className="h-4 w-4 text-amber-300" />
                <span className="text-sm font-light text-white tracking-wide">VIEW DETAILS</span>
                <ChevronRight className="h-4 w-4 text-amber-300 transform group-hover/btn:translate-x-1 transition-transform" />
              </div>
            </Link>
            
            <button className="group/btn relative flex-1">
              <div className="absolute inset-0 bg-gradient-to-r from-amber-600 to-amber-700 rounded-xl opacity-0 group-hover/btn:opacity-100 transition-opacity" />
              <div className="relative flex items-center justify-center space-x-2 py-4 bg-gradient-to-r from-amber-600/10 to-amber-700/10 border border-amber-500/20 rounded-xl group-hover/btn:border-amber-400/30 transition-all">
                <Crown className="h-4 w-4 text-amber-300" />
                <span className="text-sm font-light text-white tracking-wide">ENQUIRE</span>
              </div>
            </button>
          </div>
          
          {/* Hover Reveal */}
          <div className={`mt-4 pt-4 border-t border-white/5 transition-all duration-500 ${
            isHovered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2 pointer-events-none'
          }`}>
            <div className="flex flex-wrap gap-2">
              {apartment.amenities.slice(0, 3).map((amenity, index) => (
                <span 
                  key={index}
                  className="text-xs text-amber-300/70 bg-amber-500/10 px-3 py-1.5 rounded-full border border-amber-500/20"
                >
                  {amenity}
                </span>
              ))}
              {apartment.amenities.length > 3 && (
                <span className="text-xs text-gray-400 bg-white/5 px-3 py-1.5 rounded-full border border-white/10">
                  +{apartment.amenities.length - 3} more
                </span>
              )}
            </div>
          </div>
        </div>
        
        {/* Ambient Border Glow */}
        <div className="absolute inset-0 border-2 border-transparent rounded-2xl pointer-events-none">
          <div className={`absolute inset-0 bg-gradient-to-r from-amber-500/0 via-amber-500/10 to-amber-500/0 rounded-2xl transition-opacity duration-500 ${
            isHovered ? 'opacity-100' : 'opacity-0'
          }`} />
        </div>
      </div>
    </div>
  );
};

export default ApartmentCard;