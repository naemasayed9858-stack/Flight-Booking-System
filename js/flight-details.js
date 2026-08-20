// from params
let params=new URLSearchParams(location.search)
let idFlight= Number(params.get("id")) 

let company_name = document.querySelector(".company-name");
let flight_detailes = document.querySelector(".flight-detailes");
let bag = document.querySelector(".bag");
let type = document.querySelector(".type");
let fare_break = document.querySelector(".fare-break");
let important_info = document.querySelector(".important-info");
let final_total = document.querySelector(".final-total");

async function getData(id) {
  let response = await fetch(`http://localhost:3000/flights/${id}`);
  let flight = await response.json();

  console.log(flight);

  airlineDetailes(flight, flight.airlineId);
}

getData(idFlight);

async function airlineDetailes(flight, idAirline) {
  console.log(idAirline);

  let response = await fetch(`http://localhost:3000/airlines/${idAirline}`);
  let airline = await response.json();

  console.log(airline);

  displayData(flight, airline);
}

// display data
function displayData(flight, airline) {
  // console.log(flight);
  // console.log(airline);
  console.log("FULL FLIGHT:", flight.fare);

  console.log("FARE:", flight.fare);
  console.log("BASE FARE:", flight.fare?.baseFare);
  // Company
  company_name.innerHTML = `
        <img src=${airline.logo} alt="" width="50px">
        <p>${airline.name}</p>
    `;

  // Flight Details
  flight_detailes.innerHTML = `
        <div class="part-departure">
            <p>Departure</p>
            <span>${flight.departureTime}</span>

            <p>${flight.from.code}</p>

            <span>Terminal ${flight.terminalDeparture}</span>
        </div>


        <div class="flight-duration">

            <div class="flight-line">
                <span class="dot"></span>
                <span class="line"></span>

                <span class="plane">✈</span>

                <span class="line"></span>
                <span class="dot"></span>
            </div>

            <div class="duration">
                ${flight.duration}
            </div>

            <div class="stops">
                ${flight.stopLabel}
            </div>

        </div>


        <div class="part-arrival">

            <p>Arrival</p>

            <span>${flight.arrivalTime}</span>

            <p>${flight.to.code}</p>

            <span>Terminal ${flight.terminalArrival}</span>

        </div>
    `;

  // Baggage
  bag.innerHTML = `

        <p>Baggage Information</p>

        <div class="carry-on">
            <p>Carry-on</p>
            <span>${flight.baggage.carryOn}</span>
        </div>

        <div class="checked-bag">
            <p>Checked Bag</p>
            <span>${flight.baggage.checkedBag}</span>
        </div>

        <div class="extra-bag">
            <p>Extra Bag</p>
            <span>${flight.baggage.extraBag}</span>
        </div>

    `;

  // Amenities

  type.innerHTML = "";

  flight.amenities.forEach((amenity) => {
    type.innerHTML += `
            <div class="one">

                <i class="${amenity.icon}"></i>

                <p>${amenity.name}</p>

            </div>
        `;
  });

  // Fare Breakdown

  fare_break.innerHTML = `

        <p>Fare Breakdown</p>

        <div class="baseFare">
            <p>Base Fare</p>
            <span>${flight.fare.baseFare}</span>
        </div>

        <div class="taxes">
            <p>Taxes & Fees</p>
            <p>${flight.fare.taxes}</p>
        </div>

        <div class="linetwo"></div>

        <div class="totalprice">
            <p>Total Price</p>
            <span>${flight.fare.total}</span>
        </div>

    `;
  important_info.innerHTML = `
    <p>Important Information</p>
                    <div class="step-one">
                        <p>Cancellation Policy</p>
                        <span>${flight.cancellationPolicy}</span>
                    </div>
                    <div class="step-one">
                        <p>Check-in</p>
                        <span>${flight.checkIn}</span>
                    </div>
                    <div class="step-one">
                        <p>Travel Requirements</p>
                        <span>${flight.travelRequirements}</span>
                    </div>
    
    
    `;
  final_total.innerHTML = `
    <div class="total">
                        <p>Total Price</p>
                        <span>${flight.fare.total}</span>
                    </div>
                    <div class="continue-booking">
                        <button><a href="../html/payment.html?id=${flight.id}">Continue to Booking</a>
                            <i class="fa-solid fa-arrow-trend-up"></i>
                        </button>
                    </div>
    
    `;
}
