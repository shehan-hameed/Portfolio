// --- Contact Form Validation and Submission ---

var form = document.getElementById('contact-form');
var successMsg = document.getElementById('success-msg');

// --- Helper functions ---

function showError(fieldId, message) {
  var field = document.getElementById(fieldId);
  var errorSpan = document.getElementById(fieldId + '-error');
  if (field) field.classList.add('input-error');
  if (errorSpan) errorSpan.textContent = message;
}

function clearError(fieldId) {
  var field = document.getElementById(fieldId);
  var errorSpan = document.getElementById(fieldId + '-error');
  if (field) field.classList.remove('input-error');
  if (errorSpan) errorSpan.textContent = '';
}

function isValidEmail(email) {
  // Standard email regex check
  var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

// --- Live validation (clear error as user types) ---

['name', 'email', 'subject', 'message'].forEach(function (fieldId) {
  var field = document.getElementById(fieldId);
  if (field) {
    field.addEventListener('input', function () {
      clearError(fieldId);
    });
  }
});

// --- Form submission ---

if (form) {
  form.addEventListener('submit', function (event) {
    event.preventDefault(); // Prevent page reload

    var isValid = true;

    // Get field values
    var nameVal    = document.getElementById('name').value.trim();
    var emailVal   = document.getElementById('email').value.trim();
    var subjectVal = document.getElementById('subject').value.trim();
    var messageVal = document.getElementById('message').value.trim();

    // Clear all previous errors
    ['name', 'email', 'subject', 'message'].forEach(clearError);

    // --- Validate Name ---
    if (nameVal === '') {
      showError('name', 'Please enter your full name.');
      isValid = false;
    } else if (nameVal.length < 2) {
      showError('name', 'Name must be at least 2 characters.');
      isValid = false;
    }

    // --- Validate Email ---
    if (emailVal === '') {
      showError('email', 'Please enter your email address.');
      isValid = false;
    } else if (!isValidEmail(emailVal)) {
      showError('email', 'Please enter a valid email address.');
      isValid = false;
    }

    // --- Validate Subject ---
    if (subjectVal === '') {
      showError('subject', 'Please enter a subject.');
      isValid = false;
    } else if (subjectVal.length < 3) {
      showError('subject', 'Subject must be at least 3 characters.');
      isValid = false;
    }

    // --- Validate Message ---
    if (messageVal === '') {
      showError('message', 'Please enter your message.');
      isValid = false;
    } else if (messageVal.length < 10) {
      showError('message', 'Message must be at least 10 characters.');
      isValid = false;
    }

    // --- If all valid, show success ---
    if (isValid) {
      form.style.display = 'none';
      successMsg.style.display = 'block';
    }
  });
}

// --- Reset form function (called by "Send Another" button) ---
function resetForm() {
  form.reset();
  ['name', 'email', 'subject', 'message'].forEach(clearError);
  successMsg.style.display = 'none';
  form.style.display = 'block';
}
