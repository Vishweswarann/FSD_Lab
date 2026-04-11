import { createContext, useState, useContext, useEffect } from 'react';

const WeatherContext = createContext();

const DEFAULT_CITIES = [
  { name: 'Current Location', lat: null, lon: null, fullName: 'Current Location' },
  { name: 'London', lat: 51.5074, lon: -0.1278, fullName: 'London, England, United Kingdom' },
  { name: 'New York', lat: 40.7128, lon: -74.006, fullName: 'New York, New York, United States' },
  { name: 'Tokyo', lat: 35.6762, lon: 139.6503, fullName: 'Tokyo, Japan' },
  { name: 'Sydney', lat: -33.8688, lon: 151.2093, fullName: 'Sydney, New South Wales, Australia' },
  { name: 'Paris', lat: 48.8566, lon: 2.3522, fullName: 'Paris, France' },
  { name: 'Mumbai', lat: 19.076, lon: 72.8777, fullName: 'Mumbai, Maharashtra, India' },
  { name: 'Dubai', lat: 25.2048, lon: 55.2708, fullName: 'Dubai, United Arab Emirates' },
  { name: 'Singapore', lat: 1.3521, lon: 103.8198, fullName: 'Singapore, Singapore' },
];

const WEATHER_IMAGES = {
  0: 'https://images.unsplash.com/photo-1601297183305-6df142704ea2?w=1200', // Clear sky
  1: 'https://images.unsplash.com/photo-1534088568595-a066f410bcda?w=1200', // Mainly clear
  2: 'https://images.unsplash.com/photo-1534088568595-a066f410bcda?w=1200', // Partly cloudy
  3: 'https://images.unsplash.com/photo-1534088568595-a066f410bcda?w=1200', // Overcast
  45: 'https://images.unsplash.com/photo-1487621167305-5d248087c724?w=1200', // Fog
  48: 'https://images.unsplash.com/photo-1487621167305-5d248087c724?w=1200', // Depositing rime fog
  51: 'https://images.unsplash.com/photo-1556485689-33e55f1f2e1e?w=1200', // Light drizzle
  53: 'https://images.unsplash.com/photo-1556485689-33e55f1f2e1e?w=1200', // Moderate drizzle
  55: 'https://images.unsplash.com/photo-1556485689-33e55f1f2e1e?w=1200', // Dense drizzle
  61: 'https://images.unsplash.com/photo-1519692933481-e162a57d6721?w=1200', // Slight rain
  63: 'https://images.unsplash.com/photo-1519692933481-e162a57d6721?w=1200', // Moderate rain
  65: 'https://images.unsplash.com/photo-1519692933481-e162a57d6721?w=1200', // Heavy rain
  71: 'https://images.unsplash.com/photo-1551582045-5cd3b97e94b5?w=1200', // Slight snow
  73: 'https://images.unsplash.com/photo-1551582045-5cd3b97e94b5?w=1200', // Moderate snow
  75: 'https://images.unsplash.com/photo-1551582045-5cd3b97e94b5?w=1200', // Heavy snow
  77: 'https://images.unsplash.com/photo-1551582045-5cd3b97e94b5?w=1200', // Snow grains
  80: 'https://images.unsplash.com/photo-1519692933481-e162a57d6721?w=1200', // Slight rain showers
  81: 'https://images.unsplash.com/photo-1519692933481-e162a57d6721?w=1200', // Moderate rain showers
  82: 'https://images.unsplash.com/photo-1519692933481-e162a57d6721?w=1200', // Violent rain showers
  85: 'https://images.unsplash.com/photo-1551582045-5cd3b97e94b5?w=1200', // Slight snow showers
  86: 'https://images.unsplash.com/photo-1551582045-5cd3b97e94b5?w=1200', // Heavy snow showers
  95: 'https://images.unsplash.com/photo-1605727216801-e27ce1d0cc28?w=1200', // Thunderstorm
  96: 'https://images.unsplash.com/photo-1605727216801-e27ce1d0cc28?w=1200', // Thunderstorm with slight hail
  99: 'https://images.unsplash.com/photo-1605727216801-e27ce1d0cc28?w=1200', // Thunderstorm with heavy hail
};

