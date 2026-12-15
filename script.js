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
let dealerName = "ELITE MOTORS";
let totalCars = 6;

console.log(dealerName);
console.log(totalCars);
let carBrand = "Bugatti";
let bugattiPrice = 3000000;

console.log("Our featured car is " + carBrand);
console.log("Its price is $" + bugattiPrice);
function welcomeCustomer() {
    console.log("Welcome to ELITE MOTORS!");
    console.log("Discover the world's finest luxury cars.");
    console.log("Thank you for choosing ELITE MOTORS!");
}

welcomeCustomer();
function greetCustomer(customerName) {
    console.log("Welcome to ELITE MOTORS, " + customerName + "!");
}

greetCustomer("Jirland");
greetCustomer("Michael");
greetCustomer("hiro5");
function calculateDiscountedPrice(price, discount) {
    return price - discount;
}

let finalBugattiPrice = calculateDiscountedPrice(3000000, 200000);

console.log("Original price: $3,000,000");
console.log("Discount: $200,000");
console.log("Final price: $" + finalBugattiPrice);
let cars = [
    "Rolls Royce",
    "Bentley",
    "Mercedes-Maybach",
    "Lamborghini",
    "Bugatti",
    "Revuelto"
];

console.log(cars);
console.log(cars[0]);
console.log(cars[4]);
console.log(cars.length);
cars.push("Ferrari");

console.log(cars);
console.log(cars.length);
cars.pop();

console.log(cars);
console.log(cars.length);
for (let i = 0; i < cars.length; i++) {
    console.log(cars[i]);
}
let luxuryCar = {
    brand: "Rolls Royce",
    model: "Phantom",
    price: 350000,
    color: "Black"
};

console.log(luxuryCar);
console.log(luxuryCar.brand);
console.log(luxuryCar.price);
let showroom = [
    {
        brand: "Rolls Royce",
        price: 350000
    },
    {
        brand: "Bentley",
        price: 250000
    },
    {
        brand: "Bugatti",
        price: 3000000
    }
];

showroom.forEach(function(car) {
    console.log(car.brand + " costs $" + car.price);
});
let mostExpensive = showroom[0];

showroom.forEach(function(car) {
    if (car.price > mostExpensive.price) {
        mostExpensive = car;
    }
});

console.log("Most expensive car: " + mostExpensive.brand);
console.log("Price: $" + mostExpensive.price);
function searchCar(carName) {
    let result = showroom.find(function(car) {
        return car.brand.toLowerCase() === carName.toLowerCase();
    });

    if (result) {
        console.log("Car found: " + result.brand);
        console.log("Price: $" + result.price);
    } else {
        console.log("Sorry, car not found.");
    }
}

searchCar("Ferrari");
console.log("Total cars in showroom: " + showroom.length);
showroom.push({
    brand: "Ferrari",
    price: 500000
});

console.log("Updated showroom:", showroom);
console.log("Total cars in showroom: " + showroom.length);
let updatedMostExpensive = showroom[0];

showroom.forEach(function(car) {
    if (car.price > updatedMostExpensive.price) {
        updatedMostExpensive = car;
    }
});

console.log("Most expensive car: " + updatedMostExpensive.brand);
console.log("Price: $" + updatedMostExpensive.price);
let sortedShowroom = [...showroom];

sortedShowroom.sort(function(a, b) {
    return a.price - b.price;
});

console.log("Cars from cheapest to most expensive:");

sortedShowroom.forEach(function(car) {
    console.log(car.brand + " - $" + car.price);
});
function findCarsWithinBudget(budget) {
    let results = showroom.filter(function(car) {
        return car.price <= budget;
    });

    console.log("Your budget is: $" + budget);
    console.log("Cars you can afford:");

    results.forEach(function(car) {
        console.log(car.brand + " - $" + car.price);
    });
}

findCarsWithinBudget(3000000);
 function letCustomerChooseCar() {
    let chosenName = prompt("Which car would you like?");

    let selectedCar = showroom.find(function(car) {
        return car.brand.toLowerCase() === chosenName.toLowerCase();
    });

    if (selectedCar) {
        alert("You selected: " + selectedCar.brand +
              "\nPrice: $" + selectedCar.price);
    } else {
        alert("Sorry, this car is not available.");
    }
}

document.getElementById("chooseCarBtn").addEventListener("click", function() {

    let selectedName = document.getElementById("carChoice").value;
    let resultArea = document.getElementById("carResult");

    if (selectedName === "") {
        resultArea.textContent = "Please select a car first.";
        return;
    }

    let selectedCar = showroom.find(function(car) {
        return car.brand.toLowerCase() === selectedName.toLowerCase();
    });

    if (selectedCar) {
        resultArea.textContent = "You selected " + selectedCar.brand +
            " | Price: $" + selectedCar.price;
    } else {
        resultArea.textContent = "Sorry, car not found.";
    }

});

document.getElementById("enquireWhatsAppBtn").addEventListener("click", function() {

    let customerName = document.getElementById("customerName").value;
    let customerPhone = document.getElementById("customerPhone").value;
    let selectedName = document.getElementById("carChoice").value;

    if (customerName === "" || customerPhone === "" || selectedName === "") {
        alert("Please enter your name, phone number and select a car.");
        return;
    }

    let selectedCar = showroom.find(function(car) {
        return car.brand.toLowerCase() === selectedName.toLowerCase();
    });

    if (!selectedCar) {
        alert("Sorry, car not found.");
        return;
    }

    let message = "Hello ELITE MOTORS!\n" +
        "My name is " + customerName + ".\n" +
        "My phone number is " + customerPhone + ".\n" +
        "I am interested in the " + selectedCar.brand + ".\n" +
        "Listed price: $" + selectedCar.price;

    let whatsappURL = "https://wa.me/237651486740?text=" +
        encodeURIComponent(message);

    window.open(whatsappURL, "_blank");

});
