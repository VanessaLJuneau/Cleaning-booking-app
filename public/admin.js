// Load and display bookings
async function loadBookings() {
  try {
    const response = await fetch('/api/bookings');
    const bookings = await response.json();
    
    displayBookings(bookings);
    updateStats(bookings);
  } catch (error) {
    console.error('Error loading bookings:', error);
    document.getElementById('bookingsBody').innerHTML = `
      <tr>
        <td colspan="7" class="px-6 py-8 text-center text-red-500">
          Error loading bookings. Please refresh the page.
        </td>
      </tr>
    `;
  }
}

// Display bookings in table
function displayBookings(bookings) {
  const tbody = document.getElementById('bookingsBody');
  const emptyState = document.getElementById('emptyState');

  if (bookings.length === 0) {
    tbody.innerHTML = '';
    emptyState.classList.remove('hidden');
    return;
  }

  emptyState.classList.add('hidden');
  tbody.innerHTML = bookings
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .map(booking => `
      <tr class="hover:bg-gray-50 transition">
        <td class="px-6 py-4 text-gray-800 font-medium">${escapeHtml(booking.name)}</td>
        <td class="px-6 py-4 text-gray-600">${escapeHtml(booking.phone)}</td>
        <td class="px-6 py-4 text-gray-600 max-w-xs truncate" title="${booking.address}">${escapeHtml(booking.address)}</td>
        <td class="px-6 py-4">
          <span class="inline-block bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">
            ${escapeHtml(booking.service)}
          </span>
        </td>
        <td class="px-6 py-4 text-gray-600">${formatDate(booking.date)}</td>
        <td class="px-6 py-4 font-semibold text-gray-800">${formatTime(booking.time)}</td>
        <td class="px-6 py-4 text-gray-500 text-sm">${formatBookedTime(booking.createdAt)}</td>
      </tr>
    `)
    .join('');
}

// Update statistics
function updateStats(bookings) {
  const today = new Date().toISOString().split('T')[0];
  const weekAgo = new Date();
  weekAgo.setDate(weekAgo.getDate() - 7);
  const weekAgoStr = weekAgo.toISOString().split('T')[0];

  const todayCount = bookings.filter(b => b.date === today).length;
  const weekCount = bookings.filter(b => b.date >= weekAgoStr).length;

  document.getElementById('totalBookings').textContent = bookings.length;
  document.getElementById('todayBookings').textContent = todayCount;
  document.getElementById('weekBookings').textContent = weekCount;
}

// Format date to readable format
function formatDate(dateStr) {
  const date = new Date(dateStr + 'T00:00:00');
  return date.toLocaleDateString('en-US', { 
    weekday: 'short', 
    month: 'short', 
    day: 'numeric',
    year: 'numeric'
  });
}

// Format time to readable format
function formatTime(timeStr) {
  const [hours, minutes] = timeStr.split(':');
  const hour = parseInt(hours);
  const ampm = hour >= 12 ? 'PM' : 'AM';
  const displayHour = hour > 12 ? hour - 12 : hour;
  return `${displayHour}:${minutes} ${ampm}`;
}

// Format creation time
function formatBookedTime(isoStr) {
  const date = new Date(isoStr);
  const now = new Date();
  const diffMs = now - date;
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffMins < 1) return 'Just now';
  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays < 7) return `${diffDays}d ago`;
  
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

// Escape HTML to prevent XSS
function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

// Load bookings on page load
document.addEventListener('DOMContentLoaded', loadBookings);

// Refresh bookings every 5 seconds
setInterval(loadBookings, 5000);
