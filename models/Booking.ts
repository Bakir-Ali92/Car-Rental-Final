import mongoose, { Schema, model, models } from 'mongoose';

const BookingSchema = new Schema({
  user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  car: { type: Schema.Types.ObjectId, ref: 'Car', required: true },
  startDate: { type: Date, required: true },
  endDate: { type: Date, required: true },
  totalPrice: { type: Number, required: true },
  status: { type: String, default: 'confirmed' } // 'confirmed', 'completed', 'cancelled'
}, { timestamps: true });

// ✅ CORRECT PATTERN: Check if model exists, if not, create it.
// Do not use 'delete models.Booking'
const Booking = models.Booking || model('Booking', BookingSchema);

export default Booking;