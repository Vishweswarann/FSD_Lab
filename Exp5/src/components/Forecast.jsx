import { useWeather } from '../contexts/WeatherContext';

const weatherIcons = {
  Clear: '☀️',
  Clouds: '☁️',
  Rain: '🌧️',
  Snow: '❄️',
  Thunderstorm: '⛈️',
  Drizzle: '🌦️',
  Mist: '🌫️',
  Fog: '🌫️',
};

export default function Forecast() {
  const { weather, loading } = useWeather();

  if (loading || !weather) {
    return (
      <section className="forecast-section">
        <h2>5-Day Forecast</h2>
        <p>Loading...</p>
      </section>
    );
  }

  return (
    <section className="forecast-section">
      <h2>5-Day Forecast</h2>
      <div className="forecast-grid">
        {weather.forecast.map((day, index) => (
          <div key={index} className="forecast-card">
            <span className="day">{day.day}</span>
            <span className="icon">{weatherIcons[day.condition] || '🌡️'}</span>
            <div className="temps">
              <span className="high">{day.tempHigh}°</span>
              <span className="low">{day.tempLow}°</span>
            </div>
            <span className="condition">{day.condition}</span>
            <span className="humidity">💧 {day.humidity}%</span>
          </div>
        ))}
      </div>
    </section>
  );
}
