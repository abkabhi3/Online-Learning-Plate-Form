import { authAPI } from './api.js';

// DOM Elements
const loginForm = document.getElementById('loginForm');
const signupForm = document.getElementById('signupForm');
const loginBtn = document.getElementById('loginBtn');
const signupBtn = document.getElementById('signupBtn');
const loginModal = document.getElementById('loginModal');
const signupModal = document.getElementById('signupModal');

// Token Management
const setToken = (token) => {
    localStorage.setItem('token', token);
};

const getToken = () => {
    return localStorage.getItem('token');
};

const removeToken = () => {
    localStorage.removeItem('token');
};

// Event Listeners
loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;

    try {
        const response = await authAPI.login(email, password);
        if (response.success) {
            setToken(response.token);
            loginModal.style.display = 'none';
            updateUIAfterLogin();
            showAlert('Login successful!', 'success');
        } else {
            showAlert(response.error, 'error');
        }
    } catch (error) {
        showAlert('Login failed. Please try again.', 'error');
    }
});

signupForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = document.getElementById('signupName').value;
    const email = document.getElementById('signupEmail').value;
    const password = document.getElementById('signupPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;

    if (password !== confirmPassword) {
        showAlert('Passwords do not match!', 'error');
        return;
    }

    try {
        const response = await authAPI.register({ name, email, password });
        if (response.success) {
            setToken(response.token);
            signupModal.style.display = 'none';
            updateUIAfterLogin();
            showAlert('Registration successful!', 'success');
        } else {
            showAlert(response.error, 'error');
        }
    } catch (error) {
        showAlert('Registration failed. Please try again.', 'error');
    }
});

// UI Updates
const updateUIAfterLogin = () => {
    const authButtons = document.querySelector('.auth-buttons');
    const token = getToken();

    if (token) {
        authButtons.innerHTML = `
            <button id="dashboardBtn" class="auth-btn">Dashboard</button>
            <button id="logoutBtn" class="auth-btn">Logout</button>
        `;
        setupLogoutHandler();
    } else {
        authButtons.innerHTML = `
            <button id="loginBtn" class="auth-btn login">Login</button>
            <button id="signupBtn" class="auth-btn signup">Create Account</button>
        `;
        setupModalHandlers();
    }
};

// Modal Handlers
const setupModalHandlers = () => {
    const modals = document.querySelectorAll('.modal');
    const closeBtns = document.querySelectorAll('.close');

    loginBtn.onclick = () => loginModal.style.display = 'block';
    signupBtn.onclick = () => signupModal.style.display = 'block';

    closeBtns.forEach(btn => {
        btn.onclick = function() {
            const modalId = this.getAttribute('data-modal');
            document.getElementById(modalId).style.display = 'none';
        };
    });

    window.onclick = (e) => {
        if (e.target.classList.contains('modal')) {
            e.target.style.display = 'none';
        }
    };
};

const setupLogoutHandler = () => {
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', () => {
            removeToken();
            updateUIAfterLogin();
            showAlert('Logged out successfully!', 'success');
        });
    }
};

