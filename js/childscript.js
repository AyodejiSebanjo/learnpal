        // Navigation
        const navItems = document.querySelectorAll('.nav-item');
        const pages = document.querySelectorAll('.page');

        navItems.forEach(item => {
            item.addEventListener('click', () => {
                const pageName = item.getAttribute('data-page');
                if (pageName) {
                    navigateTo(pageName);
                }
            });
        });

        function navigateTo(pageName) {
            // Update nav items
            navItems.forEach(item => item.classList.remove('active'));
            const activeNav = document.querySelector(`[data-page="${pageName}"]`);
            if (activeNav) {
                activeNav.classList.add('active');
            }

            // Update pages
            pages.forEach(page => page.classList.remove('active'));
            document.getElementById(pageName).classList.add('active');
        }

        function viewCourse(courseName) {
            document.getElementById('course-title').textContent = courseName;
            navigateTo('course-view');
        }

        function playLesson(lessonNumber) {
            navigateTo('lesson-player');
        }

        function previousLesson() {
            alert('Loading previous lesson...');
        }

        function nextLesson() {
            alert('Loading next lesson...');
        }

        function markComplete() {
            alert('Lesson marked as complete! 🎉');
        }

        function filterAssignments(type) {
            const tabs = document.querySelectorAll('.assignment-tabs .tab');
            tabs.forEach(tab => tab.classList.remove('active'));
            event.target.classList.add('active');
            
            // In a real app, this would filter the assignments
            alert(`Showing ${type} assignments`);
        }

        function submitAssignment(id) {
            navigateTo('assignment-submission');
        }

        function switchSubmissionType(type) {
            const textSubmission = document.getElementById('text-submission');
            const fileSubmission = document.getElementById('file-submission');
            const tabs = document.querySelectorAll('.submission-form .tab');
            
            tabs.forEach(tab => tab.classList.remove('active'));
            event.target.classList.add('active');
            
            if (type === 'text') {
                textSubmission.style.display = 'block';
                fileSubmission.style.display = 'none';
            } else {
                textSubmission.style.display = 'none';
                fileSubmission.style.display = 'block';
            }
        }

        function confirmSubmit() {
            if (confirm('Are you sure you want to submit this assignment? You cannot edit it after submission.')) {
                alert('Assignment submitted successfully! 🎉');
                navigateTo('assignments');
            }
        }

        // File upload preview
        document.getElementById('file-input').addEventListener('change', function(e) {
            if (e.target.files.length > 0) {
                const fileName = e.target.files[0].name;
                document.querySelector('.file-upload').innerHTML = `
                    <input type="file" id="file-input">
                    ✅<br>
                    File selected: ${fileName}<br>
                    <small>Click to change file</small>
                `;
            }
        });