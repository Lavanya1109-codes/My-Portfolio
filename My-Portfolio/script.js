
// Mobile navigation
const menu = document.getElementById("menu");
const navLinks = document.getElementById("navLinks");

menu.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");

    menu.setAttribute("aria-expanded", isOpen);
    menu.textContent = isOpen ? "✕" : "☰";
});

// Close navigation after selecting a section
navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menu.setAttribute("aria-expanded", "false");
        menu.textContent = "☰";
    });
});

// Automatically update copyright year
document.getElementById("year").textContent =
    new Date().getFullYear();
