function parseDurationToMinutes(durationStr) {
  let hours = 0;
  let minutes = 0;

  const hoursMatch = durationStr.match(/\d+\s*h/);

  if (hoursMatch) {
    hours = parseInt(hoursMatch[0]);
  }

  const minutesMatch = durationStr.match(/\d+\s*m/);

  if (minutesMatch) {
    minutes = parseInt(minutesMatch[0]);
  }

  return hours * 60 + minutes;
}


// ====================
// Price Range
// ====================

const rangeInput = document.getElementById("price-range");
const rangeBubble = document.getElementById("rangeBubble");

function updateBubble() {
  const val = Number(rangeInput.value);
  const min = Number(rangeInput.min) || 0;
  const max = Number(rangeInput.max) || 100;

  const newPosition = ((val - min) * 100) / (max - min);

  rangeBubble.textContent = `$${val}`;
  rangeBubble.style.left = `${newPosition}%`;
}
rangeInput.addEventListener("input", updateBubble);
updateBubble();


// ====================
// Get Elements
// ====================

const sortSelector = document.getElementById("sort");
const flightsContainer =document.getElementsByClassName("flights-container")[0];
const destination = document.getElementById("destination");
const airlinesSelector =document.querySelectorAll(".Airline-Selector")[0];
const priceRange = document.getElementById("price-range");


// ====================
// Get Search Data
// ====================

const index_data =JSON.parse(localStorage.getItem("city_search"));

const params =new URLSearchParams(window.location.search);
const from = params.get("from");
const to = params.get("to");
console.log("From:", from);
console.log("To:", to);


// ====================
// Fetch Data
// ====================

fetch("../data.json")
  .then((response) => response.json())
  .then((data) => {

    const Wholeflights = data.flights;
    const airlines = data.airlines;

    // This will contain the flights
    // according to the original search
    let Allflights = [];

    // This will contain the flights
    // after applying filters
    let filteredFlights = [];
    // ====================
    // Determine Search Type
    // ====================

    if (from && to) {

      // Search came from URL
      Allflights = Wholeflights.filter(
        (flight) =>flight.from.city.toLowerCase() === from.toLowerCase() &&flight.to.city.toLowerCase() === to.toLowerCase()
      );

    } else if (index_data) {

      // Search came from localStorage
      Allflights = Wholeflights.filter(
        (flight) =>flight.to.city.toLowerCase() ===index_data.city.toLowerCase()
      );
      destination.innerHTML = index_data.city;
    }
    // ====================
    // Prepare Airlines Selector
    // ====================

    for (const airline of airlines) {
      const option = document.createElement("option");
      option.innerHTML = airline.name;
      option.value = airline.id;

      airlinesSelector.appendChild(option);
    }


    // ====================
    // Filter Events
    // ====================

    airlinesSelector.addEventListener("change", function () {
      applyFilters();
    });
    priceRange.addEventListener("change", function () {
      applyFilters();
    });
    let selectedStops = [];
    const stops =document.querySelectorAll(".form-check-input");

    stops.forEach((stop) => {stop.addEventListener("change", function () {
        const checked =document.querySelectorAll(".form-check-input:checked")
        selectedStops =Array.from(checked,(checkbox) => checkbox.value)
        applyFilters();
      });

    });


    sortSelector.addEventListener("change", function () {
      applyFilters();
    });


    // ====================
    // Apply Filters
    // ====================

    function applyFilters() {

      filteredFlights = Allflights.filter((flight) => {
        const selectedPrice = priceRange.value;
        const selectedAirline =airlinesSelector.value;
        const matchPrice =flight.price <= selectedPrice;
        const matchAirline =selectedAirline === "All" ||flight.airlineId == selectedAirline;

        const matchStops =selectedStops.length === 0 ||selectedStops.includes( String(flight.stops));

        return (matchPrice &&matchAirline &&matchStops );
      });


      // ====================
      // Sorting
      // ====================

      const sortValue = sortSelector.value;
      if (sortValue === "cheapest") {
        filteredFlights.sort(
          (a, b) => a.price - b.price );

      } else if (sortValue === "fastest") {

        filteredFlights.sort((a, b) => {return (parseDurationToMinutes(a.duration) -parseDurationToMinutes(b.duration));

        });
      }


      // ====================
      // Render
      // ====================

      renderFlights(filteredFlights);
    }


    // ====================
    // Render Flights
    // ====================

    function renderFlights(filteredFlights) {

      if (filteredFlights.length === 0) {

        flightsContainer.innerHTML = `
          <div class="empty-state text-center py-5">

            <img
              src="../images/empty-state.png"
              alt="No flights found"
              class="empty-state-img"
            >

            <h2 class="mt-4">
              No flights found
            </h2>

            <p class="text-secondary">
              We couldn't find any flights matching
              your filters.
              Try adjusting your filters and search again.
            </p>

          </div>
        `;

        return;
      }


      flightsContainer.innerHTML = "";


      for (const flight of filteredFlights) {

        console.log(flight);

        const airline =airlines.find((i) => i.id == flight.airlineId);

        const airlineName = airline.name;
        const airlineLogo = airline.logo;
        const flightCard =document.createElement("div");
        flightCard.classList.add("flight-card");
        flightCard.innerHTML = `

          <div class="up d-flex align-items-center mt-0">

            <div class="left">

              <div
                class="logo"
                style="background-image: url(${airlineLogo});">
              </div>

              <div
                class="d-flex flex-column justify-content-center pt-3 ps-2">

                <p class="Airline-name m-0">
                  ${airlineName}
                </p>

                <p class="stops m-0">
                  ${flight.stopLabel}
                </p>

              </div>

            </div>


            <div class="price ms-auto">
              <span class="currency">$</span>
              ${flight.price}
            </div>

          </div>


          <div
            class="down d-flex gap-2 justify-content-between align-items-center mt-3">

            <div class="d1">

              <div class="start">
                ${flight.departureTime}
              </div>

              <div class="from">
                ${flight.from.city}
              </div>

            </div>


            <div class="line"></div>


            <div
              class="d2"
              style="text-align: center;">

              <div class="icon">
                ✈️
              </div>

              <div
                class="duration d-flex align-item-center gap-1">

                <span class="material-symbols-outlined">
                  schedule
                </span>

                ${flight.duration}

              </div>

            </div>


            <div class="line"></div>


            <div class="d3">

              <div class="end">
                ${flight.arrivalTime}
              </div>

              <div class="to">
                ${flight.to.city}
              </div>

            </div>


            <button class="view-details"onclick="viewDetails(${flight.id})">View Details </button>

          </div>
        `;
        flightsContainer.appendChild(flightCard);
      }
    }


    // ====================
    // View Flight Details
    // ====================

    function viewDetails(flightID) {

      window.location.href =
        `../html/flight-details.html?id=${flightID}`;
    }

    window.viewDetails = viewDetails;


    // ====================
    // Initial Render
    // ====================

    applyFilters();

  })

  .catch((error) => {

    console.log(
      "Error fetching data =>",
      error
    );

  });


// npx json-server --watch data.json