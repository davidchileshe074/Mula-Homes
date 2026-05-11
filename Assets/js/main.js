const icons = {
  "arrow-right": '<svg viewBox="0 0 24 24"><path d="M5 12h14"></path><path d="m13 6 6 6-6 6"></path></svg>',
  "calendar-check": '<svg viewBox="0 0 24 24"><path d="M8 2v4"></path><path d="M16 2v4"></path><rect x="3" y="4" width="18" height="18" rx="2"></rect><path d="M3 10h18"></path><path d="m9 16 2 2 4-5"></path></svg>',
  "message-circle": '<svg viewBox="0 0 24 24"><path d="M21 11.5a8.4 8.4 0 0 1-9 8.4 8.7 8.7 0 0 1-4-.9L3 20l1.1-4.6a8.6 8.6 0 1 1 16.9-3.9Z"></path></svg>',
  "phone": '<svg viewBox="0 0 24 24"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.4 19.4 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.4 2.1L8.1 10a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.9.6 2.9.7a2 2 0 0 1 1.6 1.9Z"></path></svg>',
  "map-pin": '<svg viewBox="0 0 24 24"><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"></path><circle cx="12" cy="10" r="3"></circle></svg>',
  "ruler": '<svg viewBox="0 0 24 24"><path d="m16 2 6 6L8 22l-6-6L16 2Z"></path><path d="m7 17 2-2"></path><path d="m11 13 2-2"></path><path d="m15 9 2-2"></path></svg>',
  "layout": '<svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="2"></rect><path d="M3 9h18"></path><path d="M9 21V9"></path></svg>',
  "landmark": '<svg viewBox="0 0 24 24"><path d="m3 21 18 0"></path><path d="M5 21V10"></path><path d="M19 21V10"></path><path d="M9 21V10"></path><path d="M15 21V10"></path><path d="M3 10h18"></path><path d="m12 3 9 5H3l9-5Z"></path></svg>',
  "route": '<svg viewBox="0 0 24 24"><circle cx="6" cy="19" r="3"></circle><circle cx="18" cy="5" r="3"></circle><path d="M9 19h4a4 4 0 0 0 0-8h-2a4 4 0 0 1 0-8h4"></path></svg>',
  "school": '<svg viewBox="0 0 24 24"><path d="m22 9-10-5L2 9l10 5 10-5Z"></path><path d="M6 11v5c3 2 9 2 12 0v-5"></path><path d="M22 9v6"></path></svg>',
  "church": '<svg viewBox="0 0 24 24"><path d="M12 2v5"></path><path d="M10 4h4"></path><path d="m5 22 14 0"></path><path d="M6 22V10l6-4 6 4v12"></path><path d="M10 22v-6a2 2 0 0 1 4 0v6"></path></svg>',
  "shield-check": '<svg viewBox="0 0 24 24"><path d="M20 13c0 5-3.5 7.5-8 9-4.5-1.5-8-4-8-9V5l8-3 8 3v8Z"></path><path d="m9 12 2 2 4-5"></path></svg>',
  "badge-check": '<svg viewBox="0 0 24 24"><path d="M3.8 6.6 6.6 3.8 10.5 4 12 1l1.5 3 3.9-.2 2.8 2.8-.2 3.9 3 1.5-3 1.5.2 3.9-2.8 2.8-3.9-.2L12 23l-1.5-3-3.9.2-2.8-2.8.2-3.9L1 12l3-1.5-.2-3.9Z"></path><path d="m8.5 12 2.2 2.2 4.8-5"></path></svg>',
  "wallet": '<svg viewBox="0 0 24 24"><path d="M20 7H5a3 3 0 0 1 0-6h13v6"></path><path d="M3 6v13a3 3 0 0 0 3 3h14a1 1 0 0 0 1-1V9a2 2 0 0 0-2-2H5"></path><path d="M16 14h.01"></path></svg>',
  "map": '<svg viewBox="0 0 24 24"><path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3V6Z"></path><path d="M9 3v15"></path><path d="M15 6v15"></path></svg>',
  "headset": '<svg viewBox="0 0 24 24"><path d="M3 14v-3a9 9 0 0 1 18 0v3"></path><path d="M21 14a3 3 0 0 1-3 3h-1v-6h1a3 3 0 0 1 3 3Z"></path><path d="M3 14a3 3 0 0 0 3 3h1v-6H6a3 3 0 0 0-3 3Z"></path><path d="M13 21h2a3 3 0 0 0 3-3v-1"></path></svg>',
  "key": '<svg viewBox="0 0 24 24"><circle cx="7.5" cy="15.5" r="5.5"></circle><path d="m12 12 9-9"></path><path d="m16 8 2 2"></path><path d="m19 5 2 2"></path></svg>',
  "building-2": '<svg viewBox="0 0 24 24"><path d="M6 22V2h12v20"></path><path d="M3 22h18"></path><path d="M9 6h1"></path><path d="M14 6h1"></path><path d="M9 10h1"></path><path d="M14 10h1"></path><path d="M9 14h1"></path><path d="M14 14h1"></path></svg>',
  "clipboard-check": '<svg viewBox="0 0 24 24"><path d="M9 5h6"></path><path d="M9 3h6v4H9z"></path><path d="M5 5h2"></path><path d="M17 5h2v16H5V5"></path><path d="m8.5 14 2 2 5-5"></path></svg>',
  "hard-hat": '<svg viewBox="0 0 24 24"><path d="M2 18h20"></path><path d="M4 18a8 8 0 0 1 16 0"></path><path d="M9 10v4"></path><path d="M15 10v4"></path><path d="M12 6v4"></path></svg>',
  "chevron-left": '<svg viewBox="0 0 24 24"><path d="m15 18-6-6 6-6"></path></svg>',
  "chevron-right": '<svg viewBox="0 0 24 24"><path d="m9 18 6-6-6-6"></path></svg>',
  "chevron-up": '<svg viewBox="0 0 24 24"><path d="m18 15-6-6-6 6"></path></svg>',
  "x": '<svg viewBox="0 0 24 24"><path d="M18 6 6 18"></path><path d="m6 6 12 12"></path></svg>',
  "send": '<svg viewBox="0 0 24 24"><path d="m22 2-7 20-4-9-9-4 20-7Z"></path><path d="M22 2 11 13"></path></svg>',
  "clock": '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"></circle><path d="M12 6v6l4 2"></path></svg>',
  "star": '<svg viewBox="0 0 24 24"><path d="m12 2 3.1 6.3 7 .9-5 4.9 1.2 6.9L12 17.8 5.7 21l1.2-6.9-5-4.9 7-.9L12 2Z"></path></svg>',
  "facebook": '<svg viewBox="0 0 24 24"><path d="M14 8h3V4h-3a5 5 0 0 0-5 5v3H6v4h3v6h4v-6h3l1-4h-4V9a1 1 0 0 1 1-1Z"></path></svg>',
  "instagram": '<svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="5"></rect><circle cx="12" cy="12" r="4"></circle><path d="M17.5 6.5h.01"></path></svg>',
  "linkedin": '<svg viewBox="0 0 24 24"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6Z"></path><path d="M2 9h4v12H2z"></path><circle cx="4" cy="4" r="2"></circle></svg>'
};

