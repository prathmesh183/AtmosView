import { HttpError } from '../utils/HttpError.js';

const API_URL = 'https://api.openweathermap.org/data/2.5/weather';

export async function fetchWeather(city) {
  const params = new URLSearchParams({
    ...(typeof city === 'number' ? { id: city } : { q: city }),
    units: 'metric',
    appid: process.env.OPENWEATHER_API_KEY,
  });

  let response;
  try {
    response = await fetch(`${API_URL}?${params}`, { signal: AbortSignal.timeout(8000) });
  } catch {
    throw new HttpError(502, 'Weather service is unreachable');
  }

  if (response.status === 404) throw new HttpError(404, 'City not found');
  if (!response.ok) throw new HttpError(502, 'Weather service request failed');

  const data = await response.json();

  return {
    openWeatherId: data.id,
    name: data.name,
    country: data.sys.country,
    weather: {
      temperature: data.main.temp,
      condition: data.weather[0].main,
      description: data.weather[0].description,
      icon: data.weather[0].icon,
      humidity: data.main.humidity,
      windSpeed: data.wind.speed,
      sunrise: data.sys.sunrise,
      sunset: data.sys.sunset,
      timezone: data.timezone,
      fetchedAt: new Date(),
    },
  };
}

export async function fetchForecast(cityId) {
  const params = new URLSearchParams({ id: cityId, units: 'metric', appid: process.env.OPENWEATHER_API_KEY });
  const response = await fetch(`https://api.openweathermap.org/data/2.5/forecast?${params}`, {
    signal: AbortSignal.timeout(8000),
  }).catch(() => null);
  if (!response?.ok) throw new HttpError(502, 'Forecast is unavailable right now');
  return response.json();
}

