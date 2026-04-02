// API configuration and endpoints
const API_URL = 'http://localhost:5000/api/v1';

// Auth API calls
export const authAPI = {
    login: async (email, password) => {
        try {
            const response = await fetch(`${API_URL}/auth/login`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ email, password }),
            });
            return await response.json();
        } catch (error) {
            console.error('Login error:', error);
            throw error;
        }
    },

    register: async (userData) => {
        try {
            const response = await fetch(`${API_URL}/auth/register`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(userData),
            });
            return await response.json();
        } catch (error) {
            console.error('Registration error:', error);
            throw error;
        }
    }
};

// Courses API calls
export const coursesAPI = {
    getAllCourses: async () => {
        try {
            const response = await fetch(`${API_URL}/courses`);
            return await response.json();
        } catch (error) {
            console.error('Error fetching courses:', error);
            throw error;
        }
    },

    getCourseById: async (courseId) => {
        try {
            const response = await fetch(`${API_URL}/courses/${courseId}`);
            return await response.json();
        } catch (error) {
            console.error('Error fetching course:', error);
            throw error;
        }
    },

    createCourse: async (courseData, token) => {
        try {
            const response = await fetch(`${API_URL}/courses`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify(courseData),
            });
            return await response.json();
        } catch (error) {
            console.error('Error creating course:', error);
            throw error;
        }
    }
};
