const fs = require('fs');
const path = require('path');

const DATA_FILE = path.join(__dirname, '../data/bookings.json');

// Ensure data directory and file exist
function initializeDataFile() {
  const dataDir = path.dirname(DATA_FILE);
  
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }
  
  if (!fs.existsSync(DATA_FILE)) {
    fs.writeFileSync(DATA_FILE, JSON.stringify([], null, 2));
  }
}

// Read all bookings
function readBookings() {
  try {
    initializeDataFile();
    const data = fs.readFileSync(DATA_FILE, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    console.error('Error reading bookings:', error);
    return [];
  }
}

// Write bookings
function writeBookings(bookings) {
  try {
    initializeDataFile();
    fs.writeFileSync(DATA_FILE, JSON.stringify(bookings, null, 2));
    return true;
  } catch (error) {
    console.error('Error writing bookings:', error);
    return false;
  }
}

// Add a new booking
function addBooking(booking) {
  const bookings = readBookings();
  const newBooking = {
    id: Date.now().toString(),
    ...booking,
    createdAt: new Date().toISOString(),
  };
  bookings.push(newBooking);
  writeBookings(bookings);
  return newBooking;
}

// Get all bookings
function getAllBookings() {
  return readBookings();
}

// Filter bookings by business ID
function getBookingsByBusiness(businessId) {
  const bookings = readBookings();
  return bookings.filter(b => b.businessId === businessId);
}

// Check for double booking (same date, time, business)
function isDoubleBooked(businessId, date, time) {
  const bookings = getBookingsByBusiness(businessId);
  return bookings.some(b => b.date === date && b.time === time);
}

module.exports = {
  readBookings,
  writeBookings,
  addBooking,
  getAllBookings,
  getBookingsByBusiness,
  isDoubleBooked,
  initializeDataFile,
};
