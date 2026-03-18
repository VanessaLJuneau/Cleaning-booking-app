const express = require('express');
const router = express.Router();
const storage = require('../storage');
const { validateBooking } = require('../validation');

// Get all bookings (for admin)
router.get('/', (req, res) => {
  try {
    const bookings = storage.getAllBookings();
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch bookings' });
  }
});

// Create a new booking
router.post('/', (req, res) => {
  try {
    const { name, phone, address, service, date, time, businessId } = req.body;

    // Get business ID from env or request
    const bid = businessId || process.env.BUSINESS_ID || '1';

    // Validate booking data
    const validation = validateBooking({ name, phone, address, service, date, time });
    if (!validation.isValid) {
      return res.status(400).json({ 
        success: false, 
        errors: validation.errors 
      });
    }

    // Check for double booking
    if (storage.isDoubleBooked(bid, date, time)) {
      return res.status(409).json({ 
        success: false, 
        error: 'This date and time slot are already booked. Please select a different time.' 
      });
    }

    // Create booking
    const booking = storage.addBooking({
      businessId: bid,
      name: name.trim(),
      phone: phone.trim(),
      address: address.trim(),
      service: service.trim(),
      date,
      time,
    });

    res.status(201).json({ 
      success: true, 
      booking,
      message: 'Booking confirmed! We will contact you soon.' 
    });
  } catch (error) {
    console.error('Error creating booking:', error);
    res.status(500).json({ 
      success: false, 
      error: 'Failed to create booking' 
    });
  }
});

module.exports = router;
