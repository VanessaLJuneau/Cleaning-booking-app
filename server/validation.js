// Validate a booking object
function validateBooking(booking) {
  const errors = [];

  if (!booking.name || booking.name.trim() === '') {
    errors.push('Name is required');
  }

  if (!booking.phone || booking.phone.trim() === '') {
    errors.push('Phone number is required');
  } else if (!/^\d{10,}/.test(booking.phone.replace(/\D/g, ''))) {
    errors.push('Phone number must be at least 10 digits');
  }

  if (!booking.address || booking.address.trim() === '') {
    errors.push('Address is required');
  }

  if (!booking.service || booking.service.trim() === '') {
    errors.push('Service selection is required');
  }

  if (!booking.date || booking.date.trim() === '') {
    errors.push('Date is required');
  } else {
    // Check if date is in the future
    const bookingDate = new Date(booking.date);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    if (bookingDate < today) {
      errors.push('Date must be in the future');
    }
  }

  if (!booking.time || booking.time.trim() === '') {
    errors.push('Time slot is required');
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
}

module.exports = {
  validateBooking,
};
