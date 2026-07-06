const header = document.querySelector("[data-header]");
const nav = document.querySelector("[data-nav]");
const navToggle = document.querySelector("[data-nav-toggle]");
const menuTabs = document.querySelectorAll("[data-menu-filter]");
const menuItems = document.querySelectorAll("[data-category]");
const revealItems = document.querySelectorAll(".reveal");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const canAnimate = Boolean(window.gsap) && !prefersReducedMotion;

const setHeaderState = () => {
  header?.classList.toggle("is-scrolled", window.scrollY > 10);
};

const setNavState = (isOpen) => {
  navToggle?.setAttribute("aria-expanded", String(isOpen));
  navToggle?.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
};

const openNav = () => {
  nav?.classList.add("is-open");
  setNavState(true);

  if (canAnimate && nav) {
    gsap.fromTo(
      nav,
      { autoAlpha: 0, y: -14, scale: 0.98 },
      { autoAlpha: 1, y: 0, scale: 1, duration: 0.28, ease: "power3.out" }
    );
  }
};

const closeNav = () => {
  setNavState(false);

  if (canAnimate && nav?.classList.contains("is-open")) {
    gsap.to(nav, {
      autoAlpha: 0,
      y: -12,
      duration: 0.18,
      ease: "power2.in",
      onComplete: () => {
        nav.classList.remove("is-open");
        gsap.set(nav, { clearProps: "all" });
      }
    });
    return;
  }

  nav?.classList.remove("is-open");
};

const animateMenuItems = () => {
  if (!canAnimate) {
    return;
  }

  const visibleItems = [...menuItems].filter((item) => !item.classList.contains("is-hidden"));
  gsap.fromTo(
    visibleItems,
    { autoAlpha: 0, y: 18, rotate: -0.6 },
    {
      autoAlpha: 1,
      y: 0,
      rotate: 0,
      duration: 0.42,
      stagger: 0.045,
      ease: "power3.out",
      clearProps: "opacity,visibility,transform"
    }
  );
};

const clearIntroMotionProps = () => {
  if (!canAnimate) {
    return;
  }

  gsap.set(
    ".site-header, .brand img, .site-nav a, .header-cta, .nav-toggle, .hero-copy > *, .hero-word, .hero-burger, .sticker",
    { clearProps: "transform,opacity,visibility" }
  );
};

const initGsapMotion = () => {
  if (!canAnimate) {
    revealItems.forEach((item) => item.classList.add("is-visible"));
    return;
  }

  document.body.classList.add("motion-ready");

  if (window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
  }

  gsap.from(header, {
    y: -90,
    autoAlpha: 0,
    duration: 0.72,
    ease: "power4.out",
    clearProps: "transform,opacity,visibility"
  });

  gsap.from(".brand img", {
    scale: 0,
    rotate: -18,
    duration: 0.62,
    delay: 0.12,
    ease: "back.out(1.9)",
    clearProps: "transform,opacity,visibility"
  });

  gsap.from(".site-nav a, .header-cta, .nav-toggle", {
    y: -18,
    autoAlpha: 0,
    duration: 0.5,
    delay: 0.24,
    stagger: 0.05,
    ease: "power3.out",
    clearProps: "transform,opacity,visibility"
  });

  gsap.from(".hero-copy > *", {
    y: 34,
    autoAlpha: 0,
    duration: 0.72,
    delay: 0.18,
    stagger: 0.08,
    ease: "power3.out",
    clearProps: "transform,opacity,visibility"
  });

  gsap.from(".hero-word", {
    autoAlpha: 0,
    scale: 0.92,
    duration: 0.8,
    delay: 0.28,
    stagger: 0.08,
    ease: "back.out(1.45)",
    clearProps: "transform,opacity,visibility"
  });

  gsap.from(".hero-burger", {
    autoAlpha: 0,
    scale: 0.88,
    y: 34,
    rotate: -5,
    duration: 1.05,
    delay: 0.34,
    ease: "elastic.out(1, 0.72)",
    clearProps: "transform,opacity,visibility"
  });

  gsap.to(".hero-burger", {
    y: -9,
    duration: 2.6,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut",
    delay: 1.35
  });

  gsap.from(".sticker", {
    autoAlpha: 0,
    scale: 0,
    rotate: -16,
    duration: 0.58,
    delay: 0.62,
    stagger: 0.14,
    ease: "back.out(2)",
    clearProps: "transform,opacity,visibility"
  });

  window.setTimeout(clearIntroMotionProps, 1800);

  revealItems.forEach((item) => {
    const rect = item.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.92) {
      item.classList.add("is-visible");
      gsap.set(item, { autoAlpha: 1, y: 0 });
      return;
    }

    if (window.ScrollTrigger) {
      gsap.to(item, {
        autoAlpha: 1,
        y: 0,
        duration: 0.64,
        ease: "power3.out",
        onStart: () => item.classList.add("is-visible"),
        scrollTrigger: {
          trigger: item,
          start: "top 88%",
          once: true
        }
      });
      return;
    }

    item.classList.add("is-visible");
  });

  window.addEventListener("load", () => {
    window.ScrollTrigger?.refresh();
  });
};

const initFallbackReveal = () => {
  if (canAnimate) {
    return;
  }

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.12 }
    );

    revealItems.forEach((item) => observer.observe(item));
    return;
  }

  revealItems.forEach((item) => item.classList.add("is-visible"));
};

setHeaderState();
window.addEventListener("scroll", setHeaderState, { passive: true });

navToggle?.addEventListener("click", () => {
  const isOpen = nav?.classList.contains("is-open") ?? false;
  if (isOpen) {
    closeNav();
  } else {
    openNav();
  }
});

nav?.addEventListener("click", (event) => {
  if (event.target instanceof HTMLAnchorElement) {
    closeNav();
  }
});

menuTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const filter = tab.getAttribute("data-menu-filter");

    menuTabs.forEach((item) => {
      const isActive = item === tab;
      item.classList.toggle("is-active", isActive);
      item.setAttribute("aria-selected", String(isActive));
    });

    menuItems.forEach((item) => {
      const category = item.getAttribute("data-category");
      item.classList.toggle("is-hidden", filter !== "all" && category !== filter);
    });

    animateMenuItems();
  });
});

initGsapMotion();
initFallbackReveal();
