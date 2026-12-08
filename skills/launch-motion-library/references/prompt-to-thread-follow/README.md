# Prompt-to-Thread Vertical Follow (v5)

A conversational prompt expands into a multi-step response thread. The camera stays locked at `scale: 1.0` (integer-rounded vertical follow only, constant-speed zoom pushes are banned because they feel like a horror film and shimmer live DOM text).

## Rules preserved
- Vertical follow uses critically damped smooth tracking (`followY` in `src/scenes/camera.ts`), rounded to integer pixels.
- Camera scale stays `1.0` throughout (no constant-speed creep).
- Reset between rounds happens only while the outgoing round is at `opacity: 0`.
