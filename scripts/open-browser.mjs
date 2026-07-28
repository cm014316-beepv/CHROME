#!/usr/bin/env node
/**
 * Abre Chromium desde ESTA máquina (Codespace/Actions/local)
 * y visita una URL. La IP que ve el sitio es la de esta máquina.
 *
 * Uso:
 *   npm run browse
 *   npm run browse -- https://api.ipify.org
 *   npm run browse:headed
 */
import { chromium } from "@playwright/test";
import { mkdir } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const outDir = join(__dirname, "..", "output");

const args = process.argv.slice(2);
const headed = args.includes("--headed");
const url =
  args.find((a) => a.startsWith("http")) || "https://api.ipify.org?format=json";

async function getPublicIp() {
  try {
    const res = await fetch("https://api.ipify.org?format=json", {
      signal: AbortSignal.timeout(8000),
    });
    const data = await res.json();
    return data.ip;
  } catch {
    return "(no disponible)";
  }
}

async function main() {
  await mkdir(outDir, { recursive: true });

  const publicIp = await getPublicIp();
  console.log(`IP pública de esta máquina: ${publicIp}`);
  console.log(`Abriendo: ${url}`);
  console.log(`Modo: ${headed ? "con ventana (headed)" : "sin ventana (headless)"}`);

  const browser = await chromium.launch({
    headless: !headed,
    args: headed ? ["--no-sandbox"] : ["--no-sandbox", "--disable-gpu"],
  });

  const page = await browser.newPage();
  await page.goto(url, { waitUntil: "domcontentloaded", timeout: 60000 });

  const title = await page.title();
  const body = (await page.locator("body").innerText().catch(() => "")).slice(0, 500);
  const screenshotPath = join(outDir, "screenshot.png");
  await page.screenshot({ path: screenshotPath, fullPage: true });

  console.log(`Título: ${title}`);
  console.log(`Contenido (preview):\n${body}`);
  console.log(`Screenshot: ${screenshotPath}`);

  if (headed) {
    console.log("Ventana abierta 30s (útil con desktop-lite / noVNC en puerto 6080)...");
    await page.waitForTimeout(30000);
  }

  await browser.close();
  console.log("Listo.");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
