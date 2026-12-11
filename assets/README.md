# Visual Assets

These images are **original workflow illustrations**, not screenshots of a specific product.

| File | Purpose |
|---|---|
| `hero.png` / `hero-light.png` | README hero, dark/light variants |
| `stacks.png` | Four recommended stacks |
| `workflow.gif` | Animated 8-stage pipeline overview |
| `workflow.png` | Static fallback / social preview |

## Re-render

Requirements: Node.js, Playwright, local Google Chrome.

```bash
NODE_PATH=/path/to/node_modules node scripts/render-assets.mjs
```

The source HTML lives in `assets/src/`. The GIF is assembled from
`assets/frames/workflow-*.png` with FFmpeg.

> Do not present these as measured output from HyperFrames, Remotion or any other
> listed tool. They explain the selection order, not benchmark results.

