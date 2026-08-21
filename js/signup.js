let registerForm = document.getElementById("registerForm");
let password = document.getElementById("password");
let confirmPassword = document.getElementById("confirmPassword");
let showPassword = document.getElementById("showPassword");
let showConfirmPassword = document.getElementById("showConfirmPassword");
let id = document.getElementById("id");
let themeToggle = document.getElementById("theme-toggle");
let themeIcon = themeToggle.querySelector("i");
let savedTheme = localStorage.getItem("theme");
const navbar = document.getElementById("navbar");
showPassword.addEventListener("click", function () {
    let icon = showPassword.querySelector("i");
    if (password.type === "password") {
        password.type = "text";
        icon.classList.remove("fa-eye");
        icon.classList.add("fa-eye-slash");
    }
    else {
        password.type = "password";
        icon.classList.remove("fa-eye-slash");
        icon.classList.add("fa-eye");
    }
});
showConfirmPassword.addEventListener("click", function () {
    let icon = showConfirmPassword.querySelector("i");
    if (confirmPassword.type === "password") {
        confirmPassword.type = "text";
        icon.classList.remove("fa-eye");
        icon.classList.add("fa-eye-slash");
    }
    else {
        confirmPassword.type = "password";
        icon.classList.remove("fa-eye-slash");
        icon.classList.add("fa-eye");
    }
});
registerForm.addEventListener("submit", async function (e) {
    e.preventDefault();
    let firstName = document.getElementById("firstName");
    let lastName = document.getElementById("lastName");
    let email = document.getElementById("email");
    let phone = document.getElementById("phone");
    let nationality = document.getElementById("nationality");
    let terms = document.getElementById("terms");
    document.getElementById("firstNameError").textContent = "";
    document.getElementById("lastNameError").textContent = "";
    document.getElementById("emailError").textContent = "";
    document.getElementById("passwordError").textContent = "";
    document.getElementById("confirmPasswordError").textContent = "";
    document.getElementById("phoneError").textContent = "";
    document.getElementById("nationalityError").textContent = "";
    document.getElementById("termsError").textContent = "";
    document.getElementById("idError").textContent = "";
    if (id.value.trim() === "") {
        document.getElementById("idError").textContent = "ID is required.";
        return;
    }
    if (firstName.value.trim() === "") {
        document.getElementById("firstNameError").textContent = "First name is required.";
        return;
    }
    if (lastName.value.trim() === "") {
        document.getElementById("lastNameError").textContent = "Last name is required.";
        return;
    }
    let emailPattern = /^[a-zA-Z0-9._%+-]{4,}@(gmail|yahoo|hotmail)\.com$/;
    if (email.value.trim() === "") {
        document.getElementById("emailError").textContent = "Email is required.";
        return;
    }
    if (!emailPattern.test(email.value)) {
        document.getElementById("emailError").textContent = "Invalid email address.";
        return;
    }
    let passwordPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;
    if (password.value === "") {
        document.getElementById("passwordError").textContent = "Password is required.";
        return;
    }
    if (!passwordPattern.test(password.value)) {
        document.getElementById("passwordError").textContent = "Password must contain at least 8 characters, one uppercase letter, one lowercase letter and one number.";
        return;
    }
    if (confirmPassword.value === "") {
        document.getElementById("confirmPasswordError").textContent = "Please confirm your password.";
        return;
    }
    if (password.value !== confirmPassword.value) {
        document.getElementById("confirmPasswordError").textContent = "Passwords do not match.";
        return;
    }
    let phonePattern = /^01[0125][0-9]{8}$/;
    if (phone.value.trim() === "") {
        document.getElementById("phoneError").textContent = "Phone number is required.";
        return;
    }
    if (!phonePattern.test(phone.value)) {
        document.getElementById("phoneError").textContent = "Invalid phone number.";
        return;
    }
    if (nationality.value === "") {
        document.getElementById("nationalityError").textContent = "Please select your nationality.";
        return;
    }
    if (!terms.checked) {
        document.getElementById("termsError").textContent = "Please accept the terms.";
        return;
    }
    try {
        let response = await fetch("http://localhost:3000/users");
        let users = await response.json();
        let emailExists = users.some(function (user) {
            return (user.email.toLowerCase() === email.value.toLowerCase());
        });
        if (emailExists) {
            document.getElementById("emailError").textContent = "This email already exists.";
            return;
        }
        let idExists = users.some(function (user) {
            return user._id == id.value;
        });
        if (idExists) {
            document.getElementById("idError").textContent = "This ID already exists.";
            return;
        }
        let newUser = {
            _id: id.value,
            firstName: firstName.value.trim(),
            lastName: lastName.value.trim(),
            email: email.value.trim(),
            password: password.value,
            phone: phone.value.trim(),
            nationality: nationality.value
        };
        localStorage.setItem("currentUser", JSON.stringify(newUser));
        let createResponse = await fetch("http://localhost:3000/users",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(newUser)
            }
        );
        if (createResponse.ok) {
            window.location.href = "login.html";
        }
    }
    catch {
        document.getElementById("emailError").textContent = "Something went wrong.";
    }
}
);
if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
    themeIcon.classList.remove("fa-moon");
    themeIcon.classList.add("fa-sun");
}
themeToggle.addEventListener("click", function () {
    document.body.classList.toggle("dark-mode");
    if (document.body.classList.contains("dark-mode")) {
        localStorage.setItem("theme", "dark");
        themeIcon.classList.remove("fa-moon");
        themeIcon.classList.add("fa-sun");
    } else {
        localStorage.setItem("theme", "light");
        themeIcon.classList.remove("fa-sun");
        themeIcon.classList.add("fa-moon");
    }
});
window.addEventListener("scroll", function () {
    if (window.scrollY > 50) {
        navbar.classList.add("scrolled");
    } else {
        navbar.classList.remove("scrolled");
    }
});
