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

// OTP functionality
const otpInputs = document.querySelectorAll('.otp-input');
const verifyBtn = document.getElementById('verifyBtn');
const resendBtn = document.getElementById('resendBtn');
const timerElement = document.getElementById('timer');

let timeLeft = 300; // 5 minutes in seconds
let timerInterval;
let resendCooldown = 60; // 60 seconds cooldown for resend

// OTP input handling
otpInputs.forEach((input, index) => {
    input.addEventListener('input', function (e) {
        const value = e.target.value;

        // Only allow numbers
        if (!/^\d*$/.test(value)) {
            e.target.value = '';
            return;
        }

        if (value.length === 1) {
            input.classList.add('filled');
            input.classList.remove('error');

            // Move to next input
            if (index < otpInputs.length - 1) {
                otpInputs[index + 1].focus();
            }
        } else {
            input.classList.remove('filled');
        }

        checkOTPComplete();
    });

    input.addEventListener('keydown', function (e) {
        // Handle backspace
        if (e.key === 'Backspace' && !input.value && index > 0) {
            otpInputs[index - 1].focus();
        }

        // Handle arrow keys
        if (e.key === 'ArrowLeft' && index > 0) {
            otpInputs[index - 1].focus();
        }
        if (e.key === 'ArrowRight' && index < otpInputs.length - 1) {
            otpInputs[index + 1].focus();
        }
    });

    input.addEventListener('paste', function (e) {
        e.preventDefault();
        const paste = (e.clipboardData || window.clipboardData).getData('text');
        const digits = paste.replace(/\D/g, '').slice(0, 6);

        digits.split('').forEach((digit, i) => {
            if (otpInputs[i]) {
                otpInputs[i].value = digit;
                otpInputs[i].classList.add('filled');
            }
        });

        checkOTPComplete();
    });
});

function checkOTPComplete() {
    const otp = Array.from(otpInputs).map(input => input.value).join('');
    verifyBtn.disabled = otp.length !== 6;

    if (otp.length === 6) {
        verifyBtn.style.background = 'linear-gradient(135deg, var(--primary-color) 0%, var(--secondary-color) 100%)';
    }
}

// Timer functionality
function startTimer() {
    timerInterval = setInterval(() => {
        timeLeft--;

        const minutes = Math.floor(timeLeft / 60);
        const seconds = timeLeft % 60;

        timerElement.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;

        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            timerElement.parentElement.innerHTML = '<span class="timer-expired">Code expired! Please request a new one.</span>';
            verifyBtn.disabled = true;
            verifyBtn.style.background = '#ccc';
            otpInputs.forEach(input => {
                input.classList.add('error');
                input.disabled = true;
            });
            resendBtn.disabled = false;
        }
    }, 1000);
}

startTimer();

// Verify button functionality
verifyBtn.addEventListener('click', function () {
    const otp = Array.from(otpInputs).map(input => input.value).join('');

    if (otp.length === 6) {
        const container = document.querySelector('.container');
        container.style.animation = 'successSubmit 1s ease-out';

        const originalText = verifyBtn.textContent;
        verifyBtn.innerHTML = '<span style="display: inline-block; animation: spin 1s linear infinite;">⟳</span> Verifying...';
        verifyBtn.disabled = true;

        setTimeout(() => {
            // Simulate verification (in real app, check with server)
            const isValid = otp === '123456'; // Demo code

            if (isValid) {
                verifyBtn.innerHTML = '✓ Verified Successfully!';
                verifyBtn.style.background = 'linear-gradient(135deg, #28a745 0%, #20c997 100%)';

                setTimeout(() => {
                    alert('Account verified successfully! Welcome to the platform.');
                    console.log('OTP verified:', otp);
                }, 1500);
            } else {
                verifyBtn.innerHTML = '✗ Invalid Code';
                verifyBtn.style.background = 'linear-gradient(135deg, #dc3545 0%, #c82333 100%)';

                otpInputs.forEach(input => {
                    input.classList.add('error');
                    input.value = '';
                    input.classList.remove('filled');
                });

                setTimeout(() => {
                    verifyBtn.innerHTML = originalText;
                    verifyBtn.style.background = 'linear-gradient(135deg, var(--primary-color) 0%, var(--secondary-color) 100%)';
                    verifyBtn.disabled = true;
                    otpInputs[0].focus();

                    otpInputs.forEach(input => {
                        input.classList.remove('error');
                    });
                }, 2000);
            }
        }, 2000);
    }
});

// Resend functionality
resendBtn.addEventListener('click', function () {
    resendBtn.innerHTML = '<span style="display: inline-block; animation: spin 1s linear infinite;">⟳</span> Sending...';
    resendBtn.disabled = true;

    setTimeout(() => {
        // Reset timer
        clearInterval(timerInterval);
        timeLeft = 300;
        startTimer();

        // Reset inputs
        otpInputs.forEach(input => {
            input.value = '';
            input.classList.remove('filled', 'error');
            input.disabled = false;
        });

        // Reset verify button
        verifyBtn.disabled = true;
        verifyBtn.style.background = '#ccc';

        // Update timer display
        timerElement.parentElement.innerHTML = '<span class="timer-text">Code expires in: </span><span id="timer" class="timer-text">05:00</span>';

        resendBtn.innerHTML = 'Code Sent!';

        // Start resend cooldown
        let cooldownLeft = resendCooldown;
        const cooldownInterval = setInterval(() => {
            cooldownLeft--;
            resendBtn.innerHTML = `Resend in ${cooldownLeft}s`;

            if (cooldownLeft <= 0) {
                clearInterval(cooldownInterval);
                resendBtn.innerHTML = 'Resend Code';
                resendBtn.disabled = false;
            }
        }, 1000);

        alert('New verification code has been sent to your email.');
        otpInputs[0].focus();
    }, 2000);
});

function goBack() {
    const container = document.querySelector('.container');
    container.style.animation = 'slideOut 0.5s ease-in forwards';

    setTimeout(() => {
        alert('This would redirect back to the sign-in page.');
        container.style.animation = '';
    }, 500);
}

// Focus first input on load
otpInputs[0].focus();

// Set demo email (in real app, this would come from the previous page)
document.getElementById('emailDisplay').textContent = 'demo@example.com';