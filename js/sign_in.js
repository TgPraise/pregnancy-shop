const form = document.getElementById("signupForm")
const fields = {
  fullName: document.getElementById("fullName"),
  nationality: document.getElementById("nationality"),
  email: document.getElementById("email"),
  password: document.getElementById("password"),
  confirmPassword: document.getElementById("confirmPassword"),
}

let currentSlide = 0
const slides = document.querySelectorAll(".background-slide")
const totalSlides = slides.length

function nextSlide() {
  slides[currentSlide].classList.remove("active")
  currentSlide = (currentSlide + 1) % totalSlides
  slides[currentSlide].classList.add("active")
}

// Start carousel with 5-second intervals
setInterval(nextSlide, 5000)

// Real-time validation
Object.keys(fields).forEach((fieldName) => {
  fields[fieldName].addEventListener("input", () => validateField(fieldName))
  fields[fieldName].addEventListener("blur", () => validateField(fieldName))
})

function validateField(fieldName) {
  const field = fields[fieldName]
  const errorElement = document.getElementById(fieldName + "Error")
  let isValid = true
  let errorMessage = ""

  switch (fieldName) {
    case "fullName":
      if (field.value.trim().length < 2) {
        isValid = false
        errorMessage = "Full name must be at least 2 characters long"
      }
      break

    case "nationality":
      if (!field.value) {
        isValid = false
        errorMessage = "Please select your nationality"
      }
      break

    case "email":
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      if (!emailRegex.test(field.value)) {
        isValid = false
        errorMessage = "Please enter a valid email address"
      }
      break

    case "password":
      const strength = checkPasswordStrength(field.value)
      updatePasswordStrength(strength)
      if (field.value.length < 8) {
        isValid = false
        errorMessage = "Password must be at least 8 characters long"
      }
      // Also revalidate confirm password when password changes
      if (fields.confirmPassword.value) {
        validateField("confirmPassword")
      }
      break

    case "confirmPassword":
      if (field.value !== fields.password.value) {
        isValid = false
        errorMessage = "Passwords do not match"
      }
      break
  }

  if (isValid) {
    field.style.borderColor = "#28a745"
    errorElement.style.display = "none"
  } else {
    field.style.borderColor = "#dc3545"
    errorElement.textContent = errorMessage
    errorElement.style.display = "block"
  }

  return isValid
}

function checkPasswordStrength(password) {
  let strength = 0
  if (password.length >= 8) strength++
  if (/[a-z]/.test(password)) strength++
  if (/[A-Z]/.test(password)) strength++
  if (/[0-9]/.test(password)) strength++
  if (/[^A-Za-z0-9]/.test(password)) strength++
  return strength
}

function updatePasswordStrength(strength) {
  const strengthElement = document.getElementById("passwordStrength")
  const strengthTexts = ["", "Very Weak", "Weak", "Medium", "Strong", "Very Strong"]
  const strengthClasses = [
    "",
    "strength-weak",
    "strength-weak",
    "strength-medium",
    "strength-strong",
    "strength-strong",
  ]

  strengthElement.textContent = strengthTexts[strength]
  strengthElement.className = "password-strength " + strengthClasses[strength]
}

form.addEventListener("submit", (e) => {
  e.preventDefault()

  let allValid = true
  Object.keys(fields).forEach((fieldName) => {
    if (!validateField(fieldName)) {
      allValid = false
    }
  })

  if (allValid) {
    // Simulate successful signup
    alert("Account created successfully! Welcome to the platform.")
    // In a real application, you would submit the form data to your server
    console.log("Form data:", {
      fullName: fields.fullName.value,
      nationality: fields.nationality.value,
      email: fields.email.value,
      password: fields.password.value,
    })
  } else {
    alert("Please correct the errors in the form.")
  }
})

function signUpWithGoogle() {
  // In a real application, this would integrate with Google OAuth
  alert("Google Sign-up would be initiated here. This would redirect to Google OAuth.")
  console.log("Google sign-up initiated")
}

function showLogin() {
  alert("This would redirect to the login page.")
  console.log("Redirect to login page")
}

// Add subtle animations on focus
Object.values(fields).forEach((field) => {
  field.addEventListener("focus", function () {
    this.style.transform = "scale(1.02)"
  })

  field.addEventListener("blur", function () {
    this.style.transform = "scale(1)"
  })
})

Object.values(fields).forEach((field) => {
  field.addEventListener("focus", function () {
    this.style.transform = "scale(1.02)"
    this.style.boxShadow = "0 0 0 3px rgba(102, 126, 234, 0.1), 0 0 20px rgba(102, 126, 234, 0.1)"
  })

  field.addEventListener("blur", function () {
    this.style.transform = "scale(1)"
  })
})
