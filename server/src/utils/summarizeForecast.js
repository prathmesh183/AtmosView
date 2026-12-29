// Turns 3-hourly entries into the next 24 hours and 5 days in the city's local time.
export function summarizeForecast({ list, city }) {
  const entries = list.map((item) => ({
    time: item.dt,
    temperature: item.main.temp,
    icon: item.weather[0].icon,
    date: new Date((item.dt + city.timezone) * 1000).toISOString().slice(0, 10),
  }));

  const days = new Map();
  for (const entry of entries) {
    days.set(entry.date, [...(days.get(entry.date) ?? []), entry]);
  }

  const daily = [...days].slice(0, 5).map(([date, items]) => ({
    date,
    min: Math.min(...items.map((i) => i.temperature)),
    max: Math.max(...items.map((i) => i.temperature)),
    icon: items[Math.floor(items.length / 2)].icon.replace('n', 'd'),
  }));

  return { hourly: entries.slice(0, 8), daily };
}
