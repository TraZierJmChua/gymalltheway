// Join Today Button
function showMessage() {
    alert("Thank you for choosing FitLife Gym! We look forward to helping you reach your fitness goals.");
}

// Greeting
const greeting = document.getElementById("greeting");

if (greeting) {

    const hour = new Date().getHours();

    let message = "";

    if (hour < 12) {
        message = "Good Morning!";
    } else if (hour < 18) {
        message = "Good Afternoon!";
    } else {
        message = "Good Evening!";
    }

    greeting.innerHTML = message + " Welcome to FitLife Gym!";
}

// Date & Time
const dateTime = document.getElementById("dateTime");

if (dateTime) {

    function updateTime() {

        const now = new Date();

        dateTime.innerHTML =
            now.toLocaleDateString() +
            " | " +
            now.toLocaleTimeString();

    }

    updateTime();

    setInterval(updateTime, 1000);

}

// Contact Form Validation
const form = document.getElementById("gymForm");

if (form) {

    form.addEventListener("submit", function (event) {

        event.preventDefault();

        const name = document.getElementById("name").value.trim();

        const email = document.getElementById("email").value.trim();

        const message = document.getElementById("message").value.trim();

        if (name === "" || email === "" || message === "") {

            alert("Please complete all required fields.");

            return;

        }

        if (!email.includes("@")) {

            alert("Please enter a valid email address.");

            return;

        }

        alert("Thank you, " + name + "! Your message has been sent successfully.");

        form.reset();

    });

}