const buttons = document.querySelectorAll("[data-lang]");
function setLang(l) {
  document.documentElement.lang = l;
  buttons.forEach((b) => b.classList.toggle("active", b.dataset.lang === l));
  document.querySelectorAll("[data-en],[data-id]").forEach((e) => {
    if (e.dataset[l] !== undefined) e.textContent = e.dataset[l];
  });
  document.querySelectorAll("[data-en-html],[data-id-html]").forEach((e) => {
    if (e.dataset[l + "Html"] !== undefined)
      e.innerHTML = e.dataset[l + "Html"];
  });
}
buttons.forEach((b) =>
  b.addEventListener("click", () =>
    setLang(
      b.dataset.lang === document.documentElement.lang
        ? b.dataset.lang === "en"
          ? "id"
          : "en"
        : b.dataset.lang,
    ),
  ),
);
document
  .getElementById("hamb")
  .addEventListener("click", () =>
    document.getElementById("links").classList.toggle("open"),
  );
document
  .querySelectorAll("#links a")
  .forEach((a) =>
    a.addEventListener("click", () =>
      document.getElementById("links").classList.remove("open"),
    ),
  );
document.getElementById("year").textContent = new Date().getFullYear();
const hamburger = document.getElementById("hamb");
const menuPanel = document.getElementById("links");
const menuBackdrop = document.getElementById("menu-backdrop");
const syncMenuState = () => {
  const open = menuPanel.classList.contains("open");
  menuBackdrop.classList.toggle("open", open);
  document.body.classList.toggle("menu-open", open);
  hamburger.setAttribute("aria-expanded", String(open));
  hamburger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
};
hamburger.addEventListener("click", syncMenuState);
document
  .querySelectorAll("#links a")
  .forEach((a) => a.addEventListener("click", syncMenuState));
menuBackdrop.addEventListener("click", () => {
  menuPanel.classList.remove("open");
  syncMenuState();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    menuPanel.classList.remove("open");
    syncMenuState();
  }
});
document.getElementById("panel-close").addEventListener("click", () => {
  menuPanel.classList.remove("open");
  syncMenuState();
});
const header = document.querySelector("header");
const updateHeader = () =>
  header.classList.toggle("scrolled", window.scrollY > 0);
window.addEventListener("scroll", updateHeader, { passive: true });
updateHeader();
const inquiryForm = document.getElementById("inquiry-form");
inquiryForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(inquiryForm);
  const subject = "Website inquiry: " + data.get("topic");
  const body = [
    "Name: " + data.get("fullName"),
    "Company: " + (data.get("company") || "Not provided"),
    "Email: " + data.get("email"),
    "",
    "Message:",
    data.get("message"),
  ].join("\n");
  window.location.href =
    "mailto:hello@mazaya.co.id?subject=" +
    encodeURIComponent(subject) +
    "&body=" +
    encodeURIComponent(body);
});
const inquiryTopic = document.getElementById("inquiry-topic");
const topicHint = document.getElementById("topic-hint");
const topicDescriptions = {
  "Holding Partnership":
    "For strategic partnerships, investment discussions, and group-level collaboration.",
  "Nusalovaroma Export Inquiry":
    "For product specifications, availability, volumes, and destination requirements.",
  "Technology Launch Updates":
    "For launch announcements and updates on technology and digital transformation services.",
  "Furniture Launch Updates":
    "For launch announcements, product releases, and furniture or interior enquiries.",
};
const updateTopicHint = () => {
  topicHint.textContent = topicDescriptions[inquiryTopic.value] || "";
};
inquiryTopic.addEventListener("change", updateTopicHint);
updateTopicHint();
