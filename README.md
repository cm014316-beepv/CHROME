# NV — Navegador desde terminal con IP propia (GitHub)

Este repo abre un navegador **desde la máquina de GitHub** (Codespaces o Actions).  
La IP que ven los sitios web es la de esa máquina, no la de tu PC.

## Opción A — Codespaces (recomendado)

1. Sube este repo a GitHub.
2. En GitHub: **Code → Codespaces → Create codespace on main**.
3. Espera a que termine `postCreateCommand` (`npm install`).
4. En la terminal del Codespace:

```bash
npm run ip
npm run browse
npm run browse:headed
```

5. Para ver la ventana del navegador: abre el puerto **6080** (noVNC / Desktop).

## Opción B — GitHub Actions

1. Push a `main` o ejecuta el workflow manualmente: **Actions → Browser desde IP de GitHub → Run workflow**.
2. En el log verás la IP del runner y el resultado de abrir el navegador.
3. Descarga el artefacto `browser-output` (screenshot + reporte).

## Comandos

| Comando | Qué hace |
|---------|----------|
| `npm run ip` | Muestra la IP pública de esta máquina |
| `npm run browse` | Abre Chromium headless y guarda screenshot |
| `npm run browse:headed` | Abre Chromium con ventana (usar con puerto 6080) |
| `npm test` | Test que verifica la IP del navegador |

## Nota

- **Codespaces / Actions** = IP de la nube de GitHub/Azure/Microsoft.
- Esto **no** es un proxy anónimo permanente. Si necesitas IP fija 24/7, usa un VPS.
