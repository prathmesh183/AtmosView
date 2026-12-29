import { Router } from 'express';
import mongoose from 'mongoose';
import City from '../models/City.js';
import { fetchWeather } from '../services/weatherService.js';
import { HttpError } from '../utils/HttpError.js';

const router = Router();

function parseCityName(value) {
  const name = typeof value === 'string' ? value.trim() : '';
  if (!name || name.length > 100) throw new HttpError(400, 'Enter a valid city name');
  return name;
}

router.get('/weather/:city', async (req, res) => {
  const data = await fetchWeather(parseCityName(req.params.city));
  await City.updateOne({ openWeatherId: data.openWeatherId }, data);
  res.json(data);
});

router.get('/cities', async (req, res) => {
  res.json(await City.find().sort({ createdAt: 1 }));
});

router.post('/cities', async (req, res) => {
  const data = await fetchWeather(parseCityName(req.body?.name));
  try {
    res.status(201).json(await City.create(data));
  } catch (error) {
    if (error.code === 11000) throw new HttpError(409, 'City is already tracked');
    throw error;
  }
});

router.delete('/cities/:id', async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) throw new HttpError(400, 'Invalid city id');

  const city = await City.findByIdAndDelete(req.params.id);
  if (!city) throw new HttpError(404, 'City not found');

  res.status(204).end();
});

export default router;
