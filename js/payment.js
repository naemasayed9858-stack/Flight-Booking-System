

const summaryDetails = document.querySelector(".summary-details");
const pricingDetails = document.querySelector(".pricing-details");
const paymentFields = document.querySelector(".payment-fields");
const paymentInputs = document.querySelectorAll("input[type='radio']");
const form = document.querySelector(".form");
const confirmBtn = document.querySelector(".confirm-btn");


// Store the selected payment method
let selectedPaymentMethod = null;


// Get the logged-in user from localStorage
const currentUser = JSON.parse(localStorage.getItem("currentUser"));

const userId = currentUser?._id;

// Check if the user is logged in
if (!userId) {
    alert("Please login first.");
    window.location.href = "login.html";
}


// Get the flight ID from the URL
const params = new URLSearchParams(window.location.search);
const flightId = params.get("id");


// Load flight information
loadFlight();


// ==============================
// Payment Method Selection
// ==============================

paymentInputs.forEach(input => {

    // Run when the user selects a payment method
    input.addEventListener("change", () => {

        // Reset all payment cards
        paymentInputs.forEach(item => {
            item.parentElement.style.backgroundColor = "transparent";
            item.parentElement.style.border = "none";
        });

        // Highlight the selected payment method
        input.parentElement.style.backgroundColor = "white";
        input.parentElement.style.border = "2px solid var(--Frame6)";
        input.parentElement.style.borderRadius = "8px";

        // Save selected payment method
        selectedPaymentMethod = input.id;


        // Show the correct payment fields
        if (selectedPaymentMethod === "card") {
            displayCard();
        } else if (selectedPaymentMethod === "bank") {
            displayBank();
        } else {
            displayWallet();
        }
    });
});


// ==============================
// Display Card Payment
// ==============================

function displayCard() {

    // Add card payment fields
    paymentFields.innerHTML = `
        <div class="card-details">
            <div class="card-number">
                <label>Card Number *</label>
                <input type="text" id="card_number"
                    placeholder="1234 5678 9012 3456">
            </div>

            <div class="card-bottom">
                <div class="expiry">
                    <label>Expiry Date *</label>
                    <input type="text" id="expiry"
                        placeholder="MM/YY">
                </div>

                <div class="cvv">
                    <label>CVV *</label>
                    <input type="text" id="cvv"
                        placeholder="123">
                </div>
            </div>

            <div class="cardholder-name">
                <label>Cardholder Name *</label>
                <input type="text" id="cardholder"
                    placeholder="John Doe">
            </div>
        </div>
    `;
}


// ==============================
// Display Bank Payment
// ==============================

function displayBank() {

    // Add bank payment fields
    paymentFields.innerHTML = `
        <div class="card-details">
            <div class="card-number">
                <label>Bank Name *</label>
                <input type="text" id="bank_name"
                    placeholder="Enter Bank Name">
            </div>

            <div class="card-bottom">
                <div class="expiry">
                    <label>Account Number *</label>
                    <input type="text" id="account_number"
                        placeholder="Enter Account Number">
                </div>

                <div class="cvv">
                    <label>Branch Code *</label>
                    <input type="text" id="branch_code"
                        placeholder="Enter Branch Code">
                </div>
            </div>

            <div class="cardholder-name">
                <label>Account Holder Name *</label>
                <input type="text" id="account_holder"
                    placeholder="John Doe">
            </div>
        </div>
    `;
}


// ==============================
// Display Wallet Payment
// ==============================

function displayWallet() {

    // Add wallet payment fields
    paymentFields.innerHTML = `
        <div class="card-details">
            <div class="card-number">
                <label>Wallet Provider *</label>
                <input type="text" id="wallet_provider"
                    placeholder="Vodafone Cash">
            </div>

            <div class="card-bottom">
                <div class="expiry">
                    <label>Wallet Phone Number *</label>
                    <input type="text" id="wallet_phone"
                        placeholder="01XXXXXXXXX">
                </div>

                <div class="cvv">
                    <label>Wallet PIN *</label>
                    <input type="password" id="wallet_pin"
                        placeholder="****">
                </div>
            </div>

            <div class="cardholder-name">
                <label>Wallet Owner Name *</label>
                <input type="text" id="wallet_owner"
                    placeholder="John Doe">
            </div>
        </div>
    `;
}


// ==============================
// Load Flight Information
// ==============================

async function loadFlight() {

    // Get flight data using the flight ID
    const response = await fetch(
        `http://localhost:3000/flights/${flightId}`
    );

    const flight = await response.json();


    // Get airline data using airline ID
    const airlineResponse = await fetch(
        `http://localhost:3000/airlines/${flight.airlineId}`
    );

    const airline = await airlineResponse.json();


    // Display flight summary
    summaryDetails.innerHTML = `
        <div class="summary-item">
            <p class="label">Flight</p>
            <p class="value">${airline.name}</p>
        </div>

        <div class="summary-item">
            <p class="label">Route</p>
            <p class="value">
                ${flight.from.code} → ${flight.to.code}
            </p>
        </div>

        <div class="summary-item">
            <p class="label">Departure</p>
            <p class="value">${flight.departureTime}</p>
        </div>

        <div class="summary-item">
            <p class="label">Duration</p>
            <p class="value">${flight.duration}</p>
        </div>
    `;


    // Display flight price details
    pricingDetails.innerHTML = `
        <div class="price-row">
            <span>Base Fare</span>
            <span>${flight.fare.baseFare}</span>
        </div>

        <div class="price-row">
            <span>Taxes & Fees</span>
            <span>${flight.fare.taxes}</span>
        </div>

        <div class="price-row total">
            <span>Total</span>
            <span>${flight.fare.total}</span>
        </div>
    `;
}


