// Define services
const SERVICES = [
  { id: 'standard', name: 'Standard Clean', price: '$99', description: 'Basic cleaning of all rooms' },
  { id: 'deep', name: 'Deep Clean', price: '$199', description: 'Thorough cleaning including baseboards' },
  { id: 'move-out', name: 'Move-Out Clean', price: '$299', description: 'Complete clean for move-out inspection' },
];

// Initialize page on load
document.addEventListener('DOMContentLoaded', () => {
  populateServices();
  setupFormValidation();
  setMinimumDate();
});

// Populate services dropdown and display
function populateServices() {
  const serviceSelect = document.getElementById('service');
  const servicesList = document.getElementById('servicesList');

  SERVICES.forEach(service => {
    // Add to dropdown
    const option = document.createElement('option');
    option.value = service.name;
    option.textContent = `${service.name} - ${service.price}`;
    serviceSelect.appendChild(option);

    // Add to sidebar
    const serviceCard = document.createElement('div');
    serviceCard.className = 'p-4 bg-gray-50 rounded-lg border border-gray-200';
    serviceCard.innerHTML = `
      <h4 class="font-semibold text-gray-800">${service.name}</h4>
      <p class="text-blue-600 font-bold text-lg">${service.price}</p>
      <p class="text-sm text-gray-600 mt-1">${service.description}</p>
    `;
    servicesList.appendChild(serviceCard);
  });
}

// Set minimum date to today
function setMinimumDate() {
  const dateInput = document.getElementById('date');
  const today = new Date().toISOString().split('T')[0];
  dateInput.setAttribute('min', today);
}

// Setup form validation and submission
function setupFormValidation() {
  const form = document.getElementById('bookingForm');
  form.addEventListener('submit', handleFormSubmit);

  // Clear errors on input change
  form.querySelectorAll('input, select').forEach(field => {
    field.addEventListener('change', () => {
      const errorSpan = field.parentElement.querySelector('.error');
      if (errorSpan) {
        errorSpan.classList.add('hidden');
      }
    });
  });
}

// Handle form submission
async function handleFormSubmit(e) {
  e.preventDefault();

  const formData = {
    name: document.getElementById('name').value,
    phone: document.getElementById('phone').value,
    address: document.getElementById('address').value,
    service: document.getElementById('service').value,
    date: document.getElementById('date').value,
    time: document.querySelector('input[name="time"]:checked').value,
  };

  // Clear previous errors
  document.getElementById('errorAlert').classList.add('hidden');
  document.getElementById('successMessage').classList.add('hidden');

  try {
    const response = await fetch('/api/bookings', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(formData),
    });

    const result = await response.json();

    if (result.success) {
      // Show success message
      document.getElementById('bookingForm').classList.add('hidden');
      document.getElementById('successMessage').classList.remove('hidden');
    } else {
      // Handle validation errors
      if (result.errors && Array.isArray(result.errors)) {
        showErrors(result.errors);
      } else if (result.error) {
        showErrors([result.error]);
      }
    }
  } catch (error) {
    console.error('Error submitting booking:', error);
    showErrors(['An unexpected error occurred. Please try again.']);
  }
}

// Display errors
function showErrors(errors) {
  const errorAlert = document.getElementById('errorAlert');
  const errorList = document.getElementById('errorList');
  errorList.innerHTML = '';

  errors.forEach(error => {
    const li = document.createElement('li');
    li.textContent = error;
    errorList.appendChild(li);
  });

  errorAlert.classList.remove('hidden');
  errorAlert.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}
