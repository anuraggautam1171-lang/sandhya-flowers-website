const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
menuButton.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
});
document.querySelectorAll(".nav a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
}));
document.getElementById("year").textContent = new Date().getFullYear();

document.getElementById("bookingForm").addEventListener("submit", event => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const message = [
    "Namaste Sandhya Flowers Decoration and Events,",
    "",
    "I would like to enquire about a booking.",
    `Name: ${data.get("name")}`,
    `Mobile: ${data.get("phone")}`,
    `Service: ${data.get("event")}`,
    `Event date: ${data.get("date") || "Not decided"}`,
    `Details: ${data.get("message") || "Please contact me to discuss."}`
  ].join("\n");
  window.open(`https://wa.me/918400483959?text=${encodeURIComponent(message)}`, "_blank", "noopener");
});