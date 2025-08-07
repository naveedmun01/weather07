import { useState, useMemo } from 'react';
import { Skeleton } from '@/components/ui/skeleton';
import { Card } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { AlertTriangle, Eye, Droplet, Wind, Thermometer, Gauge, Sun, Moon } from 'lucide-react';

import Header from '@/components/Layout/Header';
import Footer from '@/components/Layout/Footer';
import CurrentWeather from '@/components/Weather/CurrentWeather';
import HourlyForecast from '@/components/Weather/HourlyForecast';
import WeeklyForecast from '@/components/Weather/WeeklyForecast';
import WeatherAlerts from '@/components/Weather/WeatherAlerts';
import WeatherMap from '@/components/Weather/WeatherMap';
import AdPlacement from '@/components/UI/AdPlacement';

import { useGeolocation } from '@/hooks/useGeolocation';
import { useCurrentWeather, useForecast, useWeatherAlerts } from '@/hooks/useWeather';
import { formatTemperature, formatTime, getNext24Hours, groupHourlyByDay, getUVIndexLevel } from '@/utils/weatherUtils';
import { TemperatureUnit } from '@/types/weather';

export default function HomePage() {
  const [temperatureUnit, setTemperatureUnit] = useState<TemperatureUnit>('celsius');
  const [selectedLocation, setSelectedLocation] = useState<string>('');
  
  const { latitude, longitude, error: geoError, loading: geoLoading } = useGeolocation();

  // Determine which location to use for weather data
  const useLocation = selectedLocation || (latitude && longitude);
  const weatherParams = selectedLocation 
    ? { city: selectedLocation }
    : { lat: latitude!, lon: longitude! };

  const { 
    data: currentWeather, 
    isLoading: weatherLoading, 
    error: weatherError 
  } = useCurrentWeather(
    selectedLocation ? undefined : latitude || undefined,
    selectedLocation ? undefined : longitude || undefined,
    selectedLocation
  );

  const { 
    data: forecast, 
    isLoading: forecastLoading, 
    error: forecastError 
  } = useForecast(
    selectedLocation ? undefined : latitude || undefined,
    selectedLocation ? undefined : longitude || undefined,
    selectedLocation
  );

  const { 
    data: alerts = [],
    isLoading: alertsLoading 
  } = useWeatherAlerts(
    selectedLocation ? currentWeather?.coord.lat : latitude || undefined,
    selectedLocation ? currentWeather?.coord.lon : longitude || undefined
  );

  // Process forecast data
  const hourlyData = useMemo(() => {
    if (!forecast) return [];
    return getNext24Hours(forecast.list);
  }, [forecast]);

  const dailyData = useMemo(() => {
    if (!forecast) return [];
    return groupHourlyByDay(forecast.list);
  }, [forecast]);

  const handleUnitToggle = () => {
    setTemperatureUnit(prev => prev === 'celsius' ? 'fahrenheit' : 'celsius');
  };

  const handleLocationSelect = (city: string) => {
    setSelectedLocation(city);
  };

  const isLoading = geoLoading || weatherLoading || forecastLoading;
  const hasError = weatherError || forecastError;

  // Show loading state
  if (isLoading && !currentWeather) {
    return (
      <div className="min-h-screen bg-slate-50">
        <Header 
          temperatureUnit={temperatureUnit}
          onUnitToggle={handleUnitToggle}
          onLocationSelect={handleLocationSelect}
        />
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
          <LoadingSkeleton />
        </main>
      </div>
    );
  }

  // Show error state
  if (hasError || (geoError && !selectedLocation)) {
    return (
      <div className="min-h-screen bg-slate-50">
        <Header 
          temperatureUnit={temperatureUnit}
          onUnitToggle={handleUnitToggle}
          onLocationSelect={handleLocationSelect}
        />
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <ErrorDisplay 
            error={hasError ? (weatherError || forecastError) : geoError} 
            onLocationSelect={handleLocationSelect}
          />
        </main>
      </div>
    );
  }

  if (!currentWeather) {
    return null;
  }

  const uvLevel = getUVIndexLevel(6); // Mock UV index for now

  return (
    <div className="min-h-screen animated-background">
      <Header 
        temperatureUnit={temperatureUnit}
        onUnitToggle={handleUnitToggle}
        onLocationSelect={handleLocationSelect}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        
        {/* Weather Alerts */}
        {alerts.length > 0 && (
          <div className="slide-in-up">
            <WeatherAlerts alerts={alerts} />
          </div>
        )}
        
        {/* Current Weather and Details */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <CurrentWeather 
            weather={currentWeather} 
            temperatureUnit={temperatureUnit}
          />
          
          {/* Weather Details Sidebar */}
          <div className="space-y-6">
            {/* Weather Metrics */}
            <div className="weather-card p-6 slide-in-right">
              <div className="flex items-center space-x-3 mb-4">
                <i className="fas fa-chart-line text-xl" style={{ color: '#667eea' }}></i>
                <h3 className="text-lg font-bold text-slate-800">Weather Details</h3>
              </div>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-slate-600 flex items-center gap-2">
                    <Thermometer className="h-4 w-4" />
                    Feels like
                  </span>
                  <span className="font-medium" data-testid="text-feels-like">
                    {formatTemperature(currentWeather.main.feels_like, temperatureUnit)}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-600 flex items-center gap-2">
                    <Sun className="h-4 w-4" />
                    UV Index
                  </span>
                  <span className={`font-medium ${uvLevel.color}`} data-testid="text-uv-index">
                    6 ({uvLevel.level})
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-600 flex items-center gap-2">
                    <Gauge className="h-4 w-4" />
                    Pressure
                  </span>
                  <span className="font-medium" data-testid="text-pressure">
                    {currentWeather.main.pressure} mb
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-600 flex items-center gap-2">
                    <Sun className="h-4 w-4" />
                    Sunrise
                  </span>
                  <span className="font-medium" data-testid="text-sunrise">
                    {formatTime(currentWeather.sys.sunrise, currentWeather.timezone)}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-600 flex items-center gap-2">
                    <Moon className="h-4 w-4" />
                    Sunset
                  </span>
                  <span className="font-medium" data-testid="text-sunset">
                    {formatTime(currentWeather.sys.sunset, currentWeather.timezone)}
                  </span>
                </div>
              </div>
            </div>
            
            {/* Enhanced Ad Placement */}
            <div className="weather-card p-6">
              <AdPlacement size="300x250" />
            </div>
          </div>
        </div>
        
        {/* Hourly Forecast */}
        {hourlyData.length > 0 && (
          <HourlyForecast 
            hourlyData={hourlyData} 
            temperatureUnit={temperatureUnit}
            timezone={currentWeather.timezone}
          />
        )}
        
        {/* Weekly Forecast */}
        {dailyData.length > 0 && (
          <WeeklyForecast 
            dailyData={dailyData} 
            temperatureUnit={temperatureUnit}
          />
        )}
        
        {/* Weather Map */}
        <WeatherMap 
          lat={currentWeather.coord.lat} 
          lon={currentWeather.coord.lon} 
        />
        
        {/* Ad Banner */}
        <AdPlacement size="728x90" />
        
      </main>
      
      <Footer />
    </div>
  );
}

function LoadingSkeleton() {
  return (
    <>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Skeleton className="h-48 w-full rounded-xl" />
        </div>
        <div className="space-y-4">
          <Skeleton className="h-32 w-full rounded-lg" />
          <Skeleton className="h-64 w-full rounded-lg" />
        </div>
      </div>
      <Skeleton className="h-32 w-full rounded-lg" />
      <Skeleton className="h-96 w-full rounded-lg" />
    </>
  );
}

function ErrorDisplay({ error, onLocationSelect }: { error: any, onLocationSelect: (city: string) => void }) {
  const errorMessage = error instanceof Error ? error.message : 'An unexpected error occurred';
  
  return (
    <div className="max-w-2xl mx-auto">
      <Alert className="border-red-200 bg-red-50">
        <AlertTriangle className="h-4 w-4 text-red-600" />
        <AlertDescription className="text-red-700">
          <div className="font-medium mb-2">Unable to load weather data</div>
          <div className="text-sm">{errorMessage}</div>
          <div className="text-sm mt-2">
            Try searching for a city above or check your internet connection.
          </div>
        </AlertDescription>
      </Alert>
    </div>
  );
}
