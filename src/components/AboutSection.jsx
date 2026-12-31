import { BrandLogoIcon } from './WeatherIcons';

export default function AboutSection() {
  return (
    <section id="about" className="about-section" aria-labelledby="about-heading">
      <div className="about-card">
        <div className="about-brand">
          <BrandLogoIcon size={44} />
          <div>
            <h2 id="about-heading" className="about-title">
              About WeatherNow
            </h2>
            <p className="about-subtitle">Live weather powered by WeatherAPI.com</p>
          </div>
        </div>

        <p className="about-description">
          WeatherNow is a responsive weather dashboard built with React JS, JSX, and CSS. It
          connects directly to WeatherAPI.com to display real-time current conditions, atmospheric
          highlights (including UV index, visibility, humidity, and wind), sunrise and sunset times,
          and daily forecasts for cities around the world. Use the search bar in the header to look
          up any city.
        </p>

        <div className="about-tags">
          <span className="about-tag">React JS</span>
          <span className="about-tag">JSX &amp; CSS</span>
          <span className="about-tag">WeatherAPI.com</span>
          <span className="about-tag">Responsive Layout</span>
        </div>
      </div>
    </section>
  );
}
