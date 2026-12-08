const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.getElementById("site-nav");

menuToggle.addEventListener("click", () => {
  const open = siteNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", open);
  menuToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
});

const gallery = document.querySelector(".gallery");

if (gallery) {
  const lightbox = document.getElementById("lightbox");
  const lightboxImage = lightbox.querySelector("img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const filters = document.querySelectorAll("[data-filter]");

  gallery.addEventListener("click", (event) => {
    const photo = event.target.closest("button");
    if (!photo) return;

    const image = photo.querySelector("img");
    lightboxImage.src = image.src;
    lightboxImage.alt = image.alt;
    lightboxCaption.textContent = photo.dataset.caption;
    lightbox.showModal();
  });

  document.getElementById("lightbox-close").addEventListener("click", () => lightbox.close());
  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) lightbox.close();
  });

  filters.forEach((filter) => {
    filter.addEventListener("click", (event) => {
      event.preventDefault();
      const category = filter.dataset.filter;

      filters.forEach((other) => other.setAttribute("aria-pressed", other === filter));
      gallery.querySelectorAll("button").forEach((photo) => {
        photo.hidden = category !== "all" && photo.dataset.category !== category;
      });
    });
  });
}

const form = document.getElementById("enquiry-form");

if (form) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const data = new FormData(form);
    const lines = [
      "Hi My Table Stories, I'd like to place an enquiry.",
      `Name: ${data.get("name")}`,
      `Looking for: ${data.get("order")}`,
      `Occasion: ${data.get("occasion")}`,
      `Date: ${data.get("date")}`,
      `Guests: ${data.get("guests") || "Not sure yet"}`,
    ];

    const message = data.get("message").trim();
    if (message) {
      lines.push(`Notes: ${message}`);
    }

    window.open(`${form.action}?text=${encodeURIComponent(lines.join("\n"))}`, "_blank", "noopener");
  });
}
