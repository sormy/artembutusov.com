const STATES = ["auto", "off", "on"];
const STORAGE_KEY = "motion";
const root = document.documentElement;
const button = document.getElementById("motion");

const current = () => root.dataset.motion || "auto";

function remember(state) {
  try {
    if (state === "auto") localStorage.removeItem(STORAGE_KEY);
    else localStorage.setItem(STORAGE_KEY, state);
  } catch {}
}

function show(state) {
  button.title = `Animations: ${state}`;
}

function apply(state) {
  if (state === "auto") delete root.dataset.motion;
  else root.dataset.motion = state;
  remember(state);
  show(state);
}

button.addEventListener("click", () =>
  apply(STATES[(STATES.indexOf(current()) + 1) % STATES.length]),
);
show(current());
