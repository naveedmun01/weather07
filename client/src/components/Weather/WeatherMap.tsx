import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { MapLayer } from '@/types/weather';
import { MapPin } from 'lucide-react';

interface WeatherMapProps {
  lat?: number;
  lon?: number;
}

export default function WeatherMap({ lat, lon }: WeatherMapProps) {
  const [activeLayer, setActiveLayer] = useState<MapLayer>('temperature');

  const mapLayers = [
    { id: 'temperature' as MapLayer, label: 'Temp', icon: 'fas fa-thermometer-half' },
    { id: 'precipitation' as MapLayer, label: 'Rain', icon: 'fas fa-cloud-rain' },
    { id: 'wind' as MapLayer, label: 'Wind', icon: 'fas fa-wind' },
  ];

  return (
    <div className="weather-card p-6 slide-in-up">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <i className="fas fa-map text-2xl" style={{ color: '#667eea' }}></i>
          <h3 className="text-xl font-bold text-slate-800">Interactive Weather Map</h3>
          <div className="flex-1 h-px bg-gradient-to-r from-blue-200 to-transparent"></div>
        </div>
        <div className="flex space-x-2">
          {mapLayers.map((layer) => (
            <Button
              key={layer.id}
              variant={activeLayer === layer.id ? 'default' : 'secondary'}
              size="sm"
              onClick={() => setActiveLayer(layer.id)}
              className="px-3 py-1 text-sm"
              data-testid={`button-map-layer-${layer.id}`}
            >
              <i className={`${layer.icon} mr-1`}></i>
              {layer.label}
            </Button>
          ))}
        </div>
      </div>
      
      {/* Enhanced Map Container */}
      <div className="h-80 bg-gradient-to-br from-blue-100 to-purple-100 rounded-2xl flex items-center justify-center relative overflow-hidden border-2 border-blue-200">
        {/* Animated background pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-4 left-4 w-20 h-20 bg-blue-300 rounded-full animate-pulse"></div>
          <div className="absolute bottom-4 right-4 w-16 h-16 bg-purple-300 rounded-full animate-pulse" style={{ animationDelay: '1s' }}></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-24 h-24 bg-indigo-300 rounded-full animate-pulse" style={{ animationDelay: '2s' }}></div>
        </div>
        
        {lat && lon ? (
          <div className="text-center relative z-10">
            <div className="relative mb-4">
              <MapPin className="h-12 w-12 text-blue-600 mx-auto mb-3 animate-bounce" />
              <div className="absolute -top-2 -right-2 w-4 h-4 bg-green-400 rounded-full border-2 border-white animate-pulse"></div>
            </div>
            <p className="text-slate-700 font-bold text-lg mb-2">Live Weather Radar</p>
            <div className="bg-white/80 backdrop-blur-sm rounded-lg px-4 py-2 mb-3">
              <p className="text-sm text-slate-600">
                📍 Coordinates: {lat.toFixed(2)}, {lon.toFixed(2)}
              </p>
            </div>
            <div className="bg-white/80 backdrop-blur-sm rounded-lg px-4 py-2 mb-3">
              <p className="text-sm font-medium text-blue-700">
                🌦️ Showing {activeLayer} data layer
              </p>
            </div>
            <p className="text-xs text-slate-500 bg-white/60 backdrop-blur-sm rounded px-3 py-1">
              🚀 Advanced map integration coming soon
            </p>
          </div>
        ) : (
          <div className="text-center relative z-10">
            <i className="fas fa-map-marked-alt text-6xl text-slate-400 mb-4 animate-pulse"></i>
            <p className="text-slate-600 font-bold text-lg mb-2">Weather Map Dashboard</p>
            <div className="bg-white/80 backdrop-blur-sm rounded-lg px-4 py-2">
              <p className="text-sm text-slate-500">
                🔍 Search for a location to view weather maps
              </p>
            </div>
          </div>
        )}
        
        {/* Enhanced Map overlay */}
        <div className="absolute top-4 right-4 bg-gradient-to-r from-white/90 to-blue-50/90 backdrop-blur-sm rounded-lg px-4 py-2 border border-white/40">
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
            <span className="text-sm font-bold text-slate-700">
              {mapLayers.find(l => l.id === activeLayer)?.label} Layer
            </span>
          </div>
        </div>
      </div>
      
      <div className="mt-6 flex items-center justify-center space-x-4 text-sm text-slate-600">
        <div className="flex items-center space-x-2">
          <i className="fas fa-satellite text-blue-500"></i>
          <span>Real-time data</span>
        </div>
        <div className="w-px h-4 bg-slate-300"></div>
        <div className="flex items-center space-x-2">
          <i className="fas fa-shield-alt text-green-500"></i>
          <span>Powered by OpenWeatherMap</span>
        </div>
      </div>
    </div>
  );
}
