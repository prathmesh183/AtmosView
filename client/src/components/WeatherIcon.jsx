export default function WeatherIcon({ condition, night }) {
  const wet = ['Rain', 'Drizzle', 'Thunderstorm'].includes(condition);
  const hazy = ['Mist', 'Fog', 'Haze', 'Smoke', 'Dust'].includes(condition);
  return (
    <svg viewBox="0 0 32 32" className="size-8 shrink-0" role="img" aria-label={condition}>
      {condition === 'Clear' && <circle cx="16" cy="16" r="9" fill={night ? '#8d9bc4' : '#f5b335'} />}
      {(condition === 'Clouds' || wet || condition === 'Snow') && (
        <path d="M8 22a6 6 0 0 1 1-12 8 8 0 0 1 15 2 5 5 0 0 1-1 10z" fill="#8ea1b5" />
      )}
      {wet && <path d="M11 25l-2 4M18 25l-2 4M25 25l-2 4" stroke="#3d86c6" strokeWidth="2" strokeLinecap="round" />}
      {condition === 'Snow' && <path d="M10 27h.1M17 29h.1M24 27h.1" stroke="#3d86c6" strokeWidth="3" strokeLinecap="round" />}
      {hazy && <path d="M5 10h22M8 16h20M4 22h20" stroke="#8ea1b5" strokeWidth="3" strokeLinecap="round" />}
    </svg>
  );
}
