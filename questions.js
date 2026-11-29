const questions = [
  // Q1 — MCQ — 1 MARK
  {
    question: "A high molecular weight polymer passes through different zones from the hopper to the die in an extruder. Identify the correct match between the zones and their key functions. (G-23)\n\nColumn I:\nP. Metering zone\nQ. Compression zone\nR. Feed zone\nS. Working zone\n\nColumn II:\n1. High shear forces for effective mixing\n2. Receives the charge or feed\n3. Melts the charge or feed through heat conducted by the heating element\n4. The charge or feed acquires a constant flow rate imparted by the helical flight of the screw",
    options: [
      "P-4; Q-3; R-2; S-1",
      "P-3; Q-4; R-1; S-2",
      "P-4; Q-1; R-2; S-3",
      "P-3; Q-1; R-2; S-4"
    ],
    answer: 0,
    type: "MCQ",
    marks: 1
  },

  // Q2 — MCQ — 1 MARK
  {
    question: "Which of the following polymer processing techniques is classified as a high-temperature, low-pressure forming process?",
    options: [
      "Compression molding",
      "Blow molding",
      "Rotational molding",
      "Injection molding"
    ],
    answer: 2,
    type: "MCQ",
    marks: 1
  },

  // Q3 — MCQ — 1 MARK
  {
    question: "Which of the following is the most suitable process for manufacturing a hollow HDPE water storage tank of very large size (~2000 L) with uniform wall thickness and no weld line?",
    options: [
      "Extrusion blow molding",
      "Injection molding",
      "Rotational molding",
      "Thermoforming"
    ],
    answer: 2,
    type: "MCQ",
    marks: 1
  },

  // Q4 — MSQ — 1 MARK
  {
    question: "Which of the following statements about injection molding are CORRECT? (IMP)",
    options: [
      "Gate freeze-off determines the effective packing (holding) time",
      "Increasing melt temperature always increases the residual stress in the part",
      "Short shots can be caused by insufficient injection pressure or premature gate freezing",
      "Reciprocating screw performs both plasticization and injection"
    ],
    correctAnswers: [0, 2, 3],
    type: "MSQ",
    marks: 1
  },

  // Q5 — NAT — 1 MARK
  {
    question: "A single-screw extruder operating under open discharge (negligible die resistance) has:\n\nScrew diameter D = 50 mm\nScrew speed N = 60 rpm = 1 rps\nChannel depth H = 3 mm\nHelix angle φ = 17.66° (cos φ ≈ 0.953, sin φ ≈ 0.303)\n\nThe drag flow rate Qd = (π²D²NH sinφ cosφ)/2, in cm³/s, is _______ (round to one decimal place).",
    answer: 10.7,
    type: "NAT",
    marks: 1
  },

  // Q6 — MCQ — 1 MARK
  {
    question: "During extrusion blow molding of a large container, the parison is observed to progressively thin near the top and thicken near the bottom before mold closing. The primary cause is:",
    options: [
      "Die swell of the melt",
      "Parison sag due to its own weight (low melt strength)",
      "Excessive blow-up ratio",
      "Melt fracture at the die exit"
    ],
    answer: 1,
    type: "MCQ",
    marks: 1
  },

  // Q7 — MCQ — 1 MARK
  {
    question: "For molding a thermoset part with delicate metal inserts, transfer molding is preferred over compression molding because:",
    options: [
      "Transfer molding requires no heating of the mold",
      "The charge is pre-melted and flows into a closed mold, reducing insert displacement and flash",
      "Transfer molding works only with thermoset",
      "Compression molding cannot cure phenolic resins"
    ],
    answer: 1,
    type: "MCQ",
    marks: 1
  },

  // Q8 — NAT — 1 MARK
  {
    question: "A part has a projected area of 150 cm² and the cavity pressure during injection is 40 MPa. The minimum clamping force required, in tonnes (take 1 tonne-force = 9810 N), is _______ (round to nearest integer).",
    answer: 61,
    type: "NAT",
    marks: 1
  },

  // Q9 — MCQ — 1 MARK
  {
    question: "In a two-roll mill used for rubber compounding, the rolls typically run at different surface speeds. The ratio of the speeds is called the friction ratio. Its main purpose is to:",
    options: [
      "Reduce power consumption",
      "Generate shear in the nip for effective dispersive mixing",
      "Cool the rubber compound faster",
      "Prevent the rubber from banding on either roll"
    ],
    answer: 1,
    type: "MCQ",
    marks: 1
  },

  // Q10 — MCQ — 1 MARK
  {
    question: "From the options given, identify the correct match(es) between the polymer products and the most appropriate processing technique. (G-23)\n\nColumn I:\nP. Fishing rods\nQ. Soft drink bottles\nR. Plastic sheets\nS. Plastic trays\n\nColumn II:\n1. Compression moulding\n2. Thermoforming\n3. Pultrusion\n4. Blow moulding",
    options: [
      "P-3; Q-4; R-1; S-2",
      "P-3; Q-2; R-1; S-4",
      "P-1; Q-2; R-3; S-4",
      "P-3; Q-4; R-1; S-1"
    ],
    answer: 0,
    type: "MCQ",
    marks: 1
  },

  // Q11 — MCQ — 1 MARK
  {
    question: "For manufacturing (i) a straight fishing rod blank and (ii) a large cylindrical LPG pressure vessel with fibers oriented at controlled helical angles, the most appropriate process pair is:",
    options: [
      "(i) Filament winding; (ii) Pultrusion",
      "(i) Pultrusion; (ii) Filament winding",
      "(i) Compression moulding; (ii) Pultrusion",
      "Both by pultrusion, changing only the die"
    ],
    answer: 1,
    type: "MCQ",
    marks: 1
  },

  // Q12 — MSQ — 2 MARKS
  {
    question: "Which of the following statements are CORRECT?",
    options: [
      "SMC (sheet moulding compound) contains longer fibers than DMC/BMC, giving better mechanical properties",
      "SMC is matured (thickened using MgO) before moulding to reach a leather-like, handleable viscosity",
      "BMC/DMC are typically processed by compression, transfer, or injection moulding",
      "SMC is a thermoplastic prepreg that can be re-melted and reused"
    ],
    correctAnswers: [0, 1, 2],
    type: "MSQ",
    marks: 2
  },

  // Q13 — NAT — 2 MARKS
  {
    question: "A flat circular sheet region of diameter 100 mm and thickness 2.0 mm is vacuum-formed into a cylindrical cup of diameter 100 mm and depth 75 mm (flat bottom, no rim material drawn in). Assuming uniform thinning and conservation of material volume, the average wall thickness of the cup, in mm, is _______ (round to two decimal places).",
    answer: 0.50,
    type: "NAT",
    marks: 2
  },

  // Q14 — MCQ — 2 MARKS
  {
    question: "A single-screw extruder has screw characteristic Q = 30 − 0.5ΔP and the die characteristic Q = 0.25ΔP (Q in cm³/s, ΔP in MPa). If the die is replaced by one with half the flow conductance (i.e., Q = 0.125ΔP), the new operating output is:",
    options: [
      "30 cm³/s",
      "10 cm³/s",
      "6 cm³/s",
      "7.5 cm³/s"
    ],
    answer: 2,
    type: "MCQ",
    marks: 2
  },

  // Q15 — MCQ — 2 MARKS
  {
    question: "In a 4-roll inverted-L calender producing PVC sheet, the final sheet thickness is primarily controlled by:",
    options: [
      "The hopper feed rate alone",
      "The nip gap between the last pair of rolls, along with roll speed ratio and roll crossing/bending compensation",
      "The temperature of the first roll only",
      "The take-off winder tension alone"
    ],
    answer: 1,
    type: "MCQ",
    marks: 2
  },

  // Q16 — MSQ — 2 MARKS
  {
    question: "Which statements about RIM are CORRECT?",
    options: [
      "Two low-viscosity reactive streams (typically polyol and isocyanate) are impingement-mixed and injected, with polymerization occurring inside the mold",
      "Clamping force requirements are much lower than thermoplastic injection molding for the same part area",
      "RIM is best suited for small, thick, simple parts because low-viscosity liquids cannot fill large molds",
      "Reinforced RIM (RRIM) incorporates fillers/short fibers such as milled glass into one of the streams"
    ],
    correctAnswers: [0, 1, 3],
    type: "MSQ",
    marks: 2
  },

  // Q17 — MCQ — 2 MARKS
  {
    question: "In extrusion blow molding of a bottle whose diameter varies along its height, the die gap is deliberately varied during parison extrusion (parison programming). The objective is to:",
    options: [
      "Compensate for sag and for different blow-up at different heights, achieving uniform bottle wall thickness",
      "Increase die swell uniformly",
      "Reduce the cycle time by extruding faster",
      "Eliminate the pinch-off weld line at the base"
    ],
    answer: 0,
    type: "MCQ",
    marks: 2
  },

  // Q18 — MCQ — 2 MARKS
  {
    question: "In electrostatic powder coating of a metal cabinet with an epoxy-polyester hybrid powder, the sequence of essential steps is:",
    options: [
      "Spray charged powder → cure/stove above the resin's melt-flow-cure temperature → powder fuses, levels and crosslinks",
      "Dissolve powder in solvent → spray → air dry",
      "Melt the powder → spray molten resin → quench",
      "Spray powder → UV-flash at room temperature → done, no oven needed"
    ],
    answer: 0,
    type: "MCQ",
    marks: 2
  },

  // Q19 — MCQ — 2 MARKS
  {
    question: "Which of the following represents the correct sequence of stages in the rotational molding process?\n\n1. Heating\n2. Charging\n3. Demolding\n4. Cooling",
    options: [
      "2-1-3-4",
      "2-1-4-3",
      "1-2-3-4",
      "1-2-4-3"
    ],
    answer: 1,
    type: "MCQ",
    marks: 2
  },

  // Q20 — NAT — 2 MARKS
  {
    question: "A single-screw extruder is used to produce a nylon rod with a diameter of 5 mm at a linear production speed of 1.5 m/min. Calculate the volumetric melt flow rate through the die in m³/s. Assume steady flow, constant melt viscosity, and negligible leakage and die swell.",
    answer: 4.91e-7,
    type: "NAT",
    marks: 2
  },

  // Q21 — NAT — 2 MARKS
  {
    question: "A polyethylene melt with a dynamic viscosity of 2 × 10⁶ Poise flows through a circular die of diameter 20 mm and length 150 mm at a volumetric flow rate of 2 × 10⁸ mm³/s. The melt temperature is 160°C.\n\nAssuming steady, fully developed Newtonian flow, calculate the magnitude of the pressure gradient through the die in GPa/m.",
    answer: 10.19,
    type: "NAT",
    marks: 2
  },

  // Q22 — MCQ — 2 MARKS
  {
    question: "Arrange the following polymer processing techniques in descending order of their typical shear rates, from highest to lowest.\n\n1. Compression molding\n2. Injection molding\n3. Calendering\n4. Extrusion",
    options: [
      "Calendering > Compression molding > Injection molding > Extrusion",
      "Injection molding > Compression molding > Extrusion > Calendering",
      "Extrusion > Injection molding > Calendering > Compression molding",
      "Injection molding > Extrusion > Calendering > Compression molding"
    ],
    answer: 3,
    type: "MCQ",
    marks: 2
  },

  // Q23 — MCQ — 2 MARKS
  {
    question: "In the blown film extrusion process, the blow-up ratio (BUR) is defined as the ratio of the diameter of the inflated film bubble to the diameter of the extrusion die. What is the typical range of the blow-up ratio?",
    options: [
      "10 to 100",
      "1.5 to 4",
      "10 to 50",
      "2.5 to 20"
    ],
    answer: 1,
    type: "MCQ",
    marks: 2
  },

  // Q24 — NAT — 2 MARKS
  {
    question: "A nylon filament is produced at a constant volumetric flow rate. Its take-up speed is increased from 2 m/s to 8 m/s without changing the extrusion rate. If the original filament diameter is 0.6 mm, calculate the new filament diameter.",
    answer: 0.3,
    type: "NAT",
    marks: 2
  }
];
