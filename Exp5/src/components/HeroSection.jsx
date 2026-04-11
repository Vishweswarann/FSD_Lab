import { useWeather } from '../contexts/WeatherContext';

export default function HeroSection() {
  const { weather, loading, error } = useWeather();

  if (loading) {
    return (
      <section className="hero-section loading">
        <div className="hero-content">
          <p>Loading weather data...</p>
        </div>
      </section>
    );
  }

  if (error && !weather) {
    return (
      <section className="hero-section loading">
        <div className="hero-content">
          <p>Error: {error}</p>
          <p style={{ fontSize: '0.9rem', opacity: 0.8 }}>Using fallback data</p>
        </div>
      </section>
    );
  }

  return (
    <section
      className="hero-section"
      style={{ backgroundImage: `url(${weather.image})` }}
    >
      <div className="hero-overlay" />
      <div className="hero-content">
        <h1 className="city-name">{weather.city}</h1>
        <div className="current-weather">
          <span className="temperature">{weather.temp}°</span>
          <div className="weather-info">
            <span className="condition">{weather.condition}</span>
            <span className="description">{weather.description}</span>
          </div>
        </div>
        <div className="weather-details">
          <div className="detail">
            <span className="label">Feels Like</span>
            <span className="value">{weather.feelsLike}°</span>
          </div>
          <div className="detail">
            <span className="label">Humidity</span>
            <span className="value">{weather.humidity}%</span>
          </div>
          <div className="detail">
            <span className="label">Wind</span>
            <span className="value">{weather.windSpeed} km/h</span>
          </div>
        </div>
      </div>
    </section>
  );
}
