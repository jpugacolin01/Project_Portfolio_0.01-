/*
  The projects, in the order they are listed. The first one is open when
  the page loads. Every project uses the same parts, in this order:

    description    what it is, in a paragraph
    requirements   Design requirements & analysis: text, a short spec list,
                   pictures
    cad            CAD model: text, pictures
    drawings       Manufacturing drawings: text, one picture per part drawing
    assembly       Assembly guide: text, a video { file, poster, caption }, one picture per sheet
    simulations    text, pictures
    pcb            PCB design: text, then schematics, routing, 3D view, prototype and
                   files to download [file in /public, label]

  `subtitle` is an optional line under the project's name.

  Leave a part as `null` when a project has nothing for it yet: its tab is
  then left out. Pictures are [file in /public, caption].

  A part can also be `{ locked: 'file in /public' }`: the page then asks for
  an access code. The file is made with scripts/lock-part.mjs.
*/
export const PARTS = [
  { key: 'description', label: 'Description' },
  { key: 'requirements', label: 'Design requirements & analysis' },
  { key: 'cad', label: 'CAD model' },
  { key: 'drawings', label: 'Manufacturing drawings' },
  { key: 'assembly', label: 'Assembly guide' },
  { key: 'simulations', label: 'Simulations' },
  { key: 'pcb', label: 'PCB design' },
]

