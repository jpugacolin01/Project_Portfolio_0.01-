# Portfolio (Jose Puga)

Engineering portfolio for Jose Puga (hosted on Vercel).

## Direction

Concept 4, "X-ray", from the design canvas:

- Black page with a faint dot grid, white type, dark glass panels.
- A 3D model fixed behind the page as a white line drawing. It is fully
  exploded on the opening screen and assembles as you scroll.
- One page, in this order: opening screen, Resume, About me, Projects.
- Every section has a transition: the model glides to a new place and
  state, a line draws under the section title, and the panels rise in.
- Each project uses the same parts: Description, Design requirements
  & analysis, CAD model, Manufacturing drawings, Assembly guide (video and step sheets), Simulations, PCB design (schematics, routing,
  3D view, files). A part with no content is left out.

The 3D model is the "MKVII 90PCD 1.5 Offset" drive, a STEP file Jose
downloaded from GrabCAD. It is not his design. Before deploying, check the
model's licence on GrabCAD and consider crediting its author.

## Working rules

- Build in small steps. Finish one piece, then stop so Jose can inspect it.
- Jose decides from previews. After a visual change, show him the result.
- Keep code modular, readable and well commented. Jose knows HTML, CSS,
  JavaScript and basic React. No clever abstractions.
- Plain JavaScript and JSX. No TypeScript unless asked.
- Always respect `prefers-reduced-motion`: the model is then shown
  assembled and still, and smooth scrolling is off.
- Do not invent claims about Jose or his projects. Use what is in
  `src/data/`; leave a project part `null` until he supplies content.
- Do not deploy or push. Jose reviews first.

## Stack

- React + Vite + Tailwind CSS v4 (`@tailwindcss/vite`; tokens live in
  `src/index.css`, there is no `tailwind.config.js`)
- `three` for the 3D model, `lenis` for smooth scrolling
- Fonts: Space Grotesk and JetBrains Mono, self-hosted through fontsource
- `vite.config.js` sets `base: './'`. Refer to files in `/public` through
  `asset()` in `src/data/asset.js`.

## Commands

- `npm run dev` start the dev server
- `npm run build` production build into `dist/`
- `npm run preview` serve the production build
- `npm run lint` oxlint

## Structure

```
src/
  App.jsx                    page order; moves the model as the page scrolls
  index.css                  tokens, shared classes, reveal animations
  data/
    sections.js              section order and the model's state in each
    projects.js              the projects, up to six parts each
    resume.js                experience, education, skills, resume PDF path
    profile.js               name, role, location, photo, logo, links
    sanJoseMap.js            generated map paths (city limits, bay, roads) for LocationMap
    logoOutline.js           generated outline of the J logo, for the animated tab icon
    asset.js                 asset('file'): address of a file in /public
    lockedPart.js            opens a project part that needs an access code
  three/
    modelScene.js            loads and draws the 3D model
  hooks/
    usePageProgress.js       how far each section has scrolled in
    useReveal.js             plays an entrance once when an element is seen
    useImageRatios.js        measures picture shapes so project pictures pack without gaps
                             (PCB design uses even rows of two; an odd first picture is full width)
    useMediaQuery.js         true while a CSS media query matches
    useSmoothScroll.js       Lenis; returns scrollTo()
    usePrefersReducedMotion.js
  components/
    Stage.jsx                the canvas, rings and loading message
    TopBar.jsx               logo, "Portfolio", section buttons, readout
    Hero.jsx                 opening screen: name and role
    SectionHeading.jsx       section title, number and the drawn line
    ResumePanel.jsx          Resume section
    AboutPanel.jsx           About me section
    LocationMap.jsx          "Current location": line map of San Jose, under About me
    ProjectsPanel.jsx        Projects section: project list and part tabs
    ImageViewer.jsx          project pictures, large, over the page (zoom, next, close)
    LockedPart.jsx           access code form for a locked part
    ui/CustomCursor.jsx, ui/BackToTop.jsx, ui/icons.jsx
public/
  model/model.json, model.bin   the 3D model
  projects/<id>/*.jpg           pictures for each project
  profile/jose.jpg              portrait
```

## How the transitions work

- `data/sections.js` gives each section a model state: `explode` (1 apart,
  0 assembled), `x` (left or right of centre), `opacity`, `scale`.
- `usePageProgress` reports, for each section after the first, how far it
  has come onto the screen (0 to 1). `App` blends the model from one state
  to the next with that number and writes the result to the stage
  (`--mx`, `--ms`, `--mo`) and to the scene (`setExplode`, `setSpin`).
- The same number is written to each section as `--enter`; the line in
  `SectionHeading` uses it for its length.
- Panels carry `data-reveal="rise"`; `useReveal` adds `data-in` when they
  come into view and the CSS in `index.css` moves them into place.
- Changing project or tab remounts the content, which replays the
  `animate-swap` entrance.
- Phones: the model stays centred and fades behind the text.

To reorder sections, change the order in `data/sections.js` and the order
of the components in `App.jsx`, and renumber the `SectionHeading`s.

## The 3D model

`public/model/` was generated from the STEP file (189 parts, about 280,000
triangles, 3.4 MB). Every part belongs to a group with one `offset` (mm):
how far it moves at full explode. The parts spread along the drive's axis,
the base plate drops, and the long bolts pull out of the output side.

- Line weight, outline and camera direction are constants at the top of
  `three/modelScene.js`.
- To change how it explodes or to use another CAD file, the model files
  have to be regenerated from a STEP file. Ask Claude; the converter is not
  part of this project.

## Project content

