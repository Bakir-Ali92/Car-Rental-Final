import mongoose, { Schema, model, models } from 'mongoose';

// 1. Sub-schema for Reviews
const ReviewSchema = new Schema({
  id: Number,
  author: String,
  rating: Number,
  date: String,
  comment: String
});

// 2. Main Car Schema
const CarSchema = new Schema({
  id: { type: Number, required: true, unique: true }, // Important for syncing with your static data
  name: { type: String, required: true },
  category: String,
  image: String,
  price: Number,
  rating: Number,
  reviews: Number,
  seats: Number,
  transmission: String,
  luggage: Number,
  features: [String],
  badge: String,
  description: String,
  fuelType: String,
  year: Number,
  mileage: String,
  isBooked: { type: Boolean, default: false },
  customerReviews: [ReviewSchema]
}, {
  timestamps: true // Adds createdAt and updatedAt automatically
});

// 3. Export logic that works with Next.js Hot Reload
export default models.Car || model('Car', CarSchema);