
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
