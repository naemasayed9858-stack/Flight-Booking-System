const forgotPasswordForm = document.getElementById("forgotPasswordForm");
const savedTheme = localStorage.getItem("theme");
if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
}
forgotPasswordForm.addEventListener("submit", async function (e) {
    e.preventDefault();
    const email = document.getElementById("email").value.trim();
    try {
        const response = await fetch("http://localhost:3000/users");
        const users = await response.json();
        const user = users.find(user => user.email.toLowerCase() === email.toLowerCase());
        if (!user) {
            alert("Email not found.");
            return;
        }
        localStorage.setItem("resetUserId", user._id);
        window.location.href = "./reset-password.html";
    }
    catch (error) {
        console.error(error);
        alert("Something went wrong. Please try again.");
    }
});