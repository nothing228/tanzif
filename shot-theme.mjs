import puppeteer from "puppeteer-core";

const OUT = "C:/Users/Pro/AppData/Local/Temp/claude/C--Users-Pro-Desktop-dilshod-aka/5f1b96cf-705e-40bb-ae93-76f718451713/scratchpad";

const browser = await puppeteer.launch({
  executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe",
  headless: "new",
  args: ["--no-sandbox", "--disable-gpu"],
});

const page = await browser.newPage();
await page.setViewport({ width: 1440, height: 900 });

const anchors = ["top", "calc", "pickup", "tracking", "gallery", "concierge", "personal", "business", "club", "eco", "knowledge"];

for (const theme of ["dark", "light"]) {
  await page.goto("http://localhost:5173", { waitUntil: "networkidle0", timeout: 30000 });
  await page.evaluate((t) => localStorage.setItem("tanzif-theme", t), theme);
  await page.reload({ waitUntil: "networkidle0" });
  await page.evaluate(() => document.fonts.ready);
  await new Promise((r) => setTimeout(r, 1000));
  for (const a of anchors) {
    await page.evaluate((id) => {
      const el = document.getElementById(id);
      if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 80, behavior: "instant" });
    }, a);
    await new Promise((r) => setTimeout(r, 700));
    await page.screenshot({ path: `${OUT}/${theme[0]}t-${a}.png` });
  }
  await page.evaluate(() => window.scrollTo({ top: document.body.scrollHeight, behavior: "instant" }));
  await new Promise((r) => setTimeout(r, 600));
  await page.screenshot({ path: `${OUT}/${theme[0]}t-footer.png` });
}

await browser.close();
console.log("done");
