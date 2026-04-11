import { ThemeProvider } from './contexts/ThemeContext';
import { WeatherProvider } from './contexts/WeatherContext';
import ThemeToggle from './components/ThemeToggle';
import CitySelector from './components/CitySelector';
import HeroSection from './components/HeroSection';
import Forecast from './components/Forecast';
import './App.css';

function App() {
  return (
    <ThemeProvider>
      <WeatherProvider>
        <div className="app">
          <header className="header">
            <h1>Weather Dashboard</h1>
            <div className="header-controls">
              <CitySelector />
              <ThemeToggle />
            </div>
          </header>
          <main>
            <HeroSection />
            <Forecast />
          </main>
        </div>
      </WeatherProvider>
    </ThemeProvider>
  );
}

export default App;
