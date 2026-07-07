document.documentElement.classList.add("js-enabled");

const revealItems = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0, rootMargin: "0px 0px -12% 0px" }
);

revealItems.forEach((item) => revealObserver.observe(item));

// Fallback: never leave content hidden if the observer never fires for an item.
window.addEventListener("load", () => {
  setTimeout(() => {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  }, 1400);
});

const parallaxImages = document.querySelectorAll(".parallax-img");

window.addEventListener(
  "pointermove",
  (event) => {
    const x = (event.clientX / window.innerWidth - 0.5) * 10;
    const y = (event.clientY / window.innerHeight - 0.5) * 8;
    parallaxImages.forEach((image, index) => {
      const depth = index === 0 ? 1 : 0.45;
      image.style.transform = `translate3d(${x * depth}px, ${y * depth}px, 0) scale(1.04)`;
    });
  },
  { passive: true }
);

const navLinks = Array.from(document.querySelectorAll(".site-header nav a[href^='#']"));
const spySections = navLinks
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean)
  .concat(document.querySelector("#hero") || []);

const spyObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.forEach((link) =>
        link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`)
      );
    });
  },
  { rootMargin: "-40% 0px -55% 0px" }
);

spySections.forEach((section) => spyObserver.observe(section));
