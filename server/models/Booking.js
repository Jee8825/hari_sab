const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  turf: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Turf',
    required: true,
  },
  date: {
    type: Date,
    required: [true, 'Booking date is required'],
  },
  slot: {
    type: String,
    required: [true, 'Time slot is required'],
  },
  status: {
    type: String,
    enum: ['confirmed', 'cancelled', 'completed'],
    default: 'confirmed',
  },
  totalAmount: {
    type: Number,
    required: true,
  },
}, {
  timestamps: true,
});

// Compound index to prevent double booking
bookingSchema.index({ turf: 1, date: 1, slot: 1, status: 1 });

module.exports = mongoose.model('Booking', bookingSchema);
