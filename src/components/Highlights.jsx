import {
  HumidityIcon,
  SunriseIcon,
  SunsetIcon,
  UvIcon,
  VisibilityIcon,
  WindIcon,
} from './WeatherIcons';

function getSunArcPoints(progress = 0.65) {
  const t = Math.min(Math.max(progress, 0), 1);
  const inv = 1 - t;
  // Quadratic Bezier curve: M 20 68 Q 130 -12 240 68
  const x = inv * inv * 20 + 2 * inv * t * 130 + t * t * 240;
  const y = inv * inv * 68 + 2 * inv * t * -12 + t * t * 68;
  // De Casteljau control point for elapsed portion [0..t]
  const cx = 20 + 110 * t;
  const cy = 68 - 80 * t;
  return { x, y, cx, cy };
}

export default function Highlights({ highlights }) {
  const hasUv = typeof highlights.uvIndex === 'number';
  const uvPercentage = hasUv ? Math.min((highlights.uvIndex / 11) * 100, 100) : 0;
  const hasVisibility = typeof highlights.visibility === 'number';
  const sun = getSunArcPoints(highlights.sunProgress ?? 0.65);

  return (
    <section className="highlights-section" aria-labelledby="highlights-heading">
      <div className="section-header">
        <h2 id="highlights-heading" className="section-title">
          Today&apos;s Highlights
        </h2>
        <p className="section-subtitle">Key atmospheric details at a glance</p>
      </div>

      <div className="highlights-grid">
        {/* Humidity */}
        <article className="highlight-card">
          <div className="highlight-card-head">
            <span className="highlight-label">Humidity</span>
            <span className="highlight-icon-badge blue">
              <HumidityIcon size={20} />
            </span>
          </div>
          <p className="highlight-value">
            {highlights.humidity}
            <span className="highlight-unit">%</span>
          </p>
          <div className="progress-track" aria-hidden="true">
            <div className="progress-fill" style={{ width: `${highlights.humidity}%` }} />
          </div>
          <p className="highlight-note">{highlights.humidityStatus}</p>
        </article>

        {/* Wind Speed */}
        <article className="highlight-card">
          <div className="highlight-card-head">
            <span className="highlight-label">Wind Speed</span>
            <span className="highlight-icon-badge sky">
              <WindIcon size={20} />
            </span>
          </div>
          <p className="highlight-value">
            {highlights.windSpeed}
            <span className="highlight-unit"> km/h</span>
          </p>
          <div className="wind-meta">
            <span className="meta-chip">{highlights.windDirection}</span>
            <p className="highlight-note">{highlights.windStatus}</p>
          </div>
        </article>

        {/* UV Index */}
        <article className="highlight-card">
          <div className="highlight-card-head">
            <span className="highlight-label">UV Index</span>
            <span className="highlight-icon-badge amber">
              <UvIcon size={20} />
            </span>
          </div>
          <p className="highlight-value">
            {hasUv ? (
              <>
                {highlights.uvIndex}
                <span className="highlight-unit"> / 11</span>
              </>
            ) : (
              'N/A'
            )}
          </p>
          <div className="progress-track" aria-hidden="true">
            <div className="progress-fill uv-fill" style={{ width: `${uvPercentage}%` }} />
          </div>
          <p className="highlight-note">
            {hasUv ? `${highlights.uvStatus} exposure` : highlights.uvStatus}
          </p>
        </article>

        {/* Visibility */}
        <article className="highlight-card">
          <div className="highlight-card-head">
            <span className="highlight-label">Visibility</span>
            <span className="highlight-icon-badge teal">
              <VisibilityIcon size={20} />
            </span>
          </div>
          <p className="highlight-value">
            {highlights.visibility}
            {hasVisibility && <span className="highlight-unit"> km</span>}
          </p>
          <p className="highlight-note highlight-note-spaced">{highlights.visibilityStatus}</p>
        </article>

        {/* Sunrise & Sunset */}
        <article className="highlight-card sun-card">
          <div className="highlight-card-head">
            <span className="highlight-label">Sunrise &amp; Sunset</span>
            <span className="highlight-note-badge">Daylight Arc</span>
          </div>

          <div className="sun-arc-wrap" aria-hidden="true">
            <svg viewBox="0 0 260 80" className="sun-arc-svg">
              <path
                d="M 20 68 Q 130 -12 240 68"
                fill="none"
                stroke="#BAE6FD"
                strokeWidth="3"
                strokeDasharray="6 6"
              />
              <path
                d={`M 20 68 Q ${sun.cx.toFixed(1)} ${sun.cy.toFixed(1)} ${sun.x.toFixed(1)} ${sun.y.toFixed(1)}`}
                fill="none"
                stroke="#F59E0B"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
              <circle
                cx={sun.x}
                cy={sun.y}
                r="8"
                fill="#FACC15"
                stroke="#FEF3C7"
                strokeWidth="4"
              />
              <line x1="12" y1="68" x2="248" y2="68" stroke="#E0F2FE" strokeWidth="2" />
            </svg>
          </div>

          <div className="sun-times-row">
            <div className="sun-time-item">
              <span className="sun-icon rise">
                <SunriseIcon size={20} />
              </span>
              <div>
                <p className="sun-label">Sunrise</p>
                <p className="sun-value">{highlights.sunrise}</p>
              </div>
            </div>

            <div className="sun-time-item right">
              <span className="sun-icon set">
                <SunsetIcon size={20} />
              </span>
              <div>
                <p className="sun-label">Sunset</p>
                <p className="sun-value">{highlights.sunset}</p>
              </div>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
