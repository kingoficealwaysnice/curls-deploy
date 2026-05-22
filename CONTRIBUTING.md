# Contributing to Curls Finisher

Thank you for your interest in contributing! 🎉 Every contribution — big or small — is genuinely appreciated.

## 👥 Core Team & Contributors

| Name | Role | GitHub |
|:-----|:-----|:-------|
| **kingoficealwaysnice** | Project Owner | [@kingoficealwaysnice](https://github.com/kingoficealwaysnice) |
| **Khushal Singh** | Core Contributor | [@kingoficealwaysnice](https://github.com/kingoficealwaysnice) |

## 🚀 How to Contribute

### 1. Fork & Clone
```bash
git clone https://github.com/YOUR_USERNAME/curls-deploy.git
cd curls-deploy
```

### 2. Create a Branch
```bash
git checkout -b feature/my-amazing-loader
```

### 3. Make Changes
- Add new CSS loaders to `style.css` using the `.cl-` prefix convention
- Register the loader in the `LOADERS` array in `app.js`
- Follow the existing code style

### 4. Commit & Push
```bash
git add .
git commit -m "feat: add my-amazing-loader"
git push origin feature/my-amazing-loader
```

### 5. Open a Pull Request
Go to GitHub and open a Pull Request against the `main` branch.

## 📐 Adding a New CSS Loader

```css
/* Give it a unique class name using the .cl- prefix */
.cl-my-new-loader {
  width: var(--s, 40px);
  height: var(--s, 40px);
  /* ... your animation styles ... */
  animation: cl-my-anim calc(1s / var(--sp, 1)) linear infinite;
}

@keyframes cl-my-anim {
  /* ... your keyframes ... */
}
```

Then register it in `app.js`:
```js
{ id: 'my-new-loader', name: 'My New Loader', category: 'spinners', class: 'cl-my-new-loader', html: '' }
```

## 📐 Adding a New Mathematical Equation

Add an entry to the `EQUATIONS` array in `app.js`:
```js
{
  id: 'my-curve',
  name: 'My Curve',
  formula: 'r = f(θ)',
  desc: 'A short description of what this curve represents.',
  params: [
    { id: 'k', name: 'Parameter K', val: 3, min: 1, max: 10, step: 1 }
  ],
  draw: (ctx, cx, cy, t, size, stroke, color, p) => {
    // Your canvas drawing logic
  }
}
```

## 🧪 Testing
Run a local server to test changes:
```bash
python3 -m http.server 8000
```
Then visit `http://localhost:8000`.

## ✅ Code Style
- Use `var(--s)`, `var(--c1)`, `var(--c2)`, `var(--sp)`, `var(--w)` for all customizable CSS properties
- Prefix all CSS keyframe names with `cl-` to avoid conflicts
- Keep JavaScript clean, commented, and readable
- No external dependencies

## 💬 Questions?
Open an [issue](https://github.com/kingoficealwaysnice/curls-deploy/issues) and we'll help you out!
