// Project content for the detail sheets. Edit text here; images live in /assets.
window.PROJECTS = {
  pinball: {
    eyebrow: "Mechatronics / Mechanical Design / PCB",
    title: "Pinball Deluxe",
    lede: "A tabletop pinball machine that brings together a mechanical playfield, solenoid-driven mechanisms, sensor feedback, and a touchscreen interface.",
    tags: ["KiCad", "Arduino UNO R4", "ESP32-S3", "Solenoid Drivers"],
    cover: { src: "assets/pinball/assembly.jpg", cap: "Pinball Deluxe full assembly render" },
    facts: [
      ["Mechanisms", "Flippers, pop bumper, and ball return"],
      ["Sensing", "Hall effect, optical, and inductive"],
      ["Controls", "Arduino UNO R4 WiFi and ESP32-S3 HMI"],
      ["PCB", "Four-layer power and control board"]
    ],
    sections: [
      {
        title: "Mechanical renders",
        text: "The cabinet frame supports the playfield, display, and electronics bay.",
        shots: [
          ["assets/pinball/assembly.jpg", "Pinball Deluxe full assembly render"],
          ["assets/pinball/structural-frame.png", "Structural frame CAD view"],
          ["assets/pinball/electronics.jpg", "Electronics bay and PCB close-up"]
        ]
      },
      {
        title: "System diagram and schematics",
        text: "The system connects the playfield sensors, controllers, touchscreen, and solenoid drivers.",
        shots: [
          ["assets/pinball/system-diagram.png", "Pinball Deluxe system diagram"],
          ["assets/pinball/schematic.png", "KiCad schematic overview"],
          ["assets/pinball/power-schematic.png", "Power electronics schematic"],
          ["assets/pinball/mcu-hmi-schematic.png", "Controller and HMI schematic"],
          ["assets/pinball/sensor-schematic.png", "Sensors and inputs schematic"],
          ["assets/pinball/actuator-schematic.png", "Solenoid driver schematic"]
        ]
      },
      {
        title: "PCB layout and 3D renders",
        text: "The four-layer KiCad board distributes 12 V to the solenoid drivers and integrates the 5 V supply and sensor connections.",
        shots: [
          ["assets/pinball/routing.png", "Four-layer PCB routing"],
          ["assets/pinball/pcb-top.png", "Populated PCB render"],
          ["assets/pinball/pcb-isometric.png", "Populated PCB, isometric render"]
        ]
      },
      {
        title: "Gerber layer views",
        text: "Fabrication views show the top and bottom composites, the four copper layers, and both solder masks.",
        shots: [
          ["assets/pinball/gerber-top.png", "Top Gerber composite"],
          ["assets/pinball/gerber-bottom.png", "Bottom Gerber composite"],
          ["assets/pinball/gerber-l1.png", "Layer 1, front copper"],
          ["assets/pinball/gerber-l2.png", "Layer 2, ground plane"],
          ["assets/pinball/gerber-l3.png", "Layer 3, 5 V plane"],
          ["assets/pinball/gerber-l4.png", "Layer 4, back copper"],
          ["assets/pinball/gerber-front-mask.png", "Front solder mask"],
          ["assets/pinball/gerber-back-mask.png", "Back solder mask"]
        ]
      }
    ]
  },

  srobotics: {
    eyebrow: "Robotics · PCB Design · Controls",
    title: "sRobotics 2.0",
    lede: "A two-wheeled self-balancing robot designed end to end — from the dynamic model of the motors and inverted pendulum, to a custom ESP32-S3 control board, to a machined electronics enclosure.",
    tags: ["KiCad", "SolidWorks", "ESP32-S3", "GD&T · ASME Y14.5-2018", "Dynamic Modeling"],
    cover: { src: "assets/srobotics/pcb-render.jpg", cap: "AxisCB v0.1 — 3D render of the control board" },
    facts: [
      ["Controller", "ESP32-S3 dev module"],
      ["Motor drive", "2× DRV8871 H-bridge"],
      ["Sensing", "MPU6050 IMU + quadrature encoders"],
      ["Power", "12 V 2 A in · LM2596 → 5 V logic"]
    ],
    sections: [
      {
        title: "Assembled and exploded views",
        text: "The CAD perspectives show how the wheel and motor assemblies, controller, and enclosure fit together.",
        shots: [
          ["assets/srobotics/assembly-cad.png", "Assembled robot, CAD render"],
          ["assets/srobotics/exploded.jpg", "Exploded assembly of the self-balancing robot"]
        ]
      },
      {
        title: "Electronics",
        text: "A three-sheet KiCad schematic split into power protection, control & sensors, and motor drivers. The board brings out every critical signal — encoders, I²C, motor inputs and battery sense — to labeled test points for bring-up and debugging.",
        shots: [
          ["assets/srobotics/pcb-render.jpg", "AxisCB v0.1 control board render"],
          ["assets/srobotics/pcb-routing.jpg", "AxisCB v0.1 — two-layer routing"],
          ["assets/srobotics/control-sensors.jpg", "Schematic · Control & sensors"],
          ["assets/srobotics/motor-drivers.jpg", "Schematic · Motor drivers"],
          ["assets/srobotics/power-electronics.jpg", "Schematic · Power protection"],
          ["assets/srobotics/prototype-circuit.jpg", "Prototype circuit block diagram"]
        ]
      },
      {
        title: "Enclosure",
        text: "A 180 × 95 × 24 mm electronics base with a 2 mm wall, sealing groove, ten mounting bosses and a matching top panel, fully detailed in drawing AX-BE-001.",
        shots: [
          ["assets/srobotics/enclosure-bottom.jpg", "Axis electronics base — CAD"],
          ["assets/srobotics/enclosure-top.jpg", "Axis top panel — CAD"],
          ["assets/srobotics/axis-base.jpg", "AX-BE-001 drawing with GD&T"],
          ["assets/srobotics/ax-base-hole-table.png", "AX-BE-001 hole table and callouts"]
        ]
      },
      {
        title: "Dynamic modeling",
        text: "Hand-derived equations of motion for the coupled electrical/mechanical DC motor model and the wheeled inverted pendulum, forming the basis of the balance controller.",
        shots: [
          ["assets/srobotics/notes-motor.jpg", "DC motor electrical & mechanical subsystems"],
          ["assets/srobotics/notes-pendulum.jpg", "Inverted pendulum kinematics"],
          ["assets/srobotics/notes-3.jpg", "Motor power, efficiency & wheel dynamics"]
        ]
      }
    ]
  },

  alloywatch: {
    eyebrow: "Sheet Metal · GD&T",
    title: "AlloyWatch",
    lede: "A formed sheet-metal base enclosure with integrated mounting tabs, ventilation slots and a fan grille — modeled for manufacture and documented with full geometric dimensioning and tolerancing.",
    tags: ["SolidWorks Sheet Metal", "Photoreal Rendering", "GD&T · ASME Y14.5-2018"],
    cover: { src: "assets/alloywatch/RENDER-TOP.png", cap: "Base-Enclosure-SM01 — render" },
    facts: [
      ["Part", "Base-Enclosure-SM01"],
      ["Footprint", "280 × 200 mm"],
      ["Features", "4× mounting tabs · 10× vent slots · fan grille"],
      ["Standard", "ASME Y14.5-2018"]
    ],
    sections: [
      {
        title: "Renders & assembly views",
        text: "Positional tolerances on every hole pattern are referenced to a datum framework A|B|C, with perpendicularity and profile controls on the formed flanges.",
        shots: [
          ["assets/alloywatch/RENDER-BOTTOM.png", "Underside render"],
          ["assets/alloywatch/Collapsed.png", "Assembled enclosure"],
          ["assets/alloywatch/ExplodedView.png", "Exploded assembly view"],
          ["assets/alloywatch/SectionView.png", "Enclosure section view"],
          ["assets/alloywatch/Premium Brushed-Aluminum Electronics Enclosure Montage.png", "Brushed-aluminum enclosure render montage"]
        ]
      }
    ]
  },

  friosync: {
    video: { src: "assets/friosync/thermoelectric_cooler_3D.mp4", title: "FrioSync 3D walkthrough" },
    eyebrow: "Thermal Design · Precision Machining",
    title: "FrioSync",
    lede: "A freelance design taken from concept to manufacturing handoff: a modular thermoelectric cooler built from machined 6061 aluminum, with packaging for the thermoelectric modules, heat-transfer interfaces and mounts, and a complete production drawing package.",
    tags: ["SolidWorks", "Thermoelectric", "6061 Aluminum", "Hole Tables", "ASME Y14.5"],
    cover: { src: "assets/friosync/iso-housing.jpg", cap: "Main housing — isometric" },
    facts: [
      ["Material", "Aluminum 6061"],
      ["Housing", "6.75 × 6.00 in"],
      ["Drawing set", "9 sheets · MEC-TEC-01 series"],
      ["Units", "Inches · ASME Y14.5"]
    ],
    sections: [
      {
        title: "Thermal derivation",
        text: "The design notes trace the heat path through the thermoelectric module, interfaces, and heat sinks using a thermal-resistance model.",
        shots: [
          ["assets/friosync/thermal-derivation.png", "Thermoelectric cooler derivation and thermal-resistance diagram"]
        ]
      },
      {
        title: "Drawing package",
        text: "Each part is dimensioned from a common origin with tagged hole tables for drilling and tapping, so the set can go straight to a machine shop.",
        shots: [
          ["assets/friosync/iso-housing.jpg", "Main housing, isometric view"],
          ["assets/friosync/iso-frame.jpg", "Module frame, isometric view"],
          ["assets/friosync/iso-plate.jpg", "Cover plate, isometric view"],
          ["assets/friosync/sheet4.jpg", "Housing · MEC-TEC-01-001-01"],
          ["assets/friosync/sheet5.jpg", "Housing hole table"],
          ["assets/friosync/sheet3.jpg", "Module frame · MEC-TEC-01-002-01"],
          ["assets/friosync/sheet1.jpg", "Cover plate · MEC-TEC-01-003-01"],
          ["assets/friosync/sheet2.jpg", "Sheet 2"],
          ["assets/friosync/sheet6.jpg", "Sheet 6"],
          ["assets/friosync/sheet7.jpg", "Sheet 7"],
          ["assets/friosync/sheet8.jpg", "Sheet 8"],
          ["assets/friosync/sheet9.jpg", "Sheet 9"]
        ]
      }
    ]
  },

  nanodex5: {
    eyebrow: "In development · Robotics",
    title: "NanoDex5",
    lede: "A compact desktop robot arm with a machined aluminum base, servo-driven shoulder and elbow joints, and a gear-driven parallel gripper. Preliminary exploded-assembly drawings document the full structure and the gripper subassembly.",
    tags: ["SolidWorks", "Robotics", "Servo Actuation", "Linkage Design", "Exploded Assembly"],
    cover: { src: "assets/nanodex5/render.jpg", cap: "NanoDex5 — concept render" },
    facts: [
      ["Components", "28 in assembly (incl. 8 screws)"],
      ["Actuation", "2 joint servos + 2 micro servos"],
      ["Gripper", "Gear-driven linkage · 11 parts"],
      ["Status", "Preliminary drawings · Rev A"]
    ],
    sections: [
      {
        title: "Assembly",
        text: "The arm stacks a base enclosure, rotary housing and shoulder yoke, then an upper and forearm link driven by two joint servos. The gripper uses two meshing drive-gear arms and four links so both fingers close together.",
        shots: [
          ["assets/nanodex5/exploded-assembly.jpg", "Exploded assembly · EA-001 sheet 1"],
          ["assets/nanodex5/gripper-subassembly.jpg", "Gripper subassembly · EA-001 sheet 2"]
        ]
      }
    ]
  },
  hlock: {
    eyebrow: "In development · Mechanism Design",
    title: "09HLock",
    lede: "A compact push-button indexing lock: a rotating hub with an angled socket arm that locks in 90° steps and releases at the press of a button. Four machined 6061-T6 parts and a return spring, each documented in its own dimensioned drawing.",
    tags: ["SolidWorks", "Mechanism Design", "ANSYS Mechanical", "Fatigue Analysis", "Aluminum 6061-T6", "Third-Angle Drawings", "Design Review"],
    cover: { src: "assets/hlock/CompleteAssembly.png", cap: "09HLock assembled hinge render" },
    facts: [
      ["Parts", "4 machined + return spring"],
      ["Indexing", "4 positions · 90° apart"],
      ["Envelope", "Ø50.8 mm housing"],
      ["Material", "Aluminum 6061-T6"]
    ],
    sections: [
      {
        title: "How it works",
        text: "The locking plate is keyed to the fixed housing, so it can slide along the axis but not turn. Its two lugs seat into the hub's four pockets, holding the hub at one of four 90° positions. Pressing the push button drives the plate back against the spring, the lugs clear the pockets, and the hub is free to rotate to the next position.",
        shots: [
          ["assets/hlock/exploded mechanism with three screws.png", "Exploded hinge render"],
          ["assets/hlock/SWRENDER.PNG", "Exploded hinge in SolidWorks"],
          ["assets/hlock/SWRENDER2.png", "Assembled hinge in SolidWorks"],
          ["assets/hlock/rotating-hub.jpg", "Rotating hub · RH-001"],
          ["assets/hlock/locking-plate.jpg", "Locking plate · LP-001"],
          ["assets/hlock/fixed-housing.jpg", "Fixed housing · FH-001"],
          ["assets/hlock/push-button.jpg", "Push button · PB-001"]
        ]
      },
      {
        title: "Structural & fatigue simulation",
        text: "The hub is being checked in ANSYS Mechanical with four linked static-structural load cases that cover both ways torque leaves the hub: through the locking lugs (locked at 0° and 90°) and through the hard stops at each end of travel. Each case fixes the housing back face, pivots the hub about the hinge axis and applies 81.35 N·m, with frictional contact (μ = 0.15) and a 0.5 mm mesh refinement on the lugs, pockets and stop tabs. Strain-life fatigue tools then turn the stress field into life, damage and safety factor. Results shown here are for the 90° hard-stop case, the first one post-processed: stress stays low across the hub body and concentrates at the stop-tab contact edge, where a localized peak of 381 MPa von Mises appears. The minimum fatigue safety factor there is 1.77 (strain-life, Morrow mean-stress correction). The lug-path cases are still being solved.",
        shots: [
          ["assets/hlock/Fatigue_Block_Diagram.png", "Workbench schematic · four linked load cases"],
          ["assets/hlock/ANSYS_SIM_01.png", "Lug path · contact setup, plate lugs to hub pockets"],
          ["assets/hlock/S90_HardSTOP.png", "Hard stop at 90° · hub von Mises stress, local peak at the stop tab"],
          ["assets/hlock/ANSYS_SIM_02.png", "Hard stop at 90° · fatigue safety factor, 1.77 minimum"]
        ]
      }
    ]
  },

  about: {
    about: true,
    name: "Jose Puga",
    role: "Mechanical Engineer",
    email: "jpugacolin@gmail.com",
    linkedin: "https://www.linkedin.com/in/jose-puga-colin/",
    resume: "assets/Jose-Puga-Resume.pdf",
    photo: "assets/about/jose.jpg",
    photoFull: "assets/about/jose-full.jpg",
    lede: "Mechanical and mechatronics design engineer working across enclosures, sheet metal, machined parts, PCBs and controls — from first concept to drawings a shop can build from.",
    cards: [
      ["Currently", "KLA+", "Systems Test Engineer II"],
      ["M.S. Mechanical Engineering", "Santa Clara University", "Sept 2026 – Present"],
      ["B.S. Mechanical Engineering", "San Jose State University", "May 2024"]
    ],
    jobs: [
      {
        title: "KLA+ — Systems Test Engineer II",
        when: "Milpitas, CA · Jul 2024 – Present",
        points: [
          "System bring-up, troubleshooting, optimization and validation across 29xx, 39xx and R90X wafer metrology platforms.",
          "Diagnose system-level issues across mechanical assemblies, optics, electronics, motion subsystems, calibration routines and metrology performance.",
          "Translate test results and failure modes into mechanical/electromechanical design feedback for alignment, integration and serviceability."
        ]
      },
      {
        title: "Freelance Mechanical Design Engineer",
        when: "San Jose, CA · 2025 – Present",
        points: [
          "Designed a thermoelectric cooler assembly from concept through manufacturing handoff — SolidWorks models, production drawings, assembly documentation and DFM revisions.",
          "Mechanical packaging for thermoelectric modules, heat-transfer interfaces, fasteners, mounts and enclosure integration using GD&T, tolerance stack-up and vendor DFM feedback."
        ]
      },
      {
        title: "Cratus Technology — Mechanical Design Engineer (Contract)",
        when: "San Jose, CA · 2023",
        points: [
          "Designed electromechanical smart-switch and industrial control-panel assemblies: enclosure layout, PCB mounting, HMI integration, cable routing and hardware interfaces.",
          "Part and assembly drawings for machined, sheet-metal and 3D-printed components applying DFM, GD&T and tolerance analysis.",
          "Structural, vibration and thermal simulation; electronics validation, firmware flashing/debugging and system integration."
        ]
      }
    ],
    projects: [
      ["Automated Seatbelt System for Solar ATN", "Senior Project of the Year 2024", "Linear-guide mechanism and control-panel assembly in SolidWorks, ANSYS structural/thermal analysis, and a custom Altium PCB with AC/DC conversion, H-bridge motor control and an ATmega2560."],
      ["3D Printer Enclosure with PID Thermal Control", "In progress", "Thermally controlled Bambu Lab A1 enclosure — 20×20 T-slot frame, acrylic panels, magnetic doors, dry-filament feed and PID airflow/temperature control."]
    ],
    skills: [
      ["Mechanical Design", ["SolidWorks", "Complex Assemblies", "Enclosure Design", "Mechanical Packaging", "ASME Y14.5 GD&T", "Tolerance Stack-Up", "DFM/DFA"]],
      ["Manufacturing", ["CNC Machining", "Sheet Metal", "Injection Molding", "FDM 3D Printing", "Manual Machining"]],
      ["Simulation & Analysis", ["ANSYS Mechanical", "SolidWorks Simulation", "Structural", "Thermal", "Vibration/Modal"]],
      ["Electromechanical", ["PCB Design", "ECAD/MCAD", "HMI Integration", "Cable Routing", "Sensor/Motor Interfaces"]],
      ["Programming & Controls", ["Python", "C++", "MATLAB", "Simulink", "Embedded Systems", "PID Control", "Test Automation"]]
    ]
  }
};
