# Bézier subdivision

An interactive Canvas demonstration of de Casteljau’s algorithm. Drag the control points of a Bézier curve and follow the construction of a single point on it.

**Run offline.** Download [bezier-subdivision.html](bezier-subdivision.html) and open the saved file in a browser with JavaScript enabled. The page contains the entire editor.

## Trace the cubic

1. Select **Load example**. Four cyan control points define a cubic with the parameter set to `0.50`.
2. Uncheck **Show the full curve**. At this setting each orange point bisects a segment from the previous level. Three midpoints become two, then one yellow point.
3. Move **Parameter t** from `0` to `1`. The yellow point travels from the first control point to the last. Turn the green curve back on and drag either interior control point. Both endpoints stay fixed.

Click or tap empty space to add a point, up to 32. **Remove last** and right-click remove the most recently added point. **Clear all** empties the canvas.

## Check the calculation

For each adjacent pair $A, B$, the editor computes $A + t(B - A)$. Starting with $n$ control points, one evaluation takes $n(n-1)/2$ interpolations for $0 < t < 1$. The green curve joins 101 samples, including both endpoints.

For the built-in cubic, the three midpoint steps give this result in the canvas’s 800 × 500 coordinate system.

$$
B(0.5) = \frac{P_0 + 3P_1 + 3P_2 + P_3}{8} = (388.75, 140)
$$

## Tests

Run with Node.js 20 or later from the repository root. No packages are required.

```sh
node --test bezier.test.mjs
```

[The tests](bezier.test.mjs) execute the page’s script against a simulated canvas. They verify the cubic’s endpoints and midpoint, pointer mapping at half size, interrupted drags and recovery from an empty canvas.
