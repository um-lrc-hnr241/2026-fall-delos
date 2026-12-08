(() => {
  const savedTheme = localStorage.getItem("delos-theme");
  const initialTheme = savedTheme === "light" ? "light" : "dark";
  document.body.dataset.theme = initialTheme;

  if (document.body.classList.contains("landing-page")) return;

  const button = document.createElement("button");
  button.type = "button";
  button.className = "theme-toggle";

  function updateButton() {
    const isLight = document.body.dataset.theme === "light";
    button.textContent = isLight ? "Switch to dark mode" : "Switch to light mode";
    button.setAttribute("aria-pressed", String(isLight));
  }

  button.addEventListener("click", () => {
    const nextTheme = document.body.dataset.theme === "light" ? "dark" : "light";
    document.body.dataset.theme = nextTheme;
    localStorage.setItem("delos-theme", nextTheme);
    updateButton();
  });

  updateButton();
  document.body.append(button);
})();
