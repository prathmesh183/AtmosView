import mongoose from 'mongoose';

const citySchema = new mongoose.Schema(
  {
    owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    openWeatherId: { type: Number, required: true },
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

// Each user can track a city once.
citySchema.index({ owner: 1, openWeatherId: 1 }, { unique: true });

export default mongoose.model('City', citySchema);

