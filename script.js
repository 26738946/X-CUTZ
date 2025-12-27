/* ===============================
   WHATSAPP BOOKING FORM
================================ */
const bookingForm = document.getElementById("bookingForm");

if (bookingForm) {
    bookingForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const name = document.getElementById("name").value;
        const date = document.getElementById("date").value;
        const time = document.getElementById("time").value;
        const service = document.getElementById("service").value;

        const phoneNumber = "2348103529655"; // replace with your WhatsApp number

        const message = `Hello X-CUTZ ✂️
Name: ${name}
Service: ${service}
Date: ${date}
Time: ${time}`;

        const whatsappURL = `https://wa.me/${08103529655}?text=${encodeURIComponent(message)}`;
        window.open(whatsappURL, "_blank");
    });
}

/* ===============================
   DARK / LIGHT MODE
================================ */
const modeToggle = document.getElementById("modeToggle");

if (modeToggle) {
    modeToggle.addEventListener("click", () => {
        document.body.classList.toggle("dark");

        // Change icon
        modeToggle.textContent =
            document.body.classList.contains("dark") ? "☀️" : "🌙";
    });
}

/* ===============================
   SCROLL REVEAL ANIMATION
================================ */
const reveals = document.querySelectorAll(".reveal");

function revealOnScroll() {
    reveals.forEach(section => {
        const sectionTop = section.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;

        if (sectionTop < windowHeight - 100) {
            section.classList.add("active");
        }
    });
}

window.addEventListener("scroll", revealOnScroll);
revealOnScroll(); // run on page load
