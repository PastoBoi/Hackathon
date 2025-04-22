// filepath: deno-website/public/script.js
document.addEventListener("DOMContentLoaded", () => {
  const greetingElement = document.getElementById("greeting");
  if (greetingElement) {
    greetingElement.textContent = "Welcome to the Deno Website!";
  }

  const button = document.getElementById("action-button");
  if (button) {
    button.addEventListener("click", () => {
      alert("Button clicked!");
    });
  }
});