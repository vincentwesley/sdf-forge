# Third-party notices

Runtime dependencies that ship in the built app (versions from `package-lock.json`; full licence texts travel with the npm packages):

| Item | Licence | Source |
|------|---------|--------|
| React, React DOM | MIT | https://react.dev |
| @xyflow/react (React Flow) | MIT | https://reactflow.dev |
| Zustand | MIT | https://github.com/pmndrs/zustand |
| lucide-react (icons) | ISC | https://lucide.dev |
| manifold-3d (meshing, incl. `manifold.wasm`) | Apache-2.0 | https://github.com/elalish/manifold |
| Mediabunny (video export) | MPL-2.0 | https://mediabunny.dev |
| opentype.js | MIT | https://opentype.js.org |

Fonts: Inter via `@fontsource/inter` and `@fontsource-variable/inter` (SIL Open Font License 1.1, `OFL.txt` shipped in each npm package under `node_modules/@fontsource*/inter/LICENSE`). The Inter 800 file is also fetched at runtime to outline the Text node.

Images and data:

- `public/env/studio.bin`: pre-filtered from "Studio Small 09" HDRI by Sergej Majboroda, Poly Haven, CC0 1.0 (https://polyhaven.com/a/studio_small_09). Details in `public/CREDITS.md`.
- `public/gallery/*.webp`, `public/og.png`, `public/favicon.svg`: rendered or drawn for this project.

Technique credits (ideas and formulas, no code copied as a package): Inigo Quilez (MIT, https://iquilezles.org/articles/), Mercury hg_sdf (MIT), Khronos PBR Neutral tone mapping (Apache-2.0).

No vendored house art, so no `NOTICE.md` is needed.
