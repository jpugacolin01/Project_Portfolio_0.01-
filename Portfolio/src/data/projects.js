/*
  The projects. Every project uses the same parts, in this order:

    description    what it is, in a paragraph
    requirements   Design requirements & analysis: text, a short spec list,
                   pictures
    cad            CAD model: text, pictures
    drawings       Manufacturing drawings: text, one picture per part drawing
    simulations    text, pictures
    pcb            PCB design: text, then schematics, routing and 3D view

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
  { key: 'simulations', label: 'Simulations' },
  { key: 'pcb', label: 'PCB design' },
]

export const PROJECTS = [
  {
    id: 'srobotics',
    name: 'sRobotics 2.0',
    status: null,
    tags: ['KiCad', 'SolidWorks', 'ESP32-S3', 'ASME Y14.5-2018', 'Dynamic modeling'],
    description: {
      text: 'A two-wheeled self-balancing robot designed end to end: from the dynamic model of the motors and inverted pendulum, to a custom ESP32-S3 control board, to a machined electronics enclosure.',
      shots: [['projects/srobotics/pcb-render.jpg', 'AxisCB v0.1, 3D render of the control board']],
    },
    requirements: {
      text: 'Hand-derived equations of motion for the coupled electrical and mechanical DC motor model and the wheeled inverted pendulum, forming the basis of the balance controller.',
      specs: [
        ['Controller', 'ESP32-S3 dev module'],
        ['Motor drive', '2× DRV8871 H-bridge'],
        ['Sensing', 'MPU6050 IMU, quadrature encoders'],
        ['Power', '12 V 2 A in, LM2596 to 5 V logic'],
      ],
      shots: [
        ['projects/srobotics/notes-motor.jpg', 'DC motor electrical and mechanical subsystems'],
        ['projects/srobotics/notes-pendulum.jpg', 'Inverted pendulum kinematics'],
        ['projects/srobotics/notes-3.jpg', 'Motor power, efficiency and wheel dynamics'],
      ],
    },
    cad: {
      text: 'A 180 × 95 × 24 mm electronics base with a 2 mm wall, sealing groove, ten mounting bosses and a matching top panel, fully detailed in drawing AX-BE-001.',
      shots: [
        ['projects/srobotics/assembly.jpg', 'Full assembly'],
        ['projects/srobotics/exploded.jpg', 'Exploded view'],
        ['projects/srobotics/enclosure-bottom.jpg', 'Axis electronics base, CAD'],
        ['projects/srobotics/enclosure-top.jpg', 'Axis top panel, CAD'],
        ['projects/srobotics/axis-base.jpg', 'AX-BE-001 drawing with GD&T'],
      ],
    },
    simulations: null,
    pcb: {
      text: 'A three-sheet KiCad schematic split into power protection, control and sensors, and motor drivers. The board brings out every critical signal (encoders, I²C, motor inputs and battery sense) to labeled test points for bring-up and debugging.',
      schematics: [
        ['projects/srobotics/control-sensors.jpg', 'Control and sensors'],
        ['projects/srobotics/motor-drivers.jpg', 'Motor drivers'],
        ['projects/srobotics/power-electronics.jpg', 'Power protection'],
        ['projects/srobotics/prototype-circuit.jpg', 'Prototype circuit block diagram'],
      ],
      routing: [['projects/srobotics/pcb-routing.jpg', 'AxisCB v0.1, two-layer routing']],
      view3d: [['projects/srobotics/pcb-render.jpg', 'AxisCB v0.1, 3D view']],
    },
  },
  {
    id: 'hlock',
    name: '09HLock',
    status: 'In development',
    tags: ['SolidWorks', 'Mechanism design', 'ANSYS Mechanical', 'Fatigue analysis', 'Aluminum 6061-T6'],
    description: {
      text: 'A compact push-button indexing lock: a rotating hub with an angled socket arm that locks in 90° steps and releases at the press of a button. Four machined 6061-T6 parts and a return spring, each documented in its own dimensioned drawing.',
      shots: [['projects/hlock/render-full.jpg', '09HLock, exploded assembly view']],
    },
    requirements: {
      text: "The locking plate is keyed to the fixed housing, so it can slide along the axis but not turn. Its two lugs seat into the hub's pockets and hold the hub in position. Pressing the push button drives the plate back against the spring, the lugs clear the pockets, and the hub is free to rotate to the next position.",
      specs: [
        ['Parts', '4 machined, plus return spring'],
        ['Envelope', 'Ø50.8 mm housing'],
        ['Material', 'Aluminum 6061-T6'],
      ],
      shots: [],
    },
    cad: {
      text: 'Four machined parts, each with its own third-angle drawing.',
      shots: [
        ['projects/hlock/rotating-hub.jpg', 'Rotating hub, RH-001'],
        ['projects/hlock/locking-plate.jpg', 'Locking plate, LP-001'],
        ['projects/hlock/fixed-housing.jpg', 'Fixed housing, FH-001'],
        ['projects/hlock/push-button.jpg', 'Push button, PB-001'],
      ],
    },
    simulations: {
      text: 'The hub is being checked in ANSYS Mechanical with four linked static-structural load cases that cover both ways torque leaves the hub: through the locking lugs and through the hard stops at each end of travel. Strain-life fatigue tools then turn the stress field into life, damage and safety factor. The lug-path cases are still being solved.',
      shots: [
        ['projects/hlock/fatigue-block-diagram.jpg', 'Workbench schematic, four linked load cases'],
        ['projects/hlock/ansys-sim-01.jpg', 'Lug path: contact setup, plate lugs to hub pockets'],
        ['projects/hlock/s90-hardstop.jpg', 'Hard stop at 90°: hub von Mises stress'],
        ['projects/hlock/ansys-sim-02.jpg', 'Hard stop at 90°: fatigue safety factor'],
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
      text: 'The full RevC SolidWorks assembly: frame, panels and a hinged door with magnetic catches; the gantry with its TR8x8 lead screw and MGN12 rail; the rain bars and tubing; and the side pod that holds the Raspberry Pi, Nucleo and pump above a slim water tank.',
      shots: [
        ['projects/nelplant/exploded.jpg', 'RevC exploded view, drawn from the CAD assembly'],
        ['projects/nelplant/assembled.jpg', 'RevC assembled view, drawn from the CAD assembly'],
      ],
    },
    simulations: null,
    pcb: { locked: 'projects/nelplant/pcb.locked' },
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
    tags: [],
    description: null, // nothing supplied yet: the page shows "details to be added"
    requirements: null,
    cad: null,
    simulations: null,
    pcb: null,
  },
]
