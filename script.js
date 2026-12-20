(() => {
  const config = window.FUTURE_EVENTS_CONFIG || {};
  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");

  if (menuButton && nav) {
    menuButton.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", String(isOpen));
      menuButton.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
    });
    nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
      nav.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
    }));
  }

  const cards = [...document.querySelectorAll(".property-card")];
  const filterButtons = [...document.querySelectorAll(".filter-btn")];
  const search = document.querySelector("#property-search");
  let activeFilter = "all";

  function filterProperties() {
    const term = (search?.value || "").trim().toLowerCase();
    cards.forEach(card => {
      const matchesFilter = activeFilter === "all" || card.dataset.kind === activeFilter;
      const matchesSearch = (card.dataset.search || "").includes(term) || card.textContent.toLowerCase().includes(term);
      card.classList.toggle("hidden", !(matchesFilter && matchesSearch));
    });
  }
  filterButtons.forEach(button => button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    filterButtons.forEach(item => item.classList.toggle("active", item === button));
    filterProperties();
  }));
  search?.addEventListener("input", filterProperties);

  document.querySelectorAll("[data-property]").forEach(link => link.addEventListener("click", () => {
    const select = document.querySelector('select[name="interest"]');
    const message = document.querySelector('textarea[name="message"]');
    if (select) select.value = "Finding a property to rent";
    if (message) message.value = `I would like more information about: ${link.dataset.property}. Please confirm current availability and details.`;
  }));

  const emailLink = document.querySelector("#contact-email");
  if (emailLink && config.email) {
    emailLink.textContent = config.email;
    emailLink.href = `mailto:${config.email}`;
  }
  const phoneLink = document.querySelector("#contact-phone");
  if (phoneLink && config.displayPhone) phoneLink.textContent = config.displayPhone;
  if (phoneLink && config.whatsappNumber && !config.whatsappNumber.includes("000000")) {
    phoneLink.href = `https://wa.me/${config.whatsappNumber}`;
    phoneLink.target = "_blank";
    phoneLink.rel = "noopener noreferrer";
    phoneLink.textContent = config.displayPhone || "Chat on WhatsApp";
  }

  const form = document.querySelector("#enquiry-form");
  const status = document.querySelector("#form-status");
  form?.addEventListener("submit", event => {
    event.preventDefault();
    const data = new FormData(form);
    const required = ["name", "email", "interest", "message"];
    for (const key of required) {
      if (!String(data.get(key) || "").trim()) {
        status.textContent = "Please complete all required fields.";
        return;
      }
    }
    const number = String(config.whatsappNumber || "").replace(/\D/g, "");
    if (!number || number.endsWith("0000000000")) {
      status.textContent = "Please configure your official WhatsApp number in config.js before publishing the enquiry form.";
      return;
    }
    const message = [
      "FUTURE EVENTS HOMES & PROPERTY — WEBSITE ENQUIRY",
      `Name: ${data.get("name")}`,
      `Email: ${data.get("email")}`,
      `Phone: ${data.get("phone") || "Not provided"}`,
      `Interest: ${data.get("interest")}`,
      `Message: ${data.get("message")}`
    ].join("\n");
    const url = `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank", "noopener,noreferrer");
    status.textContent = "WhatsApp opened with your enquiry. Review it and press Send to submit.";
  });

  const year = document.querySelector("#year");
  if (year) year.textContent = new Date().getFullYear();
})();