const renderIcons = () => {
  document.querySelectorAll("[data-icon]").forEach((target) => {
    const icon = icons[target.dataset.icon];
    if (icon) target.innerHTML = icon;
  });
};

const initPreloader = () => {
  const preloader = document.querySelector("#preloader");
  if (!preloader) return;

  let hidden = false;
  const hide = () => {
    if (hidden) return;
    hidden = true;
    window.setTimeout(() => preloader.classList.add("loaded"), 520);
    window.setTimeout(() => preloader.remove(), 1100);
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", hide, { once: true });
  } else {
    hide();
  }

  window.setTimeout(hide, 1500);
};

const initNavigation = () => {
  const header = document.querySelector("[data-header]");
  const toggle = document.querySelector("[data-nav-toggle]");
  const panel = document.querySelector("[data-nav-panel]");

  const updateHeader = () => {
    if (!header) return;
    header.classList.toggle("scrolled", window.scrollY > 20);
  };

  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

  if (!toggle || !panel) return;

  const setMenu = (open) => {
    toggle.classList.toggle("is-open", open);
    panel.classList.toggle("is-open", open);
    document.body.classList.toggle("menu-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  };

  toggle.addEventListener("click", () => setMenu(!panel.classList.contains("is-open")));
  panel.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") setMenu(false);
  });
};

const initHeroSlider = () => {
  const slides = [...document.querySelectorAll(".hero-slide")];
  const dots = [...document.querySelectorAll("[data-slide-dot]")];
  if (!slides.length) return;

  let index = 0;
  let timer;

  const setSlide = (next) => {
    index = next;
    slides.forEach((slide, i) => slide.classList.toggle("active", i === index));
    dots.forEach((dot, i) => dot.classList.toggle("active", i === index));
  };

  const play = () => {
    window.clearInterval(timer);
    timer = window.setInterval(() => setSlide((index + 1) % slides.length), 5200);
  };

  dots.forEach((dot) => {
    dot.addEventListener("click", () => {
      setSlide(Number(dot.dataset.slideDot));
      play();
    });
  });

  play();
};

