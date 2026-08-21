import { getDestinations } from "./data.js";
const ctfm = document.getElementById("cntfrm");
const cnto = document.getElementById("cntto");
const dpt = document.getElementById("dptr");
const swap = document.getElementById("swap");
const form = document.querySelector("form");
const optgroub = [...document.querySelectorAll("optgroup")];
let dateerr = document.getElementById("dateErr");
const toerr = document.getElementById("toErr");
let dfilter = [];
const destContain = document.getElementById("destContain");
const sections = document.querySelectorAll(
  ".hero-1, .hero-2, .hero-3, .hero-4, .hero-5",
);
sections[0].classList.add("visible");
window.addEventListener("scroll", () => {
  sections.forEach((section) => {
    if (window.scrollY >= section.offsetTop - window.innerHeight / 2) {
      section.classList.add("visible");
    }
  });
});
(async function getData() {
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
})();

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const today = new Date().toISOString().split("T")[0];

  if (ctfm.value === cnto.value && (!dpt.value || dpt.value < today)) {
    dpt.style.outline = "1px solid red";
    dateErr.textContent = "Please select a valid future date.";
    cnto.style.outline = "1px solid red";
    toerr.textContent = "Departure and destination cannot be the same.";
    cnto.style.outline = "none";
    return;
  }
  if (!dpt.value || dpt.value < today) {
    dpt.style.outline = "1px solid red";
    dateErr.textContent = "Please select a valid future date.";
    toerr.textContent = "";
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
  toerr.textContent = "";
  const searchData = {
    from: ctfm.value,
    to: cnto.value,
    date: dpt.value,
  };

  // localStorage.setItem("flight_search", JSON.stringify(searchData));
  window.location.href = `./flights.html?from=${ctfm.value}&to=${cnto.value}`;
});
swap.addEventListener("click", () => {
  [ctfm.value, cnto.value] = [cnto.value, ctfm.value];
});
function getRandom() {
  return Math.round(Math.random() * 11);
}

const imgUniq = [];

function displayDestinations(data) {
  destContain.innerHTML = "";
  for (let i = 0; i < 4; i++) {
    let elm = data[getRandom()];
    if (imgUniq.includes(elm)) {
      i--;
      continue;
    }
    imgUniq.push(elm);
    destContain.innerHTML += `
      <div class="col-10 col-md-6 col-lg-3 flex-wrap">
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
