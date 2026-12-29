import express from 'express';

const app = express();
const PORT = process.env.PORT || 4000;

app.use(express.json()); // lets us read JSON request bodies

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));