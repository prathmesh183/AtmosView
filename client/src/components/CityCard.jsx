import { localTime } from '../format.js';
import Sky from './Sky.jsx';

export default function CityCard({ city, onOpen, onRemove }) {
  const w = city.weather;

  return (
    <li className="overflow-hidden rounded-3xl bg-white">
      <button onClick={onOpen} aria-label={`Show details for ${city.name}`} className="block w-full cursor-pointer text-left">
        <Sky city={city} />
        <div className="flex items-end justify-between gap-4 px-6 pt-5">
          <div className="min-w-0">
            <h2 className="break-words text-2xl font-semibold tracking-tight">{city.name}</h2>
            <p className="capitalize text-slate-500">{w.description}</p>
          </div>
          <p className="text-6xl font-light tracking-tighter tabular-nums">{Math.round(w.temperature)}°</p>
        </div>
      </button>
      <div className="flex justify-between px-6 pt-4 pb-5 text-sm text-slate-500">
        <span>Local time {localTime(Date.now() / 1000, w.timezone)}</span>
        <button onClick={() => onRemove(city._id)} className="cursor-pointer hover:text-red-700">Remove</button>
      </div>
    </li>
  );
}
