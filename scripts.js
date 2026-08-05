const body = document.body;
const loader = document.querySelector("[data-loader]");
const header = document.querySelector("[data-header]");
const menuToggle = document.querySelector("[data-menu-toggle]");
const menuDrawer = document.querySelector("[data-menu-drawer]");
const menuClose = document.querySelector("[data-menu-close]");
const drawerLinks = document.querySelectorAll("[data-menu-drawer] a");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const canAnimate = Boolean(window.gsap) && !prefersReducedMotion;

const closeDrawer = () => {
  menuToggle?.setAttribute("aria-expanded", "false");
  menuDrawer?.setAttribute("aria-hidden", "true");
  body.classList.remove("drawer-open");

  if (canAnimate && menuDrawer?.classList.contains("is-open")) {
    gsap.to(menuDrawer, {
      yPercent: -100,
      duration: 0.55,
      ease: "power3.inOut",
      onComplete: () => {
        menuDrawer.classList.remove("is-open");
        gsap.set(menuDrawer, { clearProps: "all" });
      }
    });
    return;
  }

  menuDrawer?.classList.remove("is-open");
};

const openDrawer = () => {
  menuToggle?.setAttribute("aria-expanded", "true");
  menuDrawer?.setAttribute("aria-hidden", "false");
  body.classList.add("drawer-open");
  menuDrawer?.classList.add("is-open");

  if (!canAnimate || !menuDrawer) {
    return;
  }

  gsap.fromTo(menuDrawer, { yPercent: -100 }, { yPercent: 0, duration: 0.62, ease: "power4.out" });
  gsap.fromTo(
    "[data-menu-drawer] a",
    { y: 60, autoAlpha: 0, rotate: -1.5 },
    { y: 0, autoAlpha: 1, rotate: 0, duration: 0.58, stagger: 0.06, ease: "power3.out", delay: 0.14 }
  );
};

const initFallback = () => {
  if (loader) {
    loader.style.display = "none";
  }

  document.querySelectorAll("[data-reveal], section, .photo-strip img, .menu-grid article").forEach((item) => {
    item.style.opacity = "1";
    item.style.transform = "none";
  });
};

const initMotion = () => {
  if (!canAnimate) {
    window.setTimeout(initFallback, 550);
    return;
  }

  if (window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
  }

  if (menuDrawer) {
    gsap.set(menuDrawer, { yPercent: -100 });
  }

  gsap.set(loader, { display: "grid" });
  gsap.timeline()
    .fromTo("[data-loader] span", { y: 28, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.42, ease: "power3.out" })
    .to(loader, { yPercent: -100, duration: 0.66, ease: "power4.inOut", delay: 0.34 })
    .set(loader, { display: "none" })
    .from(header, { y: -74, autoAlpha: 0, duration: 0.68, ease: "power4.out" }, "-=0.28")
    .from(".poster-title span", { yPercent: 105, rotate: -2, autoAlpha: 0, duration: 0.78, stagger: 0.08, ease: "power4.out" }, "-=0.38")
    .from(".hero-burger", { scale: 0.82, y: 80, rotate: -5, autoAlpha: 0, duration: 1.08, ease: "elastic.out(1, 0.7)" }, "-=0.42")
    .from(".brand-word", { scale: 0.86, y: 45, autoAlpha: 0, duration: 0.72, ease: "back.out(1.7)" }, "-=0.52")
    .from(".sticker, .hero-bites span", { scale: 0, rotate: 18, autoAlpha: 0, duration: 0.48, stagger: 0.08, ease: "back.out(2)" }, "-=0.36")
    .from(".hero-copy, .hero-meta", { y: 18, autoAlpha: 0, duration: 0.46, stagger: 0.06, ease: "power2.out" }, "-=0.2")
    .from(".hero-cta", { y: 18, scale: 0.92, autoAlpha: 0, duration: 0.5, ease: "back.out(1.7)" }, "-=0.3");

  gsap.to(".hero-burger", {
    y: -12,
    rotate: 0.6,
    duration: 2.8,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut",
    delay: 2.2
  });

  gsap.to(".brand-word", {
    scale: 1.02,
    duration: 2.4,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut",
    delay: 2.4
  });

  if (window.ScrollTrigger) {
    gsap.utils.toArray("section:not(.hero)").forEach((section) => {
      gsap.from(section.querySelectorAll("h2, .label, p, .order-button, article, figure, .menu-poster"), {
        y: 46,
        autoAlpha: 0,
        duration: 0.7,
        stagger: 0.055,
        ease: "power3.out",
        scrollTrigger: {
          trigger: section,
          start: "top 78%",
          once: true
        }
      });
    });

    gsap.from(".photo-strip img", {
      x: 80,
      rotate: 6,
      autoAlpha: 0,
      duration: 0.85,
      stagger: 0.07,
      ease: "power3.out",
      scrollTrigger: {
        trigger: ".photo-strip",
        start: "top 82%",
        once: true
      }
    });

    gsap.to(".poster-title", {
      yPercent: -11,
      ease: "none",
      scrollTrigger: {
        trigger: ".hero",
        start: "top top",
        end: "bottom top",
        scrub: true
      }
    });
  }

  window.setTimeout(() => {
    if (loader) {
      loader.style.display = "none";
    }

    gsap.set(".site-header, .poster-title span, .hero-burger, .brand-word, .sticker, .hero-bites span, .hero-copy, .hero-meta, .hero-cta", {
      clearProps: "opacity,visibility"
    });
    gsap.set(".site-header, .poster-title span, .hero-burger, .brand-word, .sticker, .hero-bites span, .hero-copy, .hero-meta, .hero-cta", {
      clearProps: "transform"
    });
  }, 2600);
};

menuToggle?.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  if (isOpen) {
    closeDrawer();
  } else {
    openDrawer();
  }
});

menuClose?.addEventListener("click", closeDrawer);
drawerLinks.forEach((link) => link.addEventListener("click", closeDrawer));

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeDrawer();
  }
});

initMotion();
