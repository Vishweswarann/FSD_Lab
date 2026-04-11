import { useState, useEffect, useRef } from 'react';
import { useWeather } from '../contexts/WeatherContext';
import { useDebounce } from '../hooks/useDebounce';

export default function CitySelector() {
  const { selectedCity, setSelectedCity, cities, addCity } = useWeather();
  const [searchQuery, setSearchQuery] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const inputRef = useRef(null);
  const debouncedQuery = useDebounce(searchQuery, 400);

  useEffect(() => {
    if (!debouncedQuery || debouncedQuery.length < 2) {
      setSuggestions([]);
      return;
    }

    const fetchLocations = async () => {
      setIsLoading(true);
      try {
        // Using Open-Meteo Geocoding API (free, no key required)
        const response = await fetch(
          `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(debouncedQuery)}&count=5&language=en&format=json`
        );
        const data = await response.json();

        if (data.results) {
          setSuggestions(data.results.map(result => ({
            name: result.name,
            lat: result.latitude,
            lon: result.longitude,
            country: result.country,
            admin1: result.admin1,
            fullName: result.admin1
              ? `${result.name}, ${result.admin1}, ${result.country}`
              : `${result.name}, ${result.country}`
          })));
        } else {
          setSuggestions([]);
        }
      } catch (error) {
        console.error('Error fetching locations:', error);
        setSuggestions([]);
      } finally {
        setIsLoading(false);
      }
    };

    fetchLocations();
  }, [debouncedQuery]);

  const handleSelect = (location) => {
    const cityData = {
      name: location.name,
      lat: location.lat,
      lon: location.lon,
      fullName: location.fullName
    };

    // Add to available cities if not exists
    addCity(cityData);
    setSelectedCity(cityData);
    setSearchQuery('');
    setSuggestions([]);
    setShowSuggestions(false);
  };

  const handleFocus = () => {
    setShowSuggestions(true);
  };

  const handleBlur = () => {
    // Delay to allow click on suggestion
    setTimeout(() => setShowSuggestions(false), 200);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') {
      setShowSuggestions(false);
      inputRef.current?.blur();
    }
  };

  return (
    <div className="city-selector">
      <div className="city-selector-wrapper">
        <label htmlFor="city-search">Search Location:</label>
        <div className="search-input-wrapper">
          <input
            ref={inputRef}
            id="city-search"
            type="text"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setShowSuggestions(true);
            }}
            onFocus={handleFocus}
            onBlur={handleBlur}
            onKeyDown={handleKeyDown}
            placeholder="Search for a city..."
            className="city-search-input"
            autoComplete="off"
          />
          {isLoading && <span className="search-loading">Searching...</span>}
        </div>

        {showSuggestions && suggestions.length > 0 && (
          <ul className="suggestions-dropdown">
            {suggestions.map((location, index) => (
              <li
                key={`${location.name}-${location.lat}-${index}`}
                className="suggestion-item"
                onClick={() => handleSelect(location)}
              >
                <span className="suggestion-name">{location.name}</span>
                <span className="suggestion-details">{location.fullName}</span>
              </li>
            ))}
          </ul>
        )}

        {showSuggestions && debouncedQuery.length >= 2 && suggestions.length === 0 && !isLoading && (
          <div className="suggestions-dropdown no-results">
            No locations found
          </div>
        )}
      </div>

      {/* Quick select for saved cities */}
      <div className="saved-cities">
        <label htmlFor="saved-city-select">Saved Locations:</label>
        <select
          id="saved-city-select"
          value={selectedCity?.fullName || selectedCity?.name}
          onChange={(e) => {
            const city = cities.find(c =>
              (c.fullName || c.name) === e.target.value
            );
            if (city) setSelectedCity(city);
          }}
        >
          {cities.map(city => (
            <option key={city.fullName || city.name} value={city.fullName || city.name}>
              {city.fullName || city.name}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
