
// Get the navigation menu
const navLinks = document.querySelectorAll(".nav-links a");

// Close the mobile navigation when a link is clicked
navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
        console.log("Navigation link clicked:", link.textContent);
    });
});

// Update the footer year automatically
const footer = document.querySelector("footer p");

const currentYear = new Date().getFullYear();

footer.innerHTML = `&copy; ${currentYear} Okoh Abah. All rights reserved.`;

console.log("Portfolio website loaded successfully!");
