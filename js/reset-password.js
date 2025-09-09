// Background carousel functionality
let currentSlide = 0;
let carouselInterval;
const slides = document.querySelectorAll('.background-slide');
const dots = document.querySelectorAll('.carousel-dot');
const totalSlides = slides.length;

function changeBackground() {
    slides[currentSlide].classList.remove('active');
    dots[currentSlide].classList.remove('active');

    currentSlide = (currentSlide + 1) % totalSlides;

    slides[currentSlide].classList.add('active');
    dots[currentSlide].classList.add('active');

    updateThemeColors();
}

function switchToSlide(slideIndex) {
    if (slideIndex === currentSlide) return;

    clearInterval(carouselInterval);

    slides[currentSlide].classList.remove('active');
    dots[currentSlide].classList.remove('active');

    currentSlide = slideIndex;

    slides[currentSlide].classList.add('active');
    dots[currentSlide].classList.add('active');

    updateThemeColors();
    startCarousel();
}

function startCarousel() {
    carouselInterval = setInterval(changeBackground, 6000);
}

function updateThemeColors() {
    const colorThemes = [
        { primary: '#667eea', secondary: '#764ba2' },
        { primary: '#f093fb', secondary: '#f5576c' },
        { primary: '#4facfe', secondary: '#00f2fe' },
        { primary: '#43e97b', secondary: '#38f9d7' }
    ];

    const currentTheme = colorThemes[currentSlide];
    const root = document.documentElement;

    root.style.setProperty('--primary-color', currentTheme.primary);
    root.style.setProperty('--secondary-color', currentTheme.secondary);
}

updateThemeColors();
startCarousel();

// Password functionality
const form = document.getElementById('resetPasswordForm');
const newPasswordField = document.getElementById('newPassword');
const confirmPasswordField = document.getElementById('confirmPassword');
const submitBtn = document.getElementById('submitBtn');
const strengthFill = document.getElementById('strengthFill');
const strengthText = document.getElementById('strengthText');

const requirements = {
    length: { element: document.getElementById('req-length'), regex: /.{8,}/ },
    uppercase: { element: document.getElementById('req-uppercase'), regex: /[A-Z]/ },
    lowercase: { element: document.getElementById('req-lowercase'), regex: /[a-z]/ },
    number: { element: document.getElementById('req-number'), regex: /\d/ },
    special: { element: document.getElementById('req-special'), regex: /[^A-Za-z0-9]/ }
};

function togglePassword(fieldId) {
    const field = document.getElementById(fieldId);
    const icon = fieldId === 'newPassword' ? 'eyeIcon1' : 'eyeIcon2';
    const eyeIcon = document.getElementById(icon);

    if (field.type === 'password') {
        field.type = 'text';
        eyeIcon.innerHTML = '<path d="M11.83,9L15,12.16C15,12.11 15,12.05 15,12A3,3 0 0,0 12,9C11.94,9 11.89,9 11.83,9M7.53,9.8L9.08,11.35C9.03,11.56 9,11.77 9,12A3,3 0 0,0 12,15C12.22,15 12.44,14.97 12.65,14.92L14.2,16.47C13.53,16.8 12.79,17 12,17A5,5 0 0,1 7,12C7,11.21 7.2,10.47 7.53,9.8M2,4.27L4.28,6.55L4.73,7C3.08,8.3 1.78,10 1,12C2.73,16.39 7,19.5 12,19.5C13.55,19.5 15.03,19.2 16.38,18.66L16.81,19.09L19.73,22L21,20.73L3.27,3M12,7A5,5 0 0,1 17,12C17,12.64 16.87,13.26 16.64,13.82L19.57,16.75C21.07,15.5 22.27,13.86 23,12C21.27,7.61 17,4.5 12,4.5C10.6,4.5 9.26,4.75 8,5.2L10.17,7.35C10.76,7.13 11.37,7 12,7Z"/>';
    } else {
        field.type = 'password';
        eyeIcon.innerHTML = '<path d="M12,9A3,3 0 0,0 9,12A3,3 0 0,0 12,15A3,3 0 0,0 15,12A3,3 0 0,0 12,9M12,17A5,5 0 0,1 7,12A5,5 0 0,1 12,7A5,5 0 0,1 17,12A5,5 0 0,1 12,17M12,4.5C7,4.5 2.73,7.61 1,12C2.73,16.39 7,19.5 12,19.5C17,19.5 21.27,16.39 23,12C21.27,7.61 17,4.5 12,4.5Z"/>';
    }
}

function checkPasswordStrength(password) {
    let score = 0;
    let metRequirements = 0;

    Object.keys(requirements).forEach(key => {
        const requirement = requirements[key];
        const isMet = requirement.regex.test(password);

        if (isMet) {
            score++;
            metRequirements++;
            requirement.element.classList.add('met');
        } else {
            requirement.element.classList.remove('met');
        }
    });

    // Update strength indicator
    const percentage = (score / 5) * 100;
    const colors = ['#dc3545', '#fd7e14', '#ffc107', '#28a745', '#20c997'];
    const labels = ['Very Weak', 'Weak', 'Fair', 'Good', 'Strong'];

    strengthFill.style.width = percentage + '%';
    strengthFill.style.background = colors[Math.min(score, 4)];
    strengthText.textContent = score > 0 ? labels[Math.min(score - 1, 4)] : '';
    strengthText.style.color = colors[Math.min(score, 4)];

    return metRequirements === 5;
}

