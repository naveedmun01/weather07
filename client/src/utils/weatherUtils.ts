import { HourlyWeather, DailyForecast, TemperatureUnit } from '@/types/weather';

export const convertTemperature = (celsius: number, unit: TemperatureUnit): number => {
  if (unit === 'fahrenheit') {
    return (celsius * 9/5) + 32;
  }
  return celsius;
};

export const formatTemperature = (temp: number, unit: TemperatureUnit): string => {
  const converted = convertTemperature(temp, unit);
  const symbol = unit === 'celsius' ? '°C' : '°F';
  return `${Math.round(converted)}${symbol}`;
};

export const formatTime = (timestamp: number, timezone: number = 0): string => {
  const date = new Date((timestamp + timezone) * 1000);
  return date.toLocaleTimeString('en-US', { 
    hour: 'numeric', 
    minute: '2-digit',
    hour12: true 
  });
};

export const formatDate = (timestamp: number): string => {
  const date = new Date(timestamp * 1000);
  const today = new Date();
  const tomorrow = new Date();
  tomorrow.setDate(today.getDate() + 1);

  if (date.toDateString() === today.toDateString()) {
    return 'Today';
  }
  if (date.toDateString() === tomorrow.toDateString()) {
    return 'Tomorrow';
  }
  
  return date.toLocaleDateString('en-US', { weekday: 'short' });
};

export const getWeatherIcon = (iconCode: string): string => {
  // Map OpenWeatherMap icons to FontAwesome classes
  const iconMap: { [key: string]: string } = {
    '01d': 'fas fa-sun', // clear sky day
    '01n': 'fas fa-moon', // clear sky night
    '02d': 'fas fa-cloud-sun', // few clouds day
    '02n': 'fas fa-cloud-moon', // few clouds night
    '03d': 'fas fa-cloud', // scattered clouds
    '03n': 'fas fa-cloud',
    '04d': 'fas fa-cloud', // broken clouds
    '04n': 'fas fa-cloud',
    '09d': 'fas fa-cloud-rain', // shower rain
    '09n': 'fas fa-cloud-rain',
    '10d': 'fas fa-cloud-sun-rain', // rain day
    '10n': 'fas fa-cloud-rain', // rain night
    '11d': 'fas fa-bolt', // thunderstorm
    '11n': 'fas fa-bolt',
    '13d': 'fas fa-snowflake', // snow
    '13n': 'fas fa-snowflake',
    '50d': 'fas fa-smog', // mist
    '50n': 'fas fa-smog',
  };

  return iconMap[iconCode] || 'fas fa-cloud';
};

export const getWindDirection = (degrees: number): string => {
  const directions = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];
  const index = Math.round(degrees / 22.5) % 16;
  return directions[index];
};

export const getUVIndexLevel = (uvIndex: number): { level: string; color: string } => {
  if (uvIndex <= 2) return { level: 'Low', color: 'text-green-600' };
  if (uvIndex <= 5) return { level: 'Moderate', color: 'text-yellow-600' };
  if (uvIndex <= 7) return { level: 'High', color: 'text-orange-600' };
  if (uvIndex <= 10) return { level: 'Very High', color: 'text-red-600' };
  return { level: 'Extreme', color: 'text-purple-600' };
};

export const groupHourlyByDay = (hourlyData: HourlyWeather[]): DailyForecast[] => {
  const grouped = new Map<string, HourlyWeather[]>();
  
  hourlyData.forEach(hour => {
    const date = new Date(hour.dt * 1000).toDateString();
    if (!grouped.has(date)) {
      grouped.set(date, []);
    }
    grouped.get(date)!.push(hour);
  });

  const dailyForecasts: DailyForecast[] = [];
  
  grouped.forEach((hours, dateString) => {
    const temps = hours.map(h => h.main.temp);
    const temp_max = Math.max(...temps);
    const temp_min = Math.min(...temps);
    
    // Use the weather condition from the hour closest to midday
    const middayHour = hours.find(h => {
      const hour = new Date(h.dt * 1000).getHours();
      return hour >= 12 && hour <= 14;
    }) || hours[Math.floor(hours.length / 2)];
    
    const avgPop = hours.reduce((sum, h) => sum + h.pop, 0) / hours.length;
    const avgWind = hours.reduce((sum, h) => sum + h.wind.speed, 0) / hours.length;
    const avgHumidity = hours.reduce((sum, h) => sum + h.main.humidity, 0) / hours.length;

    dailyForecasts.push({
      date: dateString,
      day: formatDate(hours[0].dt),
      temp_max,
      temp_min,
      weather: middayHour.weather[0],
      humidity: avgHumidity,
      wind_speed: avgWind,
      pop: avgPop,
      description: middayHour.weather[0].description,
    });
  });

  return dailyForecasts.slice(0, 5); // Return only 5 days
};

export const getNext24Hours = (hourlyData: HourlyWeather[]): HourlyWeather[] => {
  const now = Date.now();
  const next24Hours = hourlyData.filter(hour => {
    const hourTime = hour.dt * 1000;
    return hourTime >= now && hourTime <= now + (24 * 60 * 60 * 1000);
  });
  
  return next24Hours.slice(0, 8); // Return 8 hours for display
};

export const getNatureBackground = (temperature: number, weatherCondition: string, unit: TemperatureUnit = 'celsius'): string => {
  // Convert temperature to celsius for consistent comparison
  const tempInCelsius = unit === 'fahrenheit' ? (temperature - 32) * 5/9 : temperature;
  
  // Check for specific weather conditions first
  const condition = weatherCondition.toLowerCase();
  
  if (condition.includes('rain') || condition.includes('drizzle') || condition.includes('shower')) {
    return 'nature-rainy';
  }
  
  if (condition.includes('storm') || condition.includes('thunder')) {
    return 'nature-stormy';
  }
  
  if (condition.includes('snow') || condition.includes('blizzard')) {
    return 'nature-snowy';
  }
  
  if (condition.includes('mist') || condition.includes('fog') || condition.includes('haze')) {
    return 'nature-misty';
  }
  
  // Temperature-based backgrounds for clear/cloudy weather
  if (tempInCelsius >= 30) {
    return 'nature-hot-summer';
  } else if (tempInCelsius >= 20) {
    return condition.includes('cloud') ? 'nature-warm-cloudy' : 'nature-warm-sunny';
  } else if (tempInCelsius >= 10) {
    return 'nature-mild-autumn';
  } else if (tempInCelsius >= 0) {
    return 'nature-cold-winter';
  } else {
    return 'nature-freezing';
  }
};
