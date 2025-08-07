import { useQuery } from '@tanstack/react-query';
import { weatherApi } from '@/services/weatherApi';
import { CurrentWeather, ForecastResponse } from '@/types/weather';

export const useCurrentWeather = (lat?: number, lon?: number, city?: string) => {
  return useQuery<CurrentWeather>({
    queryKey: ['weather', 'current', lat, lon, city],
    queryFn: async () => {
      if (city) {
        return weatherApi.getCurrentWeatherByCity(city);
      }
      if (lat !== undefined && lon !== undefined) {
        return weatherApi.getCurrentWeather(lat, lon);
      }
      throw new Error('Either coordinates or city name is required');
    },
    enabled: Boolean(city || (lat !== undefined && lon !== undefined)),
    staleTime: 10 * 60 * 1000, // 10 minutes
    refetchInterval: 10 * 60 * 1000, // Refresh every 10 minutes
  });
};

export const useForecast = (lat?: number, lon?: number, city?: string) => {
  return useQuery<ForecastResponse>({
    queryKey: ['weather', 'forecast', lat, lon, city],
    queryFn: async () => {
      if (city) {
        return weatherApi.getForecastByCity(city);
      }
      if (lat !== undefined && lon !== undefined) {
        return weatherApi.getForecast(lat, lon);
      }
      throw new Error('Either coordinates or city name is required');
    },
    enabled: Boolean(city || (lat !== undefined && lon !== undefined)),
    staleTime: 30 * 60 * 1000, // 30 minutes
    refetchInterval: 30 * 60 * 1000, // Refresh every 30 minutes
  });
};

export const useWeatherAlerts = (lat?: number, lon?: number) => {
  return useQuery({
    queryKey: ['weather', 'alerts', lat, lon],
    queryFn: async () => {
      if (lat !== undefined && lon !== undefined) {
        return weatherApi.getWeatherAlerts(lat, lon);
      }
      return [];
    },
    enabled: Boolean(lat !== undefined && lon !== undefined),
    staleTime: 15 * 60 * 1000, // 15 minutes
    refetchInterval: 15 * 60 * 1000, // Refresh every 15 minutes
  });
};
