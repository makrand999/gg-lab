# Major

Major is a browser-based tool for learning engineering drawing and first-angle projection. Draw a solid’s front, top, and side views with points, lines, and curves, then inspect the 3D model reconstructed from those views.

[**Open Major in your browser**](https://mitasia.in/major/)

## Rotate in 3D, watch the 2D views update

![Major in Pose mode tilts a block with a square through-hole. The front, top, and side outlines and dashed hidden edges update as the 3D model turns.](public/demo/major-pose.gif)

In **Pose** mode, moving, rotating, or scaling the 3D preview updates its orthographic projections live.

1. In the live app, open **Learn → Models → Through-Hole Block**.
2. Select **Pose**, press `R` then `X`, and move your pointer sideways to tilt the block. Press `Enter` to keep the preview at that angle.

## Run locally

With Node.js 22, CMake, a C++17 compiler, and the libsodium and libcurl development headers installed, run `npm start` and open [localhost:8124](http://127.0.0.1:8124/).

To check the demo model’s source drawing with the script runner, use `node tools/edc.js tools/scripts/through-hole.edu`. More example drawings are in [tools/scripts](tools/scripts/).

[MIT license](LICENSE)
