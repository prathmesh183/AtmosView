import { useEffect, useState } from 'react';
import { request } from './api.js';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import CityCard from './components/CityCard.jsx';
import CityDetails from './components/CityDetails.jsx';

export default function App() {
  const [cities, setCities] = useState([]);
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const [adding, setAdding] = useState(false);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    request('/cities')
      .then(setCities)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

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
    } catch (err) {
      setError(err.message);
    } finally {
      setAdding(false);
    }
  }

  async function removeCity(id) {
    setError('');
    try {
      await request(`/cities/${id}`, { method: 'DELETE' });
      setCities((current) => current.filter((city) => city._id !== id));
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="flex min-h-screen flex-col">
    <Header />
    <main className="flex-1 px-5 py-12">
      <div className="mx-auto max-w-5xl">
        
        <h1 className="max-w-xl text-4xl font-bold tracking-tighter sm:text-5xl">Weather for the cities you follow.</h1>

        <form onSubmit={addCity} className="mt-8 flex max-w-md gap-2">
          <input
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Search for a city"
            aria-label="City name"
            className="min-w-0 flex-1 rounded-full bg-white px-5 py-3 focus:outline-2 focus:outline-[#15212f]"
          />
          <button disabled={adding || loading} className="rounded-full bg-[#15212f] px-6 font-medium text-white disabled:opacity-50">
            {adding ? 'Adding...' : 'Add city'}
          </button>
        </form>

        {error && <p role="alert" className="mt-3 text-red-700">{error}</p>}
        {loading && <p className="mt-10 text-slate-500">Loading cities...</p>}
        {!loading && !error && cities.length === 0 && (
          <p className="mt-10 text-slate-500">Add your first city to get started.</p>
        )}

        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {cities.map((city) => (
            <CityCard key={city._id} city={city} onRemove={removeCity} onOpen={() => setSelected(city)} />
          ))}
        </ul>
        {selected && <CityDetails city={selected} onClose={() => setSelected(null)} />}
      </div>
    </main>
    <Footer />
    </div>
  );
}


