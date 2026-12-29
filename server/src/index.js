import express from 'express';
import { connectDatabase } from './config/db.js';
import apiRoutes from './routes/api.js';
import { startWeatherJob } from './jobs/refreshWeather.js';

const app = express();
const PORT = process.env.PORT || 4000;

app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.use('/api', apiRoutes);

// Must come after all routes
app.use((error, req, res, next) => {
  const status = error.status || 500;
  if (status === 500) console.error(error);
  res.status(status).json({ error: status === 500 ? 'Something went wrong' : error.message });
});

try {
  await connectDatabase(process.env.MONGODB_URI);
  startWeatherJob();
  app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
} catch (error) {
  console.error('Startup failed:', error.message);
  process.exit(1);
}