export const PROJECTS = [
  {
    id: 'nelplant',
    name: 'NEL-Plant',
    subtitle: 'Plant Inspection System',
    status: 'PCB prototyping',
    tags: ['SolidWorks', 'KiCad', '2020 extrusion', 'Raspberry Pi 4B', 'Nucleo-64', 'NEMA 17'],
    description: {
      text: 'An enclosed gantry station for inspecting and watering plants. A lead-screw axis carries a camera and two rain bars over a planter, inside a 2020 extrusion frame with clear panels and a hinged door. The electronics, pump and water tank mount on the outside. The mechanical design is complete at revision C; the custom control board is now being prototyped.',
      shots: [
        ['projects/nelplant/render.jpg', 'NEL-Plant RevC, door closed'],
        ['projects/nelplant/render-open.jpg', 'NEL-Plant RevC, door open'],
      ],
    },
    requirements: null,
    cad: {
      text: 'The full RevC SolidWorks assembly: frame, panels and a hinged door with magnetic catches; the gantry with its TR8x8 lead screw and MGN12 rail; the two rain bars, whose rounded bracket screws under the camera mount, with rounded end caps that turn the water in a smooth bend; every wire run singly to its connector; and the side pod that holds the Raspberry Pi, Nucleo and pump above a slim water tank. Eight assembly drawings cover the subsystems, each with an exploded view and parts list.',
      shots: [
        ['projects/nelplant/exploded.jpg', 'RevC exploded view, drawn from the CAD assembly'],
        ['projects/nelplant/assembled.jpg', 'RevC assembled view, drawn from the CAD assembly'],
        ['projects/nelplant/drawings/nel-100.jpg', 'NEL-100, gantry drive, assembly'],
        ['projects/nelplant/drawings/nel-200.jpg', 'NEL-200, camera unit, assembly'],
        ['projects/nelplant/drawings/nel-300.jpg', 'NEL-300, rain bar unit, assembly'],
        ['projects/nelplant/drawings/nel-400.jpg', 'NEL-400, water supply, assembly'],
        ['projects/nelplant/drawings/nel-500.jpg', 'NEL-500, electronics pod, assembly'],
        ['projects/nelplant/drawings/nel-600.jpg', 'NEL-600, front door, assembly'],
        ['projects/nelplant/drawings/nel-700.jpg', 'NEL-700, planter, assembly'],
        ['projects/nelplant/drawings/nel-800.jpg', 'NEL-800, frame and wiring, assembly'],
      ],
    },
    drawings: {
      text: 'One drawing for each of the 41 printed designs, grouped by subsystem: gantry drive (100), camera unit (200), rain bar unit (300), water supply (400), electronics pod (500), front door (600), planter (700), and frame and wiring (800). Every feature is dimensioned from the CAD model, with sections where the inside matters, hole callouts, material, print settings and tolerances. Open a drawing to see it full size.',
      shots: [
        ['projects/nelplant/drawings/nel-101.jpg', 'NEL-101, motor bracket, 1 off'],
        ['projects/nelplant/drawings/nel-102.jpg', 'NEL-102, end bracket, 1 off'],
        ['projects/nelplant/drawings/nel-103.jpg', 'NEL-103, bearing adapter, 2 off'],
        ['projects/nelplant/drawings/nel-104.jpg', 'NEL-104, carriage plate, 1 off'],
        ['projects/nelplant/drawings/nel-105.jpg', 'NEL-105, limit switch bracket, 2 off'],
        ['projects/nelplant/drawings/nel-201.jpg', 'NEL-201, camera bracket, 1 off'],
        ['projects/nelplant/drawings/nel-202.jpg', 'NEL-202, camera enclosure base, 1 off'],
        ['projects/nelplant/drawings/nel-203.jpg', 'NEL-203, camera enclosure cover, 1 off'],
        ['projects/nelplant/drawings/nel-204.jpg', 'NEL-204, USB strain relief, 1 off'],
        ['projects/nelplant/drawings/nel-301.jpg', 'NEL-301, rain bar bracket, 1 off'],
        ['projects/nelplant/drawings/nel-302.jpg', 'NEL-302, rain bar end cap, left, 1 off'],
        ['projects/nelplant/drawings/nel-303.jpg', 'NEL-303, rain bar end cap, right, 1 off'],
        ['projects/nelplant/drawings/nel-304.jpg', 'NEL-304, rain bar plug, 2 off'],
        ['projects/nelplant/drawings/nel-305.jpg', 'NEL-305, barb tee, 1 off'],
        ['projects/nelplant/drawings/nel-306.jpg', 'NEL-306, carriage elbow, 1 off'],
        ['projects/nelplant/drawings/nel-401.jpg', 'NEL-401, tank base, 1 off'],
        ['projects/nelplant/drawings/nel-402.jpg', 'NEL-402, water tank, 1 off'],
        ['projects/nelplant/drawings/nel-403.jpg', 'NEL-403, tank lid, 1 off'],
        ['projects/nelplant/drawings/nel-404.jpg', 'NEL-404, lid port, 1 off'],
        ['projects/nelplant/drawings/nel-405.jpg', 'NEL-405, level sensor clip, 1 off'],
        ['projects/nelplant/drawings/nel-406.jpg', 'NEL-406, pump elbow, 2 off'],
        ['projects/nelplant/drawings/nel-407.jpg', 'NEL-407, riser elbow, 1 off'],
        ['projects/nelplant/drawings/nel-408.jpg', 'NEL-408, bulkhead elbow, top, 1 off'],
        ['projects/nelplant/drawings/nel-409.jpg', 'NEL-409, bulkhead elbow, bottom, 1 off'],
        ['projects/nelplant/drawings/nel-501.jpg', 'NEL-501, electronics pod frame, 1 off'],
        ['projects/nelplant/drawings/nel-502.jpg', 'NEL-502, electronics tray, 1 off'],
        ['projects/nelplant/drawings/nel-503.jpg', 'NEL-503, cable comb, 1 off'],
        ['projects/nelplant/drawings/nel-504.jpg', 'NEL-504, switch box, 1 off'],
        ['projects/nelplant/drawings/nel-601.jpg', 'NEL-601, door hinge arm, 2 off'],
        ['projects/nelplant/drawings/nel-602.jpg', 'NEL-602, door hinge leaf, 2 off'],
        ['projects/nelplant/drawings/nel-603.jpg', 'NEL-603, door catch body, 2 off'],
        ['projects/nelplant/drawings/nel-604.jpg', 'NEL-604, door handle, 1 off'],
        ['projects/nelplant/drawings/nel-701.jpg', 'NEL-701, planter tub, 1 off'],
        ['projects/nelplant/drawings/nel-702.jpg', 'NEL-702, planter drain grid, 1 off'],
        ['projects/nelplant/drawings/nel-703.jpg', 'NEL-703, planter sight tube, 1 off'],
        ['projects/nelplant/drawings/nel-704.jpg', 'NEL-704, soil sensor holder, 1 off'],
        ['projects/nelplant/drawings/nel-801.jpg', 'NEL-801, corner gusset, 4 off'],
        ['projects/nelplant/drawings/nel-802.jpg', 'NEL-802, air sensor holder, 1 off'],
        ['projects/nelplant/drawings/nel-803.jpg', 'NEL-803, 2020 cable clip, 2 off'],
        ['projects/nelplant/drawings/nel-804.jpg', 'NEL-804, slot cable clip, 12 off'],
        ['projects/nelplant/drawings/nel-805.jpg', 'NEL-805, stick-on cable clip, 2 off'],
      ],
    },
    assembly: {
      text: 'How the station goes together, in 26 steps: the frame, the gantry mechanism, the electronics enclosure and the final assembly. Each step shows the parts apart, a parts list with drawing numbers, and the finished result with its setting dimensions. The build order was worked out on the RevC CAD model, and the animation follows the same steps. The electronics enclosure has not been built yet.',
      video: {
        file: 'projects/nelplant/assembly/build-v2.mp4',
        poster: 'projects/nelplant/assembly/build-v2-poster.jpg',
        caption: 'Build animation with the screws labeled, 6 min 18 s, with music, rendered from the CAD model',
      },
      shots: [
        ['projects/nelplant/assembly/nel-900.jpg', 'NEL-900, overview, steps and fasteners'],
        ['projects/nelplant/assembly/nel-901.jpg', 'NEL-901, steps 1 and 2, bottom frame and posts'],
        ['projects/nelplant/assembly/nel-902.jpg', 'NEL-902, steps 3 and 4, base plate and top frame'],
        ['projects/nelplant/assembly/nel-903.jpg', 'NEL-903, steps 5 and 6, gantry bars and linear rail'],
        ['projects/nelplant/assembly/nel-904.jpg', 'NEL-904, steps 7 and 8, carriage and lead screw'],
        ['projects/nelplant/assembly/nel-905.jpg', 'NEL-905, steps 9 and 10, motor and limit switches'],
        ['projects/nelplant/assembly/nel-906.jpg', 'NEL-906, steps 11 and 12, gantry into the frame, camera unit'],
        ['projects/nelplant/assembly/nel-907.jpg', 'NEL-907, step 13, rain bar unit'],
        ['projects/nelplant/assembly/nel-908.jpg', 'NEL-908, steps 14 and 15, electronics tray and power switch'],
        ['projects/nelplant/assembly/nel-909.jpg', 'NEL-909, steps 16 and 17, side panel, Nucleo and pump'],
        ['projects/nelplant/assembly/nel-910.jpg', 'NEL-910, steps 18 and 19, controller board and wires'],
        ['projects/nelplant/assembly/nel-911.jpg', 'NEL-911, steps 20 and 21, Raspberry Pi and lid'],
        ['projects/nelplant/assembly/nel-912.jpg', 'NEL-912, step 22, enclosure onto the frame'],
        ['projects/nelplant/assembly/nel-913.jpg', 'NEL-913, steps 23 and 24, panels, wires and planter'],
        ['projects/nelplant/assembly/nel-914.jpg', 'NEL-914, steps 25 and 26, water tank, top panel and door'],
      ],
    },
    simulations: null,
    pcb: { locked: 'projects/nelplant/pcb.locked' },
  },
  {
    id: 'srobotics',
    name: 'sRobotics 2.5',
    status: 'In development',
    tags: ['3D-printed PETG', 'KiCad', 'ESP32-S3', 'Encoder gearmotors', 'Nextion display', 'Dynamic modeling'],
    description: {
      text: 'A two-wheeled self-balancing robot with a display for a face. Version 2.5 is a new 3D-printed enclosure drawn around the real parts: seated and clamped motor mounts, a battery bay with its own door, and mounts for the control board, regulator, sensors and a 2.4 inch touch display. It replaces the flat enclosure of version 2.0 and leaves room to put everything together. The design is complete in CAD and has not been built yet.',
      shots: [
        ['projects/srobotics/render.jpg', 'sRobotics 2.5, front'],
        ['projects/srobotics/render-back.jpg', 'sRobotics 2.5, back: power switch, vents, USB opening and battery door'],
      ],
    },
    requirements: {
      text: 'Hand-derived equations of motion for the coupled electrical and mechanical DC motor model and the wheeled inverted pendulum, forming the basis of the balance controller. The kinematic diagram puts the same symbols on version 2.5, with the numbers from its CAD model.',
      specs: [
        ['Controller', 'XIAO ESP32S3'],
        ['Motor drive', 'TB6612FNG dual H-bridge'],
        ['Motors', '2× 12 V, 500 RPM, 25 mm, with encoders'],
        ['Wheels', '65 mm, 198 mm apart'],
        ['Battery', '11.1 V, 2600 mAh Li-ion pack'],
        ['Logic power', 'LM2596 module to 5 V'],
        ['Display', 'Nextion 2.4 inch touch'],
        ['Size and mass', '224 × 88 × 168 mm, about 1 kg (estimate)'],
      ],
      shots: [
        ['projects/srobotics/drawings/sr25-11.jpg', 'SR25-11, 2D kinematic diagram'],
        ['projects/srobotics/notes-motor.jpg', 'DC motor electrical and mechanical subsystems'],
        ['projects/srobotics/notes-pendulum.jpg', 'Inverted pendulum kinematics'],
        ['projects/srobotics/notes-3.jpg', 'Motor power, efficiency and wheel dynamics'],
      ],
    },
    cad: {
      text: 'Seven printed designs, eight pieces. Each motor drops into a U-shaped seat in the chassis. A plate screws to its face and to the chassis, and a deck clamps both motors from above and carries the battery. The two gearbox seats are in one print, so the axles line up. The head lifts off as one shell, and its visor hooks in with no screws showing on the face.',
      shots: [
        ['projects/srobotics/exploded.jpg', 'Exploded view'],
        ['projects/srobotics/drawings/sr25-08.jpg', 'SR25-08, general assembly'],
        ['projects/srobotics/drawings/sr25-09.jpg', 'SR25-09, exploded view and parts list'],
        ['projects/srobotics/drawings/sr25-10.jpg', 'SR25-10, motor mount section and fitting order'],
      ],
    },
    drawings: {
      text: 'One drawing for each printed part, with material, print settings and hole sizes for M3 heat-set inserts.',
      shots: [
        ['projects/srobotics/drawings/sr25-01.jpg', 'SR25-01, chassis, 1 off'],
        ['projects/srobotics/drawings/sr25-02.jpg', 'SR25-02, motor plate, 2 off'],
        ['projects/srobotics/drawings/sr25-03.jpg', 'SR25-03, clamp and battery deck, 1 off'],
        ['projects/srobotics/drawings/sr25-04.jpg', 'SR25-04, battery door, 1 off'],
        ['projects/srobotics/drawings/sr25-05.jpg', 'SR25-05, electronics tray, 1 off'],
        ['projects/srobotics/drawings/sr25-06.jpg', 'SR25-06, head shell, 1 off'],
        ['projects/srobotics/drawings/sr25-07.jpg', 'SR25-07, visor, 1 off'],
      ],
    },
    simulations: {
      text: 'The balance plots solve the hand-derived equations of motion with masses estimated from the CAD model and an assumed motor torque. With a tilt sensor the simulated robot recovers from a 1 N push; with encoders alone it falls. The two motor mount parts were checked one at a time with a linear static solver. These are estimates. Nothing has been measured on a robot yet.',
      shots: [
        ['projects/srobotics/sim-push.jpg', 'Simulated lean, travel and motor torque after a push'],
        ['projects/srobotics/sim-sensors.jpg', 'Simulated lean with a tilt sensor, and with encoders only'],
        ['projects/srobotics/fea-deck.jpg', 'Clamp deck, 110 N upward from one motor'],
        ['projects/srobotics/fea-plate.jpg', 'Motor plate, 60 N pull on the wheel'],
      ],
    },
    pcb: {
      text: 'The control board for version 2.5: two layers, 97 × 50.8 mm, with a mounting hole in each corner. It carries a XIAO ESP32S3 controller, a TB6612FNG dual motor driver, an MCP23017 I/O expander and an MPU6050 tilt sensor, all in sockets. The board has four connectors: one for each motor and its encoder, one for the display, and one for power. The power connector takes the battery and the 5 V that comes back from the separate LM2596 regulator module. The design passes the KiCad rule checks. It has not been built or tested yet.',
      schematics: [
        ['projects/srobotics/pcb/schematic.jpg', 'Full schematic, rev C'],
        ['projects/srobotics/pcb/sch-power.jpg', '1. Power in'],
        ['projects/srobotics/pcb/sch-controller.jpg', '2. Controller, XIAO ESP32S3'],
        ['projects/srobotics/pcb/sch-motor-driver.jpg', '3. Motor driver, TB6612FNG'],
        ['projects/srobotics/pcb/sch-io-expander.jpg', '4. I/O expander, MCP23017'],
        ['projects/srobotics/pcb/sch-tilt-sensor.jpg', '5. Tilt sensor, MPU6050'],
        ['projects/srobotics/pcb/sch-connectors.jpg', '6. Motor and display connectors'],
      ],
      routing: [
        ['projects/srobotics/pcb/routing.jpg', 'Routing, front copper (red) and back copper (blue), ground fill hidden'],
        ['projects/srobotics/pcb/copper-top.jpg', 'Front copper with ground fill'],
        ['projects/srobotics/pcb/copper-bottom.jpg', 'Back copper with ground fill, seen from the back'],
      ],
      view3d: [
        ['projects/srobotics/pcb/view-front.jpg', '3D view, front'],
        ['projects/srobotics/pcb/view-side.jpg', '3D view, from the other side'],
        ['projects/srobotics/pcb/view-top.jpg', 'Component side'],
        ['projects/srobotics/pcb/view-bottom.jpg', 'Solder side'],
        ['projects/srobotics/pcb/view-back.jpg', '3D view, back'],
        ['projects/srobotics/pcb/view-close.jpg', 'Close-up of the parts'],
      ],
      prototype: [
        ['projects/srobotics/pcb/prototype-top.jpg', 'Prototype wiring on an Adafruit half-size Perma-Proto board, top view. CAD model, not built yet'],
      ],
      files: [
        ['projects/srobotics/pcb/sRobotics-2.5-board-schematic.pdf', 'Schematic (PDF)'],
        ['projects/srobotics/pcb/sRobotics-2.5-board-kicad.zip', 'KiCad project (ZIP)'],
        ['projects/srobotics/pcb/sRobotics-2.5-board-gerbers.zip', 'Gerbers (ZIP)'],
        ['projects/srobotics/pcb/sRobotics-2.5-board-parts.csv', 'Parts list (CSV)'],
      ],
    },
  },
  {
    id: 'hlock',
    name: '09HLock',
    subtitle: 'Push-button locking hinge for a fold-down bar',
    status: 'In development',
    tags: ['SolidWorks', 'Mechanism design', 'Static stress analysis', 'Aluminum 6061-T6', 'PA12', 'Cable release'],
    description: {
      text: 'A locking hinge for a bar that folds flat into a floor frame. It locks only when the bar is upright or folded down, 90° apart. Revision D is a mirrored pair of hinges with aluminum cores, steel lock pins and printed covers, released together by one push-and-turn handle. It is a design proposal and has not been built or proof tested.',
      shots: [
        ['projects/hlock/revd-upright.jpg', 'Revision D, bar upright and locked'],
        ['projects/hlock/revd-folded.jpg', 'Revision D, bar folded and locked'],
      ],
    },
    requirements: {
      text: 'The bar must lock at 0° and 90° and nowhere between, and each hinge is checked against 80 lbf·ft. In revision D, four spring-loaded steel pins cross the joint between the housing and the hub. They can only drop in at the two ends of travel. Each part of the load path is checked with only two of the four pins working. One handle pulls a covered cable to each hinge; it has to be pushed in before it turns, and a broken cable leaves the hinge locked. A red ring shows whenever a hinge is not locked.',
      specs: [
        ['Lock positions', '0° and 90° only'],
        ['Check load', '80 lbf·ft (108.5 N·m) per hinge'],
        ['Target factor', '2 on estimated strength'],
        ['Lock', 'Four 8 mm pins, 17-4 PH H900'],
        ['Load path', '6061-T6 aluminum cores'],
        ['Covers and buttons', 'Printed PA12, no load from the bar'],
        ['Release', 'One push-and-turn handle, two cables'],
        ['Status', 'Not built or proof tested'],
      ],
      shots: [
        ['projects/hlock/revd-hinge-cut.jpg', 'Hinge cut open: lock pins, springs, button and cable'],
        ['projects/hlock/revd-release.jpg', 'Release handle taken apart: knob, lid, shaft and cable drum'],
      ],
    },
    cad: {
      text: 'Revision D assembly drawings: the whole bar with its parts list, the hinge in section, the build order, the release, and the arm joints with the base board.',
      shots: [
        ['projects/hlock/drawings/phb-a-08.jpg', 'PHB-A-08, general assembly and parts list'],
        ['projects/hlock/drawings/phb-a-09.jpg', 'PHB-A-09, hinge section, locked and pressed'],
        ['projects/hlock/drawings/phb-a-10.jpg', 'PHB-A-10, exploded view and assembly order'],
        ['projects/hlock/drawings/phb-a-15.jpg', 'PHB-A-15, release handle and cables'],
        ['projects/hlock/drawings/phb-a-16.jpg', 'PHB-A-16, arm joints, bar ends and base board'],
      ],
    },
    drawings: {
      text: 'Part drawings for revision D, with material, quantity, tolerances and print or machining notes. The hub and housing core come in a left and a right version; every other hinge part fits both sides. Open a drawing to see it full size.',
      shots: [
        ['projects/hlock/drawings/phb-m-01.jpg', 'PHB-M-01, housing core, left and right'],
        ['projects/hlock/drawings/phb-m-02.jpg', 'PHB-M-02, hub and arm socket, left and right'],
        ['projects/hlock/drawings/phb-m-03.jpg', 'PHB-M-03, lock pin, backing plate and axle'],
        ['projects/hlock/drawings/phb-p-04.jpg', 'PHB-P-04, housing cover, 2 off'],
        ['projects/hlock/drawings/phb-p-05.jpg', 'PHB-P-05, hub cap and not-locked ring, 2 off'],
        ['projects/hlock/drawings/phb-p-06.jpg', 'PHB-P-06, push button, 2 off'],
        ['projects/hlock/drawings/phb-c-07.jpg', 'PHB-C-07, changes to the frame, arms and bar'],
        ['projects/hlock/drawings/phb-m-11.jpg', 'PHB-M-11, release drum, shaft, cable seat and wheel'],
        ['projects/hlock/drawings/phb-p-12.jpg', 'PHB-P-12, release lid and knob'],
        ['projects/hlock/drawings/phb-p-13.jpg', 'PHB-P-13, release box'],
        ['projects/hlock/drawings/phb-p-14.jpg', 'PHB-P-14, cable guard and covers'],
      ],
    },
    simulations: {
      text: "Revision D parts were checked one at a time with a linear static solver built into the CAD tool. With 80 lbf·ft carried by only two of the four pins, the hub has an estimated factor of 2.0 on yield and the housing core 4.4. These are estimates, not working loads, and they leave out impact, wear and fatigue.",
      shots: [
        ['projects/hlock/revd-fea-hub.jpg', 'Revision D hub, only two pins carrying the load'],
        ['projects/hlock/revd-fea-housing.jpg', 'Revision D housing core, only two pins carrying the load'],
        ['projects/hlock/revd-fea-button.jpg', 'Revision D push button, cable pulled hard'],
        ['projects/hlock/revd-fea-lid.jpg', 'Revision D release lid, handle forced without pushing'],
      ],
    },
    pcb: null,
  },
  {
    id: 'alloywatch',
    name: 'AlloyWatch',
    status: null,
    tags: ['SolidWorks sheet metal', 'Rendering', 'ASME Y14.5-2018'],
    description: {
      text: 'A formed sheet-metal base enclosure with integrated mounting tabs, ventilation slots and a fan grille, modeled for manufacture and documented with full geometric dimensioning and tolerancing.',
      shots: [['projects/alloywatch/hero.jpg', 'Base-Enclosure-SM01, studio render']],
    },
    requirements: {
      text: 'Positional tolerances on every hole pattern are referenced to a datum framework A|B|C, with perpendicularity and profile controls on the formed flanges.',
      specs: [
        ['Part', 'Base-Enclosure-SM01'],
        ['Footprint', '280 × 200 mm'],
        ['Features', '4 mounting tabs, 10 vent slots, fan grille'],
        ['Standard', 'ASME Y14.5-2018'],
      ],
      shots: [['projects/alloywatch/gdt.jpg', 'Base-Enclosure-SM01 drawing']],
    },
    cad: {
      text: 'The sheet-metal base and top enclosure, assembled around a Raspberry Pi 4 Model B, a 7-inch display, a 60 mm fan and a camera.',
      shots: [
        ['projects/alloywatch/assembly.jpg', 'Enclosure assembly'],
        ['projects/alloywatch/exploded.jpg', 'Exploded view'],
        ['projects/alloywatch/section.jpg', 'Section view: display, fan and Raspberry Pi inside'],
        ['projects/alloywatch/render-top.jpg', 'Top render'],
        ['projects/alloywatch/render-bottom.jpg', 'Underside render'],
      ],
    },
    simulations: null,
    pcb: null,
  },
  {
    id: 'pinball',
    name: 'Pinball Deluxe',
    status: null,
    tags: ['Arduino UNO R4', 'ESP32-S3', 'KiCad', 'Onshape'],
    description: {
      text: 'Tabletop pinball machine with solenoid mechanisms, sensor feedback and a touchscreen, run from a four-layer control board.',
      shots: [['projects/pinball/render.jpg', 'Pinball Deluxe render']],
    },
    requirements: null,
    cad: {
      text: 'The cabinet frame, modeled in Onshape: 2020 extrusion uprights and rails, clear side panels and a bottom plate.',
      shots: [['projects/pinball/frame-cad.jpg', 'Cabinet frame, Onshape model']],
    },
    simulations: null,
    pcb: {
      text: 'PCB-1 is the main board, built as a shield for the Arduino UNO R4: four layers, 150.1 × 100.1 mm. The schematic is split into four sheets. Power takes 12 V in and makes the 5 V and 6 V rails. MCU and HMI carries the UNO R4 headers and the link to the touchscreen. Sensors and inputs covers the spinner hall sensor, pop-bumper opto, entry-lane proximity sensor, player buttons and coin switch. Actuators drives the pop-bumper and kicker coils, the flipper servos and the buzzer.',
      schematics: [
        ['projects/pinball/sch-1-overview.jpg', 'Sheet 1 of 5: overview of the four sub-sheets'],
        ['projects/pinball/sch-2-power.jpg', 'Sheet 2 of 5: power, 12 V in, 5 V and 6 V rails'],
        ['projects/pinball/sch-3-mcu-hmi.jpg', 'Sheet 3 of 5: MCU and HMI, UNO R4 headers and HMI link'],
        ['projects/pinball/sch-4-sensors.jpg', 'Sheet 4 of 5: sensors and player inputs'],
        ['projects/pinball/sch-5-actuators.jpg', 'Sheet 5 of 5: actuators, coils, flipper servos, buzzer'],
      ],
      routing: [
        ['projects/pinball/pcb-routing.jpg', 'Routing, front copper (red) and back copper (blue)'],
        ['projects/pinball/pcb-gerber-top.jpg', 'Top side, Gerber composite'],
      ],
      view3d: [['projects/pinball/pcb-3d.jpg', 'PCB-1, 3D view']],
    },
  },
  {
    id: 'pcbclamp',
    name: 'PCB Clamp',
    subtitle: 'Rotating Soldering Fixture',
    status: 'In development',
    tags: ['Fixture design', '3D printing', 'PETG', 'Assembly drawings'],
    description: {
      text: 'A bench fixture that holds a circuit board by its edges and turns it over for soldering. Foam under a press plate keeps the loose components in place, so the board can be flipped with its solder side up. It is designed for 3D printing and bolts together with ten identical M3 screws.',
      shots: [
        ['projects/pcbclamp/render.jpg', 'Board clamped, component side up'],
        ['projects/pcbclamp/flipped.jpg', 'Cradle turned over, solder side up'],
      ],
    },
    requirements: {
      text: 'The clamp has to accept different board sizes, hold components of different heights, and leave the solder side open to the iron. Four sliding fingers set the board size, four knobs lower the press plate, and two pivot knobs lock the cradle at any angle. The swing is checked against the base with the fingers set for the widest board.',
      specs: [
        ['Board size', '75 to 100 × 40 to 60 mm'],
        ['Rotation', '±180°, locks at any angle'],
        ['Plate travel', '9 mm'],
        ['Printed parts', '15, in PETG'],
      ],
      shots: [['projects/pcbclamp/adjustment.jpg', 'Adjustment range and cradle swing, sheet 6']],
    },
    cad: {
      text: 'Six printed designs make up the 15 printed parts; the rest is M3 hardware and a foam pad. The four finger screws do two jobs: they lock the fingers and stand up as guide posts for the press plate. A six-sheet drawing set covers the assembly, sections, parts list and build steps.',
      shots: [
        ['projects/pcbclamp/exploded.jpg', 'Exploded view, drawn from the CAD model'],
        ['projects/pcbclamp/general-arrangement.jpg', 'General arrangement, sheet 1'],
        ['projects/pcbclamp/parts-list.jpg', 'Exploded view and parts list, sheet 2'],
        ['projects/pcbclamp/sections.jpg', 'Sections and details, sheet 3'],
        ['projects/pcbclamp/steps-1-4.jpg', 'Assembly steps 1 to 4, sheet 4'],
        ['projects/pcbclamp/steps-5-8.jpg', 'Assembly steps 5 to 8, sheet 5'],
      ],
    },
    drawings: {
      text: 'One drawing for each part that is printed or cut, with material, print settings, quantity and tolerances. Fits that matter are called out on their own: the pivot bosses and bores, the finger grooves, and the clearances for M3 screws and nuts. Open a drawing to see it full size.',
      shots: [
        ['projects/pcbclamp/part-base.jpg', 'PCB-CLAMP-01, base, 1 off'],
        ['projects/pcbclamp/part-upright.jpg', 'PCB-CLAMP-02, upright, 2 off'],
        ['projects/pcbclamp/part-cradle.jpg', 'PCB-CLAMP-03, cradle, 1 off'],
        ['projects/pcbclamp/part-edge-finger.jpg', 'PCB-CLAMP-04, edge finger, 4 off'],
        ['projects/pcbclamp/part-press-plate.jpg', 'PCB-CLAMP-05, press plate, 1 off'],
        ['projects/pcbclamp/part-knob.jpg', 'PCB-CLAMP-06, knob, 6 off'],
        ['projects/pcbclamp/part-foam-pad.jpg', 'PCB-CLAMP-07, foam pad, 1 off'],
      ],
    },
    simulations: null,
    pcb: null,
  },
  {
    id: 'qubo',
    name: 'QuBo',
    subtitle: 'Personalized ChatGPT & Claude Agent',
    status: 'In development',
    tags: ['3D printing', 'ESP32-P4', 'Round touch display', 'Enclosure design', 'Airflow and heat study'],
    description: {
      text: 'A desk device for talking to an AI assistant. A round touch screen sits in a square housing that leans back 15 degrees on a weighted stand. It has two microphones, a rear speaker, and a camera with a sliding privacy shutter. A clear back cover shows the wiring, and labels on the frame name each connection. The enclosure design is complete in CAD. It has not been built yet, and the software is still to come.',
      shots: [
        ['projects/qubo/render.jpg', 'QuBo, front'],
        ['projects/qubo/render-back.jpg', 'QuBo, back: clear cover, labelled frame and speaker grille'],
      ],
    },
    requirements: {
      text: 'QuBo has to hear a voice across a desk, answer aloud, show a calendar and alerts, and see the desk only when its owner allows it. Every connection has to stay visible and reachable. The stand has to hold the device steady when the screen is tapped, so steel washers sit in its base, behind the screen. By calculation it stays put under a 5 N poke at the top edge and tips at about 6 N.',
      specs: [
        ['Controller', 'ESP32-P4 board with Wi-Fi 6'],
        ['Display', '3.4 inch round touch'],
        ['Camera', 'OV5647, with an 8 mm sliding shutter'],
        ['Speaker', '40 mm, 8 Ω, facing back'],
        ['Power', 'USB-C, 5 V'],
        ['Printed parts', '8, in PLA and PETG'],
        ['Back cover', '2 mm clear acrylic, laser cut'],
        ['Size and mass', '154 × 210 × 178 mm, about 0.9 kg (estimate)'],
      ],
      shots: [['projects/qubo/drawings/qb-12.jpg', 'QB-12, section and labelled wiring']],
    },
    cad: {
      text: 'Eight printed parts and one laser-cut cover, held together with 18 screws. The screen drops in from behind against a lip, and a clamp ring holds it by its edge, clear of the circuit board. The speaker has its own closed cup, which keeps its sound away from the microphones. The camera, spacer, shutter and cover come out of the front as one unit. Connector positions on the board are scaled from photos and need checking against the real one.',
      shots: [
        ['projects/qubo/exploded.jpg', 'Exploded view, drawn from the CAD model'],
        ['projects/qubo/drawings/qb-10.jpg', 'QB-10, general assembly'],
        ['projects/qubo/drawings/qb-11.jpg', 'QB-11, exploded view and parts list'],
      ],
    },
    drawings: {
      text: 'One drawing for each part that is printed or cut, with material, print settings and hole sizes. Three assembly sheets are under Design requirements and CAD model.',
      shots: [
        ['projects/qubo/drawings/qb-01.jpg', 'QB-01, housing, 1 off'],
        ['projects/qubo/drawings/qb-02.jpg', 'QB-02, back frame, 1 off'],
        ['projects/qubo/drawings/qb-03.jpg', 'QB-03, stand, 1 off'],
        ['projects/qubo/drawings/qb-04.jpg', 'QB-04, screen clamp ring, 1 off'],
        ['projects/qubo/drawings/qb-05.jpg', 'QB-05, camera cover, 1 off'],
        ['projects/qubo/drawings/qb-06.jpg', 'QB-06, privacy shutter, 1 off'],
        ['projects/qubo/drawings/qb-07.jpg', 'QB-07, camera spacer, 1 off'],
        ['projects/qubo/drawings/qb-08.jpg', 'QB-08, speaker cup, 1 off'],
        ['projects/qubo/drawings/qb-09.jpg', 'QB-09, clear back cover, 1 off'],
      ],
    },
    simulations: {
      text: "A 3D airflow and heat model of the closed device in a 25 °C room, with no fan. The board's power is assumed: 4 W for normal use and 6 W as the worst case. At 4 W the glass reaches about 54 °C, the circuit board 57 °C and the printed plastic 45 °C. At 6 W they reach about 67, 72 and 54 °C. PLA softens at about 55 °C, so the housing is printed in PETG. Most of the heat leaves through the glass, so dimming the screen should help more than extra vents: closing the slots adds under 2 °C. The estimate points to no fan for normal use. A fan has not been modelled. Nothing has been measured on a real device yet.",
      shots: [
        ['projects/qubo/sim-airflow.jpg', 'Heat and airflow with no fan, 6 W worst case'],
        ['projects/qubo/sim-faces.jpg', 'Front face and circuit board, 6 W worst case'],
        ['projects/qubo/sim-cases.jpg', 'Hottest spots at 4 W and 6 W, and with a cover that has no slots'],
      ],
    },
    pcb: null, // it uses a ready-made board
  },
]
