# World Clock

A static web page with world clocks, a day/night map, clouds and snow.

## Files
- `index.html` – page markup and styles
- `script.js` – application logic and embedded data
- `sw.js` – offline copy of the page

Keep all three in the same folder.

## Deploy with GitHub
1. Open the repository folder that holds the current `index.html`.
2. Choose **Add file → Upload files**.
3. Upload `index.html`, `script.js`, `sw.js` and `README.md`, then **Commit changes**. Files with the same name are replaced.

## Data sources
| Data | Source | Refresh |
|---|---|---|
| Time zone rules and DST | moment-timezone (IANA) via jsDelivr | daily |
| Clouds | clouds.matteason.co.uk | about every 3 hours |
| Snow | Open-Meteo (model estimate) | every 12 hours |
| Zoom detail | NASA GIBS | on zoom |
| NASA Worldview layer | NASA GIBS, VIIRS NOAA-20 true colour | previous UTC day, checked hourly |

The device clock provides the current time. Day and night are computed in the browser.

## Notes
- The Worldview layer is a daily satellite mosaic, not live video. It can show gaps and dark polar areas, and it covers the day/night view while switched on.
- The city list is stored in the browser and in the page address (`#kota=...`). Bookmark the page to keep a backup.
- Check the terms of each data provider before commercial use.
