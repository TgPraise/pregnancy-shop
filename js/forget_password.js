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

// Form functionality
const form = document.getElementById('resetForm');
const emailField = document.getElementById('email');
const emailError = document.getElementById('emailError');

function validateEmail() {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const isValid = emailRegex.test(emailField.value);

    if (isValid) {
        emailField.style.borderColor = '#28a745';
        emailField.style.boxShadow = '0 0 0 3px rgba(40, 167, 69, 0.1)';
        emailError.style.display = 'none';
    } else {
        emailField.style.borderColor = '#dc3545';
        emailField.style.boxShadow = '0 0 0 3px rgba(220, 53, 69, 0.1)';
        emailError.style.display = 'block';
    }

    return isValid;
}

emailField.addEventListener('input', validateEmail);
emailField.addEventListener('blur', validateEmail);

// Focus animations
emailField.addEventListener('focus', function () {
    this.style.transform = 'translateY(-2px) scale(1.01)';
});

emailField.addEventListener('blur', function () {
    this.style.transform = 'translateY(0) scale(1)';
});

form.addEventListener('submit', function (e) {
    e.preventDefault();

    if (validateEmail()) {
        const container = document.querySelector('.container');
        container.style.animation = 'successSubmit 1s ease-out';

        const submitBtn = document.querySelector('.submit-btn');
        const originalText = submitBtn.textContent;
        submitBtn.innerHTML = '<span style="display: inline-block; animation: spin 1s linear infinite;">⟳</span> Sending...';
        submitBtn.disabled = true;
        submitBtn.style.opacity = '0.7';

        setTimeout(() => {
            submitBtn.innerHTML = '✓ Reset Link Sent!';
            submitBtn.style.background = 'linear-gradient(135deg, #28a745 0%, #20c997 100%)';

            setTimeout(() => {
                alert('Password reset link has been sent to your email address. Please check your inbox.');
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
                submitBtn.style.opacity = '1';
                submitBtn.style.background = 'linear-gradient(135deg, var(--primary-color) 0%, var(--secondary-color) 100%)';
                container.style.animation = '';
            }, 2000);
        }, 2000);

        console.log('Reset email sent to:', emailField.value);
    } else {
        alert('Please enter a valid email address.');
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

// Add slideOut animation
const style = document.createElement('style');
style.textContent = `
            @keyframes slideOut {
                from {
                    opacity: 1;
                    transform: translateX(0) scale(1);
                }
                to {
                    opacity: 0;
                    transform: translateX(-100%) scale(0.9);
                }
            }
        `;
document.head.appendChild(style);