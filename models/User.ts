import mongoose, { Schema, model, models } from 'mongoose';

if (models.User) {
  delete models.User
}

const UserSchema = new Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  phone: String,
  license: String,
  
  memberSince: { type: String, default: new Date().toISOString() },
  loyaltyTier: { type: String, default: "Bronze Member" },
  loyaltyPoints: { type: Number, default: 0 },
  
  // 👇 CHANGED: Reference 'Booking' instead of 'Car'
  upcomingBookings: [{ type: Schema.Types.ObjectId, ref: 'Booking' }],
  pastBookings: [{ type: Schema.Types.ObjectId, ref: 'Booking' }]
}, { 
  timestamps: true 
});

const User = model('User', UserSchema);
export default User;