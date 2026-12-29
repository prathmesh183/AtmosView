const DAY = 86400;

// Where the sun (or moon) is along its path right now, from 0 to 1.
function skyPosition({ sunrise, sunset }) {
  const since = (((Date.now() / 1000 - sunrise) % DAY) + DAY) % DAY;
  const length = sunset - sunrise;
  const isDay = since < length;
  const progress = isDay ? since / length : (since - length) / (DAY - length);
  return { isDay, progress };
}

function colours(condition, isDay, progress) {
  if (!isDay) return ['#0b1430', '#34477a'];
  if (['Rain', 'Drizzle', 'Thunderstorm'].includes(condition)) return ['#3f4f66', '#8ea1b5'];
  if (condition !== 'Clear') return ['#71859c', '#c9d3db'];
  if (progress < 0.1 || progress > 0.9) return ['#55598f', '#f4ad6a'];
  return ['#3d86c6', '#c3e3ee'];
}

export default function Sky({ city }) {
  const { condition, description } = city.weather;
  const { isDay, progress } = skyPosition(city.weather);
  const [top, bottom] = colours(condition, isDay, progress);
  const x = 30 + 240 * progress;
  const y = 145 - 105 * Math.sin(Math.PI * progress);
  const wet = ['Rain', 'Drizzle', 'Thunderstorm'].includes(condition);
  const snowy = condition === 'Snow';
  const id = `sky-${city._id}`;

  return (
    <svg preserveAspectRatio="xMidYMid slice" viewBox="0 0 300 180" className="block w-full" role="img" aria-label={`${description}, ${isDay ? 'daytime' : 'night'}`}>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={top} />
          <stop offset="1" stopColor={bottom} />
        </linearGradient>
      </defs>
      <rect width="300" height="180" fill={`url(#${id})`} />
      <path d="M30 145 C80 5 220 5 270 145" fill="none" stroke="white" strokeOpacity="0.35" strokeDasharray="2 6" />
      {!isDay && condition === 'Clear' && <line className="shoot" x1="40" y1="25" x2="62" y2="35" stroke="white" strokeWidth="1.5" />}
      {!isDay && [[40, 30], [90, 62], [150, 22], [215, 48], [262, 28], [122, 96]].map(([cx, cy], i) => (
        <circle key={cx} className="twinkle" style={{ animationDelay: `${i * 0.5}s` }} cx={cx} cy={cy} r="1.4" fill="white" />
      ))}
      <g transform={`translate(${x} ${y})`}>
        {isDay && condition === 'Clear' && (
          <g className="spin" stroke="#ffe3a1" strokeWidth="2" strokeLinecap="round" opacity="0.7">
            {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
              <line key={angle} y1="-22" y2="-32" transform={`rotate(${angle})`} />
            ))}
          </g>
        )}
        <circle r="28" fill={isDay ? '#ffe3a1' : '#dce6ff'} opacity="0.22" />
        <circle r="15" fill={isDay ? '#ffd36b' : '#eef2ff'} />
      </g>
      {['Clouds', 'Rain', 'Drizzle', 'Thunderstorm', 'Snow'].includes(condition) && (
        <g fill="white" opacity={isDay ? 0.85 : 0.3}>
          <path className="drift" d="M50 92a18 18 0 0 1 30-16 24 24 0 0 1 44 6 14 14 0 0 1 2 28H56a10 10 0 0 1-6-18z" />
          <path className="drift-slow" d="M172 70a14 14 0 0 1 24-12 19 19 0 0 1 35 5 11 11 0 0 1 1 22h-54a8 8 0 0 1-6-15z" />
        </g>
      )}
      {['Mist', 'Fog', 'Haze', 'Smoke', 'Dust'].includes(condition) && [70, 100, 130].map((fy, i) => (
        <rect key={fy} className={i % 2 ? 'drift' : 'drift-slow'} x="10" y={fy} width="280" height="12" rx="6" fill="white" opacity="0.3" />
      ))}
      {(wet || snowy) && [55, 72, 89, 106, 123, 180, 197, 214, 231].map((dx, i) => (
        <g key={dx} className={snowy ? 'snow' : 'rain'} style={{ animationDelay: `-${(i * 0.37) % 2}s` }}>
          {snowy
            ? <circle cx={dx} cy="112" r={i % 2 ? 2 : 3} fill="white" />
            : <line x1={dx} y1="112" x2={dx - 4} y2="126" stroke="white" strokeWidth="2" strokeLinecap="round" />}
        </g>
      ))}
      {condition === 'Thunderstorm' && <rect className="flash" width="300" height="180" fill="white" opacity="0" />}
      <path d="M0 158 C60 135 110 150 160 156 S250 138 300 150 V180 H0Z" fill="#15212f" opacity="0.35" />
      <path d="M0 170 C70 152 140 176 210 164 S280 162 300 168 V180 H0Z" fill="#15212f" opacity="0.6" />
      {isDay && condition === 'Clear' && [50, 95, 150, 205, 255].map((px, i) => (
        <circle key={px} className="float" style={{ animationDelay: `-${i}s` }} cx={px} cy={70 + (i % 3) * 25} r="1.5" fill="white" />
      ))}
      {wet && [60, 110, 190, 240].map((px, i) => (
        <ellipse key={px} className="splash" style={{ animationDelay: `-${i * 0.3}s` }} cx={px} cy="166" rx="6" ry="1.5" fill="none" stroke="white" />
      ))}
      {[34, 252, 266].map((tx) => (
        <g key={tx} transform={`translate(${tx} 166)`}>
          <path className="tree" d="M0-28L9-6H2V0H-2V-6H-9Z" fill="#15212f" />
        </g>
      ))}
    </svg>
  );
}


