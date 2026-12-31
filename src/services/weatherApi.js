// WeatherAPI.com integration service
const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;
const BASE_URL = 'https://api.weatherapi.com/v1';

function mapConditionIcon(text = '', code) {
  const lower = text.toLowerCase();

  // WeatherAPI condition codes for thunder
  if ([1087, 1273, 1276, 1279, 1282].includes(code) || lower.includes('thunder')) {
    return 'thunder';
  }

  // Rain, drizzle, sleet, snow, showers
  if (
    lower.includes('rain') ||
    lower.includes('drizzle') ||
    lower.includes('sleet') ||
    lower.includes('snow') ||
    lower.includes('shower')
  ) {
    return 'rainy';
  }

  if (code === 1003 || lower.includes('partly cloudy')) {
    return 'partly-cloudy';
  }

  if (code === 1000 || lower.includes('sunny') || lower.includes('clear')) {
    return 'sunny';
  }

  if (
    lower.includes('cloud') ||
    lower.includes('overcast') ||
    lower.includes('mist') ||
    lower.includes('fog') ||
    lower.includes('haze')
  ) {
    return 'cloudy';
  }

  return 'partly-cloudy';
}

function getWindStatus(kmh) {
  if (kmh < 5) return 'Calm';
  if (kmh < 12) return 'Light Breeze';
  if (kmh < 20) return 'Gentle Breeze';
  if (kmh < 30) return 'Moderate Breeze';
  return 'Strong Wind';
}

function getHumidityStatus(humidity) {
  if (humidity < 35) return 'Dry Air';
  if (humidity <= 65) return 'Moderate & Comfortable';
  if (humidity <= 80) return 'Humid';
  return 'High Humidity';
}

function getUvStatus(uv) {
  if (uv <= 2) return 'Low';
  if (uv <= 5) return 'Moderate';
  if (uv <= 7) return 'High';
  if (uv <= 10) return 'Very High';
  return 'Extreme';
}

function getVisibilityStatus(km) {
  if (km >= 10) return 'Clear Sky';
  if (km >= 7) return 'Good Visibility';
  if (km >= 4) return 'Light Haze';
  return 'Low Visibility';
}

function formatDateFromLocaltime(dateTimeString = '') {
  const datePart = dateTimeString.split(' ')[0];
  if (!datePart) return '';
  const [year, month, day] = datePart.split('-').map(Number);
  const d = new Date(Date.UTC(year, month - 1, day));
  const weekday = d.toLocaleDateString('en-US', { weekday: 'long', timeZone: 'UTC' });
  const monthName = d.toLocaleDateString('en-US', { month: 'long', timeZone: 'UTC' });
  return `${weekday}, ${day} ${monthName}`;
}

function formatForecastDay(dateString = '') {
  const [year, month, day] = dateString.split('-').map(Number);
  const d = new Date(Date.UTC(year, month - 1, day));
  const dayName = d.toLocaleDateString('en-US', { weekday: 'long', timeZone: 'UTC' });
  const shortMonth = d.toLocaleDateString('en-US', { month: 'short', timeZone: 'UTC' });
  return { dayName, shortDate: `${day} ${shortMonth}` };
}

function parse12HourToMinutes(timeStr = '') {
  const match = timeStr.trim().match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
  if (!match) return null;
  let hours = parseInt(match[1], 10);
  const minutes = parseInt(match[2], 10);
  const period = match[3].toUpperCase();
  if (period === 'PM' && hours !== 12) hours += 12;
  if (period === 'AM' && hours === 12) hours = 0;
  return hours * 60 + minutes;
}

function calculateSunProgress(localtime = '', sunrise = '', sunset = '') {
  const timePart = localtime.split(' ')[1];
  if (!timePart) return 0.5;

  const [curHour, curMin] = timePart.split(':').map(Number);
  const nowMinutes = curHour * 60 + curMin;
  const riseMinutes = parse12HourToMinutes(sunrise);
  const setMinutes = parse12HourToMinutes(sunset);

  if (riseMinutes === null || setMinutes === null || setMinutes <= riseMinutes) {
    return 0.5;
  }

  return Math.min(Math.max((nowMinutes - riseMinutes) / (setMinutes - riseMinutes), 0), 1);
}

