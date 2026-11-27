// TypeScript powers the interactive parts of Jane's portfolio.
// Compile this file with: npm run build

const menuButton = document.querySelector<HTMLButtonElement>(".menu-toggle");
const navLinks = document.querySelector<HTMLUListElement>(".nav-links");

if (menuButton && navLinks) {
  menuButton.addEventListener("click", (): void => {
    const isOpen = navLinks.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute(
      "aria-label",
      isOpen ? "Close navigation" : "Open navigation"
    );
  });

  navLinks.querySelectorAll<HTMLAnchorElement>("a").forEach((link) => {
    link.addEventListener("click", (): void => {
      navLinks.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open navigation");
    });
  });
}

// Display the current year in the footer.
const yearElement = document.querySelector<HTMLElement>("#year");
if (yearElement) {
  yearElement.textContent = String(new Date().getFullYear());
}

// Use the real portrait when assets/profile.jpg exists; otherwise keep the initials placeholder.
const profilePhoto = document.querySelector<HTMLImageElement>("#profilePhoto");
const photoPlaceholder = document.querySelector<HTMLElement>("#photoPlaceholder");

if (profilePhoto && photoPlaceholder) {
  profilePhoto.addEventListener("load", (): void => {
    profilePhoto.style.display = "block";
    photoPlaceholder.style.display = "none";
  });

  profilePhoto.addEventListener("error", (): void => {
    profilePhoto.style.display = "none";
    photoPlaceholder.style.display = "flex";
  });
}

// Reveal selected page sections as they enter the viewport.
const revealTargets = document.querySelectorAll<HTMLElement>(
  ".section-heading, .about-grid, .skill-card, .timeline-item, .project-card, .education-card"
);

revealTargets.forEach((element) => element.classList.add("reveal"));

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries: IntersectionObserverEntry[], currentObserver: IntersectionObserver) => {
      entries.forEach((entry: IntersectionObserverEntry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          currentObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  revealTargets.forEach((element) => observer.observe(element));
} else {
  revealTargets.forEach((element) => element.classList.add("visible"));
}
