import { Card } from '@/components/ui/card';
import { CurrentWeather as CurrentWeatherType, TemperatureUnit } from '@/types/weather';
import { formatTemperature, formatTime, getWeatherIcon, getWindDirection, getNatureBackground } from '@/utils/weatherUtils';
import { Eye, Droplet, Wind } from 'lucide-react';

interface CurrentWeatherProps {
  weather: CurrentWeatherType;
  temperatureUnit: TemperatureUnit;
}

export default function CurrentWeather({ weather, temperatureUnit }: CurrentWeatherProps) {
  const lastUpdated = new Date().toLocaleString();
  const iconClass = getWeatherIcon(weather.weather[0].icon);
  const windDirection = getWindDirection(weather.wind.deg);
  
  // Get dynamic nature background based on temperature and weather conditions
  const natureBackgroundClass = getNatureBackground(
    weather.main.temp, 
    weather.weather[0].description, 
    temperatureUnit
  );

  return (
    <div className={`lg:col-span-2 ${natureBackgroundClass} rounded-2xl p-8 text-white relative overflow-hidden slide-in-up`}>
      {/* Dynamic Weather Pattern */}
      <div className="absolute inset-0 opacity-15">
        {weather.weather[0].description.toLowerCase().includes('rain') && (
          <>
            <div className="absolute top-6 left-6 animate-bounce" style={{ animationDelay: '0s' }}>💧</div>
            <div className="absolute top-16 right-12 animate-bounce text-2xl" style={{ animationDelay: '0.5s' }}>🌧️</div>
            <div className="absolute bottom-20 left-16 animate-bounce text-xl" style={{ animationDelay: '1s' }}>💧</div>
          </>
        )}
        {weather.weather[0].description.toLowerCase().includes('snow') && (
          <>
            <div className="absolute top-8 left-8 animate-pulse text-2xl" style={{ animationDelay: '0s' }}>❄️</div>
            <div className="absolute top-20 right-10 animate-pulse text-xl" style={{ animationDelay: '0.7s' }}>🌨️</div>
            <div className="absolute bottom-16 left-12 animate-pulse text-lg" style={{ animationDelay: '1.4s' }}>❄️</div>
          </>
        )}
        {(weather.weather[0].description.toLowerCase().includes('clear') || weather.weather[0].description.toLowerCase().includes('sun')) && (
          <>
            <div className="absolute top-6 right-6 animate-pulse text-4xl">☀️</div>
            <div className="absolute bottom-8 left-8 animate-pulse text-2xl" style={{ animationDelay: '1s' }}>🌤️</div>
          </>
        )}
        {weather.weather[0].description.toLowerCase().includes('cloud') && !weather.weather[0].description.toLowerCase().includes('sun') && (
          <>
            <div className="absolute top-8 right-8 animate-pulse text-3xl">☁️</div>
            <div className="absolute bottom-12 left-10 animate-pulse text-2xl" style={{ animationDelay: '0.8s' }}>⛅</div>
          </>
        )}
        {weather.weather[0].description.toLowerCase().includes('storm') && (
          <>
            <div className="absolute top-10 left-10 animate-bounce text-2xl">⚡</div>
            <div className="absolute bottom-14 right-14 animate-bounce text-3xl" style={{ animationDelay: '0.5s' }}>🌩️</div>
          </>
        )}
        {(weather.weather[0].description.toLowerCase().includes('mist') || weather.weather[0].description.toLowerCase().includes('fog')) && (
          <>
            <div className="absolute top-12 left-12 animate-pulse text-2xl opacity-50">🌫️</div>
            <div className="absolute bottom-10 right-16 animate-pulse text-xl opacity-50" style={{ animationDelay: '1.2s' }}>🌁</div>
          </>
        )}
        {/* Temperature-based nature elements */}
        {weather.main.temp >= 25 && (
          <div className="absolute bottom-6 right-6 animate-pulse text-xl opacity-60" style={{ animationDelay: '2s' }}>🌻</div>
        )}
        {weather.main.temp < 5 && (
          <div className="absolute top-16 left-20 animate-pulse text-lg opacity-40" style={{ animationDelay: '1.8s' }}>🧊</div>
        )}
      </div>
      
      <div className="relative z-10">
        <div className="flex items-start justify-between mb-6">
          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              <h2 className="text-2xl font-bold">Current Weather</h2>
              <div className="w-3 h-3 bg-green-400 rounded-full border-2 border-white animate-pulse"></div>
            </div>
            <p className="text-lg font-medium opacity-95" data-testid="text-location">
              <i className="fas fa-map-marker-alt mr-2"></i>
              {weather.name}, {weather.sys.country}
            </p>
            <p className="text-sm opacity-70" data-testid="text-last-updated">
              <i className="fas fa-clock mr-1"></i>
              Updated {lastUpdated}
            </p>
          </div>
          <div className="text-right">
            <div className="text-6xl font-light mb-2" data-testid="text-temperature">
              {formatTemperature(weather.main.temp, temperatureUnit)}
            </div>
            <div className="text-lg opacity-90 capitalize" data-testid="text-condition">
              {weather.weather[0].description}
            </div>
            <div className="text-sm opacity-75 mt-1">
              Feels like {formatTemperature(weather.main.feels_like, temperatureUnit)}
            </div>
          </div>
        </div>
        
        {/* Weather Metrics Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center border border-white/20">
            <Eye className="h-8 w-8 mx-auto mb-2 opacity-80" />
            <div className="text-xs opacity-75 mb-1">Visibility</div>
            <div className="text-lg font-bold" data-testid="text-visibility">
              {Math.round(weather.visibility / 1000)} km
            </div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center border border-white/20">
            <Droplet className="h-8 w-8 mx-auto mb-2 opacity-80" />
            <div className="text-xs opacity-75 mb-1">Humidity</div>
            <div className="text-lg font-bold" data-testid="text-humidity">
              {weather.main.humidity}%
            </div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center border border-white/20">
            <Wind className="h-8 w-8 mx-auto mb-2 opacity-80" />
            <div className="text-xs opacity-75 mb-1">Wind Speed</div>
            <div className="text-lg font-bold" data-testid="text-wind-speed">
              {Math.round(weather.wind.speed * 3.6)} km/h
            </div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center border border-white/20">
            <i className="fas fa-thermometer-half h-8 w-8 mx-auto mb-2 opacity-80 text-2xl"></i>
            <div className="text-xs opacity-75 mb-1">Pressure</div>
            <div className="text-lg font-bold">
              {weather.main.pressure} mb
            </div>
          </div>
        </div>
        
        {/* Large Weather Icon */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="text-8xl weather-icon-glow">
              <i className={iconClass} data-testid="icon-weather"></i>
            </div>
            <div>
              <div className="text-lg opacity-90">Wind Direction</div>
              <div className="text-2xl font-bold">{windDirection}</div>
            </div>
          </div>
          <div className="text-right space-y-2">
            <div className="flex items-center space-x-2 bg-white/10 backdrop-blur-sm rounded-lg px-3 py-2">
              <i className="fas fa-arrow-up text-orange-300"></i>
              <span className="text-sm">High: {formatTemperature(weather.main.temp_max, temperatureUnit)}</span>
            </div>
            <div className="flex items-center space-x-2 bg-white/10 backdrop-blur-sm rounded-lg px-3 py-2">
              <i className="fas fa-arrow-down text-blue-300"></i>
              <span className="text-sm">Low: {formatTemperature(weather.main.temp_min, temperatureUnit)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
