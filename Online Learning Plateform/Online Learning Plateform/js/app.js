// Check authentication status on page load
const checkAuth = () => {
    const token = localStorage.getItem('token');
    if (token) {
        // Update UI for logged-in state
        document.body.classList.add('logged-in');
        return true;
    } else {
        document.body.classList.remove('logged-in');
        return false;
    }
};

// Handle mobile menu
const setupMobileMenu = () => {
    const menuBtn = document.querySelector('.mobile-menu-btn');
    const nav = document.querySelector('nav');

    if (menuBtn) {
        menuBtn.addEventListener('click', () => {
            nav.classList.toggle('active');
        });
    }
};

// Scroll to top button
const setupScrollToTop = () => {
    const scrollBtn = document.createElement('button');
    scrollBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
    scrollBtn.className = 'scroll-to-top';
    document.body.appendChild(scrollBtn);

    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            scrollBtn.classList.add('show');
        } else {
            scrollBtn.classList.remove('show');
        }
    });

    scrollBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
};

// Page loading indicator
const setupLoadingIndicator = () => {
    document.addEventListener('readystatechange', (event) => {
        if (event.target.readyState === 'complete') {
            document.body.classList.remove('page-loading');
        } else {
            document.body.classList.add('page-loading');
        }
    });
};

// Initialize all general functionality
document.addEventListener('DOMContentLoaded', () => {
    checkAuth();
    setupMobileMenu();
    setupScrollToTop();
    setupLoadingIndicator();
});
