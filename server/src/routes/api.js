import { Router } from 'express';
import mongoose from 'mongoose';
import City from '../models/City.js';
import { fetchForecast, fetchWeather } from '../services/weatherService.js';
import { requireAuth } from '../middleware/requireAuth.js';
import { HttpError } from '../utils/HttpError.js';
import { summarizeForecast } from '../utils/summarizeForecast.js';

const router = Router();
router.use(requireAuth);

function parseCityName(value) {
  const name = typeof value === 'string' ? value.trim() : '';
  if (!name || name.length > 100) throw new HttpError(400, 'Enter a valid city name');
  return name;
}

router.get('/weather/:city', async (req, res) => {
  const data = await fetchWeather(parseCityName(req.params.city));
  await City.updateMany({ openWeatherId: data.openWeatherId }, data);
  res.json(data);
});

router.get('/cities', async (req, res) => {
  res.json(await City.find({ owner: req.userId }).sort({ createdAt: 1 }));
});

router.post('/cities', async (req, res) => {
  const data = await fetchWeather(parseCityName(req.body?.name));
  try {
    res.status(201).json(await City.create({ ...data, owner: req.userId }));
  } catch (error) {
    if (error.code === 11000) throw new HttpError(409, 'City is already tracked');
    throw error;
  }
});

const forecastCache = new Map();

router.get('/cities/:id/forecast', async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) throw new HttpError(400, 'Invalid city id');
  const city = await City.findOne({ _id: req.params.id, owner: req.userId });
  if (!city) throw new HttpError(404, 'City not found');

  let cached = forecastCache.get(city.openWeatherId);
  if (!cached || Date.now() - cached.savedAt > 30 * 60 * 1000) {
    const data = summarizeForecast(await fetchForecast(city.openWeatherId));
    cached = { data, savedAt: Date.now() };
    forecastCache.set(city.openWeatherId, cached);
  }
  res.json(cached.data);
});

router.delete('/cities/:id', async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) throw new HttpError(400, 'Invalid city id');

  const city = await City.findOneAndDelete({ _id: req.params.id, owner: req.userId });
  if (!city) throw new HttpError(404, 'City not found');

  res.status(204).end();
});

export default router;


