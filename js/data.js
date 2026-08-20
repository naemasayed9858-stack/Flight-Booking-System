export async function getUser() {
  try {
    let dt = await fetch("http://localhost:3000/users");
    let res = await dt.json();
    return res;
  } catch (err) {
    return err;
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
    let res = await dt.json();
    return res;
  } catch (err) {
    return err;
  }
}
export async function getAirports() {
  try {
    let dt = await fetch("http://localhost:3000/airports");
    let res = await dt.json();
    return res;
  } catch (err) {
    return err;
  }
}
export async function getOffers() {
  try {
    let dt = await fetch("http://localhost:3000/offers");
    let res = await dt.json();
    return res;
  } catch (err) {
    return err;
  }
}
export async function getFlights() {
  try {
    let dt = await fetch("http://localhost:3000/flights");
    let res = await dt.json();
    return res;
  } catch (err) {
    return err;
  }
}
export async function getBookings() {
  try {
    let dt = await fetch("http://localhost:3000/bookings");
    let res = await dt.json();
    return res;
  } catch (err) {
    return err;
  }
}
