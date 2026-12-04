// Moves through the slides in index.html.
// Keys: arrows, Space, PageUp/PageDown, Home/End; "o" shows every slide.
// The URL's hash, #/<n>, is the current slide, so a reload or a shared link keeps the place.
// Opened with ?notes, the page is the speaker view,
// and any other window of the deck follows it.

(() => {
  const STAGE_WIDTH = 1280;
  const STAGE_HEIGHT = 720;

  const slides = [...document.querySelectorAll(".slide")];
  const speaker = new URLSearchParams(location.search).has("notes");
  const channel = "BroadcastChannel" in window ? new BroadcastChannel("deck") : null;

  const progress = document.createElement("div");
  progress.className = "progress";
  const counter = document.createElement("div");
  counter.className = "counter";
  document.body.append(progress, counter);

  let index = 0;
  let step = 0;
  let started = null;

  const stepsOf = (slide) => [...slide.querySelectorAll("[data-step]")];

  function render() {
    slides.forEach((slide, i) => slide.classList.toggle("current", i === index));
    stepsOf(slides[index]).forEach((el, i) => el.classList.toggle("pending", i >= step));
    progress.style.width = `${((index + 1) / slides.length) * 100}%`;
    counter.textContent = `${index + 1} / ${slides.length}`;
    if (location.hash !== `#/${index + 1}`) history.replaceState(null, "", `#/${index + 1}`);
    if (speaker) renderSpeaker();
  }

  // Goes to a slide and step, telling the other windows unless the move came from one.
  function go(i, s = 0, quiet = false) {
    index = Math.max(0, Math.min(slides.length - 1, i));
    step = Math.max(0, Math.min(stepsOf(slides[index]).length, s));
    render();
    if (!quiet && channel) channel.postMessage({ index, step });
  }

  function next() {
    if (step < stepsOf(slides[index]).length) go(index, step + 1);
    else if (index < slides.length - 1) go(index + 1, 0);
  }

  function prev() {
    if (step > 0) go(index, step - 1);
    else if (index > 0) go(index - 1, stepsOf(slides[index - 1]).length);
  }

  function fromHash() {
    const n = Number.parseInt(location.hash.replace(/^#\/?/, ""), 10);
    return Number.isNaN(n) ? 0 : n - 1;
  }

  // Scales the stage to the window, or to the left part of it in the speaker view.
  function fit() {
    const width = speaker ? window.innerWidth * 0.58 - 48 : window.innerWidth;
    const height = speaker ? window.innerHeight - 48 : window.innerHeight;
    const scale = Math.min(width / STAGE_WIDTH, height / STAGE_HEIGHT);
    document.documentElement.style.setProperty("--scale", scale);
    document.documentElement.style.setProperty("--panel-width", `${window.innerWidth * 0.42 - 48}px`);
  }

  function toggleOverview() {
    document.body.classList.toggle("overview");
    if (document.body.classList.contains("overview")) {
      slides[index].scrollIntoView({ block: "center" });
    }
  }

  // The speaker view: the slide, its notes, the next slide's title, and a clock from the first move.
  let panel;
  function renderSpeaker() {
    if (!panel) {
      panel = document.createElement("aside");
      panel.className = "speaker-panel";
      panel.innerHTML = '<div class="clock">00:00</div><div class="text"></div><div class="next"></div>';
      document.body.append(panel);
      setInterval(tick, 1000);
    }
    const notes = slides[index].querySelector(".notes");
    panel.querySelector(".text").innerHTML = notes ? notes.innerHTML : "<p>(no notes)</p>";
    const following = slides[index + 1]?.querySelector("h1, h2");
    panel.querySelector(".next").textContent = following ? `Next: ${following.textContent}` : "Last slide";
  }

  function tick() {
    if (started === null) return;
    const seconds = Math.floor((Date.now() - started) / 1000);
    const mm = String(Math.floor(seconds / 60)).padStart(2, "0");
    const ss = String(seconds % 60).padStart(2, "0");
    panel.querySelector(".clock").textContent = `${mm}:${ss}`;
  }

  document.addEventListener("keydown", (event) => {
    if (event.metaKey || event.ctrlKey || event.altKey) return;
    if (started === null) started = Date.now();
    switch (event.key) {
      case "ArrowRight":
      case "ArrowDown":
      case "PageDown":
      case " ":
        next();
        break;
      case "ArrowLeft":
      case "ArrowUp":
      case "PageUp":
        prev();
        break;
      case "Home":
        go(0);
        break;
      case "End":
        go(slides.length - 1);
        break;
      case "o":
        toggleOverview();
        break;
      case "Escape":
        document.body.classList.remove("overview");
        break;
      default:
        return;
    }
    event.preventDefault();
  });

  // In the overview, a click opens that slide.
  slides.forEach((slide, i) =>
    slide.addEventListener("click", () => {
      if (!document.body.classList.contains("overview")) return;
      document.body.classList.remove("overview");
      go(i);
    }),
  );

  let touchX = null;
  document.addEventListener("touchstart", (event) => (touchX = event.touches[0].clientX), { passive: true });
  document.addEventListener("touchend", (event) => {
    if (touchX === null) return;
    const dx = event.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 50) (dx < 0 ? next : prev)();
    touchX = null;
  });

  if (channel) channel.onmessage = ({ data }) => go(data.index, data.step, true);
  window.addEventListener("hashchange", () => go(fromHash()));
  window.addEventListener("resize", fit);

  if (speaker) document.body.classList.add("speaker");
  fit();
  go(fromHash(), 0, true);
})();
