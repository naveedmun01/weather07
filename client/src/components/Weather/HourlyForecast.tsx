import { Card } from '@/components/ui/card';
import { HourlyWeather, TemperatureUnit } from '@/types/weather';
import { formatTemperature, formatTime, getWeatherIcon } from '@/utils/weatherUtils';

interface HourlyForecastProps {
  hourlyData: HourlyWeather[];
  temperatureUnit: TemperatureUnit;
  timezone?: number;
}

export default function HourlyForecast({ hourlyData, temperatureUnit, timezone = 0 }: HourlyForecastProps) {
  const formatHourLabel = (timestamp: number, index: number) => {
    if (index === 0) return 'Now';
    return formatTime(timestamp, timezone);
  };

  return (
    <div className="weather-card p-6 slide-in-left">
      <div className="flex items-center space-x-3 mb-6">
        <i className="fas fa-clock text-2xl" style={{ color: '#667eea' }}></i>
        <h3 className="text-xl font-bold text-slate-800">24-Hour Forecast</h3>
        <div className="flex-1 h-px bg-gradient-to-r from-blue-200 to-transparent"></div>
      </div>
      <div className="flex space-x-4 overflow-x-auto pb-4 forecast-scroll" data-testid="hourly-forecast-container">
        {hourlyData.map((hour, index) => {
          const iconClass = getWeatherIcon(hour.weather[0].icon);
          const isNow = index === 0;
          
          return (
            <div 
              key={hour.dt} 
              className={`flex-none text-center min-w-[100px] p-4 rounded-xl transition-all duration-300 hover:scale-105 ${
                isNow 
                  ? 'bg-gradient-to-b from-blue-500 to-purple-600 text-white shadow-lg transform scale-105' 
                  : 'bg-white/60 backdrop-blur-sm hover:bg-white/80 border border-white/40'
              }`}
              data-testid={`hourly-item-${index}`}
            >
              <div className={`text-sm font-medium mb-3 ${
                isNow ? 'text-white' : 'text-slate-700'
              }`}>
                {formatHourLabel(hour.dt, index)}
              </div>
              <div className="relative mb-3">
                <i className={`${iconClass} text-3xl weather-icon-glow`} style={{
                  color: isNow ? '#FFF' : (hour.weather[0].icon.includes('d') ? '#EAB308' : '#6366F1')
                }}></i>
                {isNow && (
                  <div className="absolute -top-1 -right-1 w-3 h-3 bg-yellow-400 rounded-full border-2 border-white animate-pulse"></div>
                )}
              </div>
              <div className={`text-lg font-bold mb-2 ${
                isNow ? 'text-white' : 'text-slate-800'
              }`} data-testid={`temp-${index}`}>
                {formatTemperature(hour.main.temp, temperatureUnit)}
              </div>
              <div className="flex items-center justify-center space-x-1">
                <i className={`fas fa-tint text-xs ${
                  isNow ? 'text-blue-200' : 'text-blue-500'
                }`}></i>
                <span className={`text-xs font-medium ${
                  isNow ? 'text-blue-200' : 'text-slate-600'
                }`} data-testid={`pop-${index}`}>
                  {Math.round(hour.pop * 100)}%
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
