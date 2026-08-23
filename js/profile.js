document.addEventListener("DOMContentLoaded", () => {
    const currentUser = JSON.parse(localStorage.getItem("currentUser"));
    const userId = currentUser?._id;

    const bookingSection = document.querySelector(".booking-section");
    const themeToggle = document.getElementById("theme-toggle");
    const Nationality = document.getElementById("nationality");
    const themeIcon = themeToggle?.querySelector("i");

    if (!userId) {
        alert("Please login first.");
        window.location.href = "login.html";
        return;
    }
    // Display current user data
    const fullName = `${currentUser.firstName} ${currentUser.lastName}`;
    document.getElementById("display-name").textContent = fullName;
    document.getElementById("full-name").value = fullName;
    document.getElementById("email").value = currentUser.email;
    document.getElementById("phone").value = currentUser.phone || "";
    Nationality.value=currentUser.nationality
    // Dark mode
    themeToggle?.addEventListener("click", () => {
        document.body.classList.toggle("dark-theme");
        themeIcon.className =
            document.body.classList.contains("dark-theme")
                ? "fa-regular fa-sun"
                : "fa-regular fa-moon";
    });
    // Save profile information
    // document.getElementById("profile-form")?.addEventListener("submit", e => {
    //     e.preventDefault();

    //     document.getElementById("display-name").textContent =
    //         document.getElementById("full-name").value;
    //         currentUser.firstName=document.getElementById("full-name").value.split(" ")[0]
    //            currentUser.lastName=document.getElementById("full-name").value.split(" ")[1]

    //     alert("Profile updated successfully!");
       
    // });
    loadBookings();

    // Load user's bookings
    async function loadBookings() {
        const response = await fetch("http://localhost:3000/bookings");
        const bookings = await response.json();
        const userBookings = bookings.filter(
            booking => String(booking.userId) === String(userId)
        );

        document.querySelector(".flight-ticket")?.remove();

        if (!userBookings.length) {
            bookingSection.innerHTML +=
                "<p class='no-bookings'>No bookings found.</p>";
            return;
        }

        for (const booking of userBookings) {
            const flightResponse = await fetch(
                `http://localhost:3000/flights/${booking.flightId}`
            );
            const flight = await flightResponse.json();

            const airlineResponse = await fetch(
                `http://localhost:3000/airlines/${flight.airlineId}`
            );
            const airline = await airlineResponse.json();

            const ticket = document.createElement("div");
            ticket.className = "flight-ticket";

            ticket.innerHTML = `
                <div class="ticket-header">
                    <span class="airline">
                        ${airline.name} • ${flight.flightNumber}
                    </span>
                    <span class="status ${booking.status}">
                        ${booking.status}
                    </span>
                </div>

                <div class="flight-route">
                    <div class="city">
                        <h3>${flight.from.code}</h3>
                        <p>${flight.from.city}</p>
                    </div>

                    <div class="flight-icon">
                        <i class="fa-solid fa-plane"></i>
                        <div class="line"></div>
                    </div>

                    <div class="city">
                        <h3>${flight.to.code}</h3>
                        <p>${flight.to.city}</p>
                    </div>
                </div>
                <div class="ticket-details">
                    <div class="detail-item">
                        <span>Date</span>
                        <strong>${flight.departureDate}</strong>
                    </div>
                    <div class="detail-item">
                        <span>Time</span>
                        <strong>${flight.departureTime}</strong>
                    </div>

                    <div class="detail-item">
                        <span>Seat</span>
                        <strong>${booking.seat}</strong>
                    </div>

                    <div class="detail-item">
                        <span>Gate</span>
                        <strong>${flight.gate}</strong>
                    </div>
                </div>

                <div class="ticket-actions">
                    <button class="btn-cancel">Cancel Flight</button>
                </div>
            `;

            // Cancel booking
            ticket.querySelector(".btn-cancel").addEventListener(
                "click",
                async () => {
                    const response = await fetch(
                        `http://localhost:3000/bookings/${booking.id}`,
                        {
                            method: "DELETE"
                        }
                    );
                    if (response.ok) {
                        ticket.remove();
                        alert("Flight cancelled successfully.");
                    } else {
                        alert("Failed to cancel flight.");
                    }
                }
            );

            bookingSection.appendChild(ticket);
        }
    }
});
