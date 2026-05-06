const HERO_IMAGES = [
  "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=2400&q=80",
  "https://images.unsplash.com/photo-1541544181051-e46601b09aa4?auto=format&fit=crop&w=2400&q=80",
  "https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?auto=format&fit=crop&w=2400&q=80",
  "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=2400&q=80",
];

function preloadImages(urls) {
  urls.forEach((url) => {
    const img = new Image();
    img.decoding = "async";
    img.src = url;
  });
}

function initYear() {
  const el = document.getElementById("year");
  if (el) el.textContent = String(new Date().getFullYear());
}

function initReveal() {
  const items = document.querySelectorAll(".reveal");
  if (!items.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { root: null, threshold: 0.18, rootMargin: "0px 0px -10% 0px" },
  );

  items.forEach((el) => observer.observe(el));
}

function initMobileNav() {
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".nav");
  if (!toggle || !nav) return;

  const setOpen = (open) => {
    nav.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
  };

  toggle.addEventListener("click", () => {
    const open = !nav.classList.contains("is-open");
    setOpen(open);
  });

  nav.addEventListener("click", (e) => {
    const target = e.target;
    if (target instanceof HTMLAnchorElement) setOpen(false);
  });

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") setOpen(false);
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 920) setOpen(false);
  });
}

function initHeroSlider() {
  const slides = document.querySelectorAll(".hero__slide");
  if (slides.length < 2) return;

  preloadImages(HERO_IMAGES);

  let index = 0;
  let activeSlot = 0;

  const setSlide = (slot, url) => {
    const el = slides[slot];
    el.style.backgroundImage = `url("${url}")`;
  };

  setSlide(0, HERO_IMAGES[0]);
  setSlide(1, HERO_IMAGES[1 % HERO_IMAGES.length]);

  slides[0].classList.add("hero__slide--active");
  slides[1].classList.remove("hero__slide--active");

  const next = () => {
    const nextIndex = (index + 1) % HERO_IMAGES.length;
    const nextSlot = activeSlot === 0 ? 1 : 0;

    setSlide(nextSlot, HERO_IMAGES[nextIndex]);
    slides[nextSlot].classList.add("hero__slide--active");
    slides[activeSlot].classList.remove("hero__slide--active");

    index = nextIndex;
    activeSlot = nextSlot;
  };

  const intervalMs = 4200;
  window.setInterval(next, intervalMs);
}

document.addEventListener("DOMContentLoaded", () => {
  initYear();
  initReveal();
  initMobileNav();
  initHeroSlider();
});

