#!/usr/bin/env node
/**
 * Muestra la IP pública de esta máquina (Codespace / Actions / local).
 */
async function main() {
  const endpoints = [
    "https://api.ipify.org?format=json",
    "https://ifconfig.me/ip",
    "https://icanhazip.com",
  ];

  for (const url of endpoints) {
    try {
      const res = await fetch(url, { signal: AbortSignal.timeout(8000) });
      if (!res.ok) continue;
      const text = (await res.text()).trim();
      const ip = text.startsWith("{") ? JSON.parse(text).ip : text;
      console.log(`IP pública de esta máquina: ${ip}`);
      console.log(`Origen: ${url}`);
      return;
    } catch {
      // prueba el siguiente
    }
  }

  console.error("No se pudo obtener la IP pública.");
  process.exit(1);
}

main();
