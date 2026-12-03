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

  // Sends the nomination to Splitforms and reports progress and the result in an overlay.
  const form = document.querySelector("#nomination-form");
  const statusDialog = document.querySelector("#status-dialog");
  if (form && statusDialog) {
    const title = statusDialog.querySelector("#status-title");
    const text = statusDialog.querySelector("#status-text");
    const closeButton = statusDialog.querySelector("#status-close");
    const submitButton = form.querySelector('button[type="submit"]');
    const showStatus = (state, heading, body) => {
      statusDialog.dataset.state = state;
      title.textContent = heading;
      text.textContent = body;
      closeButton.hidden = state === "sending";
    };
    closeButton.addEventListener("click", () => statusDialog.close());
    // The overlay cannot be dismissed with Escape while a request is in flight.
    statusDialog.addEventListener("cancel", (event) => {
      if (statusDialog.dataset.state === "sending") event.preventDefault();
    });
    statusDialog.addEventListener("close", () => {
      if (statusDialog.dataset.state === "success") window.scrollTo({ top: 0, behavior: "smooth" });
      else submitButton.focus();
    });
    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      submitButton.disabled = true;
      showStatus("sending", "Sending your nomination…", "Please wait a moment.");
      statusDialog.showModal();
      try {
        const response = await fetch(form.action, {
          method: "POST",
          headers: { Accept: "application/json" },
          body: new FormData(form)
        });
        const result = await response.json();
        if (!response.ok || !result.success) throw new Error(result.message);
        form.reset();
        showStatus("success", "Thank you!", "Your nomination was sent to the project team.");
      } catch (error) {
        showStatus("error", "Something went wrong", "We couldn't send your nomination. Please check your connection and try again. Your answers are still in the form.");
      } finally {
        submitButton.disabled = false;
        closeButton.focus();
      }
    });
  }
});
