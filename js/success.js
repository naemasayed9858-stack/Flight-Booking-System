let user = JSON.parse(localStorage.getItem("userbooking"));
let parems = new URLSearchParams(location.search);
let flightId = Number(parems.get("id"));
console.log(user);
console.log(flightId);
// let nameAirline=document.querySelector(".title-company")

async function getAirlineAndFlight(id) {
  let response = await fetch(`http://localhost:3000/flights/${id}`);
  let flight = await response.json();
  // console.log(flight);
  let response2 = await fetch(
    `http://localhost:3000/airlines/${flight.airlineId}`,
  );
  let airline = await response2.json();
  console.log(airline);
  displayData(flight, airline);
}
getAirlineAndFlight(flightId);
let nameAirline = document.querySelector(".title-company");
let place = document.querySelector(".place");
let dateandtime = document.querySelector(".dateandtime");
let gatandseat = document.querySelector(".gatandseat");
let info_personel = document.querySelector(".info_personel");
console.log(user);

function displayData(flight, airline) {
  // console.log(user);
  nameAirline.innerHTML = `
    <img src=${airline.logo} alt="" width="50">
    <p> ${airline.name}</p>
    `;
  place.innerHTML = `
    <span>${flight.from.code}</span>
    <div class="flight-duration">
        <div class="flight-line">
            <span class="dot"></span>
            <span class="line"></span>

            <span class="plane">✈</span>

            <span class="line"></span>
            <span class="dot"></span>
        </div>

        <div class="duration">${flight.duration}</div>
        <div class="stops">${flight.stopLabel}</div>
    </div>
    <span>${flight.to.code}</span>
    `;
  dateandtime.innerHTML = `
    <div class="date">
    <p>Date:</p>
    <span>${flight.departureDate}</span>
</div>
<div class="time">
    <p>Time:</p>
    <span>${flight.departureTime}</span>
</div>
    `;
  gatandseat.innerHTML = `
     <div class="gate">
    <p>Gate:</p>
    <span>${flight.gate}</span>
</div>
<div class="flightno:">
    <p>Flight No:</p>
    <span>${flight.flightNumber}</span>
</div>
<div class="seat">
    <p>Seat:</p>
    <span>${user.seat}</span>
</div>
<div class="duration">
    <p>Duration:</p>
    <span>${flight.departureTime}</span>
</div>
    `;
  info_personel.innerHTML = `
    <div class="one">
            <div class="name">
                <p>Name:</p>
                <span>${user.passenger.firstName} ${user.passenger.lastName}</span>
            </div>
            <div class="phone">
                <p>Phone:</p>
                <span>${user.passenger.phone}</span>
            </div>
        </div>
        <div class="two">
            <div class="email">
                <p>Email:</p>
                <span>${user.passenger.email}</span>
            </div>
            <div class="nationali">
                <p>Nationality:</p>
                <span>${user.passenger.nationality}</span>
            </div>
        </div> 
    `;
}
