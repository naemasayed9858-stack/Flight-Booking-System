// const currentUser = localStorage.getItem("currentUser");
// if (!currentUser) {
//     alert("You must log in first.");
//     window.location.href = "../html/login.html";
// } else {
const navbar = document.getElementById("navbar");
const themeToggle = document.getElementById("theme-toggle");
const themeIcon = themeToggle
    ? themeToggle.querySelector("i")
    : null;
const savedTheme = localStorage.getItem("theme");
if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
    if (themeIcon) {
        themeIcon.classList.remove("fa-moon");
        themeIcon.classList.add("fa-sun");
    }
}
if (themeToggle) {
    themeToggle.addEventListener("click", function () {
        document.body.classList.toggle("dark-mode");
        if (document.body.classList.contains("dark-mode")) {
            localStorage.setItem("theme", "dark");
            if (themeIcon) {
                themeIcon.classList.remove("fa-moon");
                themeIcon.classList.add("fa-sun");
            }
        } else {
            localStorage.setItem("theme", "light");
            if (themeIcon) {
                themeIcon.classList.remove("fa-sun");
                themeIcon.classList.add("fa-moon");
            }
        }
    });
}
function logout() {
    localStorage.removeItem("currentUser");
    window.location.href = "../html/login.html";
}
const desktopLogout = document.getElementById("desktopLogout");
const mobileLogout = document.getElementById("mobileLogout");
if (desktopLogout) {
    desktopLogout.addEventListener("click", logout);
}
if (mobileLogout) {
    mobileLogout.addEventListener("click", function (e) {
        e.preventDefault();
        logout();
    });
}
document.body.classList.add("page-ready");
window.addEventListener("scroll", function () {
    if (window.scrollY > 50) {
        navbar.classList.add("scrolled");
    } else {
        navbar.classList.remove("scrolled");
    }
});
// }