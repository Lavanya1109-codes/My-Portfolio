
/* ==========================================
   LAVANYA - PERSONAL PORTFOLIO
   JavaScript Functionality
========================================== */

// ---------- MOBILE NAVIGATION ----------

const menu = document.getElementById("menu");
const navLinks = document.getElementById("navLinks");

if (menu && navLinks) {

    menu.addEventListener("click", () => {

        const isOpen = navLinks.classList.toggle("open");

        menu.setAttribute("aria-expanded", isOpen);

        menu.textContent = isOpen ? "✕" : "☰";
    });

    // Close menu after selecting a navigation link

    navLinks.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => {

            navLinks.classList.remove("open");

            menu.setAttribute("aria-expanded", "false");

            menu.textContent = "☰";
        });

    });

}


// ---------- LIGHT AND DARK THEME ----------

const themeToggle = document.getElementById("themeToggle");

// Read previously saved theme

const savedTheme = localStorage.getItem("portfolio-theme");

// Apply saved theme

if (savedTheme === "light") {

    document.body.classList.add("light-theme");

} else {

    document.body.classList.remove("light-theme");

}


// Update theme button appearance

function updateThemeIcon() {

    if (!themeToggle) return;

    const isLight = document.body.classList.contains("light-theme");

    themeToggle.textContent = isLight ? "🌙" : "☀️";

    themeToggle.setAttribute(
        "aria-label",
        isLight ? "Switch to dark theme" : "Switch to light theme"
    );

    themeToggle.setAttribute(
        "title",
        isLight ? "Switch to dark mode" : "Switch to light mode"
    );

}


// Set correct icon when page loads

updateThemeIcon();


// Change theme when button is clicked

if (themeToggle) {

    themeToggle.addEventListener("click", () => {

        document.body.classList.toggle("light-theme");

        const isLight =
            document.body.classList.contains("light-theme");

        // Save selected theme

        localStorage.setItem(
            "portfolio-theme",
            isLight ? "light" : "dark"
        );

        // Update button icon

        updateThemeIcon();

    });

}


// ---------- AUTOMATIC FOOTER YEAR ----------

const yearElement = document.getElementById("year");

if (yearElement) {

    yearElement.textContent = new Date().getFullYear();

}


// ---------- CONSOLE MESSAGE ----------

console.log("Portfolio website loaded successfully!");
console.log("Light Mode and Dark Mode are ready!");
