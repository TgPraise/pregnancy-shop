// Form validation
const form = document.getElementById('signupForm');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const togglePassword = document.getElementById('togglePassword');
const strengthFill = document.getElementById('strengthFill');

// Email validation
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Password strength checker
function checkPasswordStrength(password) {
    let strength = 0;
    if (password.length >= 8) strength++;
    if (/[a-z]/.test(password)) strength++;
    if (/[A-Z]/.test(password)) strength++;
    if (/[0-9]/.test(password)) strength++;
    if (/[^A-Za-z0-9]/.test(password)) strength++;

    return strength;
}

// Update password strength meter
passwordInput.addEventListener('input', function () {
    const strength = checkPasswordStrength(this.value);
    const percentage = (strength / 5) * 100;

    strengthFill.style.width = percentage + '%';

    if (strength <= 2) {
        strengthFill.className = 'strength-fill strength-weak';
    } else if (strength <= 3) {
        strengthFill.className = 'strength-fill strength-medium';
    } else {
        strengthFill.className = 'strength-fill strength-strong';
    }
});

// Toggle password visibility
togglePassword.addEventListener('click', function () {
    const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
    passwordInput.setAttribute('type', type);
    this.textContent = type === 'password' ? 'Show' : 'Hide';
});

// Form submission
form.addEventListener('submit', function (e) {
    e.preventDefault();

    let isValid = true;

    // Reset errors
    emailInput.classList.remove('error');
    passwordInput.classList.remove('error');
    document.getElementById('emailError').style.display = 'none';
    document.getElementById('passwordError').style.display = 'none';

    // Email validation
    if (!emailInput.value.trim()) {
        showError('emailError', 'Email is required');
        emailInput.classList.add('error');
        isValid = false;
    } else if (!validateEmail(emailInput.value)) {
        showError('emailError', 'Please enter a valid email address');
        emailInput.classList.add('error');
        isValid = false;
    }

    // Password validation
    if (!passwordInput.value.trim()) {
        showError('passwordError', 'Password is required');
        passwordInput.classList.add('error');
        isValid = false;
    } else if (passwordInput.value.length < 8) {
        showError('passwordError', 'Password must be at least 8 characters long');
        passwordInput.classList.add('error');
        isValid = false;
    }

    if (isValid) {
        // Simulate successful signup
        console.log("Login Successful!");
        window.location.href = "index.html";
        //sumbit to server
        console.log("Form data:", {
            email: emailInput.value,
            password: passwordInput.value
        });
    } else {
        alert('Please correct the errors in the form.');
    }
});

function showError(elementId, message) {
    const errorElement = document.getElementById(elementId);
    errorElement.textContent = message;
    errorElement.style.display = 'block';
}

// Google signup button
document.getElementById('googleSignup').addEventListener('click', function () {
    alert('This feature is coming soon!');
});

// Login link
document.getElementById('loginLink').addEventListener('click', function (e) {
    window.location.href = 'sign_up.html';
    e.preventDefault();
});

// Real-time email validation
emailInput.addEventListener('blur', function () {
    if (this.value && !validateEmail(this.value)) {
        showError('emailError', 'Please enter a valid email address');
        this.classList.add('error');
    } else {
        document.getElementById('emailError').style.display = 'none';
        this.classList.remove('error');
    }
});