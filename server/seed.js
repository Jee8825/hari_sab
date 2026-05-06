const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const dotenv = require('dotenv');

dotenv.config();

const User = require('./models/User');
const Turf = require('./models/Turf');
const Booking = require('./models/Booking');

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB Connected for seeding...');

    // Clear existing data
    await User.deleteMany({});
    await Turf.deleteMany({});
    await Booking.deleteMany({});
    console.log('Cleared existing data');

    // Create users
    const admin = await User.create({
      name: 'Admin User',
      email: 'admin@turfbook.com',
      password: 'admin123',
      phone: '9876543210',
      role: 'admin',
    });

    const user1 = await User.create({
      name: 'Rahul Sharma',
      email: 'rahul@example.com',
      password: 'user123',
      phone: '9876543211',
      role: 'user',
    });

    const user2 = await User.create({
      name: 'Priya Patel',
      email: 'priya@example.com',
      password: 'user123',
      phone: '9876543212',
      role: 'user',
    });

    console.log('Users created');

    // Create turfs
    const turfs = await Turf.create([
      {
        name: 'Green Arena Cricket Ground',
        location: 'Anna Nagar, Chennai',
        sportType: 'Cricket',
        pricePerHour: 1500,
        image: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=800&q=80',
        description: 'Premium cricket ground with floodlights and well-maintained pitch. Perfect for weekend matches and practice sessions.',
        availableSlots: ['6:00 AM - 7:00 AM', '7:00 AM - 8:00 AM', '8:00 AM - 9:00 AM', '4:00 PM - 5:00 PM', '5:00 PM - 6:00 PM', '6:00 PM - 7:00 PM', '7:00 PM - 8:00 PM', '8:00 PM - 9:00 PM'],
      },
      {
        name: 'Thunder Football Arena',
        location: 'T Nagar, Chennai',
        sportType: 'Football',
        pricePerHour: 2000,
        image: 'https://images.unsplash.com/photo-1556056504-5c7696c4c28d?w=800&q=80',
        description: 'FIFA-standard 5-a-side football turf with synthetic grass and professional-grade floodlights.',
        availableSlots: ['6:00 AM - 7:00 AM', '7:00 AM - 8:00 AM', '8:00 AM - 9:00 AM', '9:00 AM - 10:00 AM', '4:00 PM - 5:00 PM', '5:00 PM - 6:00 PM', '6:00 PM - 7:00 PM', '7:00 PM - 8:00 PM', '8:00 PM - 9:00 PM'],
      },
      {
        name: 'Smash Badminton Court',
        location: 'Velachery, Chennai',
        sportType: 'Badminton',
        pricePerHour: 800,
        image: 'https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?w=800&q=80',
        description: 'Indoor air-conditioned badminton court with wooden flooring and professional net setup.',
        availableSlots: ['6:00 AM - 7:00 AM', '7:00 AM - 8:00 AM', '8:00 AM - 9:00 AM', '9:00 AM - 10:00 AM', '10:00 AM - 11:00 AM', '4:00 PM - 5:00 PM', '5:00 PM - 6:00 PM', '6:00 PM - 7:00 PM', '7:00 PM - 8:00 PM', '8:00 PM - 9:00 PM'],
      },
      {
        name: 'Ace Tennis Academy',
        location: 'Adyar, Chennai',
        sportType: 'Tennis',
        pricePerHour: 1200,
        image: 'https://images.unsplash.com/photo-1554068865-24cecd4e34b8?w=800&q=80',
        description: 'Professional tennis court with clay surface, ball machine, and coaching facilities.',
        availableSlots: ['6:00 AM - 7:00 AM', '7:00 AM - 8:00 AM', '8:00 AM - 9:00 AM', '4:00 PM - 5:00 PM', '5:00 PM - 6:00 PM', '6:00 PM - 7:00 PM', '7:00 PM - 8:00 PM'],
      },
      {
        name: 'Dunk Zone Basketball Court',
        location: 'Guindy, Chennai',
        sportType: 'Basketball',
        pricePerHour: 1000,
        image: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?w=800&q=80',
        description: 'Full-size outdoor basketball court with premium flooring and NBA-standard hoops.',
        availableSlots: ['6:00 AM - 7:00 AM', '7:00 AM - 8:00 AM', '8:00 AM - 9:00 AM', '4:00 PM - 5:00 PM', '5:00 PM - 6:00 PM', '6:00 PM - 7:00 PM', '7:00 PM - 8:00 PM', '8:00 PM - 9:00 PM'],
      },
      {
        name: 'Elite Multi-Sport Complex',
        location: 'OMR, Chennai',
        sportType: 'Multi-Sport',
        pricePerHour: 2500,
        image: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=800&q=80',
        description: 'State-of-the-art multi-sport complex with facilities for cricket, football, and indoor sports. Includes locker rooms and cafeteria.',
        availableSlots: ['6:00 AM - 7:00 AM', '7:00 AM - 8:00 AM', '8:00 AM - 9:00 AM', '9:00 AM - 10:00 AM', '10:00 AM - 11:00 AM', '4:00 PM - 5:00 PM', '5:00 PM - 6:00 PM', '6:00 PM - 7:00 PM', '7:00 PM - 8:00 PM', '8:00 PM - 9:00 PM'],
      },
    ]);

    console.log('Turfs created');

    // Create sample bookings
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    await Booking.create([
      { user: user1._id, turf: turfs[0]._id, date: today, slot: '6:00 AM - 7:00 AM', status: 'confirmed', totalAmount: turfs[0].pricePerHour },
      { user: user1._id, turf: turfs[1]._id, date: tomorrow, slot: '5:00 PM - 6:00 PM', status: 'confirmed', totalAmount: turfs[1].pricePerHour },
      { user: user2._id, turf: turfs[2]._id, date: today, slot: '7:00 AM - 8:00 AM', status: 'confirmed', totalAmount: turfs[2].pricePerHour },
      { user: user2._id, turf: turfs[3]._id, date: tomorrow, slot: '6:00 PM - 7:00 PM', status: 'completed', totalAmount: turfs[3].pricePerHour },
    ]);

    console.log('Bookings created');
    console.log('\n--- Seed Complete ---');
    console.log('Admin: admin@turfbook.com / admin123');
    console.log('User1: rahul@example.com / user123');
    console.log('User2: priya@example.com / user123');

    process.exit(0);
  } catch (error) {
    console.error('Seed error:', error);
    process.exit(1);
  }
};

seedDB();