// Alert System
const showAlert = (message, type) => {
    const alertDiv = document.createElement('div');
    alertDiv.className = `alert alert-${type}`;
    alertDiv.textContent = message;

    document.body.appendChild(alertDiv);

    setTimeout(() => {
        alertDiv.remove();
    }, 3000);
};

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  const loginBtn = document.getElementById('loginBtn');
  const signupBtn = document.getElementById('signupBtn');
  const loginModal = document.getElementById('loginModal');
  const signupModal = document.getElementById('signupModal');
  const loginForm = document.getElementById('loginForm');
  const signupForm = document.getElementById('signupForm');

  // Utility: Open modal
  function openModal(modal) {
    if (!modal) return;
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    const firstInput = modal.querySelector('input');
    if (firstInput) firstInput.focus();
  }

  // Utility: Close modal
  function closeModal(modal) {
    if (!modal) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  // Open modal on button click
  if (loginBtn) loginBtn.addEventListener('click', () => openModal(loginModal));
  if (signupBtn) signupBtn.addEventListener('click', () => openModal(signupModal));

  // Close modal on close button or cancel button
  document.querySelectorAll('.modal .close, .modal [data-modal]').forEach(btn => {
    btn.addEventListener('click', () => {
      const modal = btn.closest('.modal');
      closeModal(modal);
    });
  });

  // Close modal on outside click
  document.querySelectorAll('.modal').forEach(modal => {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal(modal);
    });
  });

  // Close modal on ESC key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeModal(loginModal);
      closeModal(signupModal);
    }
  });

  // localStorage helpers
  function getUsers() {
    try {
      return JSON.parse(localStorage.getItem('users') || '[]');
    } catch {
      return [];
    }
  }

  function saveUsers(users) {
    localStorage.setItem('users', JSON.stringify(users));
  }

  function getCurrentUser() {
    try {
      return JSON.parse(localStorage.getItem('currentUser') || 'null');
    } catch {
      return null;
    }
  }

  function setCurrentUser(user) {
    localStorage.setItem('currentUser', JSON.stringify(user));
  }

  function clearCurrentUser() {
    localStorage.removeItem('currentUser');
  }

  // Alert utility
  function showAlert(message, type = 'success') {
    const alertDiv = document.createElement('div');
    alertDiv.className = `alert alert-${type}`;
    alertDiv.textContent = message;
    alertDiv.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      padding: 12px 20px;
      border-radius: 8px;
      background: ${type === 'success' ? '#22c55e' : '#ef4444'};
      color: white;
      font-weight: 600;
      z-index: 2000;
      animation: slideIn 0.3s ease;
    `;
    document.body.appendChild(alertDiv);
    setTimeout(() => alertDiv.remove(), 3000);
  }

  // Update UI after login/logout
  function updateAuthUI() {
    const authButtons = document.querySelector('.auth-buttons');
    if (!authButtons) return;

    const user = getCurrentUser();

    if (user) {
      // Logged in
      authButtons.innerHTML = `
        <span style="font-weight:600;margin-right:8px;color:#0b1220">${user.name}</span>
        <button id="logoutBtn" class="auth-btn" style="background:transparent;color:#ef4444">Logout</button>
      `;
      document.getElementById('logoutBtn')?.addEventListener('click', () => {
        clearCurrentUser();
        updateAuthUI();
        showAlert('Logged out successfully!', 'success');
      });
    } else {
      // Not logged in
      authButtons.innerHTML = `
        <button id="loginBtn" class="auth-btn login">Login</button>
        <button id="signupBtn" class="auth-btn signup">Sign up</button>
      `;
      document.getElementById('loginBtn')?.addEventListener('click', () => openModal(loginModal));
      document.getElementById('signupBtn')?.addEventListener('click', () => openModal(signupModal));
    }
  }

  // Signup handler
  if (signupForm) {
    signupForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = (document.getElementById('signupName')?.value || '').trim();
      const email = (document.getElementById('signupEmail')?.value || '').trim().toLowerCase();
      const password = document.getElementById('signupPassword')?.value || '';
      const confirm = document.getElementById('confirmPassword')?.value || '';

      // Validation
      if (!name || !email || !password) {
        showAlert('Please fill all fields', 'error');
        return;
      }
      if (password.length < 6) {
        showAlert('Password must be at least 6 characters', 'error');
        return;
      }
      if (password !== confirm) {
        showAlert('Passwords do not match', 'error');
        return;
      }

      const users = getUsers();
      if (users.find(u => u.email === email)) {
        showAlert('Account with this email already exists', 'error');
        return;
      }

      // Create user
      users.push({ name, email, password });
      saveUsers(users);
      setCurrentUser({ name, email });

      showAlert(`Welcome, ${name}!`, 'success');
      signupForm.reset();
      closeModal(signupModal);
      updateAuthUI();
    });
  }

  // Login handler
  if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const email = (document.getElementById('loginEmail')?.value || '').trim().toLowerCase();
      const password = document.getElementById('loginPassword')?.value || '';

      // Validation
      if (!email || !password) {
        showAlert('Please enter email and password', 'error');
        return;
      }

      const users = getUsers();
      const user = users.find(u => u.email === email && u.password === password);

      if (!user) {
        showAlert('Invalid email or password', 'error');
        return;
      }

      // Login successful
      setCurrentUser({ name: user.name, email: user.email });
      showAlert(`Welcome back, ${user.name}!`, 'success');
      loginForm.reset();
      closeModal(loginModal);
      updateAuthUI();
    });
  }

  // Initialize UI on page load
  updateAuthUI();
});
