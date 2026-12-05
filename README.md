# Major

Draw a part in 2D, tilt the reconstructed solid in 3D, and watch its front, top, and side views change together. Major is a shortcut-based engineering drawing lab. Its goal is to reconstruct geometric solids from first-angle drawings that fully specify their surfaces.

[**Try Major in your browser →**](https://mitasia.in/major/)

![A block with a square through-hole tilts in Pose mode. Its outlines and hidden edges update in all three views.](public/demo/major-pose.gif)

Try the demo under **Learn → Models → Through-Hole Block**. Select **Pose**, press `R` then `X`, and move your pointer to tilt the block.

## Start drawing

| Take a guided tutorial | Draw with shortcuts |
| --- | --- |
| ![The Learn menu with Tutorials selected and the first projection lesson visible.](public/demo/tutorial-picker.png) | ![A selected front-view point projects across the XY line with a typed depth of 25 mm.](public/demo/shortcut-projection.png) |
| New here? Open **Learn → Tutorials → Orthographic Projection & Linked Move**. | Select a front-view point, press `P`, type `25`, then press `Enter` to place its top view at a depth of 25 mm. |

## Draw with an agent

Coding agents can write EduCAD drawings as plain-text `.edu` or `.edc` scripts. This example draws a triangle in elevation and a circle in plan. Major reconstructs the cone from those views.

![The cone.edu drawing commands beside the 3D cone reconstructed from them.](public/demo/agent-drawing-script.png)

Run the script and verify its `# expect:` checks with `node tools/edc.js tools/scripts/cone.edu`. [Cone script](tools/scripts/cone.edu) · [More examples](tools/scripts/)

## Core features

- Linked orthographic views, snapping, dimensions, and line styles
- Live 3D reconstruction and diagnostics. [Geometry coverage](https://mitasia.in/major/geometry-coverage.html)
- Projected and true-length measurements, angles, and hidden-edge checks
- Move, rotate, and scale in Pose with live 2D updates
- Browser and account saves, plus JSON import and export
- Classes, assignments, model answers, submission checks, and grading

## Run locally

With Node.js 22, CMake, a C++17 compiler, and the libsodium and libcurl development headers installed, run `npm start` and open [localhost:8124](http://127.0.0.1:8124/).

[MIT license](LICENSE)
