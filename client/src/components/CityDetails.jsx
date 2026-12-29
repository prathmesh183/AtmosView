import { useEffect, useRef } from 'react';
import { localTime } from '../format.js';
import Sky from './Sky.jsx';
import Forecast from './Forecast.jsx';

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
    <dialog ref={dialog} onClose={onClose} className="w-[min(92vw,30rem)] overflow-y-auto rounded-3xl bg-white">
      <Sky city={{ ...city, _id: `${city._id}-detail` }} />
      <div className="p-7">
        <h2 className="text-3xl font-semibold tracking-tight">{city.name}</h2>
        <p className="capitalize text-slate-500">{w.description}, {Math.round(w.temperature)}°C</p>
        <dl className="mt-6 grid grid-cols-2 gap-y-5">
          {stats.map(([label, value]) => (
            <div key={label}>
              <dt className="text-sm text-slate-500">{label}</dt>
              <dd className="text-2xl">{value}</dd>
            </div>
          ))}
        </dl>
        <Forecast cityId={city._id} timezone={w.timezone} />
        <button onClick={() => dialog.current.close()} className="mt-7 w-full rounded-full bg-[#15212f] py-3 text-white">Close</button>
      </div>
    </dialog>
  );
}

