// npm install --prefix .preview playwright-core
// NODE_PATH=.preview/node_modules node scripts/verify.cjs
// Run node scripts/preview.cjs in another terminal.
const { chromium } = require("playwright-core");
const assert = require("node:assert/strict");
const base = "http://127.0.0.1:4173/portfolio/";
const dir = ".preview/screenshots/";
async function verify() {
  const browser = await chromium.launch({
    executablePath: process.env.CHROME || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  });
  try {
    const errors = [];
    for (const width of [390, 768, 1280]) {
      const page = await browser.newPage({ viewport: { width, height: width === 390 ? 844 : 720 } });
      page.on("pageerror", (e) => errors.push(e.message));
      page.on("console", (m) => {
        if (m.type() === "error") errors.push(m.text() + m.location().url);
      });
      const fit = async () =>
        assert(
          await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
          page.url(),
        );
      for (const path of ["work.html", ""]) {
        await page.goto(base + path);
        await page.evaluate(() => document.fonts.ready);
        await page.evaluate(() =>
          Promise.all(
            [...document.querySelectorAll("img[src]")].map((img) => {
              img.loading = "eager";
              return img.decode();
            }),
          ),
        );
        await fit();
        assert(
          await page.evaluate(() =>
            Array.from(document.querySelectorAll("img[src]")).every(
              (i) => i.naturalWidth && i.width && i.hasAttribute("height") && i.hasAttribute("width"),
            ),
          ),
        );
        for (const link of await page.locator("a").evaluateAll((as) => as.map((a) => a.href))) {
          if (link.startsWith(base)) {
            const url = new URL(link);
            const response = await page.request.get(link);
            assert(response.ok(), link);
            if (url.hash)
              assert((await response.text()).includes('id="' + url.hash.slice(1) + '"'), link);
          }
        }
        await page.screenshot({
          path: dir + (path ? "archive" : "home") + "-" + width + ".png",
          fullPage: true,
        });
        await page.locator(".logo").click();
        assert.equal(page.url(), base);
      }
      assert.equal(
        await page.locator("footer a").first().getAttribute("href"),
        "mailto:linhphuongng.work@gmail.com",
      );
      assert.equal(
        await page.locator("footer a").last().getAttribute("href"),
        "https://linkedin.com/in/phuong-linh-nguyen-",
      );
      await page.screenshot({ path: dir + "first-" + width + ".png" });
      await page.locator(".button").click();
      assert.equal(page.url(), base + "#experience");
      await page.keyboard.press("Tab");
      assert(
        await page
          .locator("#pika summary")
          .evaluate(
            (el) => el === document.activeElement && getComputedStyle(el).outlineStyle === "solid",
          ),
      );
      await page.evaluate(() => scrollTo(0, 0));
      for (const [step, id] of ["pika", "admissions", "pika", "admissions"].entries()) {
        await page.locator("#" + id + " summary").focus();
        const count = await page.locator("details[open]").count();
        await page.keyboard.press(
          count === 2 || (await page.locator("#" + id + "[open]").count()) ? "Space" : "Enter",
        );
        await fit();
        assert.equal(await page.locator("details[open]").count(), [1, 2, 1, 0][step]);
      }
      assert.equal(await page.locator("details[open]").count(), 0);
      await page.locator("summary").evaluateAll((nodes) => nodes.forEach((n) => n.click()));
      await fit();
      await page.screenshot({ path: dir + "expanded-" + width + ".png", fullPage: true });
      await page.close();
      console.log(width, "passed");
    }
    for (const id of ["pika", "admissions"]) {
      const p = await browser.newPage({ reducedMotion: "reduce" });
      await p.goto(base + "#" + id);
      assert.equal(await p.locator("#" + id + "[open]").count(), 1);
      await p.goto(base + "images/desk.svg");
      assert.equal(
        await p.locator("#blink").evaluate((el) => getComputedStyle(el).animationName),
        "none",
      );
      await p.close();
    }
    const p = await browser.newPage({ javaScriptEnabled: false });
    await p.goto(base);
    await p.locator("#pika summary").click();
    assert.equal(await p.locator("#pika[open]").count(), 1);
    assert.deepEqual(errors, []);
    console.log("Passed fresh links, reduced motion, no JS and console checks");
  } finally {
    await browser.close();
  }
}
verify();

function luminance(hex) {
  const [r, g, b] = hex
    .match(/../g)
    .map((value) => parseInt(value, 16) / 255)
    .map((x) => (x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
function checkContrast(light, dark) {
  const ratio = (luminance(light) + 0.05) / (luminance(dark) + 0.05);
  assert(ratio >= 4.5, light + " / " + dark);
}
for (const light of ["faf8ed", "fffdf5", "eff3df", "e0ebcf"]) {
  for (const dark of ["203b2a", "3e6c42"]) checkContrast(light, dark);
}
for (const dark of ["305938", "203b2a"]) checkContrast("ffffff", dark);
