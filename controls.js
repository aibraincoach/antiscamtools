// Text size and contrast, shared with My Call Helper (same site, same "mch.settings").
// The only script on the page. Nothing is sent anywhere.
(function () {
  var KEY = "mch.settings";
  var LAST = 4;
  var root = document.documentElement;
  var trigger = document.querySelector(".trigger");
  var group = document.getElementById("text-controls");
  var smaller = group.querySelector('[data-action="smaller"]');
  var bigger = group.querySelector('[data-action="bigger"]');
  var contrast = group.querySelector('[data-action="contrast"]');

  function read() {
    return {
      textStep: Number(root.getAttribute("data-text-step")) || 0,
      contrast: root.getAttribute("data-contrast") === "high" ? "high" : "normal",
    };
  }

  function show(s) {
    root.setAttribute("data-text-step", String(s.textStep));
    root.setAttribute("data-contrast", s.contrast);
    smaller.disabled = s.textStep <= 0;
    smaller.textContent = s.textStep <= 0 ? "Smallest text" : "Smaller text";
    bigger.disabled = s.textStep >= LAST;
    bigger.textContent = s.textStep >= LAST ? "Biggest text" : "Bigger text";
    contrast.setAttribute("aria-pressed", s.contrast === "high" ? "true" : "false");
    contrast.textContent = "High contrast: " + (s.contrast === "high" ? "On" : "Off");
  }

  function save(s) {
    try {
      window.localStorage.setItem(KEY, JSON.stringify(s));
    } catch (e) {
      // A full or blocked localStorage must not break the controls.
    }
    show(s);
  }

  function setOpen(open) {
    group.setAttribute("data-open", open ? "true" : "false");
    trigger.setAttribute("aria-expanded", open ? "true" : "false");
  }

  smaller.addEventListener("click", function () {
    var s = read();
    save({ textStep: Math.max(0, s.textStep - 1), contrast: s.contrast });
  });
  bigger.addEventListener("click", function () {
    var s = read();
    save({ textStep: Math.min(LAST, s.textStep + 1), contrast: s.contrast });
  });
  contrast.addEventListener("click", function () {
    var s = read();
    save({ textStep: s.textStep, contrast: s.contrast === "high" ? "normal" : "high" });
  });
  trigger.addEventListener("click", function () {
    setOpen(group.getAttribute("data-open") !== "true");
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && group.getAttribute("data-open") === "true") {
      setOpen(false);
      trigger.focus();
    }
  });
  document.addEventListener("click", function (e) {
    if (!e.target.closest(".controls")) setOpen(false);
  });
  window.matchMedia("(min-width: 1000px)").addEventListener("change", function (m) {
    if (m.matches) setOpen(false);
  });

  show(read());
})();
