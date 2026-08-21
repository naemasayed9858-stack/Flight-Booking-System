// ===============================
// Login / Logout
// ===============================

const authBtn = document.getElementById("auth-btn");
let profile = document.getElementsByClassName("nav-link")[3];
const currentUser = localStorage.getItem("currentUser");

(function updateAuthButton() {
  if (currentUser) {
    authBtn.textContent = "Logout";
    authBtn.style.backgroundColor= "rgb(234, 67, 67)";
    authBtn.style.color= "white";
    authBtn.style.outline= "none";
    profile.style.display = "inline-block";
  } else {
    authBtn.textContent = "Login";
    profile.style.display = "none";
  }
})();

try {
  authBtn.addEventListener("click", () => {
    if (currentUser) {
      localStorage.removeItem("currentUser");
    }
    window.location.href = "../html/login.html";
  });
} catch (err) {
  console.log(err.messege);
}

// ===============================
// Theme
// ===============================

const themeToggle = document.getElementById("theme-toggle");

try {
  const themeIcon = themeToggle.querySelector("i");
  const savedTheme = localStorage.getItem("theme");
  if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
    themeIcon.classList.remove("fa-moon");
    themeIcon.classList.add("fa-sun");
  }

  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
    const isDark = document.body.classList.contains("dark-mode");
    localStorage.setItem("theme", isDark ? "dark" : "light");
    themeIcon.classList.toggle("fa-moon", !isDark);
    themeIcon.classList.toggle("fa-sun", isDark);
  });
} catch (err) {
  console.log(err.messege);
}
// ===============================
// Page Ready
// ===============================

document.addEventListener("DOMContentLoaded", () => {
  document.body.classList.add("page-ready");
});
