// Login functionality
document.getElementById('login-form')?.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const email = e.target.querySelector('input[type="email"]').value;
    const password = e.target.querySelector('input[type="password"]').value;
    
    // Mock authentication (replace with actual API call)
    authenticateUser(email, password);
});

function authenticateUser(email, password) {
    // This would be an API call in production
    // For now, mock based on email
    
    const mockUsers = {
        'student@example.com': { role: 'student', name: 'John Doe' },
        'parent@example.com': { role: 'parent', name: 'Jane Doe' },
        'teacher@example.com': { role: 'teacher', name: 'Mr. Smith' },
        'admin@example.com': { role: 'admin', name: 'Admin User' }
    };
    
    const user = mockUsers[email];
    
    if (user) {
        // Store user session
        sessionStorage.setItem('user', JSON.stringify(user));
        
        // Redirect to appropriate dashboard
        redirectToDashboard(user.role);
    } else {
        alert('Invalid credentials');
    }
}

function redirectToDashboard(role) {
    const dashboards = {
        'student': 'student-dashboard.html',
        'parent': 'parent-dashboard.html',
        'teacher': 'teacher-dashboard.html',
        'admin': 'admin-dashboard.html'
    };
    
    window.location.href = dashboards[role];
}

// Check if user is logged in
function checkAuth() {
    const user = sessionStorage.getItem('user');
    if (!user && !window.location.pathname.includes('index.html')) {
        window.location.href = 'index.html';
    }
    return JSON.parse(user);
}

// Logout function
function logout() {
    sessionStorage.removeItem('user');
    window.location.href = 'index.html';
}