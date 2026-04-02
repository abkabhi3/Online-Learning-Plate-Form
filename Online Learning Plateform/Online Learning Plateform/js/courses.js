import { coursesAPI } from './api.js';

// DOM Elements
const courseGrid = document.querySelector('.course-grid');
const searchInput = document.querySelector('.search-input');
const searchBtn = document.getElementById('searchBtn');

// Course Loading and Display
const loadCourses = async () => {
    try {
        const response = await coursesAPI.getAllCourses();
        if (response.success) {
            displayCourses(response.data);
        } else {
            showAlert('Failed to load courses', 'error');
        }
    } catch (error) {
        console.error('Error loading courses:', error);
        showAlert('Error loading courses', 'error');
    }
};

const displayCourses = (courses) => {
    if (!courseGrid) return;

    courseGrid.innerHTML = courses.map(course => `
        <div class="course-card" data-course-id="${course._id}">
            <div class="course-image">
                <img src="${course.imageUrl || 'default-course-image.jpg'}" alt="${course.title}">
                <span class="course-badge">${course.minimumSkill}</span>
            </div>
            <div class="course-content">
                <h3>${course.title}</h3>
                <p>${course.description}</p>
                <div class="course-meta">
                    <span><i class="fas fa-clock"></i> ${course.weeks} weeks</span>
                    <span><i class="fas fa-graduation-cap"></i> ${course.minimumSkill}</span>
                </div>
                <div class="course-price">
                    <span class="price-tag">$${course.tuition}</span>
                    ${course.scholarshipAvailable ? '<span class="scholarship-badge">Scholarship Available</span>' : ''}
                </div>
                <button class="enroll-btn" onclick="enrollInCourse('${course._id}')">
                    Enroll Now
                </button>
            </div>
        </div>
    `).join('');
};

// Search Functionality
const setupSearch = () => {
    if (!searchInput || !searchBtn) return;

    searchBtn.addEventListener('click', performSearch);
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            performSearch();
        }
    });
};

const performSearch = () => {
    const searchTerm = searchInput.value.toLowerCase();
    const courseCards = document.querySelectorAll('.course-card');

    courseCards.forEach(card => {
        const title = card.querySelector('h3').textContent.toLowerCase();
        const description = card.querySelector('p').textContent.toLowerCase();
        const isVisible = title.includes(searchTerm) || description.includes(searchTerm);
        card.style.display = isVisible ? 'flex' : 'none';
    });
};

// Course Enrollment
const enrollInCourse = async (courseId) => {
    const token = localStorage.getItem('token');
    if (!token) {
        showAlert('Please login to enroll in courses', 'error');
        document.getElementById('loginModal').style.display = 'block';
        return;
    }

    try {
        const response = await fetch(`http://localhost:5000/api/v1/courses/${courseId}/enroll`, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
            }
        });

        const data = await response.json();
        if (data.success) {
            showAlert('Successfully enrolled in the course!', 'success');
        } else {
            showAlert(data.error, 'error');
        }
    } catch (error) {
        console.error('Enrollment error:', error);
        showAlert('Failed to enroll in the course', 'error');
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
    loadCourses();
    setupSearch();
});
