const CURRICULUM = {
  "units": [
    {
      "id": 0,
      "title": "Foundations",
      "sessions": 4
    },
    {
      "id": 1,
      "title": "Right triangles",
      "sessions": 8
    },
    {
      "id": 2,
      "title": "Applied trigonometry",
      "sessions": 7
    },
    {
      "id": 3,
      "title": "Circular motion",
      "sessions": 7
    },
    {
      "id": 4,
      "title": "Unit circle",
      "sessions": 9
    },
    {
      "id": 5,
      "title": "Graphs",
      "sessions": 10
    },
    {
      "id": 6,
      "title": "Periodic modeling",
      "sessions": 9
    },
    {
      "id": 7,
      "title": "Non-right triangles",
      "sessions": 8
    },
    {
      "id": 8,
      "title": "Identities",
      "sessions": 9
    },
    {
      "id": 9,
      "title": "Equations",
      "sessions": 8
    },
    {
      "id": 10,
      "title": "Vectors and polar",
      "sessions": 6
    },
    {
      "id": 11,
      "title": "Capstone",
      "sessions": 5
    }
  ],
  "lessons": [
    {
      "id": "0.1",
      "unit": 0,
      "title": "Diagnostic: ratios and fractions",
      "prerequisite": null,
      "status": "prototype",
      "instruction": "A ratio compares quantities by division. Equivalent ratios have the same value.",
      "example": "12/18 = 2/3.",
      "question": "Enter a fraction equivalent to 3/4.",
      "answer": "3/4",
      "hint": "Divide both terms by a common factor."
    },
    {
      "id": "0.2",
      "unit": 0,
      "title": "Radicals and exact values",
      "prerequisite": "0.1",
      "status": "prototype",
      "instruction": "Factor perfect squares out of a radical.",
      "example": "√12 = 2√3.",
      "question": "Simplify √50 using sqrt notation.",
      "answer": "5sqrt(2)",
      "hint": "50 = 25 × 2."
    },
    {
      "id": "0.3",
      "unit": 0,
      "title": "Similar triangles and Pythagoras",
      "prerequisite": "0.2",
      "status": "prototype",
      "instruction": "Similar triangles have proportional sides. For right triangles a²+b²=c².",
      "example": "Legs 6 and 8 give hypotenuse 10.",
      "question": "Find the hypotenuse with legs 5 and 12.",
      "answer": "13",
      "hint": "Square, add, and take the square root."
    },
    {
      "id": "0.4",
      "unit": 0,
      "title": "Algebra and coordinate review",
      "prerequisite": "0.3",
      "status": "prototype",
      "instruction": "Apply the same operation to both sides of an equation.",
      "example": "3x+2=14 gives x=4.",
      "question": "Solve 4x−3=17.",
      "answer": "5",
      "hint": "Add 3 and divide by 4."
    },
    {
      "id": "1.1",
      "unit": 1,
      "title": "Name sides relative to an angle",
      "prerequisite": "0.4",
      "status": "prototype",
      "instruction": "The hypotenuse is opposite the right angle; the opposite and adjacent legs depend on the chosen acute angle.",
      "example": "For the left base angle, the vertical leg is opposite.",
      "question": "Which side is always across from the right angle?",
      "answer": "hypotenuse",
      "hint": "It is the longest side."
    },
    {
      "id": "1.2",
      "unit": 1,
      "title": "Discover sine and cosine",
      "prerequisite": "1.1",
      "status": "prototype",
      "instruction": "Sine is opposite/hypotenuse; cosine is adjacent/hypotenuse. Similar triangles preserve these ratios.",
      "example": "Opposite 3, adjacent 4, hypotenuse 5: sin θ=3/5, cos θ=4/5.",
      "question": "Opposite=8, hypotenuse=10. Find sine.",
      "answer": "4/5",
      "hint": "Divide opposite by hypotenuse."
    },
    {
      "id": "1.3",
      "unit": 1,
      "title": "Discover tangent",
      "prerequisite": "1.2",
      "status": "prototype",
      "instruction": "Tangent is opposite/adjacent, and equals sine/cosine when cosine is nonzero.",
      "example": "Opposite 3 and adjacent 4 give tan θ=3/4.",
      "question": "Opposite=9, adjacent=12. Find tangent.",
      "answer": "3/4",
      "hint": "Divide opposite by adjacent."
    },
    {
      "id": "1.4",
      "unit": 1,
      "title": "Find an unknown height",
      "prerequisite": "1.3",
      "status": "prototype",
      "instruction": "Multiply horizontal distance by tangent of the elevation angle to find height above the observation level.",
      "example": "40 tan(35°) ≈ 28.01 m.",
      "question": "Distance=20 m, angle=45°. Find height in meters.",
      "answer": "20",
      "hint": "tan(45°)=1."
    },
    {
      "id": "1.5",
      "unit": 1,
      "title": "Find missing sides with sine and cosine",
      "prerequisite": "1.4",
      "status": "prototype",
      "instruction": "Rearrange sine or cosine to isolate the unknown side.",
      "example": "Hypotenuse 10 and angle 30° give opposite=5.",
      "question": "Hypotenuse=18, angle=60°. Find the adjacent side.",
      "answer": "9",
      "hint": "cos(60°)=1/2."
    },
    {
      "id": "1.6",
      "unit": 1,
      "title": "Find angles with inverse functions",
      "prerequisite": "1.5",
      "status": "prototype",
      "instruction": "Inverse trig functions recover an angle from a ratio. Use degree mode for degree answers.",
      "example": "arctan(1)=45°.",
      "question": "Find the acute angle in degrees if sin θ=0.5.",
      "answer": "30",
      "hint": "Use arcsin in degree mode."
    },
    {
      "id": "1.7",
      "unit": 1,
      "title": "Special right triangles",
      "prerequisite": "1.6",
      "status": "prototype",
      "instruction": "45-45-90 sides are 1:1:√2; 30-60-90 sides are 1:√3:2.",
      "example": "A 45-45-90 triangle with legs 5 has hypotenuse 5√2.",
      "question": "Find the hypotenuse of a 45-45-90 triangle with legs 7.",
      "answer": "7sqrt(2)",
      "hint": "Multiply the leg by √2."
    },
    {
      "id": "1.8",
      "unit": 1,
      "title": "Mixed applications and unit test",
      "prerequisite": "1.7",
      "status": "prototype",
      "instruction": "Choose the ratio based on the known and unknown quantities.",
      "example": "To find rise from run and angle, use tangent.",
      "question": "A ramp has horizontal run 12 m and angle 45°. Find its rise in meters.",
      "answer": "12",
      "hint": "Multiply run by tan(45°)."
    },
    {
      "id": "2.1",
      "unit": 2,
      "title": "Elevation and depression",
      "prerequisite": "1.8",
      "status": "prototype",
      "instruction": "Elevation is measured upward from a horizontal line of sight; depression is measured downward. Parallel horizontal lines make the depression angle equal to the corresponding elevation angle. Use a right triangle with vertical difference and horizontal distance.",
      "example": "From a roof 18 m above a level street, a car is seen at 30° depression. tan 30°=18/d, so d=18/tan 30°≈31.2 m.",
      "hint": "Measure angles from horizontal, not vertical. Both elevation and depression magnitudes are positive."
    },
    {
      "id": "2.2",
      "unit": 2,
      "title": "Instrument height",
      "prerequisite": "2.1",
      "status": "prototype",
      "instruction": "A surveying instrument is often above ground. If observer and tower base share the same ground elevation, total tower height equals instrument height plus horizontal distance times tangent of elevation.",
      "example": "At distance 25 m, elevation 40°, and instrument height 1.5 m: H=1.5+25tan40°≈22.5 m.",
      "hint": "Do not add instrument height twice; if base elevations differ, account for that separately."
    },
    {
      "id": "2.3",
      "unit": 2,
      "title": "Compass bearings",
      "prerequisite": "2.2",
      "status": "prototype",
      "instruction": "A three-digit bearing is measured clockwise from north, with 000° north, 090° east, 180° south and 270° west. For distance L and bearing B, east displacement=L sin B and north displacement=L cos B. Negative values indicate west or south.",
      "example": "Travel 100 m on bearing 120°. East=100sin120°≈86.6 m; north=100cos120°=-50 m, or 50 m south.",
      "hint": "Bearing angles are not standard-position angles measured counterclockwise from east."
    },
    {
      "id": "2.4",
      "unit": 2,
      "title": "Slopes and gradients",
      "prerequisite": "2.3",
      "status": "prototype",
      "instruction": "Grade is rise divided by horizontal run, often expressed as a percentage. A slope angle θ has grade 100tan θ percent. In reverse, θ=arctan(grade/100). Sloped length is not horizontal run.",
      "example": "A road rises 6 m over a horizontal 80 m: grade=100×6/80=7.5%; angle=arctan(0.075)≈4.3°.",
      "hint": "A 10% grade does not mean a 10° angle."
    },
    {
      "id": "2.5",
      "unit": 2,
      "title": "Indirect measurement",
      "prerequisite": "2.4",
      "status": "prototype",
      "instruction": "When the distance to a tower cannot be measured directly, use two collinear observation points on the same side. If the nearer point is x from the base, the farther point is x+b. With equal instrument heights, x tan α=(x+b)tan β. Solve x=b tan β/(tan α−tan β).",
      "example": "Baseline b=20 m, near angle 60°, far angle 30°. x=20tan30°/(tan60°−tan30°)=10 m; height above instruments=10tan60°≈17.3 m.",
      "hint": "Near angle must exceed far angle; the formula assumes level ground and collinear stations."
    },
    {
      "id": "2.6",
      "unit": 2,
      "title": "Multistep surveying",
      "prerequisite": "2.5",
      "status": "prototype",
      "instruction": "For multistep surveys, sketch a diagram, choose a reference elevation and coordinate system, collect necessary measurements, solve intermediate quantities and check against a second observation. Keep full precision until the end.",
      "example": "A level-ground tower is 30 m away; instrument height 1.5 m, top elevation 40° and balcony elevation 25°. Top-to-balcony gap=30(tan40°−tan25°)≈11.2 m.",
      "hint": "Subtract the two heights only after putting them on the same datum."
    },
    {
      "id": "2.7",
      "unit": 2,
      "title": "Unit assessment",
      "prerequisite": "2.6",
      "status": "prototype",
      "instruction": "Review elevation, depression, instrument height, bearings, grade and indirect measurements. Begin each problem with a diagram, identify the unknown and select a suitable relationship. Use degree mode and verify units.",
      "example": "A 12% uphill grade corresponds to arctan(0.12)≈6.8°, not 12°.",
      "hint": "Do not round intermediate results or confuse distances along a slope with horizontal distances."
    },
    {
      "id": "3.1",
      "unit": 3,
      "title": "Standard position",
      "prerequisite": "2.7",
      "status": "planned"
    },
    {
      "id": "3.2",
      "unit": 3,
      "title": "Signed rotations",
      "prerequisite": "3.1",
      "status": "planned"
    },
    {
      "id": "3.3",
      "unit": 3,
      "title": "Coterminal angles",
      "prerequisite": "3.2",
      "status": "planned"
    },
    {
      "id": "3.4",
      "unit": 3,
      "title": "Radians as arc ratios",
      "prerequisite": "3.3",
      "status": "planned"
    },
    {
      "id": "3.5",
      "unit": 3,
      "title": "Degree-radian conversion",
      "prerequisite": "3.4",
      "status": "planned"
    },
    {
      "id": "3.6",
      "unit": 3,
      "title": "Arc length and sector area",
      "prerequisite": "3.5",
      "status": "planned"
    },
    {
      "id": "3.7",
      "unit": 3,
      "title": "Angular and linear speed; assessment",
      "prerequisite": "3.6",
      "status": "planned"
    },
    {
      "id": "4.1",
      "unit": 4,
      "title": "Coordinates and radius",
      "prerequisite": "3.7",
      "status": "planned"
    },
    {
      "id": "4.2",
      "unit": 4,
      "title": "Quadrant signs",
      "prerequisite": "4.1",
      "status": "planned"
    },
    {
      "id": "4.3",
      "unit": 4,
      "title": "Reference angles",
      "prerequisite": "4.2",
      "status": "planned"
    },
    {
      "id": "4.4",
      "unit": 4,
      "title": "Exact values in quadrant I",
      "prerequisite": "4.3",
      "status": "planned"
    },
    {
      "id": "4.5",
      "unit": 4,
      "title": "Exact values across quadrants",
      "prerequisite": "4.4",
      "status": "planned"
    },
    {
      "id": "4.6",
      "unit": 4,
      "title": "Tangent and undefined values",
      "prerequisite": "4.5",
      "status": "planned"
    },
    {
      "id": "4.7",
      "unit": 4,
      "title": "Reciprocal functions",
      "prerequisite": "4.6",
      "status": "planned"
    },
    {
      "id": "4.8",
      "unit": 4,
      "title": "Symmetry and periodicity",
      "prerequisite": "4.7",
      "status": "planned"
    },
    {
      "id": "4.9",
      "unit": 4,
      "title": "Unit assessment",
      "prerequisite": "4.8",
      "status": "planned"
    },
    {
      "id": "5.1",
      "unit": 5,
      "title": "Circle-to-graph connection",
      "prerequisite": "4.9",
      "status": "planned"
    },
    {
      "id": "5.2",
      "unit": 5,
      "title": "Sine graph",
      "prerequisite": "5.1",
      "status": "planned"
    },
    {
      "id": "5.3",
      "unit": 5,
      "title": "Cosine graph",
      "prerequisite": "5.2",
      "status": "planned"
    },
    {
      "id": "5.4",
      "unit": 5,
      "title": "Tangent graph",
      "prerequisite": "5.3",
      "status": "planned"
    },
    {
      "id": "5.5",
      "unit": 5,
      "title": "Secant and cosecant",
      "prerequisite": "5.4",
      "status": "planned"
    },
    {
      "id": "5.6",
      "unit": 5,
      "title": "Cotangent",
      "prerequisite": "5.5",
      "status": "planned"
    },
    {
      "id": "5.7",
      "unit": 5,
      "title": "Domain and range",
      "prerequisite": "5.6",
      "status": "planned"
    },
    {
      "id": "5.8",
      "unit": 5,
      "title": "Graph features",
      "prerequisite": "5.7",
      "status": "planned"
    },
    {
      "id": "5.9",
      "unit": 5,
      "title": "Inverse functions and restricted domains",
      "prerequisite": "5.8",
      "status": "planned"
    },
    {
      "id": "5.10",
      "unit": 5,
      "title": "Unit assessment",
      "prerequisite": "5.9",
      "status": "planned"
    },
    {
      "id": "6.1",
      "unit": 6,
      "title": "Amplitude and midline",
      "prerequisite": "5.10",
      "status": "planned"
    },
    {
      "id": "6.2",
      "unit": 6,
      "title": "Period and frequency",
      "prerequisite": "6.1",
      "status": "planned"
    },
    {
      "id": "6.3",
      "unit": 6,
      "title": "Phase shift",
      "prerequisite": "6.2",
      "status": "planned"
    },
    {
      "id": "6.4",
      "unit": 6,
      "title": "Reflections",
      "prerequisite": "6.3",
      "status": "planned"
    },
    {
      "id": "6.5",
      "unit": 6,
      "title": "Combine transformations",
      "prerequisite": "6.4",
      "status": "planned"
    },
    {
      "id": "6.6",
      "unit": 6,
      "title": "Read parameters from graphs",
      "prerequisite": "6.5",
      "status": "planned"
    },
    {
      "id": "6.7",
      "unit": 6,
      "title": "Fit a periodic model",
      "prerequisite": "6.6",
      "status": "planned"
    },
    {
      "id": "6.8",
      "unit": 6,
      "title": "Interpret and critique predictions",
      "prerequisite": "6.7",
      "status": "planned"
    },
    {
      "id": "6.9",
      "unit": 6,
      "title": "Midterm assessment",
      "prerequisite": "6.8",
      "status": "planned"
    },
    {
      "id": "7.1",
      "unit": 7,
      "title": "Law of Sines derivation",
      "prerequisite": "6.9",
      "status": "planned"
    },
    {
      "id": "7.2",
      "unit": 7,
      "title": "Solve ASA and AAS",
      "prerequisite": "7.1",
      "status": "planned"
    },
    {
      "id": "7.3",
      "unit": 7,
      "title": "SSA ambiguity",
      "prerequisite": "7.2",
      "status": "planned"
    },
    {
      "id": "7.4",
      "unit": 7,
      "title": "Law of Cosines derivation",
      "prerequisite": "7.3",
      "status": "planned"
    },
    {
      "id": "7.5",
      "unit": 7,
      "title": "Solve SAS and SSS",
      "prerequisite": "7.4",
      "status": "planned"
    },
    {
      "id": "7.6",
      "unit": 7,
      "title": "Area using sine",
      "prerequisite": "7.5",
      "status": "planned"
    },
    {
      "id": "7.7",
      "unit": 7,
      "title": "Triangulation mission",
      "prerequisite": "7.6",
      "status": "planned"
    },
    {
      "id": "7.8",
      "unit": 7,
      "title": "Unit assessment",
      "prerequisite": "7.7",
      "status": "planned"
    },
    {
      "id": "8.1",
      "unit": 8,
      "title": "Reciprocal and quotient identities",
      "prerequisite": "7.8",
      "status": "planned"
    },
    {
      "id": "8.2",
      "unit": 8,
      "title": "Pythagorean identities",
      "prerequisite": "8.1",
      "status": "planned"
    },
    {
      "id": "8.3",
      "unit": 8,
      "title": "Even and odd functions",
      "prerequisite": "8.2",
      "status": "planned"
    },
    {
      "id": "8.4",
      "unit": 8,
      "title": "Simplify expressions",
      "prerequisite": "8.3",
      "status": "planned"
    },
    {
      "id": "8.5",
      "unit": 8,
      "title": "Prove identities with domain restrictions",
      "prerequisite": "8.4",
      "status": "planned"
    },
    {
      "id": "8.6",
      "unit": 8,
      "title": "Sum and difference",
      "prerequisite": "8.5",
      "status": "planned"
    },
    {
      "id": "8.7",
      "unit": 8,
      "title": "Double angle",
      "prerequisite": "8.6",
      "status": "planned"
    },
    {
      "id": "8.8",
      "unit": 8,
      "title": "Half angle (honors)",
      "prerequisite": "8.7",
      "status": "planned"
    },
    {
      "id": "8.9",
      "unit": 8,
      "title": "Unit assessment",
      "prerequisite": "8.8",
      "status": "planned"
    },
    {
      "id": "9.1",
      "unit": 9,
      "title": "Solutions on an interval",
      "prerequisite": "8.9",
      "status": "planned"
    },
    {
      "id": "9.2",
      "unit": 9,
      "title": "General solutions",
      "prerequisite": "9.1",
      "status": "planned"
    },
    {
      "id": "9.3",
      "unit": 9,
      "title": "Inverse functions and branches",
      "prerequisite": "9.2",
      "status": "planned"
    },
    {
      "id": "9.4",
      "unit": 9,
      "title": "Factoring",
      "prerequisite": "9.3",
      "status": "planned"
    },
    {
      "id": "9.5",
      "unit": 9,
      "title": "Quadratic form",
      "prerequisite": "9.4",
      "status": "planned"
    },
    {
      "id": "9.6",
      "unit": 9,
      "title": "Identity substitution",
      "prerequisite": "9.5",
      "status": "planned"
    },
    {
      "id": "9.7",
      "unit": 9,
      "title": "Check excluded and extraneous roots",
      "prerequisite": "9.6",
      "status": "planned"
    },
    {
      "id": "9.8",
      "unit": 9,
      "title": "Unit assessment",
      "prerequisite": "9.7",
      "status": "planned"
    },
    {
      "id": "10.1",
      "unit": 10,
      "title": "Magnitude and direction",
      "prerequisite": "9.8",
      "status": "planned"
    },
    {
      "id": "10.2",
      "unit": 10,
      "title": "Components",
      "prerequisite": "10.1",
      "status": "planned"
    },
    {
      "id": "10.3",
      "unit": 10,
      "title": "Resultants",
      "prerequisite": "10.2",
      "status": "planned"
    },
    {
      "id": "10.4",
      "unit": 10,
      "title": "Wind and currents",
      "prerequisite": "10.3",
      "status": "planned"
    },
    {
      "id": "10.5",
      "unit": 10,
      "title": "Polar conversion",
      "prerequisite": "10.4",
      "status": "planned"
    },
    {
      "id": "10.6",
      "unit": 10,
      "title": "Polar graphs and assessment",
      "prerequisite": "10.5",
      "status": "planned"
    },
    {
      "id": "11.1",
      "unit": 11,
      "title": "Plan a mathematical expedition",
      "prerequisite": "10.6",
      "status": "planned"
    },
    {
      "id": "11.2",
      "unit": 11,
      "title": "Collect and model data",
      "prerequisite": "11.1",
      "status": "planned"
    },
    {
      "id": "11.3",
      "unit": 11,
      "title": "Validate and revise model",
      "prerequisite": "11.2",
      "status": "planned"
    },
    {
      "id": "11.4",
      "unit": 11,
      "title": "Present findings and cumulative review",
      "prerequisite": "11.3",
      "status": "planned"
    },
    {
      "id": "11.5",
      "unit": 11,
      "title": "Final examination",
      "prerequisite": "11.4",
      "status": "planned"
    }
  ]
};
