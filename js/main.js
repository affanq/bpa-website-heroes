// Shared, intentionally small JavaScript for the starter website.
document.addEventListener("DOMContentLoaded", () => {
  const nav = document.querySelector("#primary-nav");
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

  document.querySelectorAll("[data-dialog-open]").forEach((button) => {
    const dialog = document.getElementById(button.dataset.dialogOpen);
    if (dialog instanceof HTMLDialogElement) {
      button.addEventListener("click", () => dialog.showModal());
    }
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
