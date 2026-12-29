import express from 'express';
import { connectDatabase } from './config/db.js';
import { errorHandler } from './middleware/errorHandler.js';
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
app.use(errorHandler);

try {
  await connectDatabase(process.env.MONGODB_URI);
  startWeatherJob();
  app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
} catch (error) {
  console.error('Startup failed:', error.message);
  process.exit(1);
}


