const mongoose = require('mongoose');

const turfSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Turf name is required'],
    trim: true,
  },
  location: {
    type: String,
    required: [true, 'Location is required'],
    trim: true,
  },
  sportType: {
    type: String,
    required: [true, 'Sport type is required'],
    enum: ['Cricket', 'Football', 'Badminton', 'Tennis', 'Basketball', 'Hockey', 'Multi-Sport'],
  },
  pricePerHour: {
    type: Number,
    required: [true, 'Price per hour is required'],
    min: 0,
  },
  image: {
    type: String,
    default: 'https://images.unsplash.com/photo-1529900748604-07564a03e7a6?w=800',
  },
  description: {
    type: String,
    default: '',
  },
  availableSlots: {
    type: [String],
    default: [
      '6:00 AM - 7:00 AM',
      '7:00 AM - 8:00 AM',
      '8:00 AM - 9:00 AM',
      '9:00 AM - 10:00 AM',
      '10:00 AM - 11:00 AM',
      '4:00 PM - 5:00 PM',
      '5:00 PM - 6:00 PM',
      '6:00 PM - 7:00 PM',
      '7:00 PM - 8:00 PM',
      '8:00 PM - 9:00 PM',
    ],
  },
  isActive: {
    type: Boolean,
    default: true,
  },
}, {
  timestamps: true,
});

module.exports = mongoose.model('Turf', turfSchema);
