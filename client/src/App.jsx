import { useEffect, useState } from 'react';
import { request } from './api.js';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import CityCard from './components/CityCard.jsx';
import CityDetails from './components/CityDetails.jsx';
import EmptyState from './components/EmptyState.jsx';

function pageMood(city) {
  if (!city) return 'day';
  const hour = new Date(Date.now() + city.weather.timezone * 1000).getUTCHours();
  if (hour < 5 || hour >= 20) return 'night';
  return hour < 8 || hour >= 17 ? 'dusk' : 'day';
}

export default function App({ onLogout }) {
  const [cities, setCities] = useState([]);
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [loadError, setLoadError] = useState('');
  const [loading, setLoading] = useState(true);
  const [adding, setAdding] = useState(false);
  const [added, setAdded] = useState(false);
  const [removingId, setRemovingId] = useState(null);
  const [selectedId, setSelectedId] = useState(null);

  useEffect(() => {
    const load = () =>
      request('/cities')
        .then((data) => {
          setCities(data);
          setLoadError('');
        })
        .catch((err) => setLoadError(err.message))
        .finally(() => setLoading(false));
    load();
    const timer = setInterval(load, 5 * 60 * 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!added) return;
    const timer = setTimeout(() => setAdded(false), 1500);
    return () => clearTimeout(timer);
  }, [added]);

  async function addCity(event) {
    event.preventDefault();
    if (!name.trim()) return;
    setAdding(true);
    setError('');
    try {
      const city = await request('/cities', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name }),
      });
      setCities((current) => [...current, city]);
      setName('');
      setAdded(true);
    } catch (err) {
      setError(err.message);
    } finally {
      setAdding(false);
    }
  }

  async function removeCity(id) {
    setError('');
    setRemovingId(id);
    try {
      await request(`/cities/${id}`, { method: 'DELETE' });
      await new Promise((resolve) => setTimeout(resolve, 300)); // let the card fade out
      setCities((current) => current.filter((city) => city._id !== id));
    } catch (err) {
      setError(err.message);
    } finally {
      setRemovingId(null);
    }
  }

  const selected = cities.find((city) => city._id === selectedId);
  const stormy = cities.some((city) => city.weather.condition === 'Thunderstorm');

  return (
    <div className={`page ${pageMood(cities[0])} ${stormy ? 'stormy' : ''} flex min-h-screen flex-col`}>
      <Header onLogout={onLogout} />
      <main className="flex-1 px-5 py-12">
        <div className="mx-auto max-w-5xl">
          <h1 className="max-w-xl text-4xl font-bold tracking-tighter sm:text-5xl">Weather for the cities you follow.</h1>
          <form onSubmit={addCity} className="mt-8 flex max-w-md gap-2">
            <input value={name} onChange={(event) => setName(event.target.value)} placeholder="Search for a city" aria-label="City name"
              className="search min-w-0 flex-1 rounded-full bg-white px-5 py-3 outline-none" />
            <button disabled={adding || loading} className="rounded-full bg-[#15212f] px-6 font-medium text-white transition active:scale-95 disabled:opacity-50">
              {adding ? 'Adding...' : added ? '\u2713 Added' : 'Add city'}
            </button>
          </form>

          {(error || loadError) && <p role="alert" className="mt-3 text-red-700">{error || loadError}</p>}
          {loading && (
            <div aria-label="Loading cities" className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {[1, 2, 3].map((n) => <div key={n} className="shimmer h-96 rounded-3xl" />)}
            </div>
          )}
          {!loading && !loadError && cities.length === 0 && <EmptyState />}

          <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {cities.map((city) => (
              <CityCard key={city._id} city={city} leaving={removingId === city._id}
                onRemove={removeCity} onOpen={() => setSelectedId(city._id)} />
            ))}
          </ul>
          {selected && <CityDetails city={selected} onClose={() => setSelectedId(null)} />}
        </div>
      </main>
      <Footer />
    </div>
  );
}

