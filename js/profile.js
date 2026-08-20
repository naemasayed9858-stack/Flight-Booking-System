document.addEventListener('DOMContentLoaded', () => {
    // 1. Theme Toggle Functionality
    const themeToggleBtn = document.getElementById('theme-toggle');
    const themeIcon = themeToggleBtn.querySelector('i');

    themeToggleBtn.addEventListener('click', () => {
        document.body.classList.toggle('dark-theme');
        
        if (document.body.classList.contains('dark-theme')) {
            themeIcon.className = 'fa-regular fa-sun';
        } else {
            themeIcon.className = 'fa-regular fa-moon';
        }
    });

    // 2. Avatar Preview Image Upload
    const imageInput = document.getElementById('image-upload');
    const profileImg = document.getElementById('profile-img');

    imageInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = function(event) {
                profileImg.src = event.target.result;
            };
            reader.readAsDataURL(file);
        }
    });

    // 3. Form Submission & Name Dynamic Update
    const profileForm = document.getElementById('profile-form');
    const fullNameInput = document.getElementById('full-name');
    const displayName = document.getElementById('display-name');

    profileForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Update display name dynamically
        displayName.textContent = fullNameInput.value;

        alert('Profile updated successfully!');
    });
});