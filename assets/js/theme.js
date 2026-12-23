const THEMES = ["system", "light", "dark"];
const ICONS = { system: "◐", light: "☀", dark: "☾" };
const STORAGE_KEY = "theme";
const root = document.documentElement;
const button = document.getElementById("theme");

const current = () => root.dataset.theme || "system";

function remember(theme) {
  try {
    if (theme === "system") localStorage.removeItem(STORAGE_KEY);
    else localStorage.setItem(STORAGE_KEY, theme);
  } catch {}
}

function tellGiscus(theme) {
  const frame = document.querySelector("iframe.giscus-frame");
  const giscusTheme = theme === "system" ? "preferred_color_scheme" : theme;
  frame?.contentWindow.postMessage(
    { giscus: { setConfig: { theme: giscusTheme } } },
    "https://giscus.app",
  );
}

function show(theme) {
  button.textContent = ICONS[theme];
  button.title = `Theme: ${theme}`;
}

function apply(theme) {
  if (theme === "system") delete root.dataset.theme;
  else root.dataset.theme = theme;
  remember(theme);
  tellGiscus(theme);
  show(theme);
}

button.addEventListener("click", () =>
  apply(THEMES[(THEMES.indexOf(current()) + 1) % THEMES.length]),
);
show(current());
