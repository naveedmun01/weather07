import { useState, useEffect, useRef } from 'react';
import { Search } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { useQuery } from '@tanstack/react-query';
import { weatherApi } from '@/services/weatherApi';
import { GeocodingResult } from '@/types/weather';

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  onLocationSelect: (city: string) => void;
  'data-testid'?: string;
}

export default function SearchBar({ value, onChange, onLocationSelect, 'data-testid': testId }: SearchBarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [debouncedQuery, setDebouncedQuery] = useState(value);
  const searchRef = useRef<HTMLDivElement>(null);

  // Debounce search query
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(value);
    }, 300);

    return () => clearTimeout(timer);
  }, [value]);

  const { data: searchResults = [], isLoading } = useQuery<GeocodingResult[]>({
    queryKey: ['search', 'cities', debouncedQuery],
    queryFn: () => weatherApi.searchCities(debouncedQuery),
    enabled: debouncedQuery.length >= 2,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    onChange(newValue);
    setIsOpen(newValue.length >= 2);
  };

  const handleLocationSelect = (result: GeocodingResult) => {
    const cityName = result.state 
      ? `${result.name}, ${result.state}, ${result.country}`
      : `${result.name}, ${result.country}`;
    
    onChange(cityName);
    onLocationSelect(cityName);
    setIsOpen(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      setIsOpen(false);
    }
  };

  return (
    <div className="relative" ref={searchRef}>
      <div className="relative">
        <Input
          type="text"
          placeholder="🔍 Search cities worldwide..."
          value={value}
          onChange={handleInputChange}
          onKeyDown={handleKeyDown}
          onFocus={() => value.length >= 2 && setIsOpen(true)}
          className="w-full pl-12 pr-4 py-3 bg-white/90 backdrop-blur-sm border-2 border-white/40 rounded-xl focus:ring-2 focus:ring-blue-400 focus:border-blue-400 focus:bg-white text-slate-700 placeholder-slate-500 font-medium transition-all duration-300"
          data-testid={testId}
        />
        <Search className="absolute left-4 top-4 h-5 w-5 text-blue-500" />
      </div>

      {/* Enhanced Search Results Dropdown */}
      {isOpen && value.length >= 2 && (
        <div className="absolute top-16 left-0 right-0 bg-white/95 backdrop-blur-xl rounded-2xl shadow-2xl border-2 border-white/40 z-50 max-h-72 overflow-y-auto">
          {isLoading ? (
            <div className="p-6 text-center">
              <div className="weather-spinner mx-auto mb-3"></div>
              <p className="text-slate-600 font-medium">Searching worldwide...</p>
            </div>
          ) : searchResults.length > 0 ? (
            <div className="p-3 space-y-2">
              {searchResults.map((result, index) => (
                <button
                  key={`${result.lat}-${result.lon}-${index}`}
                  onClick={() => handleLocationSelect(result)}
                  className="w-full px-4 py-3 text-left hover:bg-blue-50 hover:border-blue-200 rounded-xl cursor-pointer transition-all duration-300 border border-transparent group"
                  data-testid={`search-result-${index}`}
                >
                  <div className="flex items-center space-x-3">
                    <i className="fas fa-map-marker-alt text-blue-500 group-hover:text-blue-600"></i>
                    <div className="flex-1">
                      <div className="font-bold text-slate-800 group-hover:text-blue-700">
                        {result.name}
                        {result.state && `, ${result.state}`}
                      </div>
                      <div className="text-sm text-slate-500 flex items-center space-x-2">
                        <span>🌍 {result.country}</span>
                        {result.local_names?.en && result.local_names.en !== result.name && (
                          <span>• {result.local_names.en}</span>
                        )}
                      </div>
                    </div>
                    <i className="fas fa-arrow-right text-slate-400 group-hover:text-blue-500 transition-colors"></i>
                  </div>
                </button>
              ))}
            </div>
          ) : (
            <div className="p-6 text-center">
              <i className="fas fa-search text-3xl text-slate-400 mb-3"></i>
              <p className="text-slate-500 font-medium">No cities found</p>
              <p className="text-xs text-slate-400 mt-1">Try a different search term</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
