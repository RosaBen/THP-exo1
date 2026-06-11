const themeBtn = document.querySelector(".btn-theme");
const contrastBtn = document.querySelector(".btn-contrast");

// Applique les deux classes (thème + contraste) simultanément sur <html>
function applyClasses () {
  const theme = localStorage.getItem("theme") || "toggle-light";
  const contrastActive = localStorage.getItem("contrast-active") === "true";

  let classes = theme;
  if (contrastActive) {
    classes += theme === "toggle-dark" ? " toggle-contrast-dark" : " toggle-contrast-light";
  }
  document.documentElement.className = classes;
}

// toggles

function toggleTheme () {
  const activeTheme = localStorage.getItem("theme") || "toggle-light";
  const newTheme = activeTheme === "toggle-dark" ? "toggle-light" : "toggle-dark";
  localStorage.setItem("theme", newTheme);
  themeBtn.textContent = newTheme === "toggle-dark" ? "Normal mode" : "Inverted mode";
  applyClasses();
}

function toggleContrast () {
  const contrastActive = localStorage.getItem("contrast-active") === "true";
  const newContrastActive = !contrastActive;
  localStorage.setItem("contrast-active", newContrastActive);
  contrastBtn.textContent = newContrastActive ? "Remove additional contrast" : "Add more contrast";
  applyClasses();
}

// Initialisation au chargement de la page
(function init () {
  const theme = localStorage.getItem("theme") || "toggle-light";
  const contrastActive = localStorage.getItem("contrast-active") === "true";
  themeBtn.textContent = theme === "toggle-dark" ? "Normal mode" : "Inverted mode";
  contrastBtn.textContent = contrastActive ? "Remove additional contrast" : "Add more contrast";
  applyClasses();
})();

// event listeners

themeBtn.addEventListener("click", toggleTheme);
contrastBtn.addEventListener("click", toggleContrast);
