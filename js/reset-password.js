const resetPasswordForm = document.getElementById("resetPasswordForm");
const savedTheme = localStorage.getItem("theme");
if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
}
const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d).{8,}$/;
resetPasswordForm.addEventListener("submit", async function (e) {
    e.preventDefault();
    const newPassword = document.getElementById("newPassword").value;
    const confirmPassword = document.getElementById("confirmPassword").value;
    if (!passwordRegex.test(newPassword)) {
        alert(
            "Password must contain:\n" +
            "- At least 8 characters\n" +
            "- One uppercase letter\n" +
            "- One lowercase letter\n" +
            "- One number\n" +
            "- One special character"
        );
        return;
    }
    if (newPassword !== confirmPassword) {
        alert("Password and Confirm Password do not match.");
        return;
    }
    const userId = localStorage.getItem("resetUserId");
    if (!userId) {
        alert("Something went wrong. Please try again.");
        window.location.href = "./forgot-password.html";
        return;
    }
    try {
        const response = await fetch(
            `http://localhost:3000/users/${userId}`
        );
        if (!response.ok) {
            throw new Error("User not found");
        }
        const user = await response.json();
        user.password = newPassword;
        const updateResponse = await fetch(
            `http://localhost:3000/users/${userId}`,
            {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(user)
            }
        );
        if (!updateResponse.ok) {
            throw new Error("Failed to update password");
        }
        localStorage.removeItem("resetUserId");
        alert("Password changed successfully!");
        window.location.href = "./login.html";
    }
    catch (error) {
        console.error(error);
        alert("Something went wrong. Please try again.");
    }
});