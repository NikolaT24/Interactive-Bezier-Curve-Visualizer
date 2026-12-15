# Bézier subdivision

Open [bezier-subdivision.html](bezier-subdivision.html) in a browser after downloading it. The page runs offline with JavaScript and Canvas.

Start with the four-point example. Drag a cyan control point, then move **t** from 0 to 1. The yellow point travels from the first control point to the last. Hide the green curve to see how the intermediate segments locate that point.

- Click or tap empty space to add a point. Drag an existing point to move it.
- **Remove last** and right-click both remove the most recently added point.
- **Clear all** empties the canvas. **Load example** restores the cubic curve at t = 0.5.

## How the drawing works

For each adjacent pair of points A and B, de Casteljau’s algorithm constructs A + t(B − A). Repeating this step reduces n points to one in n(n − 1)/2 interpolations. The green line connects 101 samples, including both endpoints. The editor allows up to 32 control points to keep dragging responsive.

## Tests

Run `node --test bezier.test.mjs` from the repository root with Node.js 20 or later. The tests run the page’s own script with a simulated canvas and check the cubic, pointer coordinates, drag cancellation and empty-state controls.
