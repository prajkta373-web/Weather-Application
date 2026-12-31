import {
  HumidityIcon,
  LocationIcon,
  ThermometerIcon,
  WeatherConditionIcon,
  WindIcon,
} from './WeatherIcons';

export default function MainWeather({ weather, isLoading }) {
  return (
    <section id="home" className={`main-weather-card ${isLoading ? 'is-loading' : ''}`}>
      <div className="main-weather-top">
        <div className="location-group">
          <div className="badge-row">
            <div className="location-badge">
              <LocationIcon size={16} />
              <span>Current Location</span>
            </div>
            <span className={`source-badge ${weather.isLive ? 'live' : 'demo'}`}>
              <span className="status-dot" aria-hidden="true" />
              {isLoading ? 'Updating...' : weather.isLive ? 'Live API' : 'Offline Fallback'}
            </span>
          </div>
          <h1 className="city-title">{weather.city}</h1>
          <p className="date-text">{weather.date}</p>
        </div>

        <span className="high-low-pill">
          H: {weather.high}°C &nbsp;•&nbsp; L: {weather.low}°C
        </span>
      </div>

      <div className="main-weather-center">
        <div className="temp-block">
          <div className="hero-icon-wrap">
            <WeatherConditionIcon type={weather.icon} size={112} />
          </div>
          <div>
            <div className="temperature-value">
              {weather.temperature}
              <span className="temperature-unit">°C</span>
            </div>
            <p className="condition-label">{weather.condition}</p>
          </div>
        </div>

        <div className="quick-stats">
          <div className="quick-stat-item">
            <span className="quick-stat-icon">
              <ThermometerIcon size={20} />
            </span>
            <div>
              <p className="quick-stat-label">Feels Like</p>
              <p className="quick-stat-value">{weather.feelsLike}°C</p>
            </div>
          </div>

          <div className="quick-stat-item">
            <span className="quick-stat-icon">
              <HumidityIcon size={20} />
            </span>
            <div>
              <p className="quick-stat-label">Humidity</p>
              <p className="quick-stat-value">{weather.highlights.humidity}%</p>
            </div>
          </div>

          <div className="quick-stat-item">
            <span className="quick-stat-icon">
              <WindIcon size={20} />
            </span>
            <div>
              <p className="quick-stat-label">Wind Speed</p>
              <p className="quick-stat-value">{weather.highlights.windSpeed} km/h</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
