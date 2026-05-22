<div align="center">

<br/>

```
 ██████╗██╗   ██╗██████╗ ██╗     ███████╗    ███████╗██╗███╗   ██╗██╗███████╗██╗  ██╗███████╗██████╗
██╔════╝██║   ██║██╔══██╗██║     ██╔════╝    ██╔════╝██║████╗  ██║██║██╔════╝██║  ██║██╔════╝██╔══██╗
██║     ██║   ██║██████╔╝██║     ███████╗    █████╗  ██║██╔██╗ ██║██║███████╗███████║█████╗  ██████╔╝
██║     ██║   ██║██╔══██╗██║     ╚════██║    ██╔══╝  ██║██║╚██╗██║██║╚════██║██╔══██║██╔══╝  ██╔══██╗
╚██████╗╚██████╔╝██║  ██║███████╗███████║    ██║     ██║██║ ╚████║██║███████║██║  ██║███████╗██║  ██║
 ╚═════╝ ╚═════╝ ╚═╝  ╚═╝╚══════╝╚══════╝    ╚═╝     ╚═╝╚═╝  ╚═══╝╚═╝╚══════╝╚═╝  ╚═╝╚══════╝╚═╝  ╚═╝
```

### ✦ A premium collection of 100+ CSS loaders & mathematical canvas animations ✦

<br/>

