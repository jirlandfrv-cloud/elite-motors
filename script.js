let carName = "Rolls Royce";
let carPrice = 250000;

console.log(carName);
console.log(carPrice);
console.log("Welcome to ELITE MOTORS!");
function welcomeMessage() {
    alert("Welcome to ELITE MOTORS! Discover the world's finest luxury cars.");
}
function showCarDetails(car) {
    let carSelect = document.getElementById("interestedCar");

    carSelect.value = car;

    document.getElementById("contact").scrollIntoView({
        behavior: "smooth"
    });
}
function searchCars() {
    let input = document.getElementById("carSearch").value.toLowerCase();

    let cars = document.querySelectorAll(".car");

    cars.forEach(function(car) {
        let name = car.querySelector("h2").textContent.toLowerCase();

        if (name.includes(input)) {
            car.style.display = "block";
        } else {
            car.style.display = "none";
        }
        updateCarCount();
    });
}
function clearSearch() {
    document.getElementById("carSearch").value = "";

    let cars = document.querySelectorAll(".car");

    cars.forEach(function(car) {
        car.style.display = "block";
        updateCarCount();
    });
}
function updateCarCount() {
    let visibleCars = document.querySelectorAll(".car:not([style*='display: none'])");

    document.getElementById("carCount").textContent =
        "Showing " + visibleCars.length + " luxury cars";
}
window.addEventListener("load", function() {
    let loader = document.getElementById("loader");

    loader.style.opacity = "0";

    setTimeout(function() {
        loader.style.display = "none";
    }, 500);
});
function applyTheme(theme) {
    document.body.classList.toggle("light-mode", theme === "light");

    let button = document.getElementById("themeToggle");

    if (button) {
        button.textContent = theme === "light"
            ? "Switch to Dark Mode"
            : "Switch to Light Mode";
    }
}

function toggleTheme() {
    let newTheme = document.body.classList.contains("light-mode")
        ? "dark"
        : "light";

    localStorage.setItem("eliteMotorsTheme", newTheme);

    applyTheme(newTheme);
}

let savedTheme = localStorage.getItem("eliteMotorsTheme") || "dark";

applyTheme(savedTheme);
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}
document.getElementById("enquiryForm").addEventListener("submit", function(event) {
    event.preventDefault();

    let name = document.getElementById("customerName").value;
    let email = document.getElementById("customerEmail").value;
    let car = document.getElementById("interestedCar").value;
    let message = document.getElementById("customerMessage").value;

    let whatsappMessage =
        "NEW CUSTOMER ENQUIRY\n\n" +
        "Name: " + name + "\n" +
        "Email: " + email + "\n" +
        "Car: " + car + "\n" +
        "Message: " + message;

    let whatsappURL =
        "https://wa.me/237651486740?text=" +
        encodeURIComponent(whatsappMessage);

    window.open(whatsappURL, "_blank");

    this.reset();
});