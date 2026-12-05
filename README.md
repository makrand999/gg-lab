# Major

Major is a browser-based engineering drawing lab for learning first-angle projection. Draw a solid’s front, top, and side views, see the reconstructed 3D model, and change its pose to see how the drawing changes.

[**Open Major in your browser**](https://mitasia.in/major/)

## Goal

Major aims to reconstruct the surface geometry of any geometric solid from an engineering drawing that defines it fully, including solids with holes, recesses, and cuts. It matches points, edges, and curves across views and uses their relationships to infer surfaces. Dimensions, sections, and explicit links between corresponding elements can resolve ambiguity. When the evidence is incomplete or conflicting, the goal is to show the resolved geometry and identify the missing information or conflict.

## Rotate in 3D, watch the 2D views update

![Major in Pose mode tilts a block with a square through-hole. The front, top, and side outlines and dashed hidden edges update as the 3D model turns.](public/demo/major-pose.gif)

In **Pose** mode, moving, rotating, or scaling the 3D preview updates its orthographic projections live.

1. In the live app, open **Learn → Models → Through-Hole Block**.
2. Select **Pose**, press `R` then `X`, and move your pointer sideways to tilt the block. Press `Enter` to keep the preview at that angle.

## Core features

- **First-angle drafting.** Draw and edit points, lines, polylines, circles, and dimensions. Snap to geometry, project linked points between views, and use visible, hidden, centre, and construction line styles. Undo or redo drawing edits.
- **Exact commands and drawing scripts.** Enter coordinates and dimensions, construct arcs and ellipses, add hatching, or supply section and auxiliary-view information with slash commands. Run `.edu` and `.edc` drawing scripts from the command line to check reconstruction results.
- **Live 3D reconstruction.** Build a preview from matching 2D geometry and inspect reconstruction issues on the sheet. Verified examples include prisms, pyramids, cylinders, cones, spheres, and solids with holes, recesses, or section cuts. [Geometry coverage](https://mitasia.in/major/geometry-coverage.html)
- **2D and 3D inspection.** In **View** mode, measure projected lengths and angles on the sheet. Inspect true edge lengths, inclinations, and distances to reference planes in 3D. Check which edges are visible or hidden in each view.
- **Interactive Pose.** Move, rotate, or scale the 3D preview and see the enabled orthographic views and their hidden lines update live.
- **Guided practice.** Work through step-by-step construction tutorials and load sample solids from the **Learn** menu.
- **Drawing storage and exchange.** Save and reopen drawings in the browser or in a classroom account. Import and export drawings as JSON files.
- **Classroom workflows.** Teachers create classes and question sets, attach model answers and optional 3D references, and review and grade submissions. Students can complete assignments, check answers where enabled, and track grades and tutorial progress.

## Run locally

With Node.js 22, CMake, a C++17 compiler, and the libsodium and libcurl development headers installed, run `npm start` and open [localhost:8124](http://127.0.0.1:8124/).

To check the demo model’s source drawing with the script runner, use `node tools/edc.js tools/scripts/through-hole.edu`. More example drawings are in [tools/scripts](tools/scripts/).

[MIT license](LICENSE)
