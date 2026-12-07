// ============================================================================
// DOM Elements
// ============================================================================
const loginForm = document.getElementById("login-form");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const emailError = document.getElementById("email-error");
const passwordError = document.getElementById("password-error");
const togglePasswordBtn = document.getElementById("toggle-password");
const formStatus = document.getElementById("form-status");
const googleLoginBtn = document.getElementById("google-login");
const githubLoginBtn = document.getElementById("github-login");

// ============================================================================
// Validation Helpers
// ============================================================================

/**
 * Checks if an email string has a valid format.
 * @param {string} email
 * @returns {boolean}
 */
function isValidEmail(email) {
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailPattern.test(email);
}

/**
 * Displays an error message for a specific input field.
 * @param {HTMLInputElement} input
 * @param {HTMLElement} errorElement
 * @param {string} message
 */
function showError(input, errorElement, message) {
  input.classList.add("is-invalid");
  input.setAttribute("aria-invalid", "true");
  errorElement.textContent = message;
}

/**
 * Clears the error state for a specific input field.
 * @param {HTMLInputElement} input
 * @param {HTMLElement} errorElement
 */
function clearError(input, errorElement) {
  input.classList.remove("is-invalid");
  input.removeAttribute("aria-invalid");
  errorElement.textContent = "";
}

/**
 * Validates the email field and updates its UI state.
 * @returns {boolean} True if valid, false otherwise.
 */
function validateEmail() {
  const value = emailInput.value.trim();

  if (value === "") {
    showError(emailInput, emailError, "Email address is required.");
    return false;
  }

  if (!isValidEmail(value)) {
    showError(emailInput, emailError, "Please enter a valid email address.");
    return false;
  }

  clearError(emailInput, emailError);
  return true;
}

/**
 * Validates the password field and updates its UI state.
 * @returns {boolean} True if valid, false otherwise.
 */
function validatePassword() {
  const value = passwordInput.value;

  if (value.trim() === "") {
    showError(passwordInput, passwordError, "Password is required.");
    return false;
  }

  if (value.length < 8) {
    showError(passwordInput, passwordError, "Password must be at least 8 characters.");
    return false;
  }

  clearError(passwordInput, passwordError);
  return true;
}

/**
 * Shows a status message banner at the top of the form.
 * @param {string} message
 * @param {"is-success" | "is-info"} type
 */
function showFormStatus(message, type) {
  formStatus.textContent = message;
  formStatus.className = `form-status ${type}`;
  formStatus.hidden = false;
}

// ============================================================================
// Event Listeners
// ============================================================================

// Validate fields when the user leaves them (on blur)
emailInput.addEventListener("blur", validateEmail);
passwordInput.addEventListener("blur", validatePassword);

// Re-validate while typing only if the field already has an error
emailInput.addEventListener("input", () => {
  if (emailInput.classList.contains("is-invalid")) {
    validateEmail();
  }
});

passwordInput.addEventListener("input", () => {
  if (passwordInput.classList.contains("is-invalid")) {
    validatePassword();
  }
});

// Toggle password visibility (Show / Hide)
togglePasswordBtn.addEventListener("click", () => {
  const isHidden = passwordInput.type === "password";
  passwordInput.type = isHidden ? "text" : "password";
  togglePasswordBtn.textContent = isHidden ? "Hide" : "Show";
  togglePasswordBtn.setAttribute("aria-label", isHidden ? "Hide password" : "Show password");
  togglePasswordBtn.setAttribute("aria-pressed", String(isHidden));
});

// Handle form submission
loginForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const isEmailValid = validateEmail();
  const isPasswordValid = validatePassword();

  if (!isEmailValid || !isPasswordValid) {
    formStatus.hidden = true;
    // Focus the first invalid input for accessibility
    if (!isEmailValid) {
      emailInput.focus();
    } else {
      passwordInput.focus();
    }
    return;
  }

  // Successful validation feedback
  const userEmail = emailInput.value.trim();
  showFormStatus(`Signed in successfully as ${userEmail}.`, "is-success");
  loginForm.reset();
});

// Social login button handlers
googleLoginBtn.addEventListener("click", () => {
  showFormStatus("Redirecting to Google sign-in...", "is-info");
});

githubLoginBtn.addEventListener("click", () => {
  showFormStatus("Redirecting to GitHub sign-in...", "is-info");
});
