/*
  Resume content, taken from the PDF in /public (Jose-Puga-Resume.pdf).
  When the PDF changes, update this file to match.
*/
export const RESUME_PDF = 'Jose-Puga-Resume.pdf'

export const EXPERIENCE = [
  {
    company: 'KLA Corporation',
    title: 'Associate Test Engineer II',
    place: 'Milpitas, CA',
    dates: 'Jul 2024 to present',
    points: [
      'Bring up, validate and hand off about 30 tools per quarter across 29xx, 39xx and R90X wafer metrology platforms.',
      'Integrated automation scripts into system test, cutting test time from 1.5 months to 3 weeks.',
      'Diagnose system-level issues across mechanical assemblies, optics, electronics and motion subsystems, and turn failure modes into design feedback.',
    ],
  },
  {
    company: 'Freelance',
    title: 'Mechanical Design Engineer',
    place: 'San Jose, CA',
    dates: '2025 to present',
    points: [
      'Designed a push-button locking hinge with 0° and 90° indexed positions, sized to an 80 lbf·ft torque requirement.',
      'Ran motion and static structural analyses and 1,000-cycle fatigue testing to guide design revisions.',
      'Took a thermoelectric cooler assembly through manufacturing handoff: SolidWorks models, production drawings and vendor DFM revisions.',
    ],
  },
  {
    company: 'Cratus Technology',
    title: 'Mechanical Design Engineer, Contract',
    place: 'San Jose, CA',
    dates: '2023',
    points: [
      'Designed smart-switch and industrial control-panel assemblies in SolidWorks, including enclosure layout, PCB mounting and cable routing.',
      'Created drawings for machined, sheet-metal and 3D-printed parts using DFM, GD&T and tolerance analysis.',
      'Performed structural, vibration and thermal simulations, and supported electronics validation and system integration.',
    ],
  },
]

export const EDUCATION = {
  school: 'San Jose State University',
  degree: 'Bachelor of Science, Mechanical Engineering',
  date: 'May 2024',
  note: 'Senior Project of the Year 2024: Automated Seatbelt System for Solar ATN',
}

export const SKILLS = [
  ['Mechanical', ['SolidWorks', 'Onshape', 'Mechanical packaging', 'ASME Y14.5 GD&T', 'Tolerance stack-up', 'DFM/DFA']],
  ['Manufacturing', ['CNC machining', 'Sheet metal', 'Laser cutting', 'Injection molding', 'Additive manufacturing']],
  ['Analysis', ['ANSYS Mechanical', 'SolidWorks Simulation', 'Static structural frame design', 'Fatigue', 'Thermal', 'Modal']],
  ['Electromechanical', ['PCB design', 'KiCad 10', 'Altium Designer', 'ECAD/MCAD integration', 'HMI', 'Sensors and actuators']],
  ['Programming and controls', ['Python', 'C++', 'MATLAB', 'Simulink', 'LabVIEW', 'ROS 2 Jazzy', 'Control system design', 'Test automation']],
]
