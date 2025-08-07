import { Card } from '@/components/ui/card';
import { DailyForecast, TemperatureUnit } from '@/types/weather';
import { formatTemperature, getWeatherIcon } from '@/utils/weatherUtils';
import { Droplet } from 'lucide-react';

interface WeeklyForecastProps {
  dailyData: DailyForecast[];
  temperatureUnit: TemperatureUnit;
}

export default function WeeklyForecast({ dailyData, temperatureUnit }: WeeklyForecastProps) {
  return (
    <div className="weather-card p-6 slide-in-right">
      <div className="flex items-center space-x-3 mb-6">
        <i className="fas fa-calendar-week text-2xl" style={{ color: '#667eea' }}></i>
        <h3 className="text-xl font-bold text-slate-800">5-Day Forecast</h3>
        <div className="flex-1 h-px bg-gradient-to-r from-blue-200 to-transparent"></div>
      </div>
      <div className="space-y-4">
        {dailyData.map((day, index) => {
          const iconClass = getWeatherIcon(day.weather.icon);
          const isToday = index === 0;
          
          return (
            <div 
              key={day.date} 
              className={`group flex items-center justify-between p-4 rounded-xl transition-all duration-300 hover:scale-[1.02] ${
                isToday 
                  ? 'bg-gradient-to-r from-blue-50 to-purple-50 border-2 border-blue-200 shadow-md' 
                  : 'bg-white/60 backdrop-blur-sm hover:bg-white/80 border border-white/40'
              }`}
              data-testid={`daily-forecast-${index}`}
            >
              <div className="flex items-center space-x-4 flex-1">
                <div className={`w-20 text-sm font-bold ${
                  isToday ? 'text-blue-700' : 'text-slate-800'
                }`} data-testid={`day-${index}`}>
                  {isToday ? 'Today' : day.day}
                </div>
                <div className="relative">
                  <i className={`${iconClass} text-2xl weather-icon-glow transition-transform group-hover:scale-110`} style={{
                    color: day.weather.icon.includes('d') ? '#EAB308' : '#6366F1'
                  }}></i>
                  {isToday && (
                    <div className="absolute -top-1 -right-1 w-2 h-2 bg-green-400 rounded-full border border-white animate-pulse"></div>
                  )}
                </div>
                <div className="flex-1">
                  <div className={`text-sm font-bold ${
                    isToday ? 'text-slate-800' : 'text-slate-700'
                  }`} data-testid={`condition-${index}`}>
                    {day.weather.main}
                  </div>
                  <div className="text-xs text-slate-500 capitalize" data-testid={`description-${index}`}>
                    {day.description}
                  </div>
                </div>
              </div>
              <div className="flex items-center space-x-6">
                <div className="flex items-center space-x-2 bg-blue-50 rounded-lg px-3 py-1">
                  <Droplet className="h-3 w-3 text-blue-500" />
                  <span className="text-sm font-medium text-blue-700" data-testid={`pop-${index}`}>
                    {Math.round(day.pop * 100)}%
                  </span>
                </div>
                <div className="text-right space-y-1">
                  <div className="flex items-center space-x-2">
                    <i className="fas fa-arrow-up text-red-500 text-xs"></i>
                    <span className="text-lg font-bold text-slate-800" data-testid={`temp-max-${index}`}>
                      {formatTemperature(day.temp_max, temperatureUnit)}
                    </span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <i className="fas fa-arrow-down text-blue-500 text-xs"></i>
                    <span className="text-sm font-medium text-slate-600" data-testid={`temp-min-${index}`}>
                      {formatTemperature(day.temp_min, temperatureUnit)}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
