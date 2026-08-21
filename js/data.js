export async function getUser() {
  try {
    let dt = await fetch("http://localhost:3000/users");
    return await dt.json();
  } catch (err) {
    console.log(err);
    return [];
  }
}
export async function getDestinations() {
  try {
    let dt = await fetch("http://localhost:3000/destinations");
    return await dt.json();
  } catch (err) {
    console.log(err);
    return [];
  }
}
export async function getAirlines() {
  try {
    let dt = await fetch("http://localhost:3000/airlines");
    return await dt.json();
  } catch (err) {
    console.log(err);
    return [];
  }
}
export async function getAirports() {
  try {
    let dt = await fetch("http://localhost:3000/airports");
    return await dt.json();
  } catch (err) {
    console.log(err);
    return [];
  }
}
export async function getOffers() {
  try {
    let dt = await fetch("http://localhost:3000/offers");
    return await dt.json();
  } catch (err) {
    console.log(err);
    return [];
  }
}
export async function getFlights() {
  try {
    let dt = await fetch("http://localhost:3000/flights");
    return await dt.json();
  } catch (err) {
    console.log(err);
    return [];
  }
}
export async function getBookings() {
  try {
    let dt = await fetch("http://localhost:3000/bookings");
    return await dt.json();
  } catch (err) {
    console.log(err);
    return [];
  }
}
