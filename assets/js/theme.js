const THEMES = ["system", "light", "dark"];
const ICONS = { system: "◐", light: "☀", dark: "☾" };
const STORAGE_KEY = "theme";
const GISCUS_ORIGIN = "https://giscus.app";
const root = document.documentElement;
const button = document.getElementById("theme");
const prefersDark = matchMedia("(prefers-color-scheme: dark)");

const current = () => root.dataset.theme || "system";

function remember(theme) {
  try {
    if (theme === "system") localStorage.removeItem(STORAGE_KEY);
    else localStorage.setItem(STORAGE_KEY, theme);
  } catch {}
}

function giscusTheme(theme) {
  const scheme =
    theme === "system" ? (prefersDark.matches ? "dark" : "light") : theme;
  return new URL(`/giscus/${scheme}.css`, location.href).href;
}

function tellGiscus(theme) {
  const frame = document.querySelector("iframe.giscus-frame");
  frame?.contentWindow.postMessage(
    { giscus: { setConfig: { theme: giscusTheme(theme) } } },
    GISCUS_ORIGIN,
  );
}

function loadGiscus(box) {
  const loader = document.createElement("script");
  loader.src = `${GISCUS_ORIGIN}/client.js`;
  loader.crossOrigin = "anonymous";
  loader.async = true;
  Object.assign(loader.dataset, JSON.parse(box.dataset.config), {
    theme: giscusTheme(current()),
  });
  box.after(loader);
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
prefersDark.addEventListener(
  "change",
  () => current() === "system" && tellGiscus("system"),
);
show(current());
const giscusBox = document.querySelector(".giscus");
if (giscusBox) loadGiscus(giscusBox);
