# Biblioteca de efeitos · MrGuibbs

A one-page library of 32 video effects for the [motion-editing skill](https://github.com/mrguibbs/motion-editing-skill), built with plain HTML, CSS and JavaScript. Visitors pick effects, copy a ready-made request in Portuguese and paste it into Claude Code.

## 🚀 Quick Start

Prerequisites: [Node.js](https://nodejs.org) 18 or newer, only for the local preview.

```bash
git clone https://github.com/mrguibbs/biblioteca-motion.git
cd biblioteca-motion
node dev-server.mjs        # http://localhost:4173
```

There is nothing to install and no build step.

## 🧰 Tech Stack

- **Page:** HTML, CSS and vanilla JavaScript modules, one static page, no framework
- **Package manager:** none
- **Fonts:** [Inter](https://rsms.me/inter/) and [JetBrains Mono](https://www.jetbrains.com/lp/mono/) from Google Fonts, [Instrument Serif](https://github.com/Instrument/instrument-serif) self-hosted
- **Hosting:** [Vercel](https://vercel.com), static

## 📁 Project Structure

```text
.
├── index.html              # all sections and dialogs
├── css/style.css           # design tokens, layout, motion, mobile, reduced motion
├── js/
│   ├── data.js             # effects, categories, recipes and the text of every request
│   ├── glass.js            # liquid glass refraction (SVG displacement maps)
│   └── main.js             # wall, lens, scroll demo, filters, selection, copy
├── assets/
│   ├── fx/                 # DN-01..32: .mp4 + .jpg, and small "-s" versions
│   ├── fonts/              # Instrument Serif Italic
│   ├── og-image-2.jpg      # link preview, 1200x630
│   └── icon-*.png, apple-touch-icon.png
├── dev-server.mjs          # local preview with video range support
├── vercel.json             # cache and security headers
├── favicon.svg, site.webmanifest, robots.txt, sitemap.xml
└── README.md
```

## 🎬 Adding an effect

1. Add the four files to `assets/fx/`: `DN-33.mp4`, `DN-33.jpg`, `DN-33-s.mp4`, `DN-33-s.jpg` (9:16, about 3 seconds, no sound).
2. Add one line to `FX` in `js/data.js` with its code, category, name, function in the skill, when to use it, example text, cue and tip.
3. Update the number 32 in `index.html`.

When you replace an existing video, raise `REV` in `js/main.js`.

## 🫧 Liquid glass

Elements with the class `lg` bend what is behind them in Chromium browsers. Safari and Firefox show frosted glass instead, because they do not support SVG filters in `backdrop-filter`.

## 🔒 Visitor data

Choices and the "Seus dados" fields stay in the visitor's browser (`localStorage`). Nothing is sent to a server.

## 📜 Available Scripts

```bash
# Development
node dev-server.mjs          # preview on port 4173
node dev-server.mjs 5000     # preview on another port
```

## 🌐 Deployment

Import the repository in Vercel with the framework preset "Other", no build command and the root as output directory. Pushes to `main` deploy automatically.

Live at https://biblioteca-motion-kappa.vercel.app. If the domain changes, update it in `index.html` (canonical, `og:url`, `og:image`, `twitter:image`), `robots.txt` and `sitemap.xml`. When the share image changes, give the file a new name, because chat apps keep the old one.

## 📄 License

© MrGuibbs, all rights reserved. The videos show a real person and may not be reused.
