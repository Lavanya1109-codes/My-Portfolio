
/* =========================================
   LAVANYA A - PERSONAL PORTFOLIO
   Navigation + Dual Theme + Footer
========================================= */


/* 1. MOBILE NAVIGATION */

const menu = document.getElementById("menu");
const navLinks = document.getElementById("navLinks");

if (menu && navLinks) {

    // Open and close mobile navigation

    menu.addEventListener("click", () => {

        const isOpen = navLinks.classList.toggle("open");

        menu.setAttribute("aria-expanded", isOpen);

        menu.textContent = isOpen ? "✕" : "☰";

    });

    // Close menu after clicking a link

    navLinks.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => {

            navLinks.classList.remove("open");

            menu.setAttribute("aria-expanded", "false");

            menu.textContent = "☰";

        });

    });

}


/* 2. LIGHT MODE AND DARK MODE */

const themeToggle = document.getElementById("themeToggle");

const savedTheme = localStorage.getItem("portfolio-theme");

// Apply saved theme when website opens

if (savedTheme === "light") {

    document.body.classList.add("light-theme");

} else {

    document.body.classList.remove("light-theme");

}


// Update theme button icon

function updateThemeIcon() {

    if (!themeToggle) return;

    const isLight =
        document.body.classList.contains("light-theme");

    if (isLight) {

        themeToggle.textContent = "🌙";

        themeToggle.setAttribute(
            "aria-label",
            "Switch to dark theme"
        );

        themeToggle.setAttribute(
            "title",
            "Switch to dark mode"
        );

    } else {

        themeToggle.textContent = "☀️";

        themeToggle.setAttribute(
            "aria-label",
            "Switch to light theme"
        );

        themeToggle.setAttribute(
            "title",
            "Switch to light mode"
        );

    }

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

        // Update button

        updateThemeIcon();

    });

}


/* 3. AUTOMATIC FOOTER YEAR */

const yearElement = document.getElementById("year");

if (yearElement) {

    yearElement.textContent = new Date().getFullYear();

}


/* 4. CLOSE MOBILE MENU WHEN RESIZING */

window.addEventListener("resize", () => {

    if (window.innerWidth > 760 && navLinks && menu) {

        navLinks.classList.remove("open");

        menu.setAttribute("aria-expanded", "false");

        menu.textContent = "☰";

    }

});


/* 5. WEBSITE LOADED MESSAGE */

console.log("--------------------------------");

console.log("Welcome to Lavanya's Portfolio!");

console.log("Navigation: Ready");

console.log("Dark Theme: Ready");

console.log("Light Theme: Ready");

console.log("JavaScript: Loaded Successfully");

console.log("--------------------------------");