// WMO Weather interpretation codes (Open-Meteo uses these)
const WEATHER_CODES = {
  0: { condition: 'Clear', description: 'Clear sky' },
  1: { condition: 'Clear', description: 'Mainly clear' },
  2: { condition: 'Clouds', description: 'Partly cloudy' },
  3: { condition: 'Clouds', description: 'Overcast' },
  45: { condition: 'Fog', description: 'Fog' },
  48: { condition: 'Fog', description: 'Depositing rime fog' },
  51: { condition: 'Drizzle', description: 'Light drizzle' },
  53: { condition: 'Drizzle', description: 'Moderate drizzle' },
  55: { condition: 'Drizzle', description: 'Dense drizzle' },
  61: { condition: 'Rain', description: 'Slight rain' },
  63: { condition: 'Rain', description: 'Moderate rain' },
  65: { condition: 'Rain', description: 'Heavy rain' },
  71: { condition: 'Snow', description: 'Slight snow' },
  73: { condition: 'Snow', description: 'Moderate snow' },
  75: { condition: 'Snow', description: 'Heavy snow' },
  77: { condition: 'Snow', description: 'Snow grains' },
  80: { condition: 'Rain', description: 'Slight rain showers' },
  81: { condition: 'Rain', description: 'Moderate rain showers' },
  82: { condition: 'Rain', description: 'Violent rain showers' },
  85: { condition: 'Snow', description: 'Slight snow showers' },
  86: { condition: 'Snow', description: 'Heavy snow showers' },
  95: { condition: 'Thunderstorm', description: 'Thunderstorm' },
  96: { condition: 'Thunderstorm', description: 'Thunderstorm with slight hail' },
  99: { condition: 'Thunderstorm', description: 'Thunderstorm with heavy hail' },
};

// Get user's current location
function getCurrentLocation() {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error('Geolocation is not supported'));
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (position) => resolve({
        lat: position.coords.latitude,
        lon: position.coords.longitude
      }),
      (error) => reject(error)
    );
  });
}

