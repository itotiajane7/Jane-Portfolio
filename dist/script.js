// Generated from src/script.ts. Edit the TypeScript source, then run npm run build.
const menuButton = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
if (menuButton && navLinks) {
    menuButton.addEventListener("click", () => {
        const isOpen = navLinks.classList.toggle("open");
        menuButton.setAttribute("aria-expanded", String(isOpen));
        menuButton.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
    });
    navLinks.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("open");
            menuButton.setAttribute("aria-expanded", "false");
            menuButton.setAttribute("aria-label", "Open navigation");
        });
    });
}
const yearElement = document.querySelector("#year");
if (yearElement) {
    yearElement.textContent = String(new Date().getFullYear());
}
const profilePhoto = document.querySelector("#profilePhoto");
const photoPlaceholder = document.querySelector("#photoPlaceholder");
if (profilePhoto && photoPlaceholder) {
    profilePhoto.addEventListener("load", () => {
        profilePhoto.style.display = "block";
        photoPlaceholder.style.display = "none";
    });
    profilePhoto.addEventListener("error", () => {
        profilePhoto.style.display = "none";
        photoPlaceholder.style.display = "flex";
    });
}
const revealTargets = document.querySelectorAll(".section-heading, .about-grid, .skill-card, .timeline-item, .project-card, .education-card");
revealTargets.forEach((element) => element.classList.add("reveal"));
if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries, currentObserver) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                currentObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });
    revealTargets.forEach((element) => observer.observe(element));
}
else {
    revealTargets.forEach((element) => element.classList.add("visible"));
}
