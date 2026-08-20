import { getDestinations } from "./data.js";
const darkMode = document.getElementById("themeBtn");
const ctfm = document.getElementById("cntfrm");
const cnto = document.getElementById("cntto");
const dpt = document.getElementById("dptr");
const swap = document.getElementById("swap");
let lg = document.getElementById("log");
const form = document.querySelector("form");
const optgroub = [...document.querySelectorAll("optgroup")];
const destinationsContainer = document.getElementById("destinationsContainer");
const destinationFilters = [...document.querySelectorAll(".dfitler")];
let user = localStorage.getItem("currentUser") || "";
let dateerr = document.getElementById("dateErr");
const toerr = document.getElementById("toErr");
let dfilter = [];
let mode = document.getElementById("styles");
(() => {
  if (user) {
    lg.textContent = "sign out";
    lg.classList.replace("btn-outline-success", "btn-outline-danger");
  }
})();

lg.addEventListener("click", () => {
  if (user) {
    user = "";
    localStorage.removeItem("currentUser");
    lg.textContent = "Login";
    lg.classList.replace("btn-outline-danger", "btn-outline-success");
  } else {
    location.href = "../html/login.html";
  }
});

function changeMode() {
  let theme = localStorage.getItem("theme");
  if (theme === "light") {
    mode.setAttribute("href", "../css/dark-mode.css");
    document
      .getElementById("themeIcon")
      .classList.replace("bi-moon-fill", "bi-brightness-high");
    localStorage.setItem("theme", "dark");
  } else {
    mode.setAttribute("href", "../css/index.css");
    document
      .getElementById("themeIcon")
      .classList.replace("bi-brightness-high", "bi-moon-fill");
    localStorage.setItem("theme", "light");
  }
}

(function getMode() {
  let theme = localStorage.getItem("theme");
  if (theme === "dark") {
    mode.setAttribute("href", "../css/dark-mode.css");
    document
      .getElementById("themeIcon")
      .classList.replace("bi-moon-fill", "bi-brightness-high");
  } else {
    mode.setAttribute("href", "../css/index.css");
    document
      .getElementById("themeIcon")
      .classList.replace("bi-brightness-high", "bi-moon-fill");
  }
})();

darkMode.addEventListener("click", changeMode);

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const today = new Date().toISOString().split("T")[0];
  if (!dpt.value || dpt.value < today) {
    dpt.style.outline = "1px solid red";
    dateErr.textContent = "Please select a valid future date.";
    return;
  }
  dpt.style.outline = "none";
  dateErr.textContent = "";

  if (ctfm.value === cnto.value) {
    cnto.style.outline = "1px solid red";
    toerr.textContent = "Departure and destination cannot be the same.";
    return;
  }
  cnto.style.outline = "none";
  const searchData = {
    from: ctfm.value,
    to: cnto.value,
    date: dpt.value,
  };
  localStorage.setItem("flight_search", JSON.stringify(searchData));
  window.location.href = "./flights.html";
});

swap.addEventListener("click", () => {
  [ctfm.value, cnto.value] = [cnto.value, ctfm.value];
});
async function getData() {
  try {
    dfilter = await getDestinations();
    for (const elm of dfilter) {
      const opt = document.createElement("option");
      opt.value = elm.name.toLowerCase();
      opt.textContent = elm.name;
      switch (elm.region.toLowerCase()) {
        case "europe":
          optgroub[0].appendChild(opt);
          optgroub[4].appendChild(opt.cloneNode(true));
          break;
        case "africa":
          optgroub[1].appendChild(opt);
          optgroub[5].appendChild(opt.cloneNode(true));
          break;
        case "asia":
          optgroub[2].appendChild(opt);
          optgroub[6].appendChild(opt.cloneNode(true));
          break;
        default:
          optgroub[3].appendChild(opt);
          optgroub[7].appendChild(opt.cloneNode(true));
      }
    }
    displayDestinations(dfilter);
  } catch (err) {
    console.log(err);
  }
}
function displayDestinations(data) {
  destinationsContainer.innerHTML = "";
  for (const elm of data) {
    destinationsContainer.innerHTML += `
      <div class="col-10 col-md-6 col-lg-3 flex-wrap fl">
        <div class="destination-card">
          <img
            src= "../images/destination/${elm.name.toLowerCase()}.jpg"
            alt="${elm.name}"
            loading="lazy"
            class="destination-image"
          >
          <div class="destination-body">
            <div class="d-flex justify-content-between flex-wrap align-items-center mb-3">
              <h3 class="destination-title mb-0">
                ${elm.name}
              </h3>
              <span class="destination-price">
                from $${elm.startingPrice}
              </span>
            </div>
            <p class="destination-description">
              ${elm.description}
            </p>
            <button
              class="destination-button"
              data-city="${elm.name.toLowerCase()}"
              data-id="${elm.id}"
            >
              View Flights
            </button>
          </div>
        </div>
      </div>
    `;
  }
  document.querySelectorAll(".destination-button").forEach((btn) => {
    btn.addEventListener("click", () => {
      const destinationData = {
        city: btn.dataset.city,
        id: btn.dataset.id,
      };
      localStorage.setItem("city_search", JSON.stringify(destinationData));
      window.location.href = "./flights.html";
    });
  });
}
destinationFilters.forEach((btn) => {
  btn.addEventListener("click", () => {
    destinationFilters.forEach((elm) => {
      elm.classList.remove("active");
    });
    btn.classList.add("active");
    const region = btn.dataset.region;
    const data =
      region === "all"
        ? dfilter
        : dfilter.filter((elm) => elm.region.toLowerCase() === region);
    displayDestinations(data);
  });
});
getData();