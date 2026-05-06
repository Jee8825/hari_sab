const Turf = require('../models/Turf');
const Booking = require('../models/Booking');

// @desc    Get all active turfs
// @route   GET /api/turfs
// @access  Public
const getTurfs = async (req, res) => {
  try {
    const { sportType, location, minPrice, maxPrice, search } = req.query;
    let query = { isActive: true };

    if (sportType) query.sportType = sportType;
    if (location) query.location = { $regex: location, $options: 'i' };
    if (minPrice || maxPrice) {
      query.pricePerHour = {};
      if (minPrice) query.pricePerHour.$gte = Number(minPrice);
      if (maxPrice) query.pricePerHour.$lte = Number(maxPrice);
    }
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { location: { $regex: search, $options: 'i' } },
        { sportType: { $regex: search, $options: 'i' } },
      ];
    }

    const turfs = await Turf.find(query).sort({ createdAt: -1 });
    res.json(turfs);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Get single turf
// @route   GET /api/turfs/:id
// @access  Public
const getTurf = async (req, res) => {
  try {
    const turf = await Turf.findById(req.params.id);
    if (!turf) {
      return res.status(404).json({ message: 'Turf not found' });
    }
    res.json(turf);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Create turf
// @route   POST /api/turfs
// @access  Admin
const createTurf = async (req, res) => {
  try {
    const { name, location, sportType, pricePerHour, image, description, availableSlots } = req.body;

    const turf = await Turf.create({
      name,
      location,
      sportType,
      pricePerHour,
      image,
      description,
      availableSlots,
    });

    res.status(201).json(turf);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Update turf
// @route   PUT /api/turfs/:id
// @access  Admin
const updateTurf = async (req, res) => {
  try {
    const turf = await Turf.findById(req.params.id);
    if (!turf) {
      return res.status(404).json({ message: 'Turf not found' });
    }

    const updatedTurf = await Turf.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    res.json(updatedTurf);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Delete turf
// @route   DELETE /api/turfs/:id
// @access  Admin
const deleteTurf = async (req, res) => {
  try {
    const turf = await Turf.findById(req.params.id);
    if (!turf) {
      return res.status(404).json({ message: 'Turf not found' });
    }

    await Turf.findByIdAndDelete(req.params.id);

    // Also cancel any active bookings for this turf
    await Booking.updateMany(
      { turf: req.params.id, status: 'confirmed' },
      { status: 'cancelled' }
    );

    res.json({ message: 'Turf deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Get booked slots for a turf on a specific date
// @route   GET /api/turfs/:id/booked-slots
// @access  Public
const getBookedSlots = async (req, res) => {
  try {
    const { date } = req.query;
    if (!date) {
      return res.status(400).json({ message: 'Date is required' });
    }

    const startOfDay = new Date(date);
    startOfDay.setHours(0, 0, 0, 0);
    const endOfDay = new Date(date);
    endOfDay.setHours(23, 59, 59, 999);

    const bookings = await Booking.find({
      turf: req.params.id,
      date: { $gte: startOfDay, $lte: endOfDay },
      status: 'confirmed',
    });

    const bookedSlots = bookings.map((b) => b.slot);
    res.json(bookedSlots);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports = { getTurfs, getTurf, createTurf, updateTurf, deleteTurf, getBookedSlots };
