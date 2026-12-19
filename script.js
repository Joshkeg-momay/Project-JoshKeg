const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");

if (navToggle && navLinks) {
  navToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
    navToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
  });
}

const galleryImages = document.querySelectorAll(".gallery-item img");
const lightbox = document.querySelector(".gallery-lightbox");
const lightboxImage = document.querySelector(".gallery-lightbox-image");
const lightboxCaption = document.querySelector(".gallery-lightbox-caption");
const lightboxClose = document.querySelector(".gallery-lightbox-close");

if (lightbox instanceof HTMLDialogElement && lightboxImage instanceof HTMLImageElement && lightboxCaption && lightboxClose) {
  let activeGalleryImage = null;

  const resetZoom = () => {
    lightboxImage.classList.remove("is-zoomed");
    lightboxImage.style.transformOrigin = "";
    lightboxImage.setAttribute("aria-label", "Tap to zoom in at this point");
  };

  galleryImages.forEach((image) => {
    image.tabIndex = 0;
    image.setAttribute("role", "button");
    image.setAttribute("aria-label", `Open ${image.alt} in image viewer`);

    const openLightbox = () => {
      activeGalleryImage = image;
      lightboxImage.src = image.src;
      lightboxImage.alt = image.alt;
      lightboxCaption.textContent = image.closest("figure")?.querySelector("figcaption")?.textContent ?? image.alt;
      resetZoom();
      lightbox.showModal();
    };

    image.addEventListener("click", openLightbox);
    image.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openLightbox();
      }
    });
  });

  lightboxImage.addEventListener("click", (event) => {
    if (lightboxImage.classList.contains("is-zoomed")) {
      resetZoom();
      return;
    }

    const bounds = lightboxImage.getBoundingClientRect();
    const x = ((event.clientX - bounds.left) / bounds.width) * 100;
    const y = ((event.clientY - bounds.top) / bounds.height) * 100;
    lightboxImage.style.transformOrigin = `${x}% ${y}%`;
    lightboxImage.classList.add("is-zoomed");
    lightboxImage.setAttribute("aria-label", "Zoomed image. Tap or click to reset");
  });

  lightboxClose.addEventListener("click", () => lightbox.close());
  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) lightbox.close();
  });
  lightbox.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      event.preventDefault();
      lightbox.close();
    }
  });
  lightbox.addEventListener("close", () => {
    resetZoom();
    activeGalleryImage?.focus();
    activeGalleryImage = null;
  });
}
