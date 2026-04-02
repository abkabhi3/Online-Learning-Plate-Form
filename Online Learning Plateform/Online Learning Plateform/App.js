// App.js

// Function to handle search
function handleSearch() {
    const searchValue = document.querySelector("input").value;
    if (searchValue.trim() === "") {
        alert("Please enter a courses name!");
    } else {
        alert("You searched for: " + searchValue);
    }
}

// Function to add interactivity to course cards
function setupCourseCards() {
    const courseCards = document.querySelectorAll('.card');
    courseCards.forEach(card => {
        card.addEventListener('click', () => {
            alert('You clicked on: ' + card.querySelector('p, P').innerText);
        });
    });
}

// Function to animate progress bar
function animateProgressBar() {
    const progressBar = document.querySelector('.progress');
    if (progressBar) {
        let width = 0;
        const target = 70; // percent
        const interval = setInterval(() => {
            if (width >= target) {
                clearInterval(interval);
            } else {
                width++;
                progressBar.style.width = width + '%';
            }
        }, 10);
    }
}

// Initialize all features
function initApp() {
    document.getElementById("searchBtn").addEventListener("click", handleSearch);
    setupCourseCards();
    animateProgressBar();
}

// Run initialization after DOM is loaded
document.addEventListener("DOMContentLoaded", initApp);