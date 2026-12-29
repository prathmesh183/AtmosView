import { useEffect, useRef } from 'react';
import { localTime } from '../format.js';
import Sky from './Sky.jsx';
import Forecast from './Forecast.jsx';

function DayProgress({ sunrise, sunset, timezone }) {
  const progress = Math.max(0, Math.min((Date.now() / 1000 - sunrise) / (sunset - sunrise), 1));
  return (
    <svg viewBox="0 0 200 110" className="mx-auto mt-6 w-64" role="img" aria-label={`${Math.round(progress * 100)}% of daylight has passed`}>
      <path d="M20 90a80 80 0 0 1 160 0" fill="none" stroke="#e2e8f0" strokeWidth="8" strokeLinecap="round" />
      {progress > 0 && (
        <path className="draw" pathLength="1" d="M20 90a80 80 0 0 1 160 0" fill="none" stroke="#f5b335" strokeWidth="8"
          strokeLinecap="round" style={{ strokeDasharray: `${progress} 1` }} />
      )}
      <g textAnchor="middle" fontSize="11" fill="#64748b">
        <text x="20" y="106">{localTime(sunrise, timezone)}</text>
        <text x="180" y="106">{localTime(sunset, timezone)}</text>
        <text x="100" y="80" fontSize="20" fill="#15212f">{Math.round(progress * 100)}%</text>
        <text x="100" y="95">of daylight passed</text>
      </g>
    </svg>
  );
}

export default function CityDetails({ city, onClose }) {
  const dialog = useRef(null);
  const w = city.weather;

  useEffect(() => {
    dialog.current.showModal();
  }, []);

  const stats = [
    ['Humidity', `${w.humidity}%`],
    ['Wind speed', `${w.windSpeed} m/s`],
    ['Sunrise', localTime(w.sunrise, w.timezone)],
    ['Sunset', localTime(w.sunset, w.timezone)],
  ];

  return (
    <dialog ref={dialog} onClose={onClose} className="w-[min(94vw,44rem)] overflow-y-auto rounded-3xl bg-white">
      <Sky city={{ ...city, _id: `${city._id}-detail` }} />
      <div className="p-7">
        <h2 className="text-3xl font-semibold tracking-tight">{city.name}</h2>
        <p className="capitalize text-slate-500">{w.description}, {Math.round(w.temperature)}°C</p>
        <dl className="mt-6 grid grid-cols-2 gap-y-5 sm:grid-cols-4">
          {stats.map(([label, value]) => (
            <div key={label}>
              <dt className="text-sm text-slate-500">{label}</dt>
              <dd className="text-2xl">{value}</dd>
            </div>
          ))}
        </dl>
        <DayProgress sunrise={w.sunrise} sunset={w.sunset} timezone={w.timezone} />
        <Forecast cityId={city._id} timezone={w.timezone} />
        <button onClick={() => dialog.current.close()} className="mt-7 w-full rounded-full bg-[#15212f] py-3 text-white">Close</button>
      </div>
    </dialog>
  );
}
