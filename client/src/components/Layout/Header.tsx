import { useState } from 'react';
import { Search, Bell, Settings } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import SearchBar from '@/components/Weather/SearchBar';

interface HeaderProps {
  temperatureUnit: 'celsius' | 'fahrenheit';
  onUnitToggle: () => void;
  onLocationSelect: (city: string) => void;
}

export default function Header({ temperatureUnit, onUnitToggle, onLocationSelect }: HeaderProps) {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <header className="header-glass sticky top-0 z-50 animate-slideInDown">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-3">
              <div className="relative">
                <i className="fas fa-cloud-sun text-3xl weather-icon-glow"></i>
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-400 rounded-full border-2 border-white animate-pulse"></div>
              </div>
              <div>
                <h1 className="text-2xl font-bold gradient-text">WeatherPro</h1>
                <p className="text-xs text-slate-600 opacity-75">Professional Weather Dashboard</p>
              </div>
            </div>
          </div>
          
          {/* Search Bar */}
          <div className="flex-1 max-w-xl mx-8">
            <div className="relative">
              <SearchBar
                value={searchQuery}
                onChange={setSearchQuery}
                onLocationSelect={onLocationSelect}
                data-testid="search-input"
              />
            </div>
          </div>
          
          <div className="flex items-center space-x-3">
            <Button
              variant="ghost"
              size="sm"
              onClick={onUnitToggle}
              className="px-4 py-2 rounded-lg bg-white/20 backdrop-blur-sm border border-white/30 text-slate-700 hover:bg-white/30 transition-all duration-300 font-medium"
              data-testid="button-toggle-unit"
            >
              {temperatureUnit === 'celsius' ? '°C' : '°F'}
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="p-3 rounded-lg bg-white/20 backdrop-blur-sm border border-white/30 text-slate-700 hover:bg-white/30 transition-all duration-300 relative"
              data-testid="button-notifications"
            >
              <Bell className="h-4 w-4" />
              <div className="absolute -top-1 -right-1 w-2 h-2 bg-red-400 rounded-full animate-pulse"></div>
            </Button>
            <div className="flex items-center space-x-2 px-3 py-2 rounded-lg bg-white/20 backdrop-blur-sm border border-white/30">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span className="text-xs font-medium text-slate-700">Live</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
