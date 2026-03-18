// Get form elements
const form = document.getElementById('contactForm');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const messageInput = document.getElementById('message');
const successMessage = document.getElementById('successMessage');

// Get error message elements
const nameError = document.getElementById('nameError');
const emailError = document.getElementById('emailError');
const messageError = document.getElementById('messageError');

// Email regex pattern for validation
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Validation functions
function validateName(name) {
    name = name.trim();
    if (name === '') {
        return { valid: false, message: 'Name is required.' };
    }
    if (name.length < 2) {
        return { valid: false, message: 'Name must be at least 2 characters long.' };
    }
    if (name.length > 50) {
        return { valid: false, message: 'Name must be less than 50 characters.' };
    }
    // Check for valid characters (letters, spaces, hyphens, apostrophes)
    if (!/^[a-zA-Z\s'-]+$/.test(name)) {
        return { valid: false, message: 'Name can only contain letters, spaces, hyphens, and apostrophes.' };
    }
    return { valid: true, message: '' };
}

function validateEmail(email) {
    email = email.trim();
    if (email === '') {
        return { valid: false, message: 'Email is required.' };
    }
    if (!emailRegex.test(email)) {
        return { valid: false, message: 'Please enter a valid email address.' };
    }
    // Additional check: ensure email doesn't have consecutive dots
    if (email.includes('..')) {
        return { valid: false, message: 'Invalid email format.' };
    }
    return { valid: true, message: '' };
}

function validateMessage(message) {
    message = message.trim();
    if (message === '') {
        return { valid: false, message: 'Message is required.' };
    }
    if (message.length < 10) {
        return { valid: false, message: 'Message must be at least 10 characters long.' };
    }
    if (message.length > 1000) {
        return { valid: false, message: 'Message must be less than 1000 characters.' };
    }
    return { valid: true, message: '' };
}

// Display error function
function displayError(inputElement, errorElement, errorMessage) {
    inputElement.classList.add('error');
    errorElement.textContent = errorMessage;
}

// Clear error function
function clearError(inputElement, errorElement) {
    inputElement.classList.remove('error');
    errorElement.textContent = '';
}

// Real-time validation on blur event
nameInput.addEventListener('blur', () => {
    const validation = validateName(nameInput.value);
    if (!validation.valid) {
        displayError(nameInput, nameError, validation.message);
    } else {
        clearError(nameInput, nameError);
    }
});

emailInput.addEventListener('blur', () => {
    const validation = validateEmail(emailInput.value);
    if (!validation.valid) {
        displayError(emailInput, emailError, validation.message);
    } else {
        clearError(emailInput, emailError);
    }
});

messageInput.addEventListener('blur', () => {
    const validation = validateMessage(messageInput.value);
    if (!validation.valid) {
        displayError(messageInput, messageError, validation.message);
    } else {
        clearError(messageInput, messageError);
    }
});

// Clear error messages on input (while typing)
nameInput.addEventListener('input', () => {
    if (nameInput.classList.contains('error')) {
        clearError(nameInput, nameError);
    }
});

emailInput.addEventListener('input', () => {
    if (emailInput.classList.contains('error')) {
        clearError(emailInput, emailError);
    }
});

messageInput.addEventListener('input', () => {
    if (messageInput.classList.contains('error')) {
        clearError(messageInput, messageError);
    }
});

// Form submission handler
form.addEventListener('submit', (e) => {
    e.preventDefault();

    // Clear previous success message
    successMessage.classList.remove('show');

    // Validate all fields
    const nameValidation = validateName(nameInput.value);
    const emailValidation = validateEmail(emailInput.value);
    const messageValidation = validateMessage(messageInput.value);

    // Track if form is valid
    let isFormValid = true;

    // Handle name validation
    if (!nameValidation.valid) {
        displayError(nameInput, nameError, nameValidation.message);
        isFormValid = false;
    } else {
        clearError(nameInput, nameError);
    }

    // Handle email validation
    if (!emailValidation.valid) {
        displayError(emailInput, emailError, emailValidation.message);
        isFormValid = false;
    } else {
        clearError(emailInput, emailError);
    }

    // Handle message validation
    if (!messageValidation.valid) {
        displayError(messageInput, messageError, messageValidation.message);
        isFormValid = false;
    } else {
        clearError(messageInput, messageError);
    }

    // If form is valid, show success message and reset form
    if (isFormValid) {
        // Log form data (in real scenario, would send to server)
        const formData = {
            name: nameInput.value.trim(),
            email: emailInput.value.trim(),
            message: messageInput.value.trim(),
            timestamp: new Date().toLocaleString()
        };
        console.log('Form submitted successfully:', formData);
        console.log('Modal would be sent to server here.');

        // Show success message
        successMessage.classList.add('show');

        // Reset form
        form.reset();

        // Scroll success message into view
        successMessage.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

        // Hide success message after 5 seconds
        setTimeout(() => {
            successMessage.classList.remove('show');
        }, 5000);
    } else {
        console.log('Form validation failed.');
        // Scroll to first error
        const firstError = document.querySelector('.error');
        if (firstError) {
            firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    }
});
