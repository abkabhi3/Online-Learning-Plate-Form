// DOM Elements
const loginBtn = document.getElementById('loginBtn');
const signupBtn = document.getElementById('signupBtn');
const loginModal = document.getElementById('loginModal');
const signupModal = document.getElementById('signupModal');
const closeButtons = document.querySelectorAll('.close');
const loginForm = document.getElementById('loginForm');
const signupForm = document.getElementById('signupForm');

// User data storage (for demo purposes - in real app, use backend)
let users = JSON.parse(localStorage.getItem('users')) || [];
let currentUser = null;

// Show/Hide Modal Functions
function showModal(modal) {
    modal.style.display = 'flex';
}

function hideModal(modal) {
    modal.style.display = 'none';
    clearFormInputs(modal.querySelector('form'));
}

function clearFormInputs(form) {
    form.reset();
    const inputs = form.querySelectorAll('input');
    inputs.forEach(input => {
        input.classList.remove('error');
    });
}

// Event Listeners
loginBtn.addEventListener('click', () => showModal(loginModal));
signupBtn.addEventListener('click', () => showModal(signupModal));

// Close modal when clicking X button
closeButtons.forEach(button => {
    button.addEventListener('click', () => {
        const modalId = button.getAttribute('data-modal');
        hideModal(document.getElementById(modalId));
    });
});

// Close modal when clicking outside
window.addEventListener('click', (e) => {
    if (e.target.classList.contains('modal')) {
        hideModal(e.target);
    }
});

// Login Form Submit Handler
loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;

    // Validation
    if (!email || !password) {
        showNotification('Please fill in all fields', 'error');
        return;
    }

    // Check if user exists
    const user = users.find(u => u.email === email && u.password === password);
    if (user) {
        currentUser = user;
        localStorage.setItem('currentUser', JSON.stringify(user));
        showNotification('Login successful!', 'success');
        hideModal(loginModal);
        updateUI(true);
    } else {
        showNotification('Invalid email or password', 'error');
    }
});

// Signup Form Submit Handler
signupForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('signupName').value;
    const email = document.getElementById('signupEmail').value;
    const password = document.getElementById('signupPassword').value;
    const confirmPass = document.getElementById('confirmPassword').value;

    // Validation
    if (!name || !email || !password || !confirmPass) {
        showNotification('Please fill in all fields', 'error');
        return;
    }

    if (password !== confirmPass) {
        showNotification('Passwords do not match!', 'error');
        return;
    }

    // Check if email already exists
    if (users.some(user => user.email === email)) {
        showNotification('Email already registered', 'error');
        return;
    }

    // Create new user
    const newUser = {
        id: Date.now(),
        name,
        email,
        password,
        createdAt: new Date().toISOString()
    };

    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));
    
    showNotification('Account created successfully!', 'success');
    hideModal(signupModal);
});

// Helper Functions
function showNotification(message, type) {
    // You can replace this with a custom notification system
    if (type === 'error') {
        alert('Error: ' + message);
    } else {
        alert(message);
    }
}

function updateUI(isLoggedIn) {
    if (isLoggedIn) {
        loginBtn.style.display = 'none';
        signupBtn.style.display = 'none';
        // Add logout button or user menu here
    } else {
        loginBtn.style.display = 'block';
        signupBtn.style.display = 'block';
    }
}

// Check if user is already logged in
document.addEventListener('DOMContentLoaded', () => {
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
        currentUser = JSON.parse(savedUser);
        updateUI(true);
    }
});
