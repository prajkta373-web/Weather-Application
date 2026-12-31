import { WeatherConditionIcon } from './WeatherIcons';

export default function Forecast({ forecast, isLive }) {
  const daysCount = forecast.length;
  const headingText = daysCount > 0 ? `${daysCount}-Day Forecast` : 'Weather Forecast';

  return (
    <section id="forecast" className="forecast-section" aria-labelledby="forecast-heading">
      <div className="section-header">
        <h2 id="forecast-heading" className="section-title">
          {headingText}
        </h2>
        <p className="section-subtitle">
          {isLive
            ? 'Live upcoming daily outlook from WeatherAPI.com'
            : 'Upcoming daily weather outlook (fallback demo data)'}
        </p>
      </div>

      {daysCount > 0 ? (
        <div className={`forecast-grid ${daysCount <= 3 ? 'forecast-grid-compact' : ''}`}>
          {forecast.map((item) => (
            <article key={`${item.day}-${item.date}`} className="forecast-card">
              <div className="forecast-day-group">
                <h3 className="forecast-day">{item.day}</h3>
                <p className="forecast-date">{item.date}</p>
              </div>

              <div className="forecast-icon-wrap">
                <WeatherConditionIcon type={item.icon} size={58} />
              </div>

              <p className="forecast-condition">{item.condition}</p>

              <div className="forecast-temps">
                <span className="forecast-high">{item.temp}°C</span>
                <span className="forecast-low">{item.low}°C</span>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="about-card">
          <p className="about-description">
            Daily forecast data is unavailable for this response. Current weather conditions are
            shown above.
          </p>
        </div>
      )}
    </section>
  );
}
