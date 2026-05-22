/* 
 ==========================================
  CURLS FINISHER — APPLICATION SCRIPT
  Core client-side engine with routing, 
  customization, search & canvas rendering.
 ==========================================
*/

// ==========================================
// 1. DATA DEFINITIONS — THE 96 CSS LOADERS
// ==========================================
const LOADERS = [
  // SPINNERS (1-19, 91, 94)
  { id: 'spinner', name: 'Classic Spinner', category: 'spinners', class: 'cl-spinner', html: '' },
  { id: 'dual-ring', name: 'Dual Ring', category: 'spinners', class: 'cl-dual-ring', html: '' },
  { id: 'ring-chase', name: 'Ring Chase', category: 'spinners', class: 'cl-ring-chase', html: '<span></span><span></span><span></span><span></span>' },
  { id: 'dot-spinner', name: 'Dot Spinner', category: 'spinners', class: 'cl-dot-spinner', html: '<span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span>' },
  { id: 'arc-rotate', name: 'Arc Rotate', category: 'spinners', class: 'cl-arc-rotate', html: '' },
  { id: 'quarter-spin', name: 'Quarter Spin', category: 'spinners', class: 'cl-quarter-spin', html: '' },
  { id: 'gear', name: 'Gear Spinner', category: 'spinners', class: 'cl-gear', html: '' },
  { id: 'triple-ring', name: 'Triple Ring', category: 'spinners', class: 'cl-triple-ring', html: '<span></span><span></span><span></span>' },
  { id: 'half-spin', name: 'Half Spin', category: 'spinners', class: 'cl-half-spin', html: '' },
  { id: 'circle-notch', name: 'Circle Notch', category: 'spinners', class: 'cl-circle-notch', html: '' },
  { id: 'dashed-ring', name: 'Dashed Ring', category: 'spinners', class: 'cl-dashed-ring', html: '' },
  { id: 'gradient-spin', name: 'Gradient Spin', category: 'spinners', class: 'cl-gradient-spin', html: '' },
  { id: 'orbit-ring', name: 'Orbit Ring', category: 'spinners', class: 'cl-orbit-ring', html: '' },
  { id: 'wobble-spin', name: 'Wobble Spin', category: 'spinners', class: 'cl-wobble-spin', html: '' },
  { id: 'eclipse', name: 'Eclipse', category: 'spinners', class: 'cl-eclipse', html: '' },
  { id: 'atom-spin', name: 'Atom Spinner', category: 'spinners', class: 'cl-atom-spin', html: '<span></span><span></span><span></span>' },
  { id: 'gyroscope', name: 'Gyroscope', category: 'spinners', class: 'cl-gyroscope', html: '<span></span><span></span>' },
  { id: 'flower-spin', name: 'Flower Spin', category: 'spinners', class: 'cl-flower-spin', html: '<span></span><span></span><span></span><span></span><span></span><span></span>' },
  { id: 'windmill', name: 'Windmill', category: 'spinners', class: 'cl-windmill', html: '<span></span><span></span><span></span><span></span>' },
  { id: 'sync-spin', name: 'Sync Spinner', category: 'spinners', class: 'cl-sync-spin', html: '' },
  { id: 'loading-ring', name: 'Loading Ring', category: 'spinners', class: 'cl-loading-ring', html: '' },

  // DOTS (20-29, 73, 96)
  { id: 'bounce-dots', name: 'Bouncing Dots', category: 'dots', class: 'cl-bounce-dots', html: '<span></span><span></span><span></span>' },
  { id: 'fade-dots', name: 'Fading Dots', category: 'dots', class: 'cl-fade-dots', html: '<span></span><span></span><span></span>' },
  { id: 'scale-dots', name: 'Scaling Dots', category: 'dots', class: 'cl-scale-dots', html: '<span></span><span></span><span></span>' },
  { id: 'wave-dots', name: 'Wave Dots', category: 'dots', class: 'cl-wave-dots', html: '<span></span><span></span><span></span><span></span><span></span>' },
  { id: 'pulse-dots', name: 'Pulsing Dots', category: 'dots', class: 'cl-pulse-dots', html: '<span></span><span></span><span></span>' },
  { id: 'jump-dots', name: 'Jumping Dots', category: 'dots', class: 'cl-jump-dots', html: '<span></span><span></span><span></span><span></span>' },
  { id: 'slide-dots', name: 'Sliding Dots', category: 'dots', class: 'cl-slide-dots', html: '<span></span><span></span><span></span>' },
  { id: 'rotate-dots', name: 'Rotating Dots', category: 'dots', class: 'cl-rotate-dots', html: '<span></span><span></span><span></span><span></span>' },
  { id: 'breathe-dots', name: 'Breathing Dots', category: 'dots', class: 'cl-breathe-dots', html: '<span></span><span></span><span></span><span></span>' },
  { id: 'cascade-dots', name: 'Cascading Dots', category: 'dots', class: 'cl-cascade-dots', html: '<span></span><span></span><span></span><span></span><span></span>' },
  { id: 'dot-typing', name: 'Dot Typing', category: 'dots', class: 'cl-dot-typing', html: '<span></span><span></span><span></span>' },
  { id: 'ellipsis', name: 'Ellipsis', category: 'dots', class: 'cl-ellipsis', html: '<span></span><span></span><span></span>' },

  // BARS (30-43, 80)
  { id: 'wave-bars', name: 'Wave Bars', category: 'bars', class: 'cl-wave-bars', html: '<span></span><span></span><span></span><span></span><span></span>' },
  { id: 'equalizer', name: 'Equalizer', category: 'bars', class: 'cl-equalizer', html: '<span></span><span></span><span></span><span></span><span></span>' },
  { id: 'grow-bars', name: 'Growing Bars', category: 'bars', class: 'cl-grow-bars', html: '<span></span><span></span><span></span><span></span>' },
  { id: 'alt-bars', name: 'Alternating Bars', category: 'bars', class: 'cl-alt-bars', html: '<span></span><span></span><span></span><span></span>' },
  { id: 'bounce-bars', name: 'Bounce Bars', category: 'bars', class: 'cl-bounce-bars', html: '<span></span><span></span><span></span><span></span>' },
  { id: 'scale-bars', name: 'Scale Bars', category: 'bars', class: 'cl-scale-bars', html: '<span></span><span></span><span></span><span></span><span></span>' },
  { id: 'fade-bars', name: 'Fade Bars', category: 'bars', class: 'cl-fade-bars', html: '<span></span><span></span><span></span><span></span>' },
  { id: 'stagger-bars', name: 'Stagger Bars', category: 'bars', class: 'cl-stagger-bars', html: '<span></span><span></span><span></span><span></span><span></span><span></span>' },
  { id: 'swing-bars', name: 'Swing Bars', category: 'bars', class: 'cl-swing-bars', html: '<span></span><span></span><span></span><span></span><span></span>' },
  { id: 'pulse-bars', name: 'Pulse Bars', category: 'bars', class: 'cl-pulse-bars', html: '<span></span><span></span><span></span><span></span><span></span>' },
  { id: 'stretch-bars', name: 'Stretch Bars', category: 'bars', class: 'cl-stretch-bars', html: '<span></span><span></span><span></span><span></span><span></span>' },
  { id: 'rotate-bars', name: 'Rotate Bars', category: 'bars', class: 'cl-rotate-bars', html: '<span></span><span></span><span></span>' },
  { id: 'slide-bars', name: 'Slide Bars', category: 'bars', class: 'cl-slide-bars', html: '<span></span><span></span><span></span>' },
  { id: 'flip-bars', name: 'Flip Bars', category: 'bars', class: 'cl-flip-bars', html: '<span></span><span></span><span></span><span></span>' },
  { id: 'wave-line', name: 'Wave Line', category: 'bars', class: 'cl-wave-line', html: '' },

  // SHAPES (45-56, 58, 60-63)
  { id: 'morph-square', name: 'Morphing Square', category: 'shapes', class: 'cl-morph-square', html: '' },
  { id: 'rotate-cube', name: 'Rotating Cube', category: 'shapes', class: 'cl-rotate-cube', html: '<span></span>' },
  { id: 'bounce-ball', name: 'Bouncing Ball', category: 'shapes', class: 'cl-bounce-ball', html: '' },
  { id: 'pulse-circle', name: 'Pulsing Circle', category: 'shapes', class: 'cl-pulse-circle', html: '' },
  { id: 'breathe-square', name: 'Breathing Square', category: 'shapes', class: 'cl-breathe-square', html: '' },
  { id: 'flip-card', name: 'Flip Card', category: 'shapes', class: 'cl-flip-card', html: '<span></span>' },
  { id: 'rotate-triangle', name: 'Rotating Triangle', category: 'shapes', class: 'cl-rotate-triangle', html: '' },
  { id: 'hexagon', name: 'Hexagon Spin', category: 'shapes', class: 'cl-hexagon', html: '' },
  { id: 'star-spin', name: 'Star Spin', category: 'shapes', class: 'cl-star-spin', html: '' },
  { id: 'cross-rotate', name: 'Cross Rotate', category: 'shapes', class: 'cl-cross-rotate', html: '' },
  { id: 'plus-spin', name: 'Plus Spin', category: 'shapes', class: 'cl-plus-spin', html: '' },
  { id: 'diamond-spin', name: 'Diamond Spin', category: 'shapes', class: 'cl-diamond-spin', html: '' },
  { id: 'ring-pulse', name: 'Ring Pulse', category: 'shapes', class: 'cl-ring-pulse', html: '<span></span><span></span>' },
  { id: 'square-chase', name: 'Square Chase', category: 'shapes', class: 'cl-square-chase', html: '<span></span><span></span><span></span><span></span>' },
  { id: 'box-spin', name: 'Box Spin', category: 'shapes', class: 'cl-box-spin', html: '<span></span>' },
  { id: 'folding-square', name: 'Folding Square', category: 'shapes', class: 'cl-folding-square', html: '<span></span><span></span><span></span><span></span>' },
  { id: 'neon-box', name: 'Neon Box', category: 'shapes', class: 'cl-neon-box', html: '' },
  { id: 'cube-grid', name: 'Cube Grid', category: 'shapes', class: 'cl-cube-grid', html: '<span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span>' },
  { id: 'rolling-square', name: 'Rolling Square', category: 'shapes', class: 'cl-rolling-square', html: '' },

  // CREATIVE (64-72, 74-79, 81-84)
  { id: 'clock', name: 'Clock Tracker', category: 'creative', class: 'cl-clock', html: '' },
  { id: 'hourglass', name: 'Hourglass Flow', category: 'creative', class: 'cl-hourglass', html: '' },
  { id: 'heartbeat', name: 'Heartbeat Pulse', category: 'creative', class: 'cl-heartbeat', html: '' },
  { id: 'ripple', name: 'Ripple Echo', category: 'creative', class: 'cl-ripple', html: '<span></span><span></span>' },
  { id: 'radar', name: 'Radar Sweeper', category: 'creative', class: 'cl-radar', html: '' },
  { id: 'sonar', name: 'Sonar Ping', category: 'creative', class: 'cl-sonar', html: '<span></span><span></span><span></span>' },
  { id: 'orbit-css', name: 'Planetary CSS', category: 'creative', class: 'cl-orbit-css', html: '<span></span><span></span><span></span>' },
  { id: 'pendulum', name: 'Pendulum Swing', category: 'creative', class: 'cl-pendulum', html: '' },
  { id: 'shimmer', name: 'Shimmer Card', category: 'creative', class: 'cl-shimmer', html: '' },
  { id: 'wave-circle', name: 'Wavy Circle', category: 'creative', class: 'cl-wave-circle', html: '' },
  { id: 'dna', name: 'DNA Helix', category: 'creative', class: 'cl-dna', html: '<span></span><span></span><span></span><span></span><span></span>' },
  { id: 'infinity-css', name: 'Infinity Loops', category: 'creative', class: 'cl-infinity-css', html: '' },
  { id: 'newton-cradle', name: 'Newton Cradle', category: 'creative', class: 'cl-newton-cradle', html: '<span></span><span></span><span></span><span></span><span></span>' },
  { id: 'metronome', name: 'Metronome Tick', category: 'creative', class: 'cl-metronome', html: '' },
  { id: 'slinky', name: 'Slinky Elastic', category: 'creative', class: 'cl-slinky', html: '<span></span><span></span><span></span>' },
  { id: 'fire', name: 'Flame Burner', category: 'creative', class: 'cl-fire', html: '<span></span><span></span><span></span>' },
  { id: 'water-drop', name: 'Water Drop Rain', category: 'creative', class: 'cl-water-drop', html: '' },
  { id: 'galaxy', name: 'Galaxy Orbits', category: 'creative', class: 'cl-galaxy', html: '<span></span><span></span><span></span>' },
  { id: 'loading-text', name: 'Fading Text Indicator', category: 'creative', class: 'cl-loading-text', html: '' },

  // PROGRESS (44, 85-90, 92, 93, 95)
  { id: 'progress-bar', name: 'Linear Indeterminate', category: 'progress', class: 'cl-progress-bar', html: '' },
  { id: 'circular-progress', name: 'Conic Circular Progress', category: 'progress', class: 'cl-circular-progress', html: '' },
  { id: 'linear-progress', name: 'Infinite Loading Line', category: 'progress', class: 'cl-linear-progress', html: '' },
  { id: 'fill-circle', name: 'Wave-Fill Sphere', category: 'progress', class: 'cl-fill-circle', html: '' },
  { id: 'battery', name: 'Battery Recharging', category: 'progress', class: 'cl-battery', html: '' },
  { id: 'signal', name: 'Network Signal Bar', category: 'progress', class: 'cl-signal', html: '<span></span><span></span><span></span><span></span><span></span>' },
  { id: 'wifi-pulse', name: 'WiFi Wave Pulse', category: 'progress', class: 'cl-wifi-pulse', html: '<span></span><span></span><span></span>' },
  { id: 'refresh', name: 'Refresh Circular', category: 'progress', class: 'cl-refresh', html: '' },
  { id: 'countdown-ring', name: 'Countdown Ring', category: 'progress', class: 'cl-countdown-ring', html: '' },
  { id: 'skeleton', name: 'Skeleton Bar Panel', category: 'progress', class: 'cl-skeleton', html: '<span></span><span></span><span></span>' }
];

