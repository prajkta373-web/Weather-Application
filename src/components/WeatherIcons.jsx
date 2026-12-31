import { useId } from 'react';

// Brand logo icon for WeatherNow
export function BrandLogoIcon({ size = 34 }) {
  const id = useId();
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-sun`} x1="12" y1="8" x2="34" y2="30" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FDE047" />
          <stop offset="1" stopColor="#F59E0B" />
        </linearGradient>
        <linearGradient id={`${id}-cloud`} x1="10" y1="22" x2="38" y2="40" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FFFFFF" />
          <stop offset="1" stopColor="#BAE6FD" />
        </linearGradient>
      </defs>
      <circle cx="29" cy="18" r="10" fill={`url(#${id}-sun)`} />
      <path
        d="M15 39H34.5C38.09 39 41 36.09 41 32.5C41 29.15 38.47 26.39 35.22 26.04C34.09 21.43 29.94 18 25 18C19.6 18 15.17 22.07 14.57 27.3C10.85 27.79 8 30.96 8 34.8C8 37.12 9.88 39 12.2 39H15Z"
        fill={`url(#${id}-cloud)`}
        stroke="#7DD3FC"
        strokeWidth="1.2"
      />
    </svg>
  );
}

// Reusable weather condition icon
export function WeatherConditionIcon({ type = 'partly-cloudy', size = 64 }) {
  const id = useId();

  if (type === 'sunny') {
    return (
      <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id={`${id}-sunny`} x1="18" y1="18" x2="46" y2="46" gradientUnits="userSpaceOnUse">
            <stop stopColor="#FEF08A" />
            <stop offset="0.55" stopColor="#FACC15" />
            <stop offset="1" stopColor="#F59E0B" />
          </linearGradient>
        </defs>
        <g stroke="#FBBF24" strokeWidth="3.5" strokeLinecap="round">
          <line x1="32" y1="6" x2="32" y2="12" />
          <line x1="32" y1="52" x2="32" y2="58" />
          <line x1="6" y1="32" x2="12" y2="32" />
          <line x1="52" y1="32" x2="58" y2="32" />
          <line x1="13.6" y1="13.6" x2="17.8" y2="17.8" />
          <line x1="46.2" y1="46.2" x2="50.4" y2="50.4" />
          <line x1="50.4" y1="13.6" x2="46.2" y2="17.8" />
          <line x1="17.8" y1="46.2" x2="13.6" y2="50.4" />
        </g>
        <circle cx="32" cy="32" r="14" fill={`url(#${id}-sunny)`} />
      </svg>
    );
  }

  if (type === 'cloudy') {
    return (
      <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id={`${id}-back`} x1="22" y1="14" x2="54" y2="38" gradientUnits="userSpaceOnUse">
            <stop stopColor="#E0F2FE" />
            <stop offset="1" stopColor="#93C5FD" />
          </linearGradient>
          <linearGradient id={`${id}-front`} x1="12" y1="24" x2="48" y2="50" gradientUnits="userSpaceOnUse">
            <stop stopColor="#FFFFFF" />
            <stop offset="1" stopColor="#BAE6FD" />
          </linearGradient>
        </defs>
        <path
          d="M27 38H49.5C53.64 38 57 34.64 57 30.5C57 26.64 54.09 23.46 50.34 23.04C49.06 18.41 44.82 15 39.8 15C33.78 15 28.9 19.88 28.9 25.9C28.9 26.15 28.91 26.4 28.93 26.65C25.55 27.27 23 30.22 23 33.8C23 36.12 24.79 38 27 38Z"
          fill={`url(#${id}-back)`}
        />
        <path
          d="M16 49H43C48.52 49 53 44.52 53 39C53 33.82 49.06 29.56 44.01 29.05C42.39 23.27 37.09 19 30.8 19C23.51 19 17.56 24.73 17.13 31.91C12.56 32.51 9 36.41 9 41.15C9 45.48 12.13 49 16 49Z"
          fill={`url(#${id}-front)`}
          stroke="#7DD3FC"
          strokeWidth="1.2"
        />
      </svg>
    );
  }

  if (type === 'rainy') {
    return (
      <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id={`${id}-rain-cloud`} x1="12" y1="12" x2="50" y2="40" gradientUnits="userSpaceOnUse">
            <stop stopColor="#FFFFFF" />
            <stop offset="1" stopColor="#93C5FD" />
          </linearGradient>
        </defs>
        <path
          d="M16 40H45C50.52 40 55 35.52 55 30C55 24.82 51.06 20.56 46.01 20.05C44.39 14.27 39.09 10 32.8 10C25.51 10 19.56 15.73 19.13 22.91C14.56 23.51 11 27.41 11 32.15C11 36.48 13.13 40 16 40Z"
          fill={`url(#${id}-rain-cloud)`}
          stroke="#60A5FA"
          strokeWidth="1.2"
        />
        <g stroke="#0EA5E9" strokeWidth="3" strokeLinecap="round">
          <line x1="22" y1="46" x2="19" y2="54" />
          <line x1="33" y1="46" x2="30" y2="56" />
          <line x1="44" y1="46" x2="41" y2="54" />
        </g>
      </svg>
    );
  }

  if (type === 'thunder') {
    return (
      <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id={`${id}-storm-cloud`} x1="12" y1="10" x2="50" y2="38" gradientUnits="userSpaceOnUse">
            <stop stopColor="#E2E8F0" />
            <stop offset="1" stopColor="#64748B" />
          </linearGradient>
        </defs>
        <path
          d="M16 38H45C50.52 38 55 33.52 55 28C55 22.82 51.06 18.56 46.01 18.05C44.39 12.27 39.09 8 32.8 8C25.51 8 19.56 13.73 19.13 20.91C14.56 21.51 11 25.41 11 30.15C11 34.48 13.13 38 16 38Z"
          fill={`url(#${id}-storm-cloud)`}
        />
        <path d="M34 36L24 49H32L29 58L41 44H33L34 36Z" fill="#FACC15" stroke="#F59E0B" strokeWidth="1" />
        <line x1="18" y1="44" x2="15" y2="52" stroke="#38BDF8" strokeWidth="2.8" strokeLinecap="round" />
        <line x1="47" y1="44" x2="44" y2="52" stroke="#38BDF8" strokeWidth="2.8" strokeLinecap="round" />
      </svg>
    );
  }

  // Default: partly-cloudy
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-pc-sun`} x1="28" y1="10" x2="52" y2="34" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FEF08A" />
          <stop offset="1" stopColor="#F59E0B" />
        </linearGradient>
        <linearGradient id={`${id}-pc-cloud`} x1="10" y1="26" x2="48" y2="52" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FFFFFF" />
          <stop offset="1" stopColor="#BAE6FD" />
        </linearGradient>
      </defs>
      <g stroke="#FBBF24" strokeWidth="3" strokeLinecap="round">
        <line x1="40" y1="6" x2="40" y2="10" />
        <line x1="58" y1="24" x2="54" y2="24" />
        <line x1="52.7" y1="11.3" x2="49.9" y2="14.1" />
        <line x1="27.3" y1="11.3" x2="30.1" y2="14.1" />
      </g>
      <circle cx="40" cy="24" r="11" fill={`url(#${id}-pc-sun)`} />
      <path
        d="M15 50H42C47.52 50 52 45.52 52 40C52 34.82 48.06 30.56 43.01 30.05C41.39 24.27 36.09 20 29.8 20C22.51 20 16.56 25.73 16.13 32.91C11.56 33.51 8 37.41 8 42.15C8 46.48 11.13 50 15 50Z"
        fill={`url(#${id}-pc-cloud)`}
        stroke="#7DD3FC"
        strokeWidth="1.2"
      />
    </svg>
  );
}

