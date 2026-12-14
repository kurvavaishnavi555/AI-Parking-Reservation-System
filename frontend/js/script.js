
document.getElementById("loginForm")?.addEventListener("submit", function(event) {
    event.preventDefault();
    alert("Login page design is working! Backend connection is coming next.");
});

document.getElementById("registerForm")?.addEventListener("submit", function(event) {
    event.preventDefault();
    alert("Registration page design is working! Backend connection is coming next.");
});



// Parking search form

document.getElementById("searchForm")?.addEventListener("submit", function(event) {

    event.preventDefault();

    const location = document.getElementById("location").value;
    const date = document.getElementById("parkingDate").value;
    const arrival = document.getElementById("arrivalTime").value;
    const departure = document.getElementById("departureTime").value;

    if (departure <= arrival) {
        alert("Departure time must be later than arrival time.");
        return;
    }

    alert(
        "Parking search submitted!\n" +
        "Location: " + location +
        "\nDate: " + date +
        "\nArrival: " + arrival +
        "\nDeparture: " + departure
    );

});




/* Parking slot selection */

let selectedParkingSlot = "";

function selectSlot(slotId) {

    selectedParkingSlot = slotId;

    document.querySelectorAll(".slot.available").forEach(slot => {
        slot.classList.remove("selected");
    });

    const selectedElement = [...document.querySelectorAll(".slot.available")]
        .find(slot => slot.querySelector("h3").textContent === slotId);

    selectedElement.classList.add("selected");

    document.getElementById("selectedSlot").textContent =
        "Selected Slot: " + slotId;

    document.getElementById("bookButton").disabled = false;
}

function confirmBooking() {

    if (selectedParkingSlot === "") {
        alert("Please select a parking slot.");
        return;
    }

    alert("You selected parking slot: " + selectedParkingSlot +
          "\nActual booking will be connected to the backend later.");
}

/* Parking slot selection */

let selectedParkingSlot = "";

function selectSlot(slotId) {

    selectedParkingSlot = slotId;

    document.querySelectorAll(".slot.available").forEach(slot => {
        slot.classList.remove("selected");
    });

    const selectedElement = [...document.querySelectorAll(".slot.available")]
        .find(slot => slot.querySelector("h3").textContent === slotId);

    selectedElement.classList.add("selected");

    document.getElementById("selectedSlot").textContent =
        "Selected Slot: " + slotId;

    document.getElementById("bookButton").disabled = false;
}

function confirmBooking() {

    if (selectedParkingSlot === "") {
        alert("Please select a parking slot.");
        return;
    }

    alert("You selected parking slot: " + selectedParkingSlot +
          "\nActual booking will be connected to the backend later.");
}