async function parseApiError(response, cityName) {
  let apiMessage = '';
  let apiCode = null;
  try {
    const data = await response.json();
    apiMessage = data?.error?.message || '';
    apiCode = data?.error?.code || null;
  } catch {
    apiMessage = '';
  }

  if (apiCode === 1006) {
    return `City "${cityName}" was not found. Please check the spelling and try again.`;
  }
  if (apiCode === 2006 || apiCode === 2008) {
    return 'WeatherAPI key is invalid or disabled. Please check your .env file.';
  }
  if (apiCode === 2007) {
    return 'WeatherAPI monthly quota exceeded.';
  }
  return apiMessage ? `Weather API error: ${apiMessage}` : 'Unable to fetch weather data right now.';
}

export async function fetchWeatherByCity(cityName) {
  const cleanedCity = cityName.trim();
  if (!cleanedCity) {
    throw new Error('Please enter a city name.');
  }

  if (!API_KEY) {
    throw new Error('Missing VITE_WEATHER_API_KEY in .env file.');
  }

  const encodedCity = encodeURIComponent(cleanedCity);

  // Request forecast.json first (returns current + astro sunrise/sunset + daily forecast in one call)
  let response = await fetch(
    `${BASE_URL}/forecast.json?key=${API_KEY}&q=${encodedCity}&days=5&aqi=no&alerts=no`
  );

  // Fallback to current.json if forecast endpoint is unavailable on a key
  let isCurrentOnly = false;
  if (!response.ok && response.status !== 400 && response.status !== 401 && response.status !== 403) {
    const currentResponse = await fetch(`${BASE_URL}/current.json?key=${API_KEY}&q=${encodedCity}`);
    if (currentResponse.ok) {
      response = currentResponse;
      isCurrentOnly = true;
    }
  }

  if (!response.ok) {
    throw new Error(await parseApiError(response, cleanedCity));
  }

  const data = await response.json();
  const { location, current } = data;
  const forecastDays = isCurrentOnly ? [] : data.forecast?.forecastday || [];
  const todayForecast = forecastDays[0];

  const windSpeedKmh = Math.round(current.wind_kph || 0);
  const visibilityKm =
    typeof current.vis_km === 'number' ? Math.round(current.vis_km * 10) / 10 : null;
  const uvValue = typeof current.uv === 'number' ? Math.round(current.uv * 10) / 10 : null;

  const sunrise = todayForecast?.astro?.sunrise || 'N/A';
  const sunset = todayForecast?.astro?.sunset || 'N/A';
  const sunProgress =
    sunrise !== 'N/A' && sunset !== 'N/A'
      ? calculateSunProgress(location.localtime, sunrise, sunset)
      : 0.5;

  const forecast = forecastDays.map((item) => {
    const { dayName, shortDate } = formatForecastDay(item.date);
    const dayCondition = item.day?.condition || {};
    return {
      day: dayName,
      date: shortDate,
      condition: dayCondition.text || 'Clear',
      icon: mapConditionIcon(dayCondition.text, dayCondition.code),
      temp: Math.round(item.day.maxtemp_c),
      low: Math.round(item.day.mintemp_c),
    };
  });

  return {
    city: location.country ? `${location.name}, ${location.country}` : location.name,
    shortName: location.name,
    date: formatDateFromLocaltime(location.localtime),
    temperature: Math.round(current.temp_c),
    condition: current.condition?.text || 'Clear',
    icon: mapConditionIcon(current.condition?.text, current.condition?.code),
    feelsLike: Math.round(current.feelslike_c),
    high: Math.round(todayForecast?.day?.maxtemp_c ?? current.temp_c),
    low: Math.round(todayForecast?.day?.mintemp_c ?? current.temp_c),
    isLive: true,
    highlights: {
      humidity: current.humidity,
      humidityStatus: getHumidityStatus(current.humidity),
      windSpeed: windSpeedKmh,
      windDirection: current.wind_dir || 'N/A',
      windStatus: getWindStatus(windSpeedKmh),
      uvIndex: uvValue,
      uvStatus: uvValue !== null ? getUvStatus(uvValue) : 'Unavailable',
      visibility: visibilityKm ?? 'N/A',
      visibilityStatus: visibilityKm !== null ? getVisibilityStatus(visibilityKm) : 'Unavailable',
      sunrise,
      sunset,
      sunProgress,
    },
    forecast,
  };
}