// ==============================
// Validate Input
// ==============================

function validateInput(id, regex) {

    // Get the input
    const input = document.getElementById(id);

    // Stop if the input does not exist
    if (!input) return false;


    // Check the input value
    const valid = regex.test(input.value.trim());


    // Show red border if the value is invalid
    input.style.border = valid
        ? ""
        : "1px solid red";

    return valid;
}


// ==============================
// Validate Passenger Information
// ==============================

function validatePassenger() {

    // Validate first name
    const firstName = validateInput(
        "first_name",
        /^[a-zA-Z]{3,}$/
    );


    // Validate last name
    const lastName = validateInput(
        "last_name",
        /^[a-zA-Z]{3,}$/
    );


    // Validate email
    const email = validateInput(
        "email",
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    );


    // Validate phone number
    const phone = validateInput(
        "phone",
        /^01[0125]\d{8}$/
    );


    // Validate nationality
    const nationality = validateInput(
        "nationality",
        /^[a-zA-Z ]{3,}$/
    );


    // Return true only if all fields are valid
    return firstName &&
        lastName &&
        email &&
        phone &&
        nationality;
}


// ==============================
// Validate Payment Information
// ==============================

function validatePayment() {

    // Make sure a payment method is selected
    if (!selectedPaymentMethod) {
        alert("Please select a payment method");
        return false;
    }


    // Validate Card fields
    if (selectedPaymentMethod === "card") {
        return (
            validateInput(
                "card_number",
                /^\d{4}(\s?\d{4}){3}$/
            ) &&

            validateInput(
                "expiry",
                /^(0[1-9]|1[0-2])\/\d{2}$/
            ) &&

            validateInput(
                "cvv",
                /^\d{3,4}$/
            ) &&

            validateInput(
                "cardholder",
                /^[a-zA-Z ]{3,}$/
            )
        );
    }


    // Validate Bank fields
    if (selectedPaymentMethod === "bank") {
        return (
            validateInput(
                "bank_name",
                /^[a-zA-Z ]{3,}$/
            ) &&

            validateInput(
                "account_number",
                /^\d{8,20}$/
            ) &&

            validateInput(
                "branch_code",
                /^\d{3,10}$/
            ) &&

            validateInput(
                "account_holder",
                /^[a-zA-Z ]{3,}$/
            )
        );
    }


    // Validate Wallet fields
    return (
        validateInput(
            "wallet_provider",
            /^[a-zA-Z ]{3,}$/
        ) &&

        validateInput(
            "wallet_phone",
            /^01[0125]\d{8}$/
        ) &&

        validateInput(
            "wallet_pin",
            /^\d{4,6}$/
        ) &&

        validateInput(
            "wallet_owner",
            /^[a-zA-Z ]{3,}$/
        )
    );
}


// ==============================
// Confirm Booking
// ==============================

confirmBtn.addEventListener("click", async event => {

    // Prevent form submission
    event.preventDefault();


    // Validate passenger information
    if (!validatePassenger()) {
        alert("Please enter valid passenger information");
        return;
    }


    // Validate payment information
    if (!validatePayment()) {
        return;
    }


    // Create the booking object
    const booking = {
        userId: userId,
        flightId: Number(flightId),

        // Temporary seat
        seat: "12A",

        // Passenger information
        passenger: {
            firstName: document.getElementById("first_name").value,
            lastName: document.getElementById("last_name").value,
            email: document.getElementById("email").value,
            phone: document.getElementById("phone").value,
            nationality: document.getElementById("nationality").value
        },

        // Selected payment method
        paymentMethod: selectedPaymentMethod,

        // Current booking date
        bookingDate: new Date().toLocaleDateString("en-GB"),

        // Booking status
        status: "confirmed"
    };


    // Get all existing bookings
    const response = await fetch(
        "http://localhost:3000/bookings"
    );

    const bookings = await response.json();


    // Check if this user already booked this flight
    const alreadyBooked = bookings.some(
        item =>
            String(item.userId) === String(userId) &&
            Number(item.flightId) === Number(flightId) &&
            item.status === "confirmed"
    );


    // Stop if the flight was already booked
    if (alreadyBooked) {
        alert("You already booked this flight.");
        return;
    }


    // Create a new booking
    await createBooking(booking);
});


// ==============================
// Create Booking
// ==============================

async function createBooking(booking) {

    // Send booking to JSON Server
    const response = await fetch(
        "http://localhost:3000/bookings",
        {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(booking)
        }
    );


    // Check if the booking was created successfully
    if (!response.ok) {
        alert("Booking failed");
        return;
    }


    // Save the latest booking
    localStorage.setItem(
        "userbooking",
        JSON.stringify(booking)
    );


    // Go to success page
    window.location.href =
        `../html/success.html?id=${flightId}`;
};