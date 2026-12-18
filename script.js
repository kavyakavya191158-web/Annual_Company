// Mobile navigation
const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
if (menuButton && nav) {
  menuButton.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("nav-open");
    menuButton.setAttribute("aria-expanded", isOpen);
    menuButton.textContent = isOpen ? "✕" : "☰";
  });
}

// Keep the navigation visible over the hero and give the reference style countdown real values.
const siteHeader = document.querySelector(".site-header");
window.addEventListener("scroll", () => siteHeader?.classList.toggle("is-scrolled", window.scrollY > 24), { passive: true });
// Exact event instant: 18 December 2026, 6:30 PM India Standard Time.
// The explicit UTC offset prevents the visitor's local timezone from shifting it.
const eventTime = new Date("2026-12-18T18:30:00+05:30").getTime();
let countdownInterval;
function updateCountdown() {
  const daysEl = document.getElementById("days");
  if (!daysEl) return;
  let left = eventTime - Date.now();
  if (left <= 0) {
    ["days", "hours", "minutes", "seconds"].forEach(id => {
      const node = document.getElementById(id);
      if (node) node.textContent = "00";
    });
    if (countdownInterval) clearInterval(countdownInterval);
    return;
  }
  const days = Math.floor(left / 86400000); left %= 86400000;
  const hours = Math.floor(left / 3600000); left %= 3600000;
  const minutes = Math.floor(left / 60000); const seconds = Math.floor(left % 60000 / 1000);
  [["days", days], ["hours", hours], ["minutes", minutes], ["seconds", seconds]].forEach(([id, value]) => {
    const node = document.getElementById(id);
    if (node) node.textContent = String(value).padStart(2, "0");
  });
}
updateCountdown();
if (document.getElementById("days") && Date.now() < eventTime) {
  countdownInterval = setInterval(updateCountdown, 1000);
}

// Fade-in-on-scroll effect
const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach(item => observer.observe(item));
} else {
  revealItems.forEach(item => item.classList.add("visible"));
}

// Front-end RSVP demo. Connect this form to a backend or form service to receive submissions.
const rsvpForm = document.getElementById("rsvpForm");
if (rsvpForm) {
  rsvpForm.addEventListener("submit", event => {
    event.preventDefault();
    const name = rsvpForm.elements.name.value.trim();
    const email = rsvpForm.elements.email.value.trim();
    const phone = rsvpForm.elements.phone.value.trim();
    const attendance = rsvpForm.elements.attendance.value;
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    const phoneValid = /^\+?[\d\s().-]{7,20}$/.test(phone) && phone.replace(/\D/g, "").length >= 7;
    rsvpForm.elements.email.setCustomValidity(emailValid ? "" : "Enter a valid email address.");
    rsvpForm.elements.phone.setCustomValidity(phoneValid ? "" : "Enter a valid phone number.");
    if (!name || !emailValid || !phoneValid || !attendance) {
      rsvpForm.reportValidity();
      return;
    }
    const response = { name, email, phone, attendance, guests: rsvpForm.elements.guests.value, dietary: rsvpForm.elements.dietary.value.trim(), submittedAt: new Date().toISOString() };
    try {
      const saved = JSON.parse(localStorage.getItem("noireGalaRsvps") || "[]");
      saved.push(response);
      localStorage.setItem("noireGalaRsvps", JSON.stringify(saved));
    } catch (error) { console.warn("This browser could not save the demo RSVP.", error); }
    document.getElementById("rsvpModalMessage").textContent = attendance === "Joyfully accept"
      ? `Thank you, ${name}. Your RSVP is recorded in this browser. We look forward to welcoming you.`
      : `Thank you for letting us know, ${name}. Your reply is recorded in this browser.`;
    document.getElementById("rsvpModal").hidden = false;
    document.querySelector(".rsvp-modal-close").focus();
    rsvpForm.reset();
  });
}

const rsvpModal = document.getElementById("rsvpModal");
const closeRsvpModal = () => { if (rsvpModal) rsvpModal.hidden = true; };
rsvpModal?.querySelector(".rsvp-modal-close")?.addEventListener("click", closeRsvpModal);
rsvpModal?.querySelector(".rsvp-modal-done")?.addEventListener("click", closeRsvpModal);
rsvpModal?.addEventListener("click", event => { if (event.target === rsvpModal) closeRsvpModal(); });
document.addEventListener("keydown", event => { if (event.key === "Escape") closeRsvpModal(); });