sRobotics 2.5 replaced sRobotics 2.0 in December 2026. Its pictures and
drawings (SR25-01 to SR25-11) are drawn from the CAD model; the hand notes
are from 2.0. Its PCB (rev C) is a KiCad project; pictures and downloads are
in `public/projects/srobotics/pcb/`. `prototype-top.jpg` there is a top view of the
hand-wired prototype board, drawn from its CAD model. The enclosure and the board are not
built yet, and the simulations are estimates: keep the text saying so until
they are tested.

QuBo's pictures and drawings (QB-01 to QB-12) are drawn from its CAD model,
and the heat pictures come from a computer estimate with assumed power. It is
not built yet: keep the text saying so until it is built and measured. The
print, STEP and drawing files are in Jose's Google Drive, Design
Projects/QuBo.

Text and pictures for the sRobotics notes, 09HLock and AlloyWatch come from the
previous site (`Portfolio/projects.js` and `Portfolio/assets/`). Still
missing, so those tabs do not show:

- 09HLock: PCB design (none exists)
- AlloyWatch: Simulations, PCB design
- Pinball Deluxe: Design requirements & analysis, Simulations
- NEL-Plant: Design requirements & analysis, Simulations
- PCB Clamp: Simulations; PCB design (none exists)
- Pinball Deluxe and AlloyWatch: Manufacturing drawings
- QuBo: PCB design (none exists, it uses a ready-made board)

Unresolved in the 09HLock text (left out of the site until Jose confirms):
the applied torque (81.35 N·m on the old site, 80 lbf·ft on the resume),
the 381 MPa peak stress and 1.77 safety factor, and whether the hub has
two or four positions.

## Locked parts

NEL-Plant's PCB design asks for an access code. Its text and pictures are in
one encrypted file, `public/projects/nelplant/pcb.locked`; `projects.js`
only holds the file's name.

- The repository is public. Never commit the code, or the unencrypted
  pictures or text. Ask Jose for the code.
- To change the content, put `part.json` and its pictures in a folder outside
  the repository and run
  `PART_CODE=... node scripts/lock-part.mjs <folder> public/projects/nelplant/pcb.locked`.
  The source files are in the project's `ECAD/NelPlant_SMD_P2` folder.
- A short code can be guessed by a program that tries them all. Use a longer
  one for anything that must stay private.

## Design tokens (`src/index.css`)

| Token | Value | Use |
| --- | --- | --- |
| `page` | `#000000` | page background |
| `ink` | `#ffffff` | type and lines |
| `soft` | white at 78% | quieter text |
| `paper` | `#0c0c0c` | unused now (old project dialog) |

Shared classes: `glass`, `label`, `display`, `pill` / `pill-solid`, `link`,
`mask`, `animate-line-up`, `animate-swap`.

## Deployment

- GitHub: `jpugacolin01/Project_Portfolio_0.01-`, branch `main`. This
  project lives in the repository's `Portfolio/` folder, where the old
  static site used to be (the old site is still in the git history).
- Vercel builds it with `npm run build` and serves `dist/`. That is set in
  `vercel.json` here, and in a second `vercel.json` at the repository root
  in case the Vercel project's Root Directory is the repository itself.

## Not in the repository (safe to delete from this folder)

Nothing imports these. They were left out of GitHub, which also keeps 4 MB
of old model out of the deployed site. Copies may still sit in the local
folder.

- `public/model/station.bin`, `station.json`, `stage-*.webp`
- `public/projects/*.jpg` (the loose files; the folders are in use),
  `public/animations/`, `public/hero/`, `public/feature.jpg`,
  `public/logo-tile.png`
- `src/three/stationScene.js`, `src/components/StageRail.jsx`,
  `src/components/work/`, `src/components/stage/`,
  `src/components/FableBlockIntro/`, `src/components/ScaraStage/`,
  `HeroIntro.jsx`, `ReplayIntroButton.jsx`, `Feature.jsx`, `Experience.jsx`,
  `About.jsx`, `Contact.jsx`, `ui/Dropdown.jsx`, `ui/RevealText.jsx`
- `src/hooks/useScrollProgress.js`, `scripts/sync-avatar.mjs`
- then `npm uninstall lottie-react @fontsource-variable/inter-tight`

## Open questions for Jose

- Section order: is opening, Resume, About me, Projects what he meant?
- The 09HLock figures above.
- The resume PDF includes his phone number (the old site's PDF did too).

## Location map

- `LocationMap.jsx` sits under the About me panel. The drawing is one SVG
  from `src/data/sanJoseMap.js`; place names, route numbers and the marker
  are HTML laid over it in percent, so type stays readable at any size.
- `sanJoseMap.js` is generated, not hand-written. Sources (both public
  domain): US Census cartographic boundary files 2019 (city limits, bay
  shoreline) and Natural Earth 1:10m roads. The frame and projection are
  described at the top of the file. To move a label or route number, edit
  its `x` / `y` there.
- Entrance: `.map-wipe` opens the drawing outward from the downtown marker,
  then `.map-names` fades the labels in (index.css). Phones hide the minor
  roads, neighbouring city limits, grid values and three of the city names.

## Tab icon (favicon)

- Still icon: `public/favicon.svg` (the J logo as a black outline on a white
  tile), with `favicon.png` and `apple-touch-icon.png` as fallbacks. They are
  linked in `index.html`.
- Animation: `src/favicon.js`, started from `main.jsx`. While the tab is in
  view it redraws the logo on a 64 px canvas 20 times a second and sets each
  frame as the icon: the outline draws on, the loose pixels fly in, it
  holds, everything leaves, and it loops (timings are constants at the top
  of the file). In a background tab, with reduced motion, and in Safari the
  still icon is shown.
- `src/data/logoOutline.js` is generated by tracing `public/logo.png`.
