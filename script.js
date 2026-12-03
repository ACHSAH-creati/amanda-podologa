const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector("#primary-nav");

if (menuToggle && primaryNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    primaryNav.classList.toggle("is-open", !isOpen);
  });

  primaryNav.addEventListener("click", (event) => {
    if (event.target instanceof HTMLAnchorElement) {
      menuToggle.setAttribute("aria-expanded", "false");
      primaryNav.classList.remove("is-open");
    }
  });
}

const bookingForm = document.querySelector("#booking-form");
if (bookingForm instanceof HTMLFormElement) {
  bookingForm.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!bookingForm.reportValidity()) {
      return;
    }

    const formData = new FormData(bookingForm);
    const name = String(formData.get("name")).trim();
    const service = String(formData.get("service")).trim();
    const preference = String(formData.get("preference")).trim();
    const message = [
      "Olá, Amanda! Gostaria de solicitar um agendamento.",
      `Nome: ${name}`,
      `Cuidado de interesse: ${service}`,
      preference ? `Preferência de dia/horário: ${preference}` : "",
    ].filter(Boolean).join("\n");

    window.open(`https://wa.me/?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
  });
}

const serviceTrack = document.querySelector("#service-track");
const previousServices = document.querySelector("#services-previous");
const nextServices = document.querySelector("#services-next");

if (serviceTrack && previousServices instanceof HTMLButtonElement && nextServices instanceof HTMLButtonElement) {
  const updateServiceControls = () => {
    const maxScroll = serviceTrack.scrollWidth - serviceTrack.clientWidth;
    previousServices.disabled = serviceTrack.scrollLeft <= 1;
    nextServices.disabled = serviceTrack.scrollLeft >= maxScroll - 1;
  };

  const scrollServices = (direction) => {
    const firstCard = serviceTrack.querySelector(".service-card");
    if (!firstCard) {
      return;
    }

    const trackStyle = window.getComputedStyle(serviceTrack);
    const gap = parseFloat(trackStyle.columnGap || trackStyle.gap) || 0;
    const distance = firstCard.getBoundingClientRect().width + gap;
    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
    serviceTrack.scrollBy({ left: direction * distance, behavior });
  };

  previousServices.addEventListener("click", () => scrollServices(-1));
  nextServices.addEventListener("click", () => scrollServices(1));
  serviceTrack.addEventListener("scroll", updateServiceControls, { passive: true });
  window.addEventListener("resize", updateServiceControls);
  updateServiceControls();
}
