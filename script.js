// Select the page elements used by the three interactive features.
const page = document.documentElement;
const themeToggle = document.getElementById("themeToggle");
const contactForm = document.getElementById("contactForm");
const emailInput = document.getElementById("email");
const emailError = document.getElementById("emailError");
const formMessage = document.getElementById("formMessage");
const backToTopButton = document.getElementById("backToTop");

// FEATURE 1: Apply and switch between dark and light themes.
function applyTheme(theme) {
    const isLight = theme === "light";
    page.dataset.theme = isLight ? "light" : "dark";
    themeToggle.setAttribute("aria-pressed", String(isLight));
    themeToggle.setAttribute("aria-label", `Switch to ${isLight ? "dark" : "light"} mode`);
    themeToggle.querySelector(".theme-icon").textContent = isLight ? "☾" : "☀";
    themeToggle.querySelector(".theme-label").textContent = isLight ? "Dark mode" : "Light mode";
}

// Restore the saved theme; dark mode is used on the first visit.
let savedTheme = "dark";
try {
    savedTheme = localStorage.getItem("portfolio-theme") || "dark";
} catch (error) {
    // Theme switching still works if browser storage is unavailable.
}
applyTheme(savedTheme);

themeToggle.addEventListener("click", function () {
    const nextTheme = page.dataset.theme === "dark" ? "light" : "dark";
    applyTheme(nextTheme);
    try {
        localStorage.setItem("portfolio-theme", nextTheme);
    } catch (error) {
        // The selected theme remains active until the page is closed.
    }
});

// FEATURE 2: Validate the email and show an inline error when needed.
function showEmailError(message) {
    emailError.textContent = message;
    emailInput.setAttribute("aria-invalid", "true");
}

function clearEmailError() {
    emailError.textContent = "";
    emailInput.setAttribute("aria-invalid", "false");
}

emailInput.addEventListener("input", function () {
    clearEmailError();
    formMessage.textContent = "";
});

contactForm.addEventListener("submit", function (event) {
    event.preventDefault();
    formMessage.textContent = "";

    const email = emailInput.value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    if (email.length === 0) {
        showEmailError("Email address is required.");
        emailInput.focus();
        return;
    }
    if (!emailPattern.test(email) || !emailInput.checkValidity()) {
        showEmailError("Please enter a valid email address, for example name@example.com.");
        emailInput.focus();
        return;
    }

    clearEmailError();
    if (!contactForm.checkValidity()) {
        contactForm.reportValidity();
        return;
    }

    const visitorName = document.getElementById("name").value.trim();
    formMessage.textContent =
        `Thank you, ${visitorName}! Your email format is valid. This demo does not send messages.`;
    contactForm.reset();
});

// FEATURE 3: Reveal a floating button after the visitor scrolls down.
function updateBackToTopVisibility() {
    backToTopButton.hidden = window.scrollY < 350;
}
window.addEventListener("scroll", updateBackToTopVisibility, { passive: true });
updateBackToTopVisibility();

backToTopButton.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
});