// ==========================================
// 2. DATA DEFINITIONS — 12 MATHEMATICAL CURVES
// ==========================================
const EQUATIONS = [
  {
    id: 'rose-curve',
    name: 'Rose Curve',
    formula: 'r = cos(kθ)',
    desc: 'Creates a symmetric flower-like curve using sine or cosine polar coordinate ratios.',
    params: [
      { id: 'k', name: 'Petal Factor (k)', val: 5, min: 1, max: 12, step: 1 }
    ],
    draw: (ctx, cx, cy, t, size, stroke, color, p) => {
      ctx.beginPath();
      ctx.lineWidth = stroke;
      ctx.strokeStyle = color;
      
      const k = p.k || 5;
      const maxTheta = k % 2 === 0 ? Math.PI * 2 : Math.PI;
      const limit = maxTheta * (t / 100);
      
      for (let theta = 0; theta <= limit; theta += 0.02) {
        const r = size * Math.cos(k * theta);
        const x = cx + r * Math.cos(theta);
        const y = cy + r * Math.sin(theta);
        if (theta === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
  },
  {
    id: 'lissajous',
    name: 'Lissajous Figure',
    formula: 'x = sin(aθ + δ), y = sin(bθ)',
    desc: 'Synthesizes harmonic oscillations of two perpendicular coordinate waves.',
    params: [
      { id: 'a', name: 'Frequency X (a)', val: 3, min: 1, max: 10, step: 1 },
      { id: 'b', name: 'Frequency Y (b)', val: 4, min: 1, max: 10, step: 1 },
      { id: 'phase', name: 'Phase Delta (δ)', val: 1.5, min: 0, max: Math.PI, step: 0.1 }
    ],
    draw: (ctx, cx, cy, t, size, stroke, color, p) => {
      ctx.beginPath();
      ctx.lineWidth = stroke;
      ctx.strokeStyle = color;
      
      const a = p.a || 3;
      const b = p.b || 4;
      const delta = p.phase || 1.5;
      const limit = Math.PI * 2 * (t / 100);
      
      for (let theta = 0; theta <= limit; theta += 0.02) {
        const x = cx + size * Math.sin(a * theta + delta);
        const y = cy + size * Math.sin(b * theta);
        if (theta === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
  },
  {
    id: 'archimedean',
    name: 'Archimedean Spiral',
    formula: 'r = a + bθ',
    desc: 'A locus corresponding to locations that move away from a central hub over time at a constant speed.',
    params: [
      { id: 'b', name: 'Spiral Spacing (b)', val: 1.5, min: 0.5, max: 5, step: 0.1 }
    ],
    draw: (ctx, cx, cy, t, size, stroke, color, p) => {
      ctx.beginPath();
      ctx.lineWidth = stroke;
      ctx.strokeStyle = color;
      
      const b = p.b || 1.5;
      const limit = 30 * (t / 100);
      
      for (let theta = 0; theta <= limit; theta += 0.05) {
        const r = b * theta * (size / 30);
        const x = cx + r * Math.cos(theta);
        const y = cy + r * Math.sin(theta);
        if (theta === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
  },
  {
    id: 'hypotrochoid',
    name: 'Hypotrochoid',
    formula: 'x = (R-r)cosθ + d·cos((R-r)θ/r)',
    desc: 'Traced by a point attached to a cylinder rolling along the inner boundary of a larger static shell.',
    params: [
      { id: 'R', name: 'Outer Radius (R)', val: 80, min: 30, max: 120, step: 2 },
      { id: 'r', name: 'Inner Radius (r)', val: 50, min: 10, max: 100, step: 2 },
      { id: 'd', name: 'Trace Radius (d)', val: 35, min: 5, max: 80, step: 2 }
    ],
    draw: (ctx, cx, cy, t, size, stroke, color, p) => {
      ctx.beginPath();
      ctx.lineWidth = stroke;
      ctx.strokeStyle = color;
      
      const R = p.R || 80;
      const r = p.r || 50;
      const d = p.d || 35;
      const limit = Math.PI * 10 * (t / 100);
      const scale = size / Math.max(R + d, 80);
      
      for (let theta = 0; theta <= limit; theta += 0.05) {
        const x = cx + scale * ((R - r) * Math.cos(theta) + d * Math.cos(((R - r) * theta) / r));
        const y = cy + scale * ((R - r) * Math.sin(theta) - d * Math.sin(((R - r) * theta) / r));
        if (theta === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
  },
  {
    id: 'epitrochoid',
    name: 'Epitrochoid',
    formula: 'x = (R+r)cosθ - d·cos((R+r)θ/r)',
    desc: 'Traced by a point attached to a cylinder rolling along the external boundary of a larger static shell.',
    params: [
      { id: 'R', name: 'Outer Radius (R)', val: 60, min: 20, max: 100, step: 2 },
      { id: 'r', name: 'Inner Radius (r)', val: 30, min: 10, max: 80, step: 2 },
      { id: 'd', name: 'Trace Radius (d)', val: 40, min: 5, max: 80, step: 2 }
    ],
    draw: (ctx, cx, cy, t, size, stroke, color, p) => {
      ctx.beginPath();
      ctx.lineWidth = stroke;
      ctx.strokeStyle = color;
      
      const R = p.R || 60;
      const r = p.r || 30;
      const d = p.d || 40;
      const limit = Math.PI * 10 * (t / 100);
      const scale = size / Math.max(R + r + d, 80);
      
      for (let theta = 0; theta <= limit; theta += 0.05) {
        const x = cx + scale * ((R + r) * Math.cos(theta) - d * Math.cos(((R + r) * theta) / r));
        const y = cy + scale * ((R + r) * Math.sin(theta) - d * Math.sin(((R + r) * theta) / r));
        if (theta === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
  },
  {
    id: 'butterfly',
    name: 'Butterfly Curve',
    formula: 'r = e^(sinθ) - 2cos(4θ) + sin⁵(θ/12)',
    desc: 'A gorgeous complex transcendental curve created by Temple H. Fay in 1989.',
    params: [
      { id: 'wings', name: 'Wing Span Ratio', val: 1.0, min: 0.5, max: 2, step: 0.1 }
    ],
    draw: (ctx, cx, cy, t, size, stroke, color, p) => {
      ctx.beginPath();
      ctx.lineWidth = stroke;
      ctx.strokeStyle = color;
      
      const wings = p.wings || 1.0;
      const limit = Math.PI * 12 * (t / 100);
      
      for (let theta = 0; theta <= limit; theta += 0.03) {
        const rVal = Math.exp(Math.sin(theta)) - 2 * Math.cos(4 * theta) + Math.pow(Math.sin(theta / 12), 5);
        const r = wings * rVal * (size / 3.5);
        const x = cx + r * Math.sin(theta);
        const y = cy - r * Math.cos(theta); // invert to fly upward
        if (theta === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
  },
  {
    id: 'fermat',
    name: 'Fermat Spiral',
    formula: 'r = ±a√θ',
    desc: 'A parabolic polar coordinate spiral that traces balanced twin paths from the center.',
    params: [
      { id: 'density', name: 'Spiral Spacing', val: 6, min: 2, max: 15, step: 0.5 }
    ],
    draw: (ctx, cx, cy, t, size, stroke, color, p) => {
      const d = p.density || 6;
      const limit = 45 * (t / 100);
      
      // Draw first branch
      ctx.beginPath();
      ctx.lineWidth = stroke;
      ctx.strokeStyle = color;
      for (let theta = 0; theta <= limit; theta += 0.05) {
        const r = d * Math.sqrt(theta) * (size / 40);
        const x = cx + r * Math.cos(theta);
        const y = cy + r * Math.sin(theta);
        if (theta === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
      
      // Draw twin symmetrical branch
      ctx.beginPath();
      for (let theta = 0; theta <= limit; theta += 0.05) {
        const r = -d * Math.sqrt(theta) * (size / 40);
        const x = cx + r * Math.cos(theta);
        const y = cy + r * Math.sin(theta);
        if (theta === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
  },
  {
    id: 'cardioid',
    name: 'Cardioid',
    formula: 'r = a(1 + cosθ)',
    desc: 'A heart-shaped polar trajectory described by a rolling circle traversing an equal static base.',
    params: [
      { id: 'scale', name: 'Heart Dip', val: 1.0, min: 0.5, max: 2, step: 0.1 }
    ],
    draw: (ctx, cx, cy, t, size, stroke, color, p) => {
      ctx.beginPath();
      ctx.lineWidth = stroke;
      ctx.strokeStyle = color;
      
      const sc = p.scale || 1.0;
      const limit = Math.PI * 2 * (t / 100);
      
      for (let theta = 0; theta <= limit; theta += 0.02) {
        const r = sc * (1 + Math.cos(theta)) * (size / 2);
        const x = cx + r * Math.cos(theta);
        const y = cy + r * Math.sin(theta);
        if (theta === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
  },
  {
    id: 'astroid',
    name: 'Astroid',
    formula: 'x = a·cos³θ, y = a·sin³θ',
    desc: 'A four-cusped hypocycloid curve matching a cylinder rolling along a four-times larger perimeter.',
    params: [
      { id: 'pointy', name: 'Cusp Pointiness', val: 1.0, min: 0.5, max: 2.0, step: 0.1 }
    ],
    draw: (ctx, cx, cy, t, size, stroke, color, p) => {
      ctx.beginPath();
      ctx.lineWidth = stroke;
      ctx.strokeStyle = color;
      
      const limit = Math.PI * 2 * (t / 100);
      
      for (let theta = 0; theta <= limit; theta += 0.02) {
        const x = cx + size * Math.pow(Math.cos(theta), 3);
        const y = cy + size * Math.pow(Math.sin(theta), 3);
        if (theta === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
  },
  {
    id: 'mandala',
    name: 'Mandala Curve',
    formula: 'Rotational Polar Petals',
    desc: 'A gorgeous multi-lobed polar configuration repeated symmetrically across geometric angles.',
    params: [
      { id: 'lobes', name: 'Symmetry Lobes (n)', val: 6, min: 2, max: 16, step: 1 }
    ],
    draw: (ctx, cx, cy, t, size, stroke, color, p) => {
      ctx.lineWidth = stroke;
      ctx.strokeStyle = color;
      
      const lobes = p.lobes || 6;
      const limit = Math.PI * 2 * (t / 100);
      
      for (let i = 0; i < lobes; i++) {
        ctx.beginPath();
        const angleOffset = (i * Math.PI * 2) / lobes;
        
        for (let theta = 0; theta <= limit; theta += 0.05) {
          const r = size * Math.sin(4 * theta);
          const x = cx + r * Math.cos(theta + angleOffset);
          const y = cy + r * Math.sin(theta + angleOffset);
          if (theta === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
    }
  },
  {
    id: 'planetary',
    name: 'Planetary Orbits',
    formula: 'r = a(1-e²) / (1+e·cosθ)',
    desc: 'A dynamic orbital simulation displaying elliptical motion based on Keplerian eccentricity laws.',
    params: [
      { id: 'ecc', name: 'Orbit Eccentricity (e)', val: 0.5, min: 0.0, max: 0.85, step: 0.05 }
    ],
    draw: (ctx, cx, cy, t, size, stroke, color, p) => {
      // Draw the central Sun
      ctx.beginPath();
      ctx.arc(cx, cy, 6, 0, Math.PI * 2);
      ctx.fillStyle = '#f59e0b';
      ctx.fill();
      
      const e = p.ecc !== undefined ? p.ecc : 0.5;
      const a = size * 0.95;
      const b = a * Math.sqrt(1 - e * e);
      const focusOffset = a * e; // sun sits at one focal point
      
      // Draw Ellipse Orbit line
      ctx.beginPath();
      ctx.lineWidth = stroke;
      ctx.strokeStyle = color;
      
      const limit = Math.PI * 2 * (t / 100);
      
      for (let theta = 0; theta <= limit; theta += 0.03) {
        const x = cx - focusOffset + a * Math.cos(theta);
        const y = cy + b * Math.sin(theta);
        if (theta === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
      
      // Draw revolving planet
      if (t > 0) {
        const pTheta = Math.PI * 2 * (t / 100);
        const px = cx - focusOffset + a * Math.cos(pTheta);
        const py = cy + b * Math.sin(pTheta);
        
        ctx.beginPath();
        ctx.arc(px, py, 5, 0, Math.PI * 2);
        ctx.fillStyle = color;
        ctx.fill();
      }
    }
  },
  {
    id: 'helix',
    name: 'Double Helix',
    formula: 'x = cosθ, y = sinθ + 3D offset',
    desc: 'Generates a balanced, rotating three-dimensional projection of DNA spiral chains.',
    params: [
      { id: 'spacing', name: 'Rung Spacing Density', val: 12, min: 5, max: 25, step: 1 }
    ],
    draw: (ctx, cx, cy, t, size, stroke, color, p) => {
      const spacing = p.spacing || 12;
      const limit = Math.PI * 4 * (t / 100);
      const angleOffset = (t * 0.05); // dynamic spin
      
      // Draw strand 1
      ctx.beginPath();
      ctx.lineWidth = stroke;
      ctx.strokeStyle = color;
      
      let p1 = [];
      let p2 = [];
      
      for (let theta = 0; theta <= limit; theta += 0.08) {
        const x = cx - size + (theta / (Math.PI * 4)) * (size * 2);
        const amp = size * 0.4 * Math.sin(theta + angleOffset);
        
        ctx.lineTo(x, cy + amp);
        p1.push({ x, y: cy + amp });
      }
      ctx.stroke();
      
      // Draw strand 2
      ctx.beginPath();
      ctx.strokeStyle = color === '#0f172a' || color === '#f8fafc' ? '#a78bfa' : 'rgba(255,255,255,0.2)';
      if (ctx.strokeStyle === 'rgba(255,255,255,0.2)' && document.documentElement.classList.contains('light')) {
        ctx.strokeStyle = 'rgba(0,0,0,0.1)';
      }
      
      for (let theta = 0; theta <= limit; theta += 0.08) {
        const x = cx - size + (theta / (Math.PI * 4)) * (size * 2);
        const amp = -size * 0.4 * Math.sin(theta + angleOffset);
        
        ctx.lineTo(x, cy + amp);
        p2.push({ x, y: cy + amp });
      }
      ctx.stroke();
      
      // Draw vertical rungs linking the two chains
      ctx.lineWidth = 1.5;
      ctx.strokeStyle = color;
      for (let i = 0; i < p1.length; i += spacing) {
        if (p1[i] && p2[i]) {
          ctx.beginPath();
          ctx.moveTo(p1[i].x, p1[i].y);
          ctx.lineTo(p2[i].x, p2[i].y);
          ctx.stroke();
          
          // Draw small dots at intersections
          ctx.beginPath();
          ctx.arc(p1[i].x, p1[i].y, 3, 0, Math.PI * 2);
          ctx.arc(p2[i].x, p2[i].y, 3, 0, Math.PI * 2);
          ctx.fillStyle = color;
          ctx.fill();
        }
      }
    }
  }
];

// ==========================================
// 3. GLOBAL APPLICATION STATE & ROUTER
// ==========================================
const STATE = {
  activeView: '#/',
  searchQuery: '',
  activeCategory: 'all',
  
  // Customizable Loader values
  customSize: 40,
  customSpeed: 1.0,
  customLineWidth: 4,
  customColor1: '#a78bfa',
  customColor2: 'rgba(255, 255, 255, 0.15)',
  
  // Active Canvas running loops
  activeGalleryRaf: null,
  activeDetailRaf: null,
  galleryRafs: [],
  detailRaf: null,
  t: 0
};

// Global routing entry
window.addEventListener('DOMContentLoaded', () => {
  initRouter();
  initSearch();
  
  // Set default customizable color for dark/light dynamically
  const isDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  if (!isDark) {
    STATE.customColor2 = 'rgba(0, 0, 0, 0.08)';
  }
});

window.addEventListener('hashchange', () => {
  initRouter();
});

// Clipboard toast display helper
function showToast(msg) {
  const toast = document.getElementById('clipboard-toast');
  if (toast) {
    toast.textContent = msg || 'Code copied to clipboard!';
    toast.classList.add('show');
    setTimeout(() => {
      toast.classList.remove('show');
    }, 2000);
  }
}

// Global search box logic
function initSearch() {
  const searchInput = document.getElementById('global-search-input');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      STATE.searchQuery = e.target.value.toLowerCase().trim();
      
      // If we are not in loaders page, redirect to loaders page with search active
      if (window.location.hash !== '#/loaders') {
        window.location.hash = '#/loaders';
      } else {
        renderLoadersGallery();
      }
    });
  }
}

function stopAllCanvasLoops() {
  if (STATE.galleryRafs.length > 0) {
    STATE.galleryRafs.forEach(id => cancelAnimationFrame(id));
    STATE.galleryRafs = [];
  }
  if (STATE.detailRaf) {
    cancelAnimationFrame(STATE.detailRaf);
    STATE.detailRaf = null;
  }
}

function initRouter() {
  stopAllCanvasLoops();
  
  const hash = window.location.hash || '#/';
  STATE.activeView = hash;
  
  // Sync active states on header links
  document.querySelectorAll('.navbar-links a').forEach(el => el.classList.remove('active'));
  
  if (hash === '#/') {
    renderHome();
  } else if (hash.startsWith('#/loaders')) {
    document.getElementById('nav-loaders')?.classList.add('active');
    
    // Check if deep linked loader: #/loaders/:id
    const parts = hash.split('/');
    if (parts.length === 3) {
      const loaderId = parts[2];
      renderLoaderDetail(loaderId);
    } else {
      renderLoadersPage();
    }
  } else if (hash.startsWith('#/equations')) {
    document.getElementById('nav-equations')?.classList.add('active');
    
    const parts = hash.split('/');
    if (parts.length === 3) {
      const eqId = parts[2];
      renderEquationDetail(eqId);
    } else {
      renderEquationsPage();
    }
  } else if (hash === '#/docs') {
    document.getElementById('nav-docs')?.classList.add('active');
    renderDocs();
  } else {
    renderHome();
  }
  
  // Scroll to top on navigation
  window.scrollTo(0, 0);
}

// ==========================================
// 4. RENDERING VIEWS — HOME PAGE
// ==========================================
function renderHome() {
  const container = document.getElementById('app-view-container');
  
  // Generate infinite scroll loader item tracks
  const spinnersTrack = LOADERS.filter(l => l.category === 'spinners').slice(0, 10);
  const creativeTrack = LOADERS.filter(l => l.category === 'creative').slice(0, 10);
  
  let spinnersTrackHtml = '';
  spinnersTrack.forEach(l => {
    spinnersTrackHtml += `
      <a href="#/loaders/${l.id}" class="loader-card">
        <div class="preview">
          <div class="${l.class}">${l.html}</div>
        </div>
        <div class="card-info">
          <div class="card-name">${l.name}</div>
          <div class="card-cat">${l.category}</div>
        </div>
      </a>
    `;
  });
  // Double items for seamless loops
  spinnersTrackHtml += spinnersTrackHtml;

  let creativeTrackHtml = '';
  creativeTrack.forEach(l => {
    creativeTrackHtml += `
      <a href="#/loaders/${l.id}" class="loader-card">
        <div class="preview">
          <div class="${l.class}">${l.html}</div>
        </div>
        <div class="card-info">
          <div class="card-name">${l.name}</div>
          <div class="card-cat">${l.category}</div>
        </div>
      </a>
    `;
  });
  creativeTrackHtml += creativeTrackHtml;

  container.innerHTML = `
    <!-- Hero Section -->
    <section class="hero">
      <div class="hero-badges">
        <span class="badge badge-blue">Rebranded: Curls Finisher</span>
        <span class="badge">✦ 96 CSS Animations</span>
        <span class="badge">✦ 12 Math Curves</span>
      </div>
      <h1>Universal Loading Systems for Modern UIs</h1>
      <p>A hand-crafted repertoire of lightweight CSS loaders and interactive, mathematical coordinate-based canvas loading models.</p>
      
      <!-- NPM installation terminal widget -->
      <div class="cli-box" id="terminal-install-box">
        <span>$ npm install curls-finisher</span>
        <button class="copy-btn" id="install-copy-btn">
          <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <rect x="9" y="9" width="13" height="13" rx="2" ry="2"/>
            <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
          </svg>
        </button>
      </div>
      
      <div class="hero-actions">
        <a href="#/loaders" class="btn-primary">Browse All Loaders</a>
        <a href="#/equations" class="btn-outline">Explore Math Equations</a>
      </div>
    </section>

    <!-- Track Carousel 1 -->
    <section class="carousel-section">
      <div class="see-all-row">
        <h2>Popular Spinners</h2>
        <a href="#/loaders" class="see-all-link">
          <span>See all</span>
          <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
        </a>
      </div>
      <div class="carousel-track">
        ${spinnersTrackHtml}
      </div>
    </section>

    <!-- Track Carousel 2 -->
    <section class="carousel-section">
      <div class="see-all-row">
        <h2>Creative Models</h2>
        <a href="#/loaders" class="see-all-link">
          <span>See all</span>
          <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
        </a>
      </div>
      <div class="carousel-track reverse">
        ${creativeTrackHtml}
      </div>
    </section>
  `;

  // Attach dynamic cli copying event trigger
  document.getElementById('terminal-install-box')?.addEventListener('click', () => {
    navigator.clipboard.writeText('npm install curls-finisher');
    showToast('Package install code copied!');
  });
}

// ==========================================
// 5. RENDERING VIEWS — LOADERS GRID PAGE
// ==========================================
function renderLoadersPage() {
  const container = document.getElementById('app-view-container');
  
  container.innerHTML = `
    <div class="page-container">
      <h1 class="page-title">CSS Loaders</h1>
      <p class="page-subtitle">Fully customizable pure-CSS components. Click any card to customize size, color, speed, and copy-paste code.</p>
      
      <!-- Category Filter Chips -->
      <div class="filter-bar" id="category-filter-chips">
        <button class="filter-btn active" data-cat="all">All Loaders</button>
        <button class="filter-btn" data-cat="spinners">Spinners</button>
        <button class="filter-btn" data-cat="dots">Dots</button>
        <button class="filter-btn" data-cat="bars">Bars</button>
        <button class="filter-btn" data-cat="shapes">Shapes</button>
        <button class="filter-btn" data-cat="creative">Creative</button>
        <button class="filter-btn" data-cat="progress">Progress</button>
      </div>

      <!-- Main Loader Cards Grid -->
      <div class="loaders-grid" id="loaders-cards-grid">
        <!-- Rendered dynamically -->
      </div>
    </div>
  `;

  // Bind Chip Click triggers
  const chips = document.querySelectorAll('#category-filter-chips .filter-btn');
  chips.forEach(btn => {
    btn.addEventListener('click', (e) => {
      chips.forEach(c => c.classList.remove('active'));
      e.target.classList.add('active');
      STATE.activeCategory = e.target.getAttribute('data-cat');
      renderLoadersGallery();
    });
  });

  renderLoadersGallery();
}

function renderLoadersGallery() {
  const grid = document.getElementById('loaders-cards-grid');
  if (!grid) return;

  // Filter items matching search queries and active category chips
  const filtered = LOADERS.filter(item => {
    const matchesCat = STATE.activeCategory === 'all' || item.category === STATE.activeCategory;
    const matchesSearch = item.name.toLowerCase().includes(STATE.searchQuery) ||
                          item.category.toLowerCase().includes(STATE.searchQuery);
    return matchesCat && matchesSearch;
  });

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div style="grid-column: 1/-1; text-align: center; padding: 4rem 2rem; color: var(--text-secondary);">
        <p style="font-size: 1.125rem; margin-bottom: 0.5rem;">No loaders match your search query</p>
        <p style="font-size: 0.875rem; color: var(--text-muted);">Try a different term or clear your active query</p>
      </div>
    `;
    return;
  }

  let html = '';
  filtered.forEach(l => {
    html += `
      <a href="#/loaders/${l.id}" class="loader-card">
        <div class="preview">
          <div class="${l.class}">${l.html}</div>
        </div>
        <div class="card-info">
          <div class="card-name">${l.name}</div>
          <div class="card-cat">${l.category}</div>
        </div>
      </a>
    `;
  });
  grid.innerHTML = html;
}

// ==========================================
// 6. RENDERING VIEWS — LOADER CUSTOMIZER VIEW
// ==========================================
function renderLoaderDetail(id) {
  const item = LOADERS.find(l => l.id === id);
  if (!item) {
    window.location.hash = '#/loaders';
    return;
  }

  const container = document.getElementById('app-view-container');
  
  // Set default values matching standard loaders
  STATE.customSize = 40;
  STATE.customSpeed = 1.0;
  STATE.customLineWidth = 4;
  STATE.customColor1 = '#a78bfa';
  
  const isDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  STATE.customColor2 = isDark ? 'rgba(255, 255, 255, 0.15)' : 'rgba(0, 0, 0, 0.08)';

  container.innerHTML = `
    <div class="detail-container">
      <a href="#/loaders" class="back-link">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
        <span>Back to all loaders</span>
      </a>
      
      <h1 class="page-title" style="margin-bottom: 1.5rem;">${item.name}</h1>
      
      <div class="detail-grid">
        <!-- Live Preview Board -->
        <div class="detail-preview" id="live-custom-preview-panel">
          <div id="loader-display-target" class="${item.class}">
            ${item.html}
          </div>
        </div>
        
        <!-- Control Sliders and pickers -->
        <div class="detail-controls">
          <h2 style="font-size: 1.25rem; font-weight: 700; color: var(--text-primary);">Customize Properties</h2>
          
          <div class="control-group">
            <label>Size <span id="val-size">40px</span></label>
            <input type="range" id="slider-size" min="20" max="100" value="40">
          </div>
          
          <div class="control-group">
            <label>Speed Multiplier <span id="val-speed">1x</span></label>
            <input type="range" id="slider-speed" min="0.2" max="3" step="0.1" value="1.0">
          </div>
          
          <div class="control-group" id="control-group-stroke">
            <label>Stroke / Thickness <span id="val-stroke">4px</span></label>
            <input type="range" id="slider-stroke" min="1" max="10" value="4">
          </div>
          
          <div style="display: flex; gap: 1.5rem;">
            <div class="control-group">
              <label>Primary Color</label>
              <input type="color" id="picker-color1" value="#a78bfa">
            </div>
            <div class="control-group">
              <label>Secondary / Base</label>
              <input type="color" id="picker-color2" value="${isDark ? '#2a2254' : '#e2e8f0'}">
            </div>
          </div>
        </div>
      </div>

      <!-- Realtime Generated Code Block Panel -->
      <div class="code-panel">
        <div class="code-header">
          <div class="code-tabs">
            <button class="code-tab active" id="tab-btn-css">CSS Code</button>
            <button class="code-tab" id="tab-btn-html">HTML Structure</button>
          </div>
          <button class="copy-code-btn" id="live-copy-code-btn">
            <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <rect x="9" y="9" width="13" height="13" rx="2" ry="2"/>
              <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
            </svg>
            <span>Copy Code</span>
          </button>
        </div>
        <div class="code-body" id="live-code-body-text">
          <!-- Real-time code renders here -->
        </div>
      </div>
    </div>
  `;

  // Check if stroke thickness is relevant to this loader
  const noStrokeLoaders = ['bounce-dots', 'fade-dots', 'scale-dots', 'wave-dots', 'pulse-dots', 'jump-dots', 'slide-dots', 'breathe-dots', 'cascade-dots', 'dot-typing', 'ellipsis', 'cube-grid', 'shimmer', 'skeleton'];
  if (noStrokeLoaders.includes(item.id)) {
    document.getElementById('control-group-stroke').style.display = 'none';
  }

  // Update variables and code panels in real-time
  let activeCodeTab = 'css'; // css or html

  const updatePreview = () => {
    const el = document.getElementById('loader-display-target');
    if (!el) return;

    // Apply custom properties in style tag
    el.style.setProperty('--s', `${STATE.customSize}px`);
    el.style.setProperty('--sp', `${STATE.customSpeed}`);
    el.style.setProperty('--w', `${STATE.customLineWidth}px`);
    el.style.setProperty('--c1', `${STATE.customColor1}`);
    el.style.setProperty('--c2', `${STATE.customColor2}`);

    // Update labels
    document.getElementById('val-size').textContent = `${STATE.customSize}px`;
    document.getElementById('val-speed').textContent = `${STATE.customSpeed}x`;
    const strokeEl = document.getElementById('val-stroke');
    if (strokeEl) strokeEl.textContent = `${STATE.customLineWidth}px`;

    // Render customized code panels
    const codeBody = document.getElementById('live-code-body-text');
    if (codeBody) {
      if (activeCodeTab === 'css') {
        codeBody.textContent = `.${item.class} {
  --s: ${STATE.customSize}px;
  --sp: ${STATE.customSpeed};
  --w: ${STATE.customLineWidth}px;
  --c1: ${STATE.customColor1};
  --c2: ${STATE.customColor2};
}`;
      } else {
        // Render custom HTML structures
        if (item.html === '') {
          codeBody.textContent = `<div class="${item.class}"></div>`;
        } else {
          codeBody.textContent = `<div class="${item.class}">
  ${item.html.replace(/<span><\/span>/g, '  <span></span>\n').trim()}
</div>`;
        }
      }
    }
  };

  // Bind customizer input triggers
  document.getElementById('slider-size').addEventListener('input', (e) => {
    STATE.customSize = parseInt(e.target.value);
    updatePreview();
  });
  document.getElementById('slider-speed').addEventListener('input', (e) => {
    STATE.customSpeed = parseFloat(e.target.value);
    updatePreview();
  });
  const strokeSlider = document.getElementById('slider-stroke');
  if (strokeSlider) {
    strokeSlider.addEventListener('input', (e) => {
      STATE.customLineWidth = parseInt(e.target.value);
      updatePreview();
    });
  }
  document.getElementById('picker-color1').addEventListener('input', (e) => {
    STATE.customColor1 = e.target.value;
    updatePreview();
  });
  document.getElementById('picker-color2').addEventListener('input', (e) => {
    STATE.customColor2 = e.target.value;
    updatePreview();
  });

  // Bind code panel tabs switching triggers
  const tabCss = document.getElementById('tab-btn-css');
  const tabHtml = document.getElementById('tab-btn-html');

  tabCss.addEventListener('click', () => {
    tabCss.classList.add('active');
    tabHtml.classList.remove('active');
    activeCodeTab = 'css';
    updatePreview();
  });

  tabHtml.addEventListener('click', () => {
    tabHtml.classList.add('active');
    tabCss.classList.remove('active');
    activeCodeTab = 'html';
    updatePreview();
  });

  // Bind click-to-copy trigger
  document.getElementById('live-copy-code-btn').addEventListener('click', () => {
    const textToCopy = document.getElementById('live-code-body-text').textContent;
    navigator.clipboard.writeText(textToCopy);
    showToast(`${activeCodeTab.toUpperCase()} copied successfully!`);
  });

  // Initialize preview on render
  updatePreview();
}

// ==========================================
// 7. RENDERING VIEWS — EQUATIONS GRID GALLERY
// ==========================================
function renderEquationsPage() {
  const container = document.getElementById('app-view-container');
  
  container.innerHTML = `
    <div class="page-container">
      <div class="eq-page-header">
        <h1 class="page-title">Mathematical Curves</h1>
        <p class="page-subtitle">Coordinate-based parametric shapes and orbits drawn beautifully on high-performance Canvas layers.</p>
      </div>

      <!-- Equation Cards Grid -->
      <div class="eq-grid" id="equations-cards-grid">
        <!-- Rendered dynamically -->
      </div>
    </div>
  `;

  const grid = document.getElementById('equations-cards-grid');
  if (!grid) return;

  let html = '';
  EQUATIONS.forEach(eq => {
    html += `
      <a href="#/equations/${eq.id}" class="eq-card" data-eq="${eq.id}">
        <div class="eq-card-canvas">
          <canvas id="canvas-preview-${eq.id}" width="140" height="140"></canvas>
        </div>
        <div class="eq-card-info">
          <div class="eq-card-name">${eq.name}</div>
          <div class="eq-card-equation">${eq.formula}</div>
        </div>
      </a>
    `;
  });
  grid.innerHTML = html;

  // Initialize active canvas runners
  STATE.t = 0;
  
  const startCanvasAnimations = () => {
    stopAllCanvasLoops();

    const loop = () => {
      STATE.t = (STATE.t + 1.2) % 100;
      
      const isDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      const strokeColor = isDark ? '#f8fafc' : '#0f172a';

      EQUATIONS.forEach(eq => {
        const c = document.getElementById(`canvas-preview-${eq.id}`);
        if (!c) return;
        const ctx = c.getContext('2d');
        if (!ctx) return;
        
        ctx.clearRect(0, 0, 140, 140);
        
        // Assemble parameters using default values
        let params = {};
        eq.params.forEach(p => params[p.id] = p.val);
        
        eq.draw(ctx, 70, 70, STATE.t, 45, 1.75, strokeColor, params);
      });

      STATE.activeGalleryRaf = requestAnimationFrame(loop);
      STATE.galleryRafs.push(STATE.activeGalleryRaf);
    };
    
    loop();
  };

  startCanvasAnimations();
}

// ==========================================
// 8. RENDERING VIEWS — EQUATION DETAIL & CUSTOMIZER
// ==========================================
function renderEquationDetail(id) {
  const eq = EQUATIONS.find(e => e.id === id);
  if (!eq) {
    window.location.hash = '#/equations';
    return;
  }

  const container = document.getElementById('app-view-container');
  
  // Render layout structure with controls computed dynamically based on the equation parameter profiles!
  let controlsHtml = '';
  let activeParams = {};
  
  eq.params.forEach(p => {
    activeParams[p.id] = p.val;
    controlsHtml += `
      <div class="control-group">
        <label>${p.name} <span id="val-${p.id}">${p.val}</span></label>
        <input type="range" class="param-slider" data-param="${p.id}" min="${p.min}" max="${p.max}" step="${p.step}" value="${p.val}">
      </div>
    `;
  });

  const isDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  let customStroke = 2;
  let customColor = isDark ? '#f8fafc' : '#0f172a';
  let customSpeed = 1.0;

  container.innerHTML = `
    <div class="detail-container">
      <a href="#/equations" class="back-link">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
        <span>Back to all mathematical equations</span>
      </a>

      <div class="eq-detail-header">
        <h1 class="page-title">${eq.name}</h1>
        <div class="eq-equation-display">
          <code>${eq.formula}</code>
        </div>
        <p class="page-subtitle" style="margin-bottom: 0;">${eq.desc}</p>
      </div>

      <div class="detail-grid">
        <!-- Big rendering canvas -->
        <div class="detail-preview eq-detail-preview">
          <canvas id="large-equation-canvas" width="400" height="400" style="width:100%; max-width:400px; height:auto;"></canvas>
        </div>

        <!-- Custom sliders -->
        <div class="detail-controls">
          <h2 style="font-size: 1.25rem; font-weight: 700; color: var(--text-primary);">Equation Parameters</h2>
          
          <!-- Dynamic parameter sliders -->
          ${controlsHtml}

          <!-- Global canvas styles sliders -->
          <div class="control-group">
            <label>Line Thickness <span id="val-thickness">2px</span></label>
            <input type="range" id="slider-eq-thickness" min="1" max="6" step="0.5" value="${customStroke}">
          </div>

          <div class="control-group">
            <label>Animation Speed <span id="val-eq-speed">1x</span></label>
            <input type="range" id="slider-eq-speed" min="0.2" max="3" step="0.1" value="1.0">
          </div>

          <div class="control-group">
            <label>Curve Color</label>
            <input type="color" id="picker-eq-color" value="${customColor}">
          </div>
        </div>
      </div>

      <!-- Mathematical code generation block -->
      <div class="code-panel">
        <div class="code-header">
          <span style="font-weight:600; color:#f8fafc; font-size:0.875rem;">JavaScript Math Renderer Code</span>
          <button class="copy-code-btn" id="eq-copy-code-btn">
            <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <rect x="9" y="9" width="13" height="13" rx="2" ry="2"/>
              <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
            </svg>
            <span>Copy Drawing Logic</span>
          </button>
        </div>
        <div class="code-body" id="eq-code-body-text">
          <!-- Codes render here -->
        </div>
      </div>
    </div>
  `;

  // Code body renderer
  const renderMathCode = () => {
    const codeEl = document.getElementById('eq-code-body-text');
    if (!codeEl) return;
    
    // Assemble stringified slider items
    let pString = '';
    Object.keys(activeParams).forEach(k => {
      pString += `  const ${k} = ${activeParams[k]};\n`;
    });

    // Make code fully customized
    codeEl.textContent = `// Reusable Canvas Drawing Loop for ${eq.name}
// Formula: ${eq.formula}
function drawCurve(ctx, cx, cy, progress) {
  ctx.beginPath();
  ctx.lineWidth = ${customStroke};
  ctx.strokeStyle = "${customColor}";
  
${pString}  
  // Progress corresponds to the anim frame percent (0 to 100)
  const limit = Math.PI * 4 * (progress / 100); 
  const size = 150;
  
  // Custom parametric coordinates drawing algorithm...
  // Copy and paste this directly to paint beautiful geometric curves!
}`;
  };

  // Bind Sliders changes
  document.querySelectorAll('.param-slider').forEach(slider => {
    slider.addEventListener('input', (e) => {
      const pId = e.target.getAttribute('data-param');
      const val = parseFloat(e.target.value);
      activeParams[pId] = val;
      document.getElementById(`val-${pId}`).textContent = val;
      renderMathCode();
    });
  });

  document.getElementById('slider-eq-thickness').addEventListener('input', (e) => {
    customStroke = parseFloat(e.target.value);
    document.getElementById('val-thickness').textContent = `${customStroke}px`;
    renderMathCode();
  });

  document.getElementById('slider-eq-speed').addEventListener('input', (e) => {
    customSpeed = parseFloat(e.target.value);
    document.getElementById('val-eq-speed').textContent = `${customSpeed}x`;
    renderMathCode();
  });

  document.getElementById('picker-eq-color').addEventListener('input', (e) => {
    customColor = e.target.value;
    renderMathCode();
  });

  // Copy code trigger
  document.getElementById('eq-copy-code-btn').addEventListener('click', () => {
    const textToCopy = document.getElementById('eq-code-body-text').textContent;
    navigator.clipboard.writeText(textToCopy);
    showToast('Math rendering logic copied!');
  });

  // Start Animation Physics Loop
  let detailT = 0;
  const loop = () => {
    const canvas = document.getElementById('large-equation-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    ctx.clearRect(0, 0, 400, 400);
    
    // Clear canvas background overlay safely
    detailT = (detailT + 0.8 * customSpeed) % 100;
    
    // Draw!
    eq.draw(ctx, 200, 200, detailT, 140, customStroke, customColor, activeParams);
    
    STATE.detailRaf = requestAnimationFrame(loop);
  };
  
  renderMathCode();
  loop();
}

// ==========================================
// 9. RENDERING VIEWS — DOCUMENTATION VIEW
// ==========================================
function renderDocs() {
  const container = document.getElementById('app-view-container');
  
  container.innerHTML = `
    <div class="docs-container">
      <h1>Documentation</h1>
      <p>Configure, package, and install beautiful CSS loaders and mathematical coordinate loaders directly into your modern user interfaces.</p>
      
      <h2>1. CLI Package Installation</h2>
      <p>Curls Finisher is accessible as a light CLI package dependency with zero external sub-load constraints.</p>
      <pre><code>npm install curls-finisher</code></pre>

      <h2>2. Standard React Component Usage</h2>
      <p>Import and embed custom mathematical coordinate shapes directly in your React components:</p>
      <pre><code>import React from 'react';
import { RoseCurveLoader } from 'curls-finisher';

export default function LoadingScreen() {
  return (
    &lt;div className="loading-container"&gt;
      &lt;RoseCurveLoader 
        petals={5} 
        size={80} 
        speed={1.2} 
        color="#a78bfa" 
        strokeWidth={3} 
      /&gt;
      &lt;p&gt;Initializing orbital systems...&lt;/p&gt;
    &lt;/div&gt;
  );
}</code></pre>

      <h2>3. Global Customization Options</h2>
      <p>Our loading animations accept 5 standard design configuration coordinates shown below:</p>
      
      <table style="width: 100%; border-collapse: collapse; margin: 1.5rem 0; font-size: 0.9rem; text-align: left;">
        <thead>
          <tr style="border-bottom: 2px solid var(--border-subtle); color: var(--text-primary); font-weight: 700;">
            <th style="padding: 0.75rem 0.5rem;">Property Token</th>
            <th style="padding: 0.75rem 0.5rem;">Standard Default</th>
            <th style="padding: 0.75rem 0.5rem;">Detailed Custom Options</th>
          </tr>
        </thead>
        <tbody style="color: var(--text-secondary);">
          <tr style="border-bottom: 1px solid var(--border-subtle);">
            <td style="padding: 0.75rem 0.5rem; font-family: var(--font-mono); color: var(--text-primary);">--s</td>
            <td style="padding: 0.75rem 0.5rem;">40px</td>
            <td style="padding: 0.75rem 0.5rem;">General bounding box dimensions size (20px to 100px)</td>
          </tr>
          <tr style="border-bottom: 1px solid var(--border-subtle);">
            <td style="padding: 0.75rem 0.5rem; font-family: var(--font-mono); color: var(--text-primary);">--sp</td>
            <td style="padding: 0.75rem 0.5rem;">1</td>
            <td style="padding: 0.75rem 0.5rem;">Global speed division multiplier values (0.2x to 3x)</td>
          </tr>
          <tr style="border-bottom: 1px solid var(--border-subtle);">
            <td style="padding: 0.75rem 0.5rem; font-family: var(--font-mono); color: var(--text-primary);">--w</td>
            <td style="padding: 0.75rem 0.5rem;">4px</td>
            <td style="padding: 0.75rem 0.5rem;">Thickness of loader borders and path rings (1px to 10px)</td>
          </tr>
          <tr style="border-bottom: 1px solid var(--border-subtle);">
            <td style="padding: 0.75rem 0.5rem; font-family: var(--font-mono); color: var(--text-primary);">--c1</td>
            <td style="padding: 0.75rem 0.5rem;">#a78bfa</td>
            <td style="padding: 0.75rem 0.5rem;">Primary spinner color token or gradient sweep focus</td>
          </tr>
          <tr style="border-bottom: 1px solid var(--border-subtle);">
            <td style="padding: 0.75rem 0.5rem; font-family: var(--font-mono); color: var(--text-primary);">--c2</td>
            <td style="padding: 0.75rem 0.5rem;">rgba(255,255,255,0.15)</td>
            <td style="padding: 0.75rem 0.5rem;">Secondary base background ring track or fading trace color</td>
          </tr>
        </tbody>
      </table>

      <h2>4. Dynamic CSS Customization Example</h2>
      <p>Configure styling variables dynamically in your CSS stylesheet files:</p>
      <pre><code>.my-custom-spinner {
  --s: 60px;
  --sp: 1.5;
  --w: 6px;
  --c1: #3b82f6;
  --c2: rgba(59, 130, 246, 0.1);
}</code></pre>
    </div>
  `;
}
