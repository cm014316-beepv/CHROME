import { test, expect } from "@playwright/test";

test("el navegador sale con la IP de esta máquina", async ({ page, request }) => {
  const ipRes = await request.get("https://api.ipify.org?format=json");
  expect(ipRes.ok()).toBeTruthy();
  const { ip } = await ipRes.json();
  console.log(`IP del entorno: ${ip}`);

  await page.goto("https://api.ipify.org?format=json");
  const body = await page.locator("body").innerText();
  expect(body).toContain(ip);
});
