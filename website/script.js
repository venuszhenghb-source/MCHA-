const header = document.querySelector(".site-header");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const setHeaderState = () => {
  header?.classList.toggle("is-scrolled", window.scrollY > 16);
};

window.addEventListener("scroll", setHeaderState, { passive: true });
setHeaderState();

document.documentElement.classList.add("js-ready");

const revealTargets = [
  ".intro-panel",
  ".intro-visual",
  ".purpose-head",
  ".purpose-grid article",
  ".flavor",
  ".ingredient-row figure",
  ".package-copy",
  ".package-image",
  ".system-copy",
  ".system-grid article",
  ".gallery-main",
  ".gallery-text",
  ".contact-logo",
  ".contact p",
  ".contact h2",
  ".contact a",
];

document.querySelectorAll(revealTargets.join(",")).forEach((el, index) => {
  el.classList.add("reveal");
  el.style.setProperty("--delay", `${Math.min(index % 6, 5) * 70}ms`);
});

if (!reduceMotion) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.16, rootMargin: "0px 0px -8% 0px" }
  );

  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

  const hero = document.querySelector(".hero");
  const heroImage = document.querySelector(".hero img");
  const heroTitle = document.querySelector(".hero h1");

  hero?.addEventListener("pointermove", (event) => {
    const rect = hero.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    heroImage?.style.setProperty("--mx", `${x * 18}px`);
    heroImage?.style.setProperty("--my", `${y * 14}px`);
    heroTitle?.style.setProperty("--tx", `${x * -10}px`);
    heroTitle?.style.setProperty("--ty", `${y * -8}px`);
  });

  hero?.addEventListener("pointerleave", () => {
    heroImage?.style.setProperty("--mx", "0px");
    heroImage?.style.setProperty("--my", "0px");
    heroTitle?.style.setProperty("--tx", "0px");
    heroTitle?.style.setProperty("--ty", "0px");
  });

  document.querySelectorAll(".flavor, .system-grid article").forEach((card) => {
    card.addEventListener("pointermove", (event) => {
      const rect = card.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      card.style.setProperty("--rx", `${y * -5}deg`);
      card.style.setProperty("--ry", `${x * 5}deg`);
      card.style.setProperty("--gx", `${(x + 0.5) * 100}%`);
      card.style.setProperty("--gy", `${(y + 0.5) * 100}%`);
    });

    card.addEventListener("pointerleave", () => {
      card.style.setProperty("--rx", "0deg");
      card.style.setProperty("--ry", "0deg");
      card.style.setProperty("--gx", "50%");
      card.style.setProperty("--gy", "50%");
    });
  });

  const parallaxImages = document.querySelectorAll(".intro-visual img, .gallery-main img");

  const updateParallax = () => {
    parallaxImages.forEach((image) => {
      const rect = image.getBoundingClientRect();
      const progress = (rect.top + rect.height / 2 - window.innerHeight / 2) / window.innerHeight;
      image.style.setProperty("--scroll", `${progress * -28}px`);
    });
  };

  window.addEventListener("scroll", updateParallax, { passive: true });
  updateParallax();
} else {
  document.querySelectorAll(".reveal").forEach((el) => el.classList.add("is-visible"));
}
