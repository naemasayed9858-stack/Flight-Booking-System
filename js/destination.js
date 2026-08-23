import { getDestinations } from "./data.js";

let dfilter = (await getDestinations()) || [];
const destContain = document.getElementById("destContain");
const destFilt = [...document.querySelectorAll(".dfitler")];

function displayDestinations(data) {
  destContain.innerHTML = "";
  for (const elm of data) {
    destContain.innerHTML += `
      <div class="col-10 col-md-6 col-lg-4 flex-wrap">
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
}

destContain.addEventListener("click", (e) => {
  const btn = e.target.closest(".destination-button");
  if (!btn) return;
  const destinationData = {
    to: btn.dataset.city,
    id: btn.dataset.id,
  };
  localStorage.setItem("flight_search", JSON.stringify(destinationData));
  window.location.href = "./flights.html";
});
destFilt.forEach((btn) => {
  btn.addEventListener("click", () => {
    destFilt.forEach((elm) => {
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
displayDestinations(dfilter);
