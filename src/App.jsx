import { useCallback, useEffect, useState } from 'react';
import './App.css';
import Header from './components/Header';
import MainWeather from './components/MainWeather';
import Highlights from './components/Highlights';
import Forecast from './components/Forecast';
import AboutSection from './components/AboutSection';
import { cityList, defaultCity, weatherCities } from './data/weatherData';
import { fetchWeatherByCity } from './services/weatherApi';

export default function App() {
  const [selectedCity, setSelectedCity] = useState(defaultCity);
  const [currentWeather, setCurrentWeather] = useState({
    ...weatherCities[defaultCity],
    isLive: false,
  });
  const [activeNav, setActiveNav] = useState('home');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const loadWeather = useCallback(async (cityName) => {
    setIsLoading(true);
    setErrorMessage('');

    try {
      const liveData = await fetchWeatherByCity(cityName);
      setCurrentWeather(liveData);
      setSelectedCity(liveData.shortName || cityName);
    } catch (error) {
      setErrorMessage(error.message || 'Could not load live weather data.');
      // Fall back to local sample city data if available
      const matchedFallback = cityList.find(
        (city) => city.toLowerCase() === cityName.trim().toLowerCase()
      );
      if (matchedFallback) {
        setCurrentWeather({ ...weatherCities[matchedFallback], isLive: false });
        setSelectedCity(matchedFallback);
      }
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadWeather(defaultCity);
  }, [loadWeather]);

  const handleNavClick = (sectionId) => {
    setActiveNav(sectionId);
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="app-shell">
      <Header
        cityList={cityList}
        selectedCity={selectedCity}
        onSelectCity={loadWeather}
        activeNav={activeNav}
        onNavClick={handleNavClick}
        isLoading={isLoading}
      />

      <main className="main-container">
        {errorMessage && (
          <div className="status-banner" role="alert">
            <span>{errorMessage}</span>
            <button
              type="button"
              className="status-dismiss-btn"
              onClick={() => setErrorMessage('')}
              aria-label="Dismiss message"
            >
              Dismiss
            </button>
          </div>
        )}

        <MainWeather weather={currentWeather} isLoading={isLoading} />
        <Highlights highlights={currentWeather.highlights} />
        <Forecast forecast={currentWeather.forecast} isLive={currentWeather.isLive} />
        <AboutSection />
      </main>

      <footer className="site-footer">
        <p>
          <strong>WeatherNow</strong> &copy; 2026 &mdash; Powered by WeatherAPI.com.
        </p>
      </footer>
    </div>
  );
}
