const passwordInput = document.getElementById('password');
const confirmInput = document.getElementById('confirm-password');
const passwordError = document.getElementById('password-error');
const confirmError = document.getElementById('confirm-error');
const form = document.getElementById('signup-form');

/**
 * Validate that the two password fields match.
 */
function validatePasswords() {
  const password = passwordInput.value;
  const confirm = confirmInput.value;

  // Clear previous messages if both fields are empty
  if (password === '' && confirm === '') {
    passwordError.textContent = '';
    confirmError.textContent = '';
    passwordInput.style.borderColor = '';
    confirmInput.style.borderColor = '';
    return true;
  }

  // Check password length
  if (password.length > 0 && password.length < 8) {
    passwordError.textContent = 'Password must be at least 8 characters';
    passwordInput.style.borderColor = '#ef4444';
  } else {
    passwordError.textContent = '';
    passwordInput.style.borderColor = '';
  }

  // Check if passwords match
  if (password !== confirm && confirm.length > 0) {
    confirmError.textContent = '* Passwords do not match';
    confirmInput.style.borderColor = '#ef4444';
    return false;
  } else if (confirm.length > 0) {
    confirmError.textContent = '';
    confirmInput.style.borderColor = '';
  }

  return true;
}

// Validate on input
passwordInput.addEventListener('input', validatePasswords);
confirmInput.addEventListener('input', validatePasswords);

// Prevent submission if passwords don't match
form.addEventListener('submit', function (event) {
  const isValid = validatePasswords();

  if (!isValid) {
    event.preventDefault();
    confirmError.textContent = '* Passwords do not match';
    confirmInput.style.borderColor = '#ef4444';
  }
});
