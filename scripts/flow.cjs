// NODE_PATH=.preview/node_modules node scripts/flow.cjs
const { chromium } = require("playwright-core");
const assert = require("node:assert/strict");
const base = "http://127.0.0.1:4173/portfolio/";
async function check() {
  const browser = await chromium.launch({ channel: "chrome" });
  try {
    for (const width of [390, 768, 1280]) {
      const p = await browser.newPage({
        viewport: { width, height: 844 },
        reducedMotion: width === 390 ? "reduce" : "no-preference",
      });
      const errors = [];
      p.on("pageerror", (e) => errors.push(e.message));
      p.on("response", (r) => {
        if (r.url().startsWith(base) && r.status() >= 400) errors.push(r.url());
      });
      const audit = async (path) => {
        await p.waitForURL(base + path, { timeout: 5000 });
        await p.evaluate(() => document.fonts.ready);
        assert(
          await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
          width + " " + path,
        );
        assert.equal(await p.locator(".site-head nav a").count(), 7);
        assert(await p.locator("h1").evaluate((h) => getComputedStyle(h).fontFamily.includes("Nunito")));
      };
      const go = async (selector, path) => {
        await p.locator(selector).first().click();
        await audit(path);
      };
      await p.goto(base);
      await audit("");
      await go("a.archive", "work.html");
      assert.equal(await p.locator(".project-card").count(), 12);
      assert.equal(await p.locator(".gallery a").count(), 47);
      for (const id of ["teachmap", "xanhinsights"]) {
        const card = p.locator("#" + id);
        await card.locator("summary").focus();
        await p.keyboard.press("Enter");
        await go("#" + id + " .story>a", id + ".html");
        await go(".sticky-nav a", "work.html#" + id);
        assert(await card.evaluate((el) => el.open));
        await card.locator("summary").click();
      }
      await go('a[href="#community"]', "work.html#community");
      await p.locator("#beezcamp summary").click();
      await p.locator("#beezcamp .gallery a").first().click();
      await p.keyboard.press("ArrowRight");
      await p.locator("#viewer img").evaluate((img) => img.decode());
      assert.equal(await p.locator("#position").innerText(), "2 / 4");
      await p.keyboard.press("Escape");
      assert.equal(await p.locator("dialog[open]").count(), 0);
      await go('header a[href="voice.html"]', "voice.html");
      await go('header a[href="learn.html"]', "learn.html");
      await go(".reading-back", "work.html");
      await go(".return", "#projects");
      await go(".logo", "");
      assert.deepEqual(errors, []);
      console.log("Flow verified at", width);
      await p.close();
    }
  } finally {
    await browser.close();
  }
}
check();
