import cron from 'node-cron';
import City from '../models/City.js';
import { fetchWeather } from '../services/weatherService.js';

export async function refreshAllCities() {
  const cities = await City.find();

  // One at a time to respect API limits; one failure must not stop the rest.
  for (const city of cities) {
    try {
      const { weather } = await fetchWeather(`${city.name},${city.country}`);
      await City.updateOne({ _id: city._id }, { weather });
    } catch (error) {
      console.error(`Could not refresh ${city.name}: ${error.message}`);
    }
  }
  console.log(`Weather refresh finished for ${cities.length} cities`);
}

export function startWeatherJob() {
  const run = () => refreshAllCities().catch((error) => console.error(error));
  cron.schedule('0 * * * *', run); // every hour
  run(); // also refresh on startup
}
