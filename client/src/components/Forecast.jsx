import { useEffect, useState } from 'react';
import { request } from '../api.js';
import { localTime } from '../format.js';

export default function Forecast({ cityId, timezone }) {
  const [forecast, setForecast] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    request(`/cities/${cityId}/forecast`)
      .then(setForecast)
      .catch((err) => setError(err.message));
  }, [cityId]);

  if (error) return <p role="alert" className="mt-6 text-red-700">{error}</p>;
  if (!forecast) return <div aria-label="Loading forecast" className="mt-6 h-48 animate-pulse rounded-2xl bg-slate-100" />;

  const temps = forecast.hourly.map((h) => h.temperature);
  const min = Math.min(...temps);
  const range = Math.max(...temps) - min || 1;
  const points = temps.map((t, i) => ({ x: 25 + i * 50, y: 80 - ((t - min) / range) * 50 }));

  return (
    <section className="mt-7">
      <h3 className="font-semibold">Next 24 hours</h3>
      <svg viewBox="0 0 400 110" className="mt-2 w-full" role="img" aria-label="Temperature trend">
        <polyline className="draw" pathLength="1" points={points.map((p) => `${p.x},${p.y}`).join(' ')}
          fill="none" stroke="#e8873a" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        {points.map((p, i) => (
          <g key={forecast.hourly[i].time} textAnchor="middle" fontSize="11">
            <circle cx={p.x} cy={p.y} r="3.5" fill="#15212f" />
            <text x={p.x} y={p.y - 10} fill="#15212f">{Math.round(temps[i])}°</text>
            <text x={p.x} y="103" fill="#64748b">{localTime(forecast.hourly[i].time, timezone).slice(0, 2)}h</text>
          </g>
        ))}
      </svg>

      <h3 className="mt-5 font-semibold">5-day forecast</h3>
      <ul className="mt-2 grid grid-cols-5 gap-1 text-center text-sm">
        {forecast.daily.map((day) => (
          <li key={day.date} className="rounded-2xl bg-slate-100 py-2">
            {new Date(day.date).toLocaleDateString([], { weekday: 'short', timeZone: 'UTC' })}
            <img src={`https://openweathermap.org/img/wn/${day.icon}.png`} alt="" className="mx-auto" />
            <p>{Math.round(day.max)}°</p>
            <p className="text-slate-500">{Math.round(day.min)}°</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
