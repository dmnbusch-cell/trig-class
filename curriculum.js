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
      "status": "prototype",
      "instruction": "Standard position places the vertex at the origin and initial ray on positive x. Positive angles rotate counterclockwise; quadrants are numbered I to IV counterclockwise.",
      "example": "120° ends in quadrant II.",
      "hint": "An axis is not part of any quadrant."
    },
    {
      "id": "3.2",
      "unit": 3,
      "title": "Signed rotations",
      "prerequisite": "3.1",
      "status": "prototype",
      "instruction": "Signed angles record direction as well as magnitude. Clockwise rotations are negative; counterclockwise rotations are positive. Add signed rotations to find net rotation.",
      "example": "A clockwise 80° turn followed by counterclockwise 140° gives +60°.",
      "hint": "Do not add magnitudes when directions differ."
    },
    {
      "id": "3.3",
      "unit": 3,
      "title": "Coterminal angles",
      "prerequisite": "3.2",
      "status": "prototype",
      "instruction": "Coterminal angles share a terminal ray and differ by integer multiples of 360° or 2π radians. Reduce degrees to [0,360) by adding or subtracting full turns.",
      "example": "−150°+360°=210°; 570°−360°=210°.",
      "hint": "360° reduces to 0°, not 360° in this interval."
    },
    {
      "id": "3.4",
      "unit": 3,
      "title": "Radians as arc ratios",
      "prerequisite": "3.3",
      "status": "prototype",
      "instruction": "A radian is defined by arc length divided by radius: θ=s/r. One radian subtends an arc equal to the radius. A full circle has circumference 2πr, so its angle is 2π radians.",
      "example": "An arc of length 12 cm on radius 4 cm subtends 3 radians.",
      "hint": "The arc and radius must use the same units."
    },
    {
      "id": "3.5",
      "unit": 3,
      "title": "Degree-radian conversion",
      "prerequisite": "3.4",
      "status": "prototype",
      "instruction": "Since 180°=π radians, multiply degrees by π/180 to convert to radians; multiply radians by 180/π to convert to degrees.",
      "example": "150°=150π/180=5π/6; 3π/4=135°.",
      "hint": "Keep π in exact answers, rather than rounding it."
    },
    {
      "id": "3.6",
      "unit": 3,
      "title": "Arc length and sector area",
      "prerequisite": "3.5",
      "status": "prototype",
      "instruction": "When θ is in radians, arc length s=rθ and sector area A=r²θ/2. Both formulas follow from the fraction θ/(2π) of a full circle.",
      "example": "Radius 6 and θ=π/3 give arc length 2π and area 6π.",
      "hint": "Convert degree angles before using these formulas."
    },
    {
      "id": "3.7",
      "unit": 3,
      "title": "Angular and linear speed; assessment",
      "prerequisite": "3.6",
      "status": "prototype",
      "instruction": "Angular speed ω is angle per time in radians per second. Linear speed v=rω; points farther from the center move faster for the same angular speed. Convert revolutions to 2π radians.",
      "example": "A wheel of radius 0.4 m turning at 5 rad/s has rim speed 2 m/s.",
      "hint": "RPM must be converted to radians per second before calculating m/s."
    },
    {
      "id": "4.1",
      "unit": 4,
      "title": "Coordinates and radius",
      "prerequisite": "3.7",
      "status": "prototype",
      "instruction": "The unit circle is centered at the origin with radius 1. Its terminal point for angle θ is (cos θ,sin θ), so x²+y²=1. On radius r, coordinates scale by r.",
      "example": "At 0° the point is (1,0); at 90° it is (0,1).",
      "hint": "Cosine is x, sine is y."
    },
    {
      "id": "4.2",
      "unit": 4,
      "title": "Quadrant signs",
      "prerequisite": "4.1",
      "status": "prototype",
      "instruction": "Signs follow coordinates: sine is positive above the x-axis, cosine positive right of the y-axis, tangent positive when sine and cosine share a sign.",
      "example": "In quadrant II, sine is positive and cosine and tangent negative.",
      "hint": "Axis values may be zero or undefined; they are not quadrant signs."
    },
    {
      "id": "4.3",
      "unit": 4,
      "title": "Reference angles",
      "prerequisite": "4.2",
      "status": "prototype",
      "instruction": "A reference angle is the acute angle between the terminal ray and the x-axis. For non-axis angles reduced to [0,360), use θ, 180−θ, θ−180, or 360−θ in quadrants I–IV.",
      "example": "225° has reference angle 45°.",
      "hint": "Reference angles are positive and acute; axis angles are treated separately here."
    },
    {
      "id": "4.4",
      "unit": 4,
      "title": "Exact values in quadrant I",
      "prerequisite": "4.3",
      "status": "prototype",
      "instruction": "The 30–60–90 and 45–45–90 triangles give exact unit-circle coordinates. At 30°, cosine=√3/2 and sine=1/2; at 45° both are √2/2; at 60° cosine=1/2 and sine=√3/2.",
      "example": "sin 60°=√3/2, from the long leg divided by hypotenuse.",
      "hint": "Do not interchange 30° and 60° values."
    },
    {
      "id": "4.5",
      "unit": 4,
      "title": "Exact values across quadrants",
      "prerequisite": "4.4",
      "status": "prototype",
      "instruction": "Use the reference angle for magnitude and the quadrant for sign. Axis angles can be read directly from coordinates.",
      "example": "cos 150°=−√3/2; sin 150°=1/2.",
      "hint": "A positive reference angle does not guarantee a positive function value."
    },
    {
      "id": "4.6",
      "unit": 4,
      "title": "Tangent and undefined values",
      "prerequisite": "4.5",
      "status": "prototype",
      "instruction": "Tangent equals sin θ/cos θ wherever cosine is nonzero. At 90° and 270° modulo 360°, tangent is undefined; at 0° and 180° it is zero.",
      "example": "tan 135°=(√2/2)/(−√2/2)=−1.",
      "hint": "Undefined is not zero or infinity."
    },
    {
      "id": "4.7",
      "unit": 4,
      "title": "Reciprocal functions",
      "prerequisite": "4.6",
      "status": "prototype",
      "instruction": "Secant=1/cosine, cosecant=1/sine, cotangent=cosine/sine. A reciprocal is undefined when its denominator is zero. Reciprocal functions differ from inverse trig functions.",
      "example": "sec 60°=2; cot 45°=1.",
      "hint": "Do not confuse sec θ with arccos θ."
    },
    {
      "id": "4.8",
      "unit": 4,
      "title": "Symmetry and periodicity",
      "prerequisite": "4.7",
      "status": "prototype",
      "instruction": "Sine and tangent are odd; cosine is even. Sine and cosine repeat every 360° (2π), tangent every 180° (π), on their domains.",
      "example": "sin(−30°)=−1/2; cos(−30°)=√3/2; tan 225°=tan 45°.",
      "hint": "Tangent's period is π, not 2π as its smallest positive period."
    },
    {
      "id": "4.9",
      "unit": 4,
      "title": "Unit assessment",
      "prerequisite": "4.8",
      "status": "prototype",
      "instruction": "Use rotation, reference angle, quadrant signs and exact values together. For reciprocal and quotient functions, first check the denominator.",
      "example": "At 300°, reference angle 60° gives cos=1/2, sin=−√3/2, tan=−√3.",
      "hint": "Check the domain before taking a reciprocal."
    },
    {
      "id": "5.1",
      "unit": 5,
      "title": "Circle-to-graph connection",
      "prerequisite": "4.9",
      "status": "prototype",
      "instruction": "A rotating point on the unit circle has coordinates (cos θ,sin θ). Plotting either coordinate against the accumulated angle creates a periodic function. The graph's horizontal axis is angle, not the x-coordinate of the rotating point.",
      "example": "At θ=π/2 the circle point is (0,1), so the sine graph passes through (π/2,1).",
      "hint": "Distinguish the circle's x-coordinate from the graph's angle axis."
    },
    {
      "id": "5.2",
      "unit": 5,
      "title": "Sine graph",
      "prerequisite": "5.1",
      "status": "prototype",
      "instruction": "The sine function has domain all real numbers, range [−1,1], period 2π and zeros at integer multiples of π. It begins at zero and increases for small positive angles.",
      "example": "Over one cycle at 0,π/2,π,3π/2,2π, sine values are 0,1,0,−1,0.",
      "hint": "A sine graph continues indefinitely in both directions."
    },
    {
      "id": "5.3",
      "unit": 5,
      "title": "Cosine graph",
      "prerequisite": "5.2",
      "status": "prototype",
      "instruction": "Cosine has domain all real numbers, range [−1,1] and period 2π. Its graph starts at 1, descends to −1 at π, and returns to 1 at 2π. Cosine equals sine shifted left by π/2.",
      "example": "cos(0)=1, cos(π/2)=0, cos(π)=−1.",
      "hint": "Do not confuse the horizontal coordinate with sine."
    },
    {
      "id": "5.4",
      "unit": 5,
      "title": "Tangent graph",
      "prerequisite": "5.3",
      "status": "prototype",
      "instruction": "Tangent is sin x/cos x. It repeats every π and has vertical asymptotes at π/2+kπ, where cosine is zero. Between consecutive asymptotes it increases from negative to positive without bound.",
      "example": "tan π/4=1; tan 3π/4=−1.",
      "hint": "Do not connect separate branches across asymptotes."
    },
    {
      "id": "5.5",
      "unit": 5,
      "title": "Secant and cosecant",
      "prerequisite": "5.4",
      "status": "prototype",
      "instruction": "Secant and cosecant are reciprocal functions: sec x=1/cos x, csc x=1/sin x. Their ranges are (−∞,−1] and [1,∞); asymptotes occur where the denominator vanishes.",
      "example": "sec 0=1; csc π/2=1; sec π/2 is undefined.",
      "hint": "Reciprocal graphs do not pass through zero."
    },
    {
      "id": "5.6",
      "unit": 5,
      "title": "Cotangent",
      "prerequisite": "5.5",
      "status": "prototype",
      "instruction": "Cotangent equals cos x/sin x. It has period π, range all reals and asymptotes at kπ. Each branch decreases from positive to negative without bound.",
      "example": "cot π/4=1, cot π/2=0.",
      "hint": "cot x can be zero even when tan x is undefined."
    },
    {
      "id": "5.7",
      "unit": 5,
      "title": "Domain and range",
      "prerequisite": "5.6",
      "status": "prototype",
      "instruction": "Domain means allowed inputs; range means possible outputs. Sine and cosine accept every real input. Tangent and secant exclude π/2+kπ; cosecant and cotangent exclude kπ. Tangent and cotangent have all-real range.",
      "example": "For sec x, values strictly between −1 and 1 cannot occur.",
      "hint": "Domain and range restrictions are different."
    },
    {
      "id": "5.8",
      "unit": 5,
      "title": "Graph features",
      "prerequisite": "5.7",
      "status": "prototype",
      "instruction": "Intercepts, extrema, symmetry, periods and asymptotes help identify a graph. Sine is odd, cosine even; tangent is odd. Sine reaches its maximum at π/2+2kπ and minimum at 3π/2+2kπ.",
      "example": "The first positive zero of cosine is π/2.",
      "hint": "Read the axis units before interpreting a graph."
    },
    {
      "id": "5.9",
      "unit": 5,
      "title": "Inverse functions and restricted domains",
      "prerequisite": "5.8",
      "status": "prototype",
      "instruction": "To define an inverse, restrict sine to [−π/2,π/2], cosine to [0,π] and tangent to (−π/2,π/2). Arcsin and arccos accept [−1,1]; arctan accepts every real.",
      "example": "arcsin(−1/2)=−π/6, arccos(−1/2)=2π/3.",
      "hint": "An inverse function returns one principal angle, not all equation solutions."
    },
    {
      "id": "5.10",
      "unit": 5,
      "title": "Unit assessment",
      "prerequisite": "5.9",
      "status": "prototype",
      "instruction": "Identify a graph's function family by its key values, period and asymptotes. Use principal-value intervals for inverse functions and check the original domain.",
      "example": "A graph through (0,0) with period π and asymptotes at ±π/2 is tangent.",
      "hint": "A vertical asymptote is not an intercept."
    },
    {
      "id": "6.1",
      "unit": 6,
      "title": "Amplitude and midline",
      "prerequisite": "5.10",
      "status": "prototype",
      "instruction": "In y=A sin(B(x−C))+D, amplitude is |A| and the midline is y=D. Maximum D+|A| and minimum D−|A|. From extrema, amplitude=(max−min)/2 and midline=(max+min)/2.",
      "example": "For y=3sin x+5, amplitude 3, midline 5, range [2,8].",
      "hint": "Amplitude cannot be negative."
    },
    {
      "id": "6.2",
      "unit": 6,
      "title": "Period and frequency",
      "prerequisite": "6.1",
      "status": "prototype",
      "instruction": "For sine or cosine with B nonzero, period T=2π/|B|. Frequency f=1/T is cycles per input unit; angular frequency |B|=2πf. Tangent and cotangent use π/|B| instead.",
      "example": "y=sin(4x) has period π/2 and frequency 2/π.",
      "hint": "Do not confuse angular frequency with ordinary frequency."
    },
    {
      "id": "6.3",
      "unit": 6,
      "title": "Phase shift",
      "prerequisite": "6.2",
      "status": "prototype",
      "instruction": "In y=A sin(B(x−C))+D, C is horizontal shift: positive right, negative left. For y=A sin(Bx−φ)+D, shift is φ/B. Equivalent shifts can differ by a full period.",
      "example": "sin(2x−π)=sin(2(x−π/2)), shifted right π/2.",
      "hint": "Factor B before reading a phase shift."
    },
    {
      "id": "6.4",
      "unit": 6,
      "title": "Reflections",
      "prerequisite": "6.3",
      "status": "prototype",
      "instruction": "A negative A reflects the oscillation about its midline y=D. Changing the sign of B reverses the input direction, which affects odd and even functions differently. Amplitude remains |A|.",
      "example": "y=−2cos x+4 starts at 2 and reaches 6 at π.",
      "hint": "Reflection about the midline is not necessarily reflection about the x-axis."
    },
    {
      "id": "6.5",
      "unit": 6,
      "title": "Combine transformations",
      "prerequisite": "6.4",
      "status": "prototype",
      "instruction": "Combine transformations by finding A, period, shift and midline. Use quarter-period key points to sketch a sine or cosine cycle. Evaluate inside parentheses before applying the outer scale and shift.",
      "example": "y=2sin(π(x−1)/3)+4 has amplitude 2, period 6, right shift 1, midline 4.",
      "hint": "The coefficient B is not the period."
    },
    {
      "id": "6.6",
      "unit": 6,
      "title": "Read parameters from graphs",
      "prerequisite": "6.5",
      "status": "prototype",
      "instruction": "Read extrema to find amplitude and midline, then measure spacing between successive maxima for period. An upward midline crossing gives a convenient phase origin for a positive sine model.",
      "example": "Max 9, min 1, peaks at t=2 and t=10 imply amplitude 4, midline 5, period 8.",
      "hint": "Compare equivalent features one full cycle apart."
    },
    {
      "id": "6.7",
      "unit": 6,
      "title": "Fit a periodic model",
      "prerequisite": "6.6",
      "status": "prototype",
      "instruction": "Fit a periodic model using observed extremes, period and a known phase landmark. A cosine model is convenient when a maximum occurs at the chosen origin: y=D+A cos(2π(t−tmax)/T).",
      "example": "A wheel ranges from 2 to 22 m with period 40 s and starts at the top: h=12+10cos(2πt/40).",
      "hint": "Specify the units and initial phase."
    },
    {
      "id": "6.8",
      "unit": 6,
      "title": "Interpret and critique predictions",
      "prerequisite": "6.7",
      "status": "prototype",
      "instruction": "A model approximates a real process. Compare predicted values with observations using residual=observed−predicted. Large residuals or changing cycles may indicate a poor model. Interpolation and extrapolation have different reliability.",
      "example": "Predicted water level 3.2 m, observed 3.5 m: residual +0.3 m.",
      "hint": "A periodic model does not guarantee future measurements."
    },
    {
      "id": "6.9",
      "unit": 6,
      "title": "Midterm assessment",
      "prerequisite": "6.8",
      "status": "prototype",
      "instruction": "Review graph families, inverse functions and periodic modeling. Use known phase landmarks, extrema and units to select a model; evaluate it and interpret limitations. The cumulative midterm also revisits earlier geometry and unit-circle skills.",
      "example": "A tide with mean 4, amplitude 2 and period 12 hours peaks at t=0: h=4+2cos(πt/6). At t=6, h=2.",
      "hint": "A model should be checked against data, not only a single point."
    },
    {
      "id": "7.1",
      "unit": 7,
      "title": "Law of Sines derivation",
      "prerequisite": "6.9",
      "status": "prototype",
      "instruction": "The Law of Sines follows by expressing a triangle's altitude in two ways: h=b sin A=a sin B. Dividing gives a/sin A=b/sin B; repeating with another altitude includes c/sin C. Lowercase sides are opposite corresponding uppercase angles.",
      "example": "If A=30°, B=45° and a=10, then b=10sin45°/sin30°=10√2≈14.1.",
      "hint": "Match each angle to its opposite side, not an adjacent side."
    },
    {
      "id": "7.2",
      "unit": 7,
      "title": "Solve ASA and AAS",
      "prerequisite": "7.1",
      "status": "prototype",
      "instruction": "ASA gives two angles and the included side; AAS gives two angles and a nonincluded side. Find the third angle by subtracting the known angles from 180°, then use the Law of Sines with a known opposite pair.",
      "example": "A=40°, B=60°, a=12 gives C=80° and b=12sin60°/sin40°≈16.2.",
      "hint": "A triangle's angles must sum to 180° and all must be positive."
    },
    {
      "id": "7.3",
      "unit": 7,
      "title": "SSA ambiguity",
      "prerequisite": "7.2",
      "status": "prototype",
      "instruction": "SSA may give zero, one or two triangles. Given A,a,b, calculate u=b sin A/a. If u>1 there is no solution. Otherwise test B=arcsin u and B=180°−arcsin u, keeping distinct candidates with A+B<180°. A right-angle candidate is counted once.",
      "example": "A=30°, a=8, b=12 gives sin B=0.75; B≈48.6° or 131.4°. Both leave a positive third angle.",
      "hint": "The principal arcsine alone may miss a valid obtuse angle."
    },
    {
      "id": "7.4",
      "unit": 7,
      "title": "Law of Cosines derivation",
      "prerequisite": "7.3",
      "status": "prototype",
      "instruction": "The Law of Cosines extends Pythagoras: c²=a²+b²−2ab cos C. Place one side along the x-axis and the other at angle C; the distance formula yields the identity. For C=90°, the cosine term vanishes.",
      "example": "a=7,b=9,C=60° gives c²=49+81−63=67, so c≈8.2.",
      "hint": "Use the included angle between the two known sides."
    },
    {
      "id": "7.5",
      "unit": 7,
      "title": "Solve SAS and SSS",
      "prerequisite": "7.4",
      "status": "prototype",
      "instruction": "For SAS, use the Law of Cosines to calculate the opposite side. For SSS, rearrange to cos C=(a²+b²−c²)/(2ab), then take arccos. Check the triangle inequality before solving.",
      "example": "Sides 5,7,8 give cos C=(25+49−64)/70=1/7, so C≈81.8° opposite side 8.",
      "hint": "Round only the final result; arccos returns an angle in [0°,180°]."
    },
    {
      "id": "7.6",
      "unit": 7,
      "title": "Area using sine",
      "prerequisite": "7.5",
      "status": "prototype",
      "instruction": "A triangle has area K=½ab sin C, where C is the included angle. This is base times perpendicular height divided by two, with height b sin C. Obtuse included angles are valid.",
      "example": "Sides 8 and 10 with included angle 120° give K=40sin120°=20√3≈34.6.",
      "hint": "The angle must be between the two sides; area is always positive for a nondegenerate triangle."
    },
    {
      "id": "7.7",
      "unit": 7,
      "title": "Triangulation mission",
      "prerequisite": "7.6",
      "status": "prototype",
      "instruction": "Triangulation uses a known baseline and measured interior angles to locate an inaccessible point. Find the third angle, use the Law of Sines for distances, and check geometry. Nearly collinear observations can amplify measurement error.",
      "example": "A 100 m baseline with endpoint angles 45° and 60° gives third angle 75°; distance from the first endpoint is 100sin60°/sin75°≈89.7 m.",
      "hint": "Angles must be interior angles measured relative to the baseline, not unconverted compass bearings."
    },
    {
      "id": "7.8",
      "unit": 7,
      "title": "Unit assessment",
      "prerequisite": "7.7",
      "status": "prototype",
      "instruction": "Choose the method from the known information: ASA/AAS uses sines; SAS/SSS uses cosines; SSA requires ambiguity checks. For area with two sides and included angle, use ½ab sin C. Verify units, angle sum and plausible side ordering.",
      "example": "With two sides and their included 100° angle, use cosines to find the third side, then solve remaining angles.",
      "hint": "Do not use right-triangle ratios directly on arbitrary triangles."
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
