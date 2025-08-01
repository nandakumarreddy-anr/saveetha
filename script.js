// Login Functionality
document.getElementById('loginForm')?.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const studentName = document.getElementById('studentName').value;
    const password = document.getElementById('password').value;
    
    // Simple validation
    if (studentName.trim() === '' || password.trim() === '') {
        alert('Please enter both name and password');
        return;
    }
    
    // Store the student name in localStorage
    localStorage.setItem('studentName', studentName);
    
    // Redirect to home page
    window.location.href = 'home.html';
});

// Dashboard Functionality
document.addEventListener('DOMContentLoaded', function() {
    // Display student name if on home page
    if (document.getElementById('displayName')) {
        const studentName = localStorage.getItem('studentName') || 'Student';
        document.getElementById('displayName').textContent = studentName;
    }
    
    // Menu toggle functionality
    const menuToggle = document.getElementById('menuToggle');
    const sidebar = document.getElementById('sidebar');
    const mainContent = document.getElementById('mainContent');
    
    if (menuToggle && sidebar && mainContent) {
        menuToggle.addEventListener('click', function() {
            sidebar.classList.toggle('active');
            mainContent.classList.toggle('shifted');
        });
    }
    
    // Navigation links
    const homeLink = document.getElementById('homeLink');
    const cgpaLink = document.getElementById('cgpaLink');
    const attendanceLink = document.getElementById('attendanceLink');
    const logoutLink = document.getElementById('logoutLink');
    
    const welcomeMessage = document.querySelector('.welcome-message');
    const cgpaCalculator = document.getElementById('cgpaCalculator');
    const attendanceCalculator = document.getElementById('attendanceCalculator');
    
    if (homeLink) {
        homeLink.addEventListener('click', function(e) {
            e.preventDefault();
            welcomeMessage.style.display = 'block';
            cgpaCalculator.style.display = 'none';
            attendanceCalculator.style.display = 'none';
        });
    }
    
    if (cgpaLink) {
        cgpaLink.addEventListener('click', function(e) {
            e.preventDefault();
            welcomeMessage.style.display = 'none';
            cgpaCalculator.style.display = 'block';
            attendanceCalculator.style.display = 'none';
        });
    }
    
    if (attendanceLink) {
        attendanceLink.addEventListener('click', function(e) {
            e.preventDefault();
            welcomeMessage.style.display = 'none';
            cgpaCalculator.style.display = 'none';
            attendanceCalculator.style.display = 'block';
        });
    }
    
    if (logoutLink) {
        logoutLink.addEventListener('click', function(e) {
            e.preventDefault();
            localStorage.removeItem('studentName');
            window.location.href = 'index.html';
        });
    }
    
    // CGPA Calculator Functionality
    const calculateCGPABtn = document.getElementById('calculateCGPA');
    
    if (calculateCGPABtn) {
        calculateCGPABtn.addEventListener('click', function() {
            const totalSubjects = parseInt(document.getElementById('totalSubjects').value);
            const sGrades = parseInt(document.getElementById('sGrades').value);
            const aGrades = parseInt(document.getElementById('aGrades').value);
            const bGrades = parseInt(document.getElementById('bGrades').value);
            const cGrades = parseInt(document.getElementById('cGrades').value);
            const dGrades = parseInt(document.getElementById('dGrades').value);
            const eGrades = parseInt(document.getElementById('eGrades').value);
            
            // Validate inputs
            if (isNaN(totalSubjects) || totalSubjects <= 0) {
                alert('Please enter a valid number of subjects');
                return;
            }
            
            const totalEnteredGrades = sGrades + aGrades + bGrades + cGrades + dGrades + eGrades;
            
            if (totalEnteredGrades !== totalSubjects) {
                alert(`You entered grades for ${totalEnteredGrades} subjects, but specified ${totalSubjects} subjects. Please check your inputs.`);
                return;
            }
            
            // Calculate CGPA
            const totalPoints = (sGrades * 10) + (aGrades * 9) + (bGrades * 8) + 
                               (cGrades * 7) + (dGrades * 6) + (eGrades * 5);
            const cgpa = totalPoints / totalSubjects;
            
            // Display results
            document.getElementById('cgpaResult').innerHTML = `
                <strong>Your CGPA:</strong> ${cgpa.toFixed(2)}
            `;
            
            document.getElementById('gradeSummary').innerHTML = `
                <strong>Grade Summary:</strong><br>
                S Grades: ${sGrades}<br>
                A Grades: ${aGrades}<br>
                B Grades: ${bGrades}<br>
                C Grades: ${cGrades}<br>
                D Grades: ${dGrades}<br>
                E Grades: ${eGrades}<br>
                <strong>Total Subjects:</strong> ${totalSubjects}
            `;
        });
    }
    
    // Attendance Calculator Functionality
    const calculateAttendanceBtn = document.getElementById('calculateAttendance');
    
    if (calculateAttendanceBtn) {
        calculateAttendanceBtn.addEventListener('click', function() {
            const attended = parseFloat(document.getElementById('classesAttended').value);
            const conducted = parseFloat(document.getElementById('classesConducted').value);
            
            if (isNaN(attended) || isNaN(conducted) || conducted <= 0 || attended < 0 || attended > conducted) {
                document.getElementById('attendanceResult').innerHTML = 'Please enter valid numbers';
                return;
            }
            
            const percentage = (attended / conducted) * 100;
            document.getElementById('attendanceResult').innerHTML = `
                <strong>Attendance Percentage:</strong> ${percentage.toFixed(2)}%<br>
                <strong>Classes Attended:</strong> ${attended}<br>
                <strong>Classes Conducted:</strong> ${conducted}
            `;
        });
    }
});