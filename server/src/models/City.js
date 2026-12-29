import mongoose from 'mongoose';

const citySchema = new mongoose.Schema(
  {
    openWeatherId: { type: Number, required: true, unique: true },
    name: { type: String, required: true, trim: true },
    country: { type: String, required: true },
    weather: {
      temperature: Number,
      condition: String,
      description: String,
      icon: String,
      humidity: Number,
      windSpeed: Number,
      sunrise: Number,
      sunset: Number,
      timezone: Number,
      fetchedAt: Date,
    },
  },
  { timestamps: true },
);

export default mongoose.model('City', citySchema);
