import mongoose, { Schema, model, models } from 'mongoose';

// If model exists, delete it to prevent cache errors
if (models.Booking) {
  delete models.Booking
}

const BookingSchema = new Schema({
  user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  car: { type: Schema.Types.ObjectId, ref: 'Car', required: true },
  startDate: { type: Date, required: true },
  endDate: { type: Date, required: true },
  totalPrice: { type: Number, required: true },
  status: { type: String, default: 'confirmed' } // 'confirmed', 'completed', 'cancelled'
}, { timestamps: true });

const Booking = model('Booking', BookingSchema);
export default Booking;