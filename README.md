# storybook-repro-play-animations

Minimal reproduction for Storybook 11.1.2 showing that CSS/WAAPI animations triggered during a `play` function remain mid-flight in `@storybook/addon-vitest` browser mode, with no built-in helper in `storybook/test` to finish/settle animations during `play`.

## Steps to reproduce

```bash
pnpm install
pnpm test
```

## Expected vs actual

- **Expected:** A built-in helper in `storybook/test` (or automatic animation settling during `play`) allows play functions to measure/assert the post-animation state without manually finishing animations.
- **Actual:** `pnpm test` fails with `AssertionError: expected +0 to be 1` because `getComputedStyle(dialog).opacity` is read while the 600ms `fadeSlideIn` animation is still at its start.

