// Get the root element (html element)
const root = document.documentElement;
let theme = "dark";

document.addEventListener("DOMContentLoaded", function () {
  const themeToggle = document.querySelector(".theme-toggle");

  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      if (theme == "light") {
        setDarkTheme();
      } else {
        setLightTheme();
      }
    });
  }
});

function setLightTheme() {
  theme = "light";
  root.style.setProperty("--bg-primary", "#fff"); // Light background
  root.style.setProperty("--text-primary", "#000"); // Dark text
  root.style.setProperty("--hover-color", "#f0f0f0");
}

// Function to change the theme to a dark theme
function setDarkTheme() {
  theme = "dark";
  root.style.setProperty("--bg-primary", "#000"); // Dark background
  root.style.setProperty("--text-primary", "#fff"); // Light text
  root.style.setProperty("--hover-color", "#201e1e");
}

setDarkTheme();

header = document.getElementById("header");
container = document.getElementById("container");
container.addEventListener("wheel", function () {
  console.log(window.scrollY);
  if (window.scrollY > 65) {
    header.style.backdropFilter = "blur(10px)";
    header.style.boxShadow = "0px 0px 1px 0px var(--hover-color)";
  } else {
    header.style.filter = "blur(0px)";
    header.style.backdropFilter = "blur(0px)";
    header.style.boxShadow = "none";
  }
});