const initReveal = () => {
  const targets = document.querySelectorAll(".reveal-up, .reveal-left, .reveal-right");
  if (!targets.length) return;

  if (!("IntersectionObserver" in window)) {
    targets.forEach((target) => target.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.16, rootMargin: "0px 0px -40px" });

  targets.forEach((target) => observer.observe(target));
};

const initCounters = () => {
  const counters = document.querySelectorAll("[data-count]");
  if (!counters.length) return;

  const animateCounter = (counter) => {
    const end = Number(counter.dataset.count);
    const duration = 1300;
    const startTime = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      counter.textContent = Math.round(end * eased).toLocaleString();
      if (progress < 1) requestAnimationFrame(tick);
    };

    requestAnimationFrame(tick);
  };

  if (!("IntersectionObserver" in window)) {
    counters.forEach(animateCounter);
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.45 });

  counters.forEach((counter) => observer.observe(counter));
};

const initTestimonials = () => {
  const cards = [...document.querySelectorAll(".testimonial-card")];
  const prev = document.querySelector("[data-testimonial-prev]");
  const next = document.querySelector("[data-testimonial-next]");
  if (!cards.length) return;

  let index = 0;

  const setActive = (nextIndex) => {
    index = (nextIndex + cards.length) % cards.length;
    cards.forEach((card, i) => card.classList.toggle("active", i === index));
  };

  prev?.addEventListener("click", () => setActive(index - 1));
  next?.addEventListener("click", () => setActive(index + 1));
  window.setInterval(() => setActive(index + 1), 6800);
};

const initGallery = () => {
  const lightbox = document.querySelector("[data-lightbox]");
  const lightboxImage = document.querySelector("[data-lightbox-image]");
  const close = document.querySelector("[data-lightbox-close]");
  const items = document.querySelectorAll("[data-full]");

  if (!lightbox || !lightboxImage || !items.length) return;

  const setOpen = (open) => {
    lightbox.classList.toggle("open", open);
    lightbox.setAttribute("aria-hidden", String(!open));
    document.body.classList.toggle("lightbox-open", open);
  };

  items.forEach((item) => {
    item.addEventListener("click", () => {
      const img = item.querySelector("img");
      lightboxImage.src = item.dataset.full;
      lightboxImage.alt = img?.alt || "Mula Homes gallery preview";
      setOpen(true);
    });
  });

  close?.addEventListener("click", () => setOpen(false));
  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) setOpen(false);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") setOpen(false);
  });
};

const initForms = () => {
  document.querySelectorAll("[data-contact-form]").forEach((form) => {
    const status = form.querySelector(".form-status");
    const rows = [...form.querySelectorAll(".form-row")];

    const updateFilledState = () => {
      rows.forEach((row) => {
        const field = row.querySelector("input, textarea");
        row.classList.toggle("filled", Boolean(field?.value.trim()));
      });
    };

    rows.forEach((row) => {
      const field = row.querySelector("input, textarea");
      field?.addEventListener("input", updateFilledState);
      field?.addEventListener("blur", updateFilledState);
    });
    updateFilledState();

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      let valid = true;

      rows.forEach((row) => {
        const field = row.querySelector("input, textarea");
        const value = field.value.trim();
        let fieldValid = Boolean(value);

        if (field.type === "email") {
          fieldValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
        }

        if (field.type === "tel") {
          fieldValid = /^[+()\d\s-]{7,}$/.test(value);
        }

        row.classList.toggle("invalid", !fieldValid);
        valid = valid && fieldValid;
      });

      if (!valid) {
        if (status) status.textContent = "Please correct the highlighted fields.";
        return;
      }

      if (status) status.textContent = "Thank you. Your enquiry is ready. Please call or WhatsApp us for the fastest response.";
      form.reset();
      updateFilledState();
    });
  });
};

const initScrollTools = () => {
  const progress = document.querySelector(".scroll-progress");
  const backToTop = document.querySelector("[data-back-to-top]");

  const update = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const percent = max > 0 ? (window.scrollY / max) * 100 : 0;
    if (progress) progress.style.width = `${percent}%`;
    if (backToTop) backToTop.classList.toggle("visible", window.scrollY > 560);
  };

  update();
  window.addEventListener("scroll", update, { passive: true });
  backToTop?.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
};

const initYear = () => {
  document.querySelectorAll("[data-current-year]").forEach((target) => {
    target.textContent = new Date().getFullYear();
  });
};

renderIcons();
initPreloader();
initNavigation();
initHeroSlider();
initReveal();
initCounters();
initTestimonials();
initGallery();
initForms();
initScrollTools();
initYear();