[![Stars](https://img.shields.io/github/stars/kingoficealwaysnice/curls-deploy?style=for-the-badge&color=a78bfa&labelColor=0f172a&logo=github)](https://github.com/kingoficealwaysnice/curls-deploy/stargazers)
[![Forks](https://img.shields.io/github/forks/kingoficealwaysnice/curls-deploy?style=for-the-badge&color=34d399&labelColor=0f172a&logo=github)](https://github.com/kingoficealwaysnice/curls-deploy/network/members)
[![Issues](https://img.shields.io/github/issues/kingoficealwaysnice/curls-deploy?style=for-the-badge&color=f472b6&labelColor=0f172a)](https://github.com/kingoficealwaysnice/curls-deploy/issues)
[![License](https://img.shields.io/badge/license-MIT-60a5fa?style=for-the-badge&labelColor=0f172a)](./LICENSE)
[![CSS](https://img.shields.io/badge/Pure-CSS-38bdf8?style=for-the-badge&labelColor=0f172a&logo=css3)](https://github.com/kingoficealwaysnice/curls-deploy)
[![No Dependencies](https://img.shields.io/badge/Dependencies-Zero-4ade80?style=for-the-badge&labelColor=0f172a)](https://github.com/kingoficealwaysnice/curls-deploy)

<br/>

> **Curls Finisher** is a hand-crafted, zero-dependency SPA featuring **96 pure CSS loaders** across 6 categories, and **12 interactive mathematical canvas curves** — all fully customizable in real-time with copy-paste ready code.

<br/>

[🚀 Live Demo](https://github.com/kingoficealwaysnice/curls-deploy) · [📖 Documentation](#-documentation) · [🤝 Contributing](#-contributing) · [⭐ Star this Repo](https://github.com/kingoficealwaysnice/curls-deploy)

<br/>

---

</div>

<br/>

## ✨ Features

<table>
<tr>
<td width="50%">

### 🎨 96 CSS Loaders
Pure CSS animations with no JavaScript dependency, organized into 6 intuitive categories:

- 🌀 **Spinners** — Classic rings, arcs, gyroscopes, atoms
- 🔵 **Dots** — Bounce, wave, cascade, pulse, typing
- 📊 **Bars** — Equalizer, wave, stagger, flip, stretch
- 🔷 **Shapes** — Hexagons, stars, diamonds, folding cubes
- 🎭 **Creative** — Galaxy, DNA helix, radar, flames, water
- ⏳ **Progress** — Battery, WiFi, countdown, skeleton

</td>
<td width="50%">

### 📐 12 Mathematical Curves
Interactive canvas-rendered parametric equations:

- 🌸 **Rose Curve** — Polar floral patterns
- ∞ **Lissajous Figure** — Harmonic oscillations
- 🌀 **Archimedean Spiral** — Linear growth spirals
- ⚙️ **Hypotrochoid & Epitrochoid** — Rolling circles
- 🦋 **Butterfly Curve** — Complex transcendental geometry
- 🌿 **Fermat Spiral** — Twin balanced spirals
- ❤️ **Cardioid** — Heart-shaped polar path
- ⬡ **Astroid** — Four-cusped hypocycloid
- 🔮 **Mandala** — Rotational symmetric petals
- 🪐 **Planetary Orbits** — Keplerian elliptical motion
- 🧬 **Double Helix** — DNA strand animation

</td>
</tr>
</table>

<br/>

## 🎛️ Real-Time Customizer

Every loader ships with a **live interactive customizer panel** — no config files, no rebuilds:

| Property | CSS Variable | Default | Range |
|:---------|:------------|:--------|:------|
| **Size** | `--s` | `40px` | 20px → 100px |
| **Speed** | `--sp` | `1` | 0.2x → 3x |
| **Stroke Width** | `--w` | `4px` | 1px → 10px |
| **Primary Color** | `--c1` | `#a78bfa` | Any color |
| **Secondary Color** | `--c2` | `rgba(255,255,255,.15)` | Any color |

<br/>

## 📦 Installation

```bash
npm install curls-finisher
```

Or use it directly — **just copy the HTML + CSS** for any loader. Zero build tools required.

<br/>

## 🚀 Quick Start

### Option 1 — Drop-in HTML + CSS

```html
<!-- Add the element -->
<div class="cl-spinner"></div>

<!-- Apply custom variables -->
<style>
  .cl-spinner {
    --s: 60px;
    --sp: 1.5;
    --w: 6px;
    --c1: #a78bfa;
    --c2: rgba(167, 139, 250, 0.15);
  }
</style>
```

### Option 2 — React / Next.js Component

```jsx
import { GradientSpinLoader } from 'curls-finisher';

export default function App() {
  return (
    <GradientSpinLoader
      size={64}
      speed={1.2}
      color="#a78bfa"
      strokeWidth={4}
    />
  );
}
```

### Option 3 — Mathematical Canvas Curves

```js
import { RoseCurve } from 'curls-finisher/equations';

const canvas = document.getElementById('my-canvas');
RoseCurve.draw(canvas, {
  petals: 5,
  speed: 1.0,
  color: '#f472b6',
  strokeWidth: 2
});
```

<br/>

## 🗂️ Project Structure

```
curls-finisher/
│
├── 📄 index.html        # SPA shell — navbar, routing container, toast alerts
├── 🎨 style.css         # Design system + all 96 loader keyframe animations
└── ⚙️  app.js           # Router, loader DB, equation DB, canvas engine, customizer
```

<br/>

## 🌐 Pages & Routes

| Route | Description |
|:------|:------------|
| `#/` | Home — hero section, infinite scroll carousels |
| `#/loaders` | Full gallery — search, filter by category |
| `#/loaders/:id` | Loader detail — live customizer + copy-paste code |
| `#/equations` | Mathematical curves gallery with animated previews |
| `#/equations/:id` | Equation detail — parameter sliders + canvas renderer |
| `#/docs` | Documentation — installation, API reference, examples |

<br/>

## 🖥️ Run Locally

```bash
# Clone the repository
git clone https://github.com/kingoficealwaysnice/curls-deploy.git

# Navigate into the project
cd curls-deploy

# Serve with any static server
python3 -m http.server 8000

# Open in browser
open http://localhost:8000
```

<br/>

## 🤝 Contributing

Contributions are welcome and appreciated! Here's how to get started:

```bash
# Fork the repository on GitHub
# Then clone your fork
git clone https://github.com/YOUR_USERNAME/curls-deploy.git

# Create a new feature branch
git checkout -b feature/my-new-loader

# Make your changes and commit
git add .
git commit -m "feat: add my-new-loader animation"

# Push and open a Pull Request
git push origin feature/my-new-loader
```

### Ideas for Contribution
- 🆕 New CSS loader animations
- 📐 New mathematical equations / parametric curves
- 🌍 Translations and i18n
- 🐛 Bug fixes and performance improvements
- 📖 Documentation improvements

<br/>

## 👥 Contributors

<br/>

<div align="center">

<table>
  <tr>
    <td align="center" width="200">
      <a href="https://github.com/kingoficealwaysnice">
        <img src="https://github.com/kingoficealwaysnice.png" width="100" height="100" style="border-radius: 50%;" alt="kingoficealwaysnice"/>
        <br/>
        <b>kingoficealwaysnice</b>
        <br/>
        <sub>🏆 Project Owner</sub>
      </a>
    </td>
    <td align="center" width="200">
      <img src="https://ui-avatars.com/api/?name=Khushal+Singh&background=a78bfa&color=fff&size=100&bold=true&rounded=true" width="100" height="100" alt="Khushal Singh"/>
      <br/>
      <b>Khushal Singh</b>
      <br/>
      <sub>⚡ Core Contributor</sub>
    </td>
  </tr>
</table>

<br/>

*Want to see your name here? Open a Pull Request!*

</div>

<br/>

## 📄 License

```
MIT License — Copyright (c) 2025 kingoficealwaysnice & Khushal Singh

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software, to use, copy, modify, merge, publish, distribute, and/or
sell copies of the software — provided the above copyright notice and this
permission notice appear in all copies.
```

See the full [LICENSE](./LICENSE) file for details.

<br/>

## ⭐ Show Your Support

If this project made your UI just a little more beautiful, consider giving it a **star** — it means a lot and helps others discover it!

<div align="center">

[![Star this Repo](https://img.shields.io/badge/⭐_Star_this_Repo-a78bfa?style=for-the-badge&labelColor=0f172a)](https://github.com/kingoficealwaysnice/curls-deploy)

<br/>

---

<sub>Built with ❤️ by <a href="https://github.com/kingoficealwaysnice">kingoficealwaysnice</a> & <b>Khushal Singh</b> — Powered by Pure CSS & Canvas Math</sub>

</div>
