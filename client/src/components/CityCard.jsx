import { useEffect, useRef, useState } from 'react';
import { localTime } from '../format.js';
import Sky from './Sky.jsx';
import WeatherIcon from './WeatherIcon.jsx';

// Counts from the old value to the new one when the weather updates.
function useCounting(target) {
  const [value, setValue] = useState(target);
  const current = useRef(target);

  useEffect(() => {
    const from = current.current;
    if (from === target) return;
    let frame;
    const start = performance.now();
    const step = (now) => {
      const progress = Math.max(0, Math.min((now - start) / 700, 1));
      current.current = from + (target - from) * progress;
      setValue(current.current);
      if (progress < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [target]);

  return Math.round(value);
}

const setSpeed = (element, rate) =>
  element.getAnimations?.({ subtree: true }).forEach((animation) => { animation.playbackRate = rate; });

export default function CityCard({ city, leaving, onOpen, onRemove }) {
  const w = city.weather;
  const temperature = useCounting(w.temperature);

  return (
    <li
      className={`card overflow-hidden rounded-3xl bg-white ${w.windSpeed > 6 ? 'windy' : ''} ${leaving ? 'leaving' : ''}`}
      onMouseEnter={(event) => setSpeed(event.currentTarget, 1.7)}
      onMouseLeave={(event) => setSpeed(event.currentTarget, 1)}
    >
      <button onClick={onOpen} aria-label={`Show details for ${city.name}`} className="block w-full cursor-pointer text-left">
        <Sky city={city} />
        <div className="flex items-end justify-between gap-4 px-6 pt-5">
          <div className="min-w-0">
            <h2 className="break-words text-2xl font-semibold tracking-tight">{city.name}</h2>
            <div className="flex items-center gap-2">
              <WeatherIcon condition={w.condition} night={w.icon?.endsWith('n')} />
              <p key={w.description} className="sharpen capitalize text-slate-500">{w.description}</p>
            </div>
          </div>
          <p className="text-6xl font-light tracking-tighter tabular-nums">{temperature}°</p>
        </div>
      </button>
      <div className="flex justify-between px-6 pt-4 pb-5 text-sm text-slate-500">
        <span>Local time {localTime(Date.now() / 1000, w.timezone)}</span>
        <button onClick={() => onRemove(city._id)} className="cursor-pointer hover:text-red-700">Remove</button>
      </div>
    </li>
  );
}
