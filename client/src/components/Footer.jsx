export default function Footer() {
  return (
    <footer className="border-t border-slate-300/70 px-5 py-6 text-sm text-slate-500">
      <div className="mx-auto flex max-w-5xl flex-wrap justify-between gap-2">
        <p>Built by Prathmesh Sakore</p>
        <p>
          Weather data from{' '}
          <a href="https://openweathermap.org" target="_blank" rel="noreferrer" className="underline">
            OpenWeatherMap
          </a>
        </p>
      </div>
    </footer>
  );
}
