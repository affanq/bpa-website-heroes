// Shared, intentionally small JavaScript for the starter website.
document.addEventListener("DOMContentLoaded", () => {
  // Load the optional theme overrides on every page that uses this shared script.
  const themeStylesheet = document.createElement("link");
  themeStylesheet.rel = "stylesheet";
  themeStylesheet.href = "css/themes.css";
  document.head.append(themeStylesheet);

  const themes = [
    { value: "clean-bold", label: "Clean & Bold" },
    { value: "warm-natural", label: "Warm & Natural" },
    { value: "rich-modern", label: "Rich & Modern" }
  ];
  const themePicker = document.createElement("label");
  themePicker.className = "theme-picker";
  themePicker.append(document.createTextNode("Theme"));

  const themeSelect = document.createElement("select");
  themeSelect.id = "theme-select";
  themeSelect.setAttribute("aria-label", "Choose a color theme");
  themes.forEach(({ value, label }) => {
    const option = document.createElement("option");
    option.value = value;
    option.textContent = label;
    themeSelect.append(option);
  });
  themePicker.append(themeSelect);

  const header = document.querySelector(".nav-wrap");
  const nav = document.querySelector("#primary-nav");
  if (header && nav) header.insertBefore(themePicker, nav.nextSibling);

  let savedTheme = "rich-modern";
  try {
    const storedTheme = window.localStorage.getItem("everyday-impact-theme");
    if (themes.some(({ value }) => value === storedTheme)) savedTheme = storedTheme;
  } catch {
    // The selector still works for this page when browser storage is unavailable.
  }

  const applyTheme = (theme) => {
    document.documentElement.dataset.theme = theme;
    themeSelect.value = theme;
  };
  applyTheme(savedTheme);
  themeSelect.addEventListener("change", () => {
    applyTheme(themeSelect.value);
    try {
      window.localStorage.setItem("everyday-impact-theme", themeSelect.value);
    } catch {
      // Keep the selected theme for this page even if it cannot be persisted.
    }
  });

  const menuButton = document.querySelector(".menu-toggle");
  if (menuButton && nav) {
    menuButton.addEventListener("click", () => {
      const isOpen = menuButton.getAttribute("aria-expanded") === "true";
      menuButton.setAttribute("aria-expanded", String(!isOpen));
      nav.classList.toggle("is-open", !isOpen);
    });
  }

  document.querySelectorAll("[data-year]").forEach((element) => {
    element.textContent = new Date().getFullYear();
  });

  const carousel = document.querySelector(".hero-carousel");
  if (carousel) {
    const slides = carousel.querySelectorAll(".carousel-slide");
    const dots = carousel.querySelectorAll(".carousel-dots button");
    const viewport = carousel.querySelector(".carousel-viewport");
    const rotationButton = carousel.querySelector(".carousel-rotation");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let currentSlide = 0;
    let paused = reducedMotion.matches;
    let hovered = carousel.matches(":hover");
    let focused = carousel.contains(document.activeElement);
    let timer;

    const showSlide = (index) => {
      currentSlide = (index + slides.length) % slides.length;
      slides.forEach((slide, slideIndex) => {
        slide.hidden = slideIndex !== currentSlide;
      });
      dots.forEach((dot, slideIndex) => {
        if (slideIndex === currentSlide) dot.setAttribute("aria-current", "true");
        else dot.removeAttribute("aria-current");
      });
    };

    const updateRotation = () => {
      window.clearInterval(timer);
      const rotating = !paused && !hovered && !focused && !document.hidden;
      viewport.setAttribute("aria-live", rotating ? "off" : "polite");
      rotationButton.textContent = paused ? "Play slideshow" : "Pause slideshow";
      if (rotating) timer = window.setInterval(() => showSlide(currentSlide + 1), 5000);
    };

    const selectSlide = (index) => {
      paused = true;
      updateRotation();
      showSlide(index);
    };

    carousel.querySelector(".carousel-previous").addEventListener("click", () => selectSlide(currentSlide - 1));
    carousel.querySelector(".carousel-next").addEventListener("click", () => selectSlide(currentSlide + 1));
    dots.forEach((dot, index) => dot.addEventListener("click", () => selectSlide(index)));
    rotationButton.addEventListener("click", () => {
      paused = !paused;
      updateRotation();
    });
    carousel.addEventListener("mouseenter", () => {
      hovered = true;
      updateRotation();
    });
    carousel.addEventListener("mouseleave", () => {
      hovered = false;
      updateRotation();
    });
    carousel.addEventListener("focusin", () => {
      focused = true;
      updateRotation();
    });
    carousel.addEventListener("focusout", (event) => {
      focused = carousel.contains(event.relatedTarget);
      updateRotation();
    });
    document.addEventListener("visibilitychange", updateRotation);
    reducedMotion.addEventListener("change", () => {
      if (reducedMotion.matches) paused = true;
      updateRotation();
    });
    carousel.querySelector(".carousel-controls").hidden = false;
    updateRotation();
  }

  // Demo-only form: it validates and displays a local preview; it sends nothing.
  const form = document.querySelector("#nomination-form");
  if (form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const name = document.querySelector("#nominee").value.trim();
      const message = document.querySelector("#form-message");
      message.textContent = name
        ? `Demo preview: nomination for ${name} is complete. No information was sent or saved.`
        : "Please enter a name.";
    });
  }
});
