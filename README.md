# Major

Major is a browser-based engineering drawing lab for learning first-angle projection.

[**Open Major in your browser**](https://mitasia.in/major/)

## Goal

Reconstruct geometric solids from sufficiently specified engineering drawings and show how 3D transformations change their 2D views.

## Pose demo

![A block with a square through-hole tilts, updating its front, top, and side views.](public/demo/major-pose.gif)

Open **Learn → Models → Through-Hole Block**, then select **Pose**. Press `R` then `X`, move your pointer, and press `Enter`.

## Core features

- First-angle drafting with linked projections, dimensions, and line styles
- Precise slash commands and `.edu` / `.edc` drawing scripts
- Live 3D reconstruction and diagnostics. [Geometry coverage](https://mitasia.in/major/geometry-coverage.html)
- 2D and 3D measurements and hidden-edge checks
- Move, rotate, and scale in Pose with live 2D updates
- Guided tutorials and sample solids
- Browser and account saves, plus JSON import and export
- Classes, assignments, model answers, submission checks, and grading

## Run locally

With Node.js 22, CMake, a C++17 compiler, and the libsodium and libcurl development headers installed, run `npm start` and open [localhost:8124](http://127.0.0.1:8124/).

Verify a drawing with `node tools/edc.js tools/scripts/through-hole.edu`. [Example drawings](tools/scripts/)

[MIT license](LICENSE)
