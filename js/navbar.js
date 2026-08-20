// ===============================
// Login / Logout
// ===============================

let currentUser =
  localStorage.getItem("currentUser");

const desktopLogout =
  document.getElementById("desktopLogout");

const mobileLogout =
  document.getElementById("mobileLogout");


// ===============================
// Logout
// ===============================

function logout() {

  localStorage.removeItem("currentUser");

  window.location.href =
    "../html/login.html";
}


// ===============================
// Desktop Logout
// ===============================

if (desktopLogout) {

  desktopLogout.addEventListener(
    "click",
    logout
  );

}


// ===============================
// Mobile Logout
// ===============================

if (mobileLogout) {

  mobileLogout.addEventListener(
    "click",
    function (e) {

      e.preventDefault();

      logout();

    }
  );

}


// ===============================
// Theme
// ===============================

const themeToggle =
  document.getElementById("theme-toggle");

if (themeToggle) {

  const themeIcon =
    themeToggle.querySelector("i");


  const savedTheme =
    localStorage.getItem("theme");


  // Load saved theme

  if (savedTheme === "dark") {

    document.body.classList.add(
      "dark-mode"
    );

    if (themeIcon) {

      themeIcon.classList.remove(
        "fa-moon"
      );

      themeIcon.classList.add(
        "fa-sun"
      );

    }

  }


  // Toggle theme

  themeToggle.addEventListener(
    "click",
    function () {

      document.body.classList.toggle(
        "dark-mode"
      );


      if (
        document.body.classList.contains(
          "dark-mode"
        )
      ) {

        localStorage.setItem(
          "theme",
          "dark"
        );


        if (themeIcon) {

          themeIcon.classList.remove(
            "fa-moon"
          );

          themeIcon.classList.add(
            "fa-sun"
          );

        }

      } else {

        localStorage.setItem(
          "theme",
          "light"
        );


        if (themeIcon) {

          themeIcon.classList.remove(
            "fa-sun"
          );

          themeIcon.classList.add(
            "fa-moon"
          );

        }

      }

    }
  );

}

// ===============================
// Page Ready
// ===============================

document.addEventListener(
  "DOMContentLoaded",
  () => {

    document.body.classList.add(
      "page-ready"
    );

  }
);