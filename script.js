
// Mobile Navigation

function toggleMenu() {
    const nav = document.getElementById("navLinks");
    nav.classList.toggle("active");
}

// Close menu when clicking a navigation link

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        document.getElementById("navLinks").classList.remove("active");
    });
});

// Booking Form

document.getElementById("bookingForm").addEventListener("submit", function(event) {

    event.preventDefault();

    const owner = document.getElementById("ownerName").value;
    const pet = document.getElementById("petName").value;
    const petType = document.getElementById("petType").value;
    const service = document.getElementById("service").value;
    const date = document.getElementById("date").value;
    const phone = document.getElementById("phone").value;

    const message = document.getElementById("message");

    if (phone.length < 10) {
        message.style.color = "red";
        message.textContent = "Please enter a valid phone number.";
        return;
    }

    message.style.color = "green";
    message.textContent =
        "Thank you " + owner + "! Your appointment request for " +
        pet + " (" + petType + ") has been received.";

    console.log({
        owner,
        pet,
        petType,
        service,
        date,
        phone
    });

    this.reset();
});

// Prevent selecting past dates

document.getElementById("date").min =
    new Date().toISOString().split("T")[0];