// Small UI icons
export function SearchIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="11" cy="11" r="7" />
      <line x1="20" y1="20" x2="16.2" y2="16.2" />
    </svg>
  );
}

export function LocationIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 21s-7-5.6-7-11a7 7 0 1 1 14 0c0 5.4-7 11-7 11z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  );
}

export function ThermometerIcon({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M14 14.76V3.5a2.5 2.5 0 0 0-5 0v11.26a4.5 4.5 0 1 0 5 0z" />
    </svg>
  );
}

export function HumidityIcon({ size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
    </svg>
  );
}

export function WindIcon({ size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M9.59 4.59A2 2 0 1 1 11 8H2" />
      <path d="M12.59 19.41A2 2 0 1 0 14 16H2" />
      <path d="M17.73 7.73A2.5 2.5 0 1 1 19.5 12H2" />
    </svg>
  );
}

export function UvIcon({ size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
    </svg>
  );
}

export function VisibilityIcon({ size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

export function SunriseIcon({ size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 2v6M4.93 10.93l1.41 1.41M20 18H4M19.07 10.93l-1.41 1.41M22 22H2M8 6l4-4 4 4M16 18a4 4 0 0 0-8 0" />
    </svg>
  );
}

export function SunsetIcon({ size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 10V2M4.93 10.93l1.41 1.41M20 18H4M19.07 10.93l-1.41 1.41M22 22H2M16 6l-4 4-4-4M16 18a4 4 0 0 0-8 0" />
    </svg>
  );
}

export function MenuIcon({ open = false, size = 24 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
      {open ? (
        <>
          <line x1="6" y1="6" x2="18" y2="18" />
          <line x1="18" y1="6" x2="6" y2="18" />
        </>
      ) : (
        <>
          <line x1="4" y1="7" x2="20" y2="7" />
          <line x1="4" y1="12" x2="20" y2="12" />
          <line x1="4" y1="17" x2="20" y2="17" />
        </>
      )}
    </svg>
  );
}