// Fetch real weather data from Open-Meteo API
async function fetchWeatherData(lat, lon) {
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=auto`;

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error('Failed to fetch weather data');
  }
  return response.json();
}

// Transform API response to our app's format
function transformWeatherData(apiData, cityName, cityFullName) {
  const current = apiData.current;
  const daily = apiData.daily;
  const weatherCode = current.weather_code;
  const weatherInfo = WEATHER_CODES[weatherCode] || { condition: 'Clear', description: 'Clear sky' };

  // Generate forecast for next 5 days
  const forecast = daily.time.slice(1, 6).map((date, index) => {
    const dayCode = daily.weather_code[index + 1];
    const dayInfo = WEATHER_CODES[dayCode] || { condition: 'Clear', description: 'Clear sky' };

    return {
      day: new Date(date).toLocaleDateString('en-US', { weekday: 'short' }),
      tempHigh: Math.round(daily.temperature_2m_max[index + 1]),
      tempLow: Math.round(daily.temperature_2m_min[index + 1]),
      condition: dayInfo.condition,
      humidity: current.relative_humidity_2m, // Use current humidity as approx
    };
  });

  return {
    city: cityName === 'Current Location' ? 'Your Location' : (cityFullName || cityName),
    temp: Math.round(current.temperature_2m),
    condition: weatherInfo.condition,
    humidity: current.relative_humidity_2m,
    windSpeed: Math.round(current.wind_speed_10m),
    feelsLike: Math.round(current.apparent_temperature),
    description: weatherInfo.description,
    image: WEATHER_IMAGES[weatherCode] || WEATHER_IMAGES[0],
    forecast,
  };
}

export function WeatherProvider({ children }) {
  const [cities, setCities] = useState(() => {
    const saved = localStorage.getItem('weatherCities');
    return saved ? JSON.parse(saved) : DEFAULT_CITIES;
  });
  const [selectedCity, setSelectedCity] = useState(cities[0]);
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Persist cities to localStorage
  useEffect(() => {
    localStorage.setItem('weatherCities', JSON.stringify(cities));
  }, [cities]);

  // Fetch weather when city changes
  useEffect(() => {
    const fetchWeather = async () => {
      setLoading(true);
      setError(null);

      try {
        let lat, lon;

        if (selectedCity.name === 'Current Location') {
          // Get user's actual location
          const location = await getCurrentLocation();
          lat = location.lat;
          lon = location.lon;
        } else {
          lat = selectedCity.lat;
          lon = selectedCity.lon;
        }

        const apiData = await fetchWeatherData(lat, lon);
        const transformedData = transformWeatherData(
          apiData,
          selectedCity.name,
          selectedCity.fullName
        );
        setWeather(transformedData);
      } catch (err) {
        console.error('Weather fetch error:', err);
        setError(err.message || 'Failed to fetch weather data');
        // Fallback to mock data on error
        setWeather(generateMockWeather(selectedCity.name));
      } finally {
        setLoading(false);
      }
    };

    fetchWeather();
  }, [selectedCity]);

  const addCity = (cityData) => {
    setCities(prevCities => {
      const exists = prevCities.some(c =>
        c.name === cityData.name &&
        Math.abs(c.lat - cityData.lat) < 0.01 &&
        Math.abs(c.lon - cityData.lon) < 0.01
      );
      if (exists) return prevCities;
      return [...prevCities, cityData];
    });
  };

  const removeCity = (cityToRemove) => {
    setCities(prevCities =>
      prevCities.filter(c =>
        !(c.name === cityToRemove.name &&
          Math.abs(c.lat - cityToRemove.lat) < 0.01)
      )
    );
  };

  return (
    <WeatherContext.Provider value={{
      weather,
      loading,
      error,
      selectedCity,
      setSelectedCity,
      cities,
      addCity,
      removeCity
    }}>
      {children}
    </WeatherContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useWeather() {
  return useContext(WeatherContext);
}

// Keep mock generator as fallback
function generateMockWeather(cityName) {
  const conditions = ['Clear', 'Clouds', 'Rain', 'Snow', 'Thunderstorm', 'Drizzle', 'Mist'];
  const baseTemp = cityName === 'Current Location' ? 22 :
    cityName === 'Dubai' ? 35 :
    cityName === 'London' ? 15 :
    cityName === 'New York' ? 18 :
    cityName === 'Tokyo' ? 20 :
    cityName === 'Sydney' ? 25 :
    cityName === 'Paris' ? 17 :
    cityName === 'Mumbai' ? 30 :
    cityName === 'Singapore' ? 28 : 20;

  const condition = conditions[Math.floor(Math.random() * conditions.length)];
  const temp = baseTemp + Math.floor(Math.random() * 10) - 5;

  const forecast = Array.from({ length: 5 }, (_, i) => {
    const dayCondition = conditions[Math.floor(Math.random() * conditions.length)];
    return {
      day: new Date(Date.now() + (i + 1) * 24 * 60 * 60 * 1000).toLocaleDateString('en-US', { weekday: 'short' }),
      tempHigh: temp + Math.floor(Math.random() * 8) - 2,
      tempLow: temp - Math.floor(Math.random() * 8) - 2,
      condition: dayCondition,
      humidity: 40 + Math.floor(Math.random() * 40),
    };
  });

  return {
    city: cityName === 'Current Location' ? 'Your Location' : cityName,
    temp,
    condition,
    humidity: 40 + Math.floor(Math.random() * 40),
    windSpeed: 5 + Math.floor(Math.random() * 20),
    feelsLike: temp + Math.floor(Math.random() * 4) - 2,
    description: condition.toLowerCase(),
    image: WEATHER_IMAGES[0] || WEATHER_IMAGES.Clear,
    forecast,
  };
}
