const themes = {
  blue: true,
  green: true,
  violet: true,
  amber: true
};

function applyTheme(theme) {
  const selectedTheme = themes[theme] ? theme : "blue";
  document.body.dataset.theme = selectedTheme;
  localStorage.setItem("portfolio-theme", selectedTheme);
  document.querySelectorAll(".theme-dot").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.theme === selectedTheme);
  });
}

document.querySelectorAll(".theme-dot").forEach((button) => {
  button.addEventListener("click", () => applyTheme(button.dataset.theme));
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.16
});

document.querySelectorAll(".reveal").forEach((section) => {
  revealObserver.observe(section);
});

applyTheme(localStorage.getItem("portfolio-theme") || "blue");
