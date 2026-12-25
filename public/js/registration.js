const REGISTRATION_URL = "https://kontti.pitva.fi/mela-2027";
const TARGET = new Date("2027-01-01T00:00:00+02:00").getTime();

const el = document.getElementById("countdown");
const openNote = document.getElementById("countdown-open");
const cta = document.getElementById("countdown-cta");
const ctaLink = cta ? cta.querySelector("a") : null;

if (ctaLink) ctaLink.setAttribute("href", REGISTRATION_URL);

const setUnit = (unit, value) => {
  const node = document.querySelector(`[data-unit="${unit}"]`);
  if (node) node.textContent = String(value).padStart(2, "0");
};

const openRegistration = () => {
  if (el) el.hidden = true;
  if (openNote) openNote.hidden = false;
  if (cta) cta.hidden = false;
  window.location.replace(REGISTRATION_URL);
};

const tick = () => {
  const diff = TARGET - Date.now();

  if (diff <= 0) {
    setUnit("days", 0);
    setUnit("hours", 0);
    setUnit("minutes", 0);
    setUnit("seconds", 0);
    openRegistration();
    return;
  }

  const seconds = Math.floor(diff / 1000);
  setUnit("days", Math.floor(seconds / 86400));
  setUnit("hours", Math.floor((seconds % 86400) / 3600));
  setUnit("minutes", Math.floor((seconds % 3600) / 60));
  setUnit("seconds", seconds % 60);
};

tick();
setInterval(tick, 1000);
