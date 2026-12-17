const { chromium } = require("playwright");
const path = require("path");
(async () => {
  const [base, out] = process.argv.slice(2);
  const b = await chromium.launch();
  const sizes = [[1280, 900], [820, 1180], [360, 740], [320, 568]];
  const rows = [];
  for (const [w, h] of sizes) for (const step of [0, 4]) for (const contrast of ["normal", "high"]) {
    const ctx = await b.newContext({ viewport: { width: w, height: h } });
    const p = await ctx.newPage();
    const errors = [];
    const outside = [];
    p.on("request", (q) => { if (new URL(q.url()).origin !== new URL(base).origin) outside.push(q.url()); });
    p.on("console", (m) => m.type() === "error" && errors.push(m.text()));
    p.on("pageerror", (e) => errors.push(String(e)));
    await p.addInitScript((s) => localStorage.setItem("mch.settings", JSON.stringify(s)), { textStep: step, contrast });
    await p.goto(base);
    await p.evaluate(() => document.fonts.ready);
    const r = await p.evaluate(() => {
      const small = [...document.querySelectorAll("a, button")].filter((e) => e.offsetParent && e.getBoundingClientRect().height < 44 && !e.closest(".skip-link") && !e.classList.contains("skip-link") && !e.closest(".report-list"));
      return {
        overflow: document.documentElement.scrollWidth - innerWidth,
        links: [...document.querySelectorAll("a")].map((a) => a.textContent.trim().replace(/\s+/g, " ") + " -> " + a.getAttribute("href")),
        comingSoon: /coming soon/i.test(document.body.innerText),
        small: small.map((e) => e.textContent.trim().slice(0, 30) + " " + Math.round(e.getBoundingClientRect().height)),
        focusableInPicture: document.querySelectorAll(".preview a, .preview button, .preview [tabindex]").length,
        h1: document.querySelectorAll("h1").length,
      };
    });
    const name = `hub-${w}-${step ? 200 : 100}${contrast === "high" ? "-hc" : ""}`;
    await p.screenshot({ path: path.join(out, name + ".png"), fullPage: true });
    rows.push({ name, ...r, errors, outside });
    await ctx.close();
  }
  // H5: the setting round-trips through the controls.
  const ctx = await b.newContext({ viewport: { width: 360, height: 740 } });
  const p = await ctx.newPage();
  await p.goto(base);
  await p.getByRole("button", { name: "Text size and contrast" }).click();
  await p.getByRole("button", { name: "Bigger text" }).click();
  await p.getByRole("button", { name: /High contrast/ }).click();
  await p.screenshot({ path: path.join(out, "hub-360-aa-open.png") });
  const saved = await p.evaluate(() => [localStorage.getItem("mch.settings"), document.documentElement.dataset.textStep, document.documentElement.dataset.contrast]);
  await p.keyboard.press("Escape");
  const closed = await p.locator("#text-controls").getAttribute("data-open");
  rows.push({ name: "controls", saved, closedAfterEscape: closed });
  await b.close();
  console.log(JSON.stringify(rows, null, 1));
})();
