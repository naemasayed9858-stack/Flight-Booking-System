//must revise********************************************
function parseDurationToMinutes(durationStr) {
  if (!durationStr) return 0;
  let hours = 0;
  let minutes = 0;
  const hoursMatch = durationStr.match(/(\d+)\s*h/i);
  if (hoursMatch) {
    hours = parseInt(hoursMatch[1], 10);
  }

  const minutesMatch = durationStr.match(/(\d+)\s*m/i);
  if (minutesMatch) {
    minutes = parseInt(minutesMatch[1], 10);
  }

  return hours * 60 + minutes;
}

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

const sortSelector = document.getElementById("sort");
const flightsContainer =
  document.getElementsByClassName("flights-container")[0];
let destination = document.getElementById("destination");
const airlinesSelector = document.querySelectorAll(".Airline-Selector")[0];
const priceRange = document.getElementById("price-range");

let index_data = JSON.parse(localStorage.getItem("city_search"));

fetch("../data.json")
  .then((response) => response.json())
  .then((data) => {
    const Allflights = data.flights.filter(
      (flight) => flight.to.city.toLowerCase() == index_data.city,
    );
    let filteredFlights = Allflights;
    const airlines = data.airlines;
    destination.innerHTML = index_data.city;

    //prepare the Airlines_Selector
    for (const airline of airlines) {
      const option = document.createElement("option");
      option.innerHTML = airline.name;
      option.value = airline.id;

      //     airlinesSelector.forEach(selector => {
      //     selector.appendChild(option.cloneNode(true));
      // })
      airlinesSelector.appendChild(option);
    }

    renderFlights(filteredFlights);
    //filter by airline
    airlinesSelector.addEventListener("change", function () {
      applyFilters();
    });
    priceRange.addEventListener("change", function () {
      applyFilters();
    });
    let selectedStops = [];
    let stops = document.querySelectorAll(".form-check-input");
    stops.forEach((i) => {
      i.addEventListener("change", function (event) {
        let checked = document.querySelectorAll(".form-check-input:checked");
        selectedStops = Array.from(checked, (ch) => ch.value);
        applyFilters();
      });
    });
    sortSelector.addEventListener("change", function () {
      applyFilters();
    });

    function applyFilters() {
      filteredFlights = Allflights.filter((flight) => {
        const selectedPrice = priceRange.value;
        const selectedAirline = airlinesSelector.value;
        const matchPrice = flight.price <= selectedPrice;
        const matchAirline =
          selectedAirline == "All" || flight.airlineId == selectedAirline;
        const matchStops =
          selectedStops.length == 0 ||
          selectedStops.includes(String(flight.stops));
        return matchPrice && matchAirline && matchStops;
      });

      const sortValue = sortSelector.value;
      if (sortValue == "cheapest") {
        filteredFlights.sort((a, b) => a.price - b.price);
      } else if (sortValue == "fastest") {
        filteredFlights.sort((a, b) => {
          return (
            parseDurationToMinutes(a.duration) -
            parseDurationToMinutes(b.duration)
          );
        });
      }
      renderFlights(filteredFlights);
    }

    function renderFlights(filteredFlights) {
      if (filteredFlights.length === 0) {
        flightsContainer.innerHTML = `
            <div class="empty-state text-center py-5">
                <img 
                    src="../images/empty-result.png" 
                    alt="No flights found"
                    class="empty-state-img"
                >

                <h2 class="mt-4">No flights found</h2>

                <p class="text-secondary">
                    We couldn't find any flights matching your filters.
                    Try adjusting your filters and search again.
                </p>
            </div>
        `;

        return;
      }

      flightsContainer.innerHTML = "";
      for (const flight of filteredFlights) {
        console.log(flight);
        const airline = airlines.find((i) => i.id == flight.airlineId);
        const airlineName = airline.name;
        const airlineLogo = airline.logo;

        const flightCard = document.createElement("div");
        flightCard.classList.add("flight-card");
        flightCard.innerHTML = `
                
                        <div class="up d-flex align-items-center mt-0">
                            <div class="left ">
                            <div class="logo" style="background-image: url(${airlineLogo});"></div>
                            <div class="d-flex flex-column  justify-content-center pt-3 ps-2">
                            <p class="Airline-name m-0">${airlineName}</p>
                            <p class="stops m-0">${flight.stopLabel}</p>
                            </div>
                            </div>
                            <div class="price ms-auto"> <span class="currency">$</span>${flight.price}</div>

                        </div>

                        <div class="down d-flex gap-2 justify-content-between align-items-center mt-3">
                          <div class="d1 ">
                          <div class="start">${flight.departureTime}</div>
                          <div class="from">${flight.from.code}</div>
                          </div>


                          <div class="line">
                              
                          </div>

                          <div class="d2 " style="text-align: center;" >
                          <div class="icon">✈️</div>
                          <div class="duration">  <span>©️</span> ${flight.duration}</div>
                          </div> 

                          <div class="line">
                              
                          </div>


                          <div class="d3">
                          <div class="end">${flight.arrivalTime}</div>
                          <div class="to">${flight.to.code}</div>
                          </div>
                          <button class='view-details' onclick="viewDetails(${flight.id})">View Details</button>
                        

                        </div>
                    </div>
        
        
        
        
        `;
        flightsContainer.appendChild(flightCard);
      }
    }
    function viewDetails(flightID) {
      window.location.href = `../html/flight-details.html?id=${flightID}`;
    }
    window.viewDetails = viewDetails;
  })
  .catch((error) => {
    console.log("Error fetching data =>", error);
  });

//npx json-server --watch data.json