function validatePasswords() {
    const newPassword = newPasswordField.value;
    const confirmPassword = confirmPasswordField.value;
    const newPasswordError = document.getElementById('passwordError');
    const confirmPasswordError = document.getElementById('confirmPasswordError');

    // Check password strength
    const isStrongPassword = checkPasswordStrength(newPassword);

    if (newPassword && !isStrongPassword) {
        newPasswordField.style.borderColor = '#dc3545';
        newPasswordField.style.boxShadow = '0 0 0 3px rgba(220, 53, 69, 0.1)';
        newPasswordError.style.display = 'block';
    } else {
        newPasswordField.style.borderColor = newPassword ? '#28a745' : '#e1e5e9';
        newPasswordField.style.boxShadow = newPassword ? '0 0 0 3px rgba(40, 167, 69, 0.1)' : 'none';
        newPasswordError.style.display = 'none';

        if (newPassword && isStrongPassword) {
            newPasswordField.classList.add('success-animation');
            setTimeout(() => {
                newPasswordField.classList.remove('success-animation');
            }, 600);
        }
    }

    // Check password match
    const passwordsMatch = confirmPassword && newPassword === confirmPassword;

    if (confirmPassword && !passwordsMatch) {
        confirmPasswordField.style.borderColor = '#dc3545';
        confirmPasswordField.style.boxShadow = '0 0 0 3px rgba(220, 53, 69, 0.1)';
        confirmPasswordError.style.display = 'block';

        // Add shake animation
        confirmPasswordField.style.animation = 'shake 0.5s ease-out';
        setTimeout(() => {
            confirmPasswordField.style.animation = '';
        }, 500);
    } else if (passwordsMatch) {
        confirmPasswordField.style.borderColor = '#28a745';
        confirmPasswordField.style.boxShadow = '0 0 0 3px rgba(40, 167, 69, 0.1)';
        confirmPasswordError.style.display = 'none';

        confirmPasswordField.classList.add('success-animation');
        setTimeout(() => {
            confirmPasswordField.classList.remove('success-animation');
        }, 600);
    } else {
        confirmPasswordField.style.borderColor = '#e1e5e9';
        confirmPasswordField.style.boxShadow = 'none';
        confirmPasswordError.style.display = 'none';
    }

    // Enable/disable submit button
    const isValid = isStrongPassword && passwordsMatch;
    if (isValid) {
        submitBtn.classList.add('enabled');
        submitBtn.style.opacity = '1';
    } else {
        submitBtn.classList.remove('enabled');
        submitBtn.style.opacity = '0.6';
    }

    return isValid;
}

// Event listeners
newPasswordField.addEventListener('input', validatePasswords);
confirmPasswordField.addEventListener('input', validatePasswords);
newPasswordField.addEventListener('blur', validatePasswords);
confirmPasswordField.addEventListener('blur', validatePasswords);

// Focus animations
[newPasswordField, confirmPasswordField].forEach(field => {
    field.addEventListener('focus', function () {
        this.style.transform = 'translateY(-2px) scale(1.01)';
        this.style.transition = 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)';
    });

    field.addEventListener('blur', function () {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

// Form submission
form.addEventListener('submit', function (e) {
    e.preventDefault();

    if (validatePasswords()) {
        const container = document.querySelector('.container');
        container.style.animation = 'successSubmit 1s ease-out';

        const originalText = submitBtn.textContent;
        submitBtn.innerHTML = '<span style="display: inline-block; animation: spin 1s linear infinite;">⟳</span> Updating Password...';
        submitBtn.disabled = true;
        submitBtn.style.opacity = '0.7';

        setTimeout(() => {
            submitBtn.innerHTML = '✓ Password Updated!';
            submitBtn.style.background = 'linear-gradient(135deg, #28a745 0%, #20c997 100%)';

            setTimeout(() => {
                alert('Password updated successfully!');
                window.location.href = 'login.html';

                // Reset form for demo
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
                submitBtn.style.opacity = '1';
                submitBtn.style.background = 'linear-gradient(135deg, var(--primary-color) 0%, var(--secondary-color) 100%)';
                container.style.animation = '';

                console.log('Password updated successfully');
            }, 2000);
        }, 2500);
    } else {
        const container = document.querySelector('.container');
        container.style.animation = 'shake 0.6s ease-out';
        setTimeout(() => {
            container.style.animation = '';
        }, 600);

        alert('Please ensure both passwords meet all requirements and match.');
    }
});

function goBack() {
    const container = document.querySelector('.container');
    container.style.animation = 'slideOut 0.5s ease-in forwards';

    setTimeout(() => {
        alert('This would redirect back to the sign-in page.');
        container.style.animation = '';
    }, 500);
}

// Prevent form submission if not valid
submitBtn.addEventListener('click', function (e) {
    if (!submitBtn.classList.contains('enabled')) {
        e.preventDefault();
        const container = document.querySelector('.container');
        container.style.animation = 'shake 0.6s ease-out';
        setTimeout(() => {
            container.style.animation = '';
        }, 600);
    }
});

// Initialize focus on first field
newPasswordField.focus();