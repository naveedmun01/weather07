import { CurrentWeather, ForecastResponse, GeocodingResult, WeatherAlert } from '@/types/weather';

const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY || 'f4a84dce793432f2df171ece248115d9';
const BASE_URL = 'https://api.openweathermap.org/data/2.5';
const GEO_URL = 'https://api.openweathermap.org/geo/1.0';

class WeatherApiService {
  private async fetchWithErrorHandling<T>(url: string): Promise<T> {
    try {
      const response = await fetch(url);
      
      if (!response.ok) {
        if (response.status === 401) {
          throw new Error('Invalid API key. Please check your OpenWeatherMap API key.');
        }
        if (response.status === 404) {
          throw new Error('Location not found. Please check the city name.');
        }
        if (response.status === 429) {
          throw new Error('API rate limit exceeded. Please try again later.');
        }
        throw new Error(`Weather API error: ${response.status} ${response.statusText}`);
      }
      
      const data = await response.json();
      return data;
    } catch (error) {
      if (error instanceof Error) {
        throw error;
      }
      throw new Error('Failed to fetch weather data. Please check your internet connection.');
    }
  }

  async getCurrentWeather(lat: number, lon: number): Promise<CurrentWeather> {
    const url = `${BASE_URL}/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`;
    return this.fetchWithErrorHandling<CurrentWeather>(url);
  }

  async getCurrentWeatherByCity(city: string): Promise<CurrentWeather> {
    const url = `${BASE_URL}/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`;
    return this.fetchWithErrorHandling<CurrentWeather>(url);
  }

  async getForecast(lat: number, lon: number): Promise<ForecastResponse> {
    const url = `${BASE_URL}/forecast?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`;
    return this.fetchWithErrorHandling<ForecastResponse>(url);
  }

  async getForecastByCity(city: string): Promise<ForecastResponse> {
    const url = `${BASE_URL}/forecast?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`;
    return this.fetchWithErrorHandling<ForecastResponse>(url);
  }

  async searchCities(query: string): Promise<GeocodingResult[]> {
    if (!query || query.length < 2) return [];
    
    const url = `${GEO_URL}/direct?q=${encodeURIComponent(query)}&limit=5&appid=${API_KEY}`;
    return this.fetchWithErrorHandling<GeocodingResult[]>(url);
  }

  async getWeatherAlerts(lat: number, lon: number): Promise<WeatherAlert[]> {
    try {
      const url = `https://api.openweathermap.org/data/3.0/onecall?lat=${lat}&lon=${lon}&appid=${API_KEY}&exclude=minutely,daily,hourly,current`;
      const data = await this.fetchWithErrorHandling<{ alerts?: WeatherAlert[] }>(url);
      return data.alerts || [];
    } catch (error) {
      // OneCall API might not be available on free plan, return empty array
      console.warn('Weather alerts not available:', error);
      return [];
    }
  }

  getWeatherIconUrl(iconCode: string, size: '2x' | '4x' = '2x'): string {
    return `https://openweathermap.org/img/wn/${iconCode}@${size}.png`;
  }
}

export const weatherApi = new WeatherApiService();
