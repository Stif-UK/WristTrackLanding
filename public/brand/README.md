# WristTrack Brand Kit & "Powered by WristTrack" Badges

Copy this `brand/` folder into `public/brand/` of your Astro site (`https://wristtrack.app/brand/`).

## Optional: Generate 2× PNGs for Power BI & Google Sheets
Google Sheets `=IMAGE(...)` and Power BI prefer PNG over SVG. On macOS with `rsvg-convert` (`brew install librsvg`):

```bash
rsvg-convert -w 440 -h 88 powered-by-wristtrack-light.svg -o powered-by-wristtrack-light.png
rsvg-convert -w 440 -h 88 powered-by-wristtrack-dark.svg -o powered-by-wristtrack-dark.png
```

## Copy-Paste Attribution Snippets for Developers

### Markdown (GitHub READMEs)
```markdown
[![Powered by WristTrack](https://wristtrack.app/brand/powered-by-wristtrack-dark.svg)](https://wristtrack.app)
```

### HTML (Websites & Grafana Text Panels)
```html
<a href="https://wristtrack.app" target="_blank" rel="noopener">
  <img src="https://wristtrack.app/brand/powered-by-wristtrack-light.svg" alt="Powered by WristTrack" height="36" />
</a>
```

### Google Sheets
```excel
=IMAGE("https://wristtrack.app/brand/powered-by-wristtrack-light.png")
```
