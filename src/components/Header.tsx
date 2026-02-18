import React, { useState } from 'react';
import { Search, MapPin } from 'lucide-react';
import { Location, TemperatureUnit } from '@/types/weather';
import { searchLocations } from '@/services/weatherApi';

interface HeaderProps {
  currentLocation: Location;
  onLocationChange: (location: Location) => void;
  unit: TemperatureUnit;
  onUnitChange: (unit: TemperatureUnit) => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentLocation,
  onLocationChange,
  unit,
  onUnitChange,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<Location[]>([]);
  const [showResults, setShowResults] = useState(false);

  const handleSearch = async (query: string) => {
    setSearchQuery(query);
    if (query.length > 2) {
      const results = await searchLocations(query);
      setSearchResults(results);
      setShowResults(true);
    } else {
      setSearchResults([]);
      setShowResults(false);
    }
  };

  const handleLocationSelect = (location: Location) => {
    onLocationChange(location);
    setSearchQuery('');
    setShowResults(false);
  };

  return (
    <header className="bg-primary text-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between gap-4">
          {/* Logo/Brand */}
          <div className="flex items-center gap-2">
            <div className="text-2xl font-bold">
              <span className="text-white">Venus</span>
              <span className="text-blue-300"> Weather</span>
            </div>
          </div>

          {/* Search Bar */}
          <div className="flex-1 max-w-xl relative">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <input
                type="text"
                placeholder="Search location..."
                value={searchQuery}
                onChange={(e) => handleSearch(e.target.value)}
                onFocus={() => searchResults.length > 0 && setShowResults(true)}
                className="w-full pl-10 pr-4 py-2 rounded-lg bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
            </div>
            
            {/* Search Results Dropdown */}
            {showResults && searchResults.length > 0 && (
              <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-lg shadow-lg overflow-hidden z-50">
                {searchResults.map((location, index) => (
                  <button
                    key={index}
                    onClick={() => handleLocationSelect(location)}
                    className="w-full px-4 py-3 text-left hover:bg-gray-100 flex items-center gap-2 text-gray-900 border-b last:border-b-0"
                  >
                    <MapPin className="h-4 w-4 text-gray-500" />
                    <span>
                      {location.name}
                      {location.state && `, ${location.state}`}
                      {location.country && `, ${location.country}`}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Temperature Unit Toggle */}
          <div className="flex items-center gap-2 bg-white/10 rounded-lg p-1">
            <button
              onClick={() => onUnitChange('imperial')}
              className={`px-3 py-1 rounded ${
                unit === 'imperial'
                  ? 'bg-white text-primary font-semibold'
                  : 'text-white hover:bg-white/20'
              }`}
            >
              °F
            </button>
            <button
              onClick={() => onUnitChange('metric')}
              className={`px-3 py-1 rounded ${
                unit === 'metric'
                  ? 'bg-white text-primary font-semibold'
                  : 'text-white hover:bg-white/20'
              }`}
            >
              °C
            </button>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-3">
            <button className="px-4 py-2 bg-accent hover:bg-accent/90 text-white rounded-lg font-medium transition-colors">
              Go Premium
            </button>
            <button className="px-4 py-2 border border-white/30 hover:bg-white/10 text-white rounded-lg font-medium transition-colors">
              Sign in
            </button>
          </div>
        </div>

        {/* Current Location Display */}
        <div className="mt-2 flex items-center gap-2 text-sm">
          <MapPin className="h-4 w-4" />
          <span>
            {currentLocation.name}
            {currentLocation.state && `, ${currentLocation.state}`}
          </span>
        </div>
      </div>
    </header>
  );
};
