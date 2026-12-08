import { ChapterData } from '../../types/course';
import {
  analyzeSignificantFigures,
  boatRiverVelocity,
  dotWork,
  kinematics1D,
  kmhToMs,
  msToKmh,
  nthSecondDisplacement,
  orderOfMagnitude,
  projectileMetrics,
  roundTo,
  vectorComponents,
  vectorResultant,
} from '../../utils/physics';

const exL1Order = orderOfMagnitude(1.496e11);
const exL1Sig1 = analyzeSignificantFigures('0.00560');
const exL1Sig2 = analyzeSignificantFigures('700.0');
const exL1Kmh = kmhToMs(72);

const exL2Work = dotWork(100, 5, 30);
const exL2Plane = vectorResultant(200, 40, 90);
const exL2PlaneAngle = 90 - exL2Plane.alphaDeg; // east of north when A=200 N (north), B=40 E

const exL3AvgSpeed = 120 / 20;
const exL3Kin = kinematics1D(4, 2, 5);
const exL3Nth = nthSecondDisplacement(2, 4, 3);

const exL4Proj = projectileMetrics(20, 30);
const exL4Proj60 = projectileMetrics(20, 60);
const exL4Boat = boatRiverVelocity(3, 4);

export const UNIT_A_CHAPTERS: ChapterData[] = [
  {
    id: 'L1',
    code: 'L1',
    title: 'Measurement: Units, Dimensions & Errors',
    shortTitle: 'Measurement & Units',
    unit: 'A',
    whyThisMatters:
      'Every robot sensor—LiDAR, wheel encoder, IMU—outputs raw numbers that mean nothing without a unit and an error bound. One unit mismatch (like mixing cm and m, or failing a dimensional check) can crash a Mars orbiter or bend a robotic arm.',
    intuition: [
      'A number by itself is incomplete: saying "move 5" could mean 5 millimetres or 5 metres. Every physical measurement pairs a number ("how much") with a fixed reference standard called a unit ("of what").',
      'Dimensions tell you the physical nature of a quantity—mass [M], length [L], time [T]—regardless of whether you measure in metres or feet. An equation can never add a length to a speed, just as you cannot add 3 apples and 4 hours.',
      'Significant figures tell a teammate how trustworthy your sensor reading is: 8.200 m means you measured to the nearest millimetre, whereas 8.2 m only promises tenth-of-a-metre precision.',
    ],
    definitions: [
      {
        id: 'l1-unit',
        term: 'Unit & Measurement',
        definition:
          'A unit is a fixed standard quantity used to measure a physical quantity. Measurement = (number) × (unit): the number says "how much", and the unit says "of what".',
      },
      {
        id: 'l1-si',
        term: 'SI System & 7 Base Units',
        definition:
          'The International System of Units (decided by CGPM in 1971) has 7 base units: metre (m), kilogram (kg), second (s), ampere (A), kelvin (K), mole (mol), and candela (cd).',
      },
      {
        id: 'l1-fund-derived',
        term: 'Fundamental vs Derived Units',
        definition:
          'Fundamental units are defined independently (like m, kg, s). Derived units combine base units to measure other quantities (such as velocity, force, energy, and pressure).',
      },
      {
        id: 'l1-dim',
        term: 'Dimension & Dimensional Formula',
        definition:
          'Dimension describes how a physical quantity relates to base quantities (M, L, T…). The dimensional formula expresses the quantity as powers of M, L, and T, written in square brackets like $[\\text{M L T}^{-2}]$.',
      },
      {
        id: 'l1-homogeneity',
        term: 'Principle of Homogeneity',
        definition:
          'Every term on both sides of a valid physical equation must have the exact same dimensions.',
      },
      {
        id: 'l1-sigfig',
        term: 'Significant Digits',
        definition:
          'Significant digits are all the digits known with certainty plus the first uncertain (estimated) digit in a measurement.',
      },
      {
        id: 'l1-error',
        term: 'Error & Error Propagation',
        definition:
          'Error = measured value − true value. Error propagation means uncertainties in measured inputs carry forward into any result calculated from them.',
      },
    ],
    formulas: [
      {
        id: 'l1-f-oom',
        name: 'Order of Magnitude',
        latex: 'N = a \\times 10^n \\quad (1 \\le a < 10) \\implies \\text{Order} = \\begin{cases} 10^n & \\text{if } a < 5 \\\\ 10^{n+1} & \\text{if } a \\ge 5 \\end{cases}',
        symbols: [
          { symbol: '$N$', meaning: 'Positive physical value', unit: 'any' },
          { symbol: '$a$', meaning: 'Normalized coefficient', unit: 'dimensionless' },
          { symbol: '$n$', meaning: 'Integer power of 10', unit: 'dimensionless' },
        ],
        whenApplies: 'Whenever you want a quick nearest-power-of-10 scale estimate of a quantity.',
        whenNotApplies: 'Not for exact calculations, and undefined for $N = 0$.',
        derivation:
          'On a logarithmic scale, $\\sqrt{10} \\approx 3.16$, while the simple exam rule in your notes rounds at $a = 5$ (halfway in linear digits 1–10): values with $a < 5$ sit closer to $10^n$, and $a \\ge 5$ round up to $10^{n+1}$.',
        dimensionalCheck: 'Order of magnitude carries the same unit as $N$; $a$ and $10^n$ are pure numbers.',
      },
      {
        id: 'l1-f-conv',
        name: 'Speed Unit Conversion (km/h ↔ m/s)',
        latex: '1\\text{ km/h} = \\frac{5}{18}\\text{ m/s}, \\qquad 1\\text{ m/s} = 3.6\\text{ km/h}',
        symbols: [
          { symbol: '$v_{\\text{km/h}}$', meaning: 'Speed in kilometres per hour', unit: 'km/h' },
          { symbol: '$v_{\\text{m/s}}$', meaning: 'Speed in SI units', unit: 'm/s' },
        ],
        whenApplies: 'Converting highway/vehicle/robot speeds between km/h and SI m/s.',
        whenNotApplies: 'Do not apply to accelerations (where time is squared) or angular speeds.',
        derivation:
          'Replace $1\\text{ km} = 1000\\text{ m}$ and $1\\text{ h} = 3600\\text{ s}$: $\\frac{1000}{3600} = \\frac{10}{36} = \\frac{5}{18}\\text{ m/s}$. Inverting gives $\\frac{18}{5} = 3.6$.',
        dimensionalCheck: 'Both sides have dimensions $[\\text{M}^0\\text{ L T}^{-1}]$.',
      },
    ],
    extraTables: [
      {
        title: 'Common Dimensional Formulas (from Course Notes)',
        headers: ['Quantity', 'Formula', 'Dimensions'],
        rows: [
          ['Speed / velocity', 'distance / time', '$[\\text{M}^0 \\text{L T}^{-1}]$'],
          ['Acceleration', 'velocity / time', '$[\\text{M}^0 \\text{L T}^{-2}]$'],
          ['Force', '$m \\times a$', '$[\\text{M L T}^{-2}]$'],
          ['Work / energy', '$F \\times d$', '$[\\text{M L}^2 \\text{T}^{-2}]$'],
          ['Power', '$W / t$', '$[\\text{M L}^2 \\text{T}^{-3}]$'],
          ['Momentum', '$m \\times v$', '$[\\text{M L T}^{-1}]$'],
          ['Pressure', '$F / A$', '$[\\text{M L}^{-1} \\text{T}^{-2}]$'],
          ['Torque', '$r \\times F$', '$[\\text{M L}^2 \\text{T}^{-2}]$'],
          ['Angular momentum', '$I \\times \\omega$', '$[\\text{M L}^2 \\text{T}^{-1}]$'],
        ],
        note: 'Notice Work/Energy and Torque share the same dimensions $[\\text{M L}^2 \\text{T}^{-2}]$, even though work is a scalar and torque is a turning vector.',
      },
    ],
    extraNotes: [
      {
        title: '7 Significant-Figure Rules',
        items: [
          '1. All non-zero digits count.',
          '2. Zeros between non-zero digits count (e.g. $205 \\to 3$ sig figs).',
          '3. Leading zeros never count (e.g. $0.00560 \\to 3$ sig figs).',
          '4. Trailing zeros after a decimal point count (e.g. $700.0 \\to 4$ sig figs).',
          '5. Trailing zeros with no decimal point usually do not count.',
          '6. Exact numbers (like $2$ in $2\\pi r$, or counted objects) have infinite significant figures.',
          '7. In scientific notation ($a \\times 10^n$), only the coefficient’s digits count.',
          'More significant figures = more precise: $8.200\\text{ m}$ is more precise than $8.2\\text{ m}$.',
        ],
      },
    ],
    workedExamples: [
      {
        id: 'l1-ex-oom',
        title: 'Order of Magnitude of Earth–Sun Distance',
        problem: 'Find the order of magnitude of $1.496 \\times 10^{11}\\text{ m}$.',
        steps: [
          {
            prompt: 'Write in standard form $a \\times 10^n$ with $1 \\le a < 10$',
            explanation: 'It is already in scientific notation with $a = 1.496$ and $n = 11$.',
            result: '$a = 1.496, \\ n = 11$',
          },
          {
            prompt: 'Compare $a$ against $5$',
            explanation: 'Since $1.496 < 5$, keep the exponent $n$ unchanged.',
            result: `Order = $10^{${exL1Order.orderExponent}}$ m`,
          },
        ],
        finalAnswer: `$10^{${exL1Order.orderExponent}}\\text{ m}$`,
      },
      {
        id: 'l1-ex-sig',
        title: 'Counting Significant Figures',
        problem: 'How many significant figures are in (a) $0.00560$ and (b) $700.0$?',
        steps: [
          {
            prompt: 'Analyze $0.00560$',
            explanation: 'Leading zeros (before 5) never count (Rule 3). The 5 and 6 count (Rule 1). The trailing 0 after the decimal point counts (Rule 4).',
            result: `${exL1Sig1.count} significant figures`,
          },
          {
            prompt: 'Analyze $700.0$',
            explanation: '7 counts (Rule 1). Because a decimal point is present, the trailing zeros after 7 and after the decimal point all count (Rule 4).',
            result: `${exL1Sig2.count} significant figures`,
          },
        ],
        finalAnswer: `(a) ${exL1Sig1.count}, (b) ${exL1Sig2.count}`,
      },
      {
        id: 'l1-ex-conv',
        title: 'Convert Robot Vehicle Speed to SI',
        problem: 'Convert $72\\text{ km/h}$ to $\\text{m/s}$.',
        steps: [
          {
            prompt: 'Multiply by $5/18$',
            explanation: 'Use $1\\text{ km/h} = 5/18\\text{ m/s}$.',
            latex: 'v = 72 \\times \\frac{5}{18} = 4 \\times 5',
            result: `${exL1Kmh} m/s`,
          },
        ],
        finalAnswer: `${exL1Kmh} m/s`,
        numericValue: exL1Kmh,
        numericUnit: 'm/s',
      },
    ],
    traps: [
      {
        id: 'l1-trap-1',
        wrong: '0.00560 has 5 significant figures because there are 5 digits after the decimal point.',
        correct: '0.00560 has 3 significant figures (5, 6, and the trailing 0).',
        why: 'Leading zeros only locate the decimal point (Rule 3); they never represent measured precision.',
      },
      {
        id: 'l1-trap-2',
        wrong: '8.2 m and 8.200 m mean the exact same measurement.',
        correct: '8.200 m is much more precise than 8.2 m.',
        why: '8.2 m has 2 sig figs (±0.1 m), while 8.200 m has 4 sig figs (±0.001 m).',
      },
      {
        id: 'l1-trap-3',
        wrong: 'Same dimensions means the two quantities are the same physical thing (e.g. work and torque).',
        correct: 'Work and torque both have $[\\text{M L}^2 \\text{T}^{-2}]$, yet work is a scalar (J) and torque is a rotational vector (N·m).',
        why: 'Dimensional homogeneity is necessary for a valid equation, not sufficient to identify the quantity.',
      },
    ],
    practiceQuestions: [
      {
        id: 'l1-q1',
        chapterId: 'L1',
        type: 'mcq',
        difficulty: 'Easy',
        question: 'Which of the following is NOT one of the 7 SI base units?',
        options: [
          { text: 'Kelvin (K)', isCorrect: false, explanation: 'Kelvin is the SI base unit of temperature.' },
          { text: 'Newton (N)', isCorrect: true, explanation: 'Newton is a derived unit ($\\text{kg}\\cdot\\text{m/s}^2$), not one of the 7 base units.' },
          { text: 'Candela (cd)', isCorrect: false, explanation: 'Candela is the SI base unit of luminous intensity.' },
          { text: 'Mole (mol)', isCorrect: false, explanation: 'Mole is the SI base unit of amount of substance.' },
        ],
      },
      {
        id: 'l1-q2',
        chapterId: 'L1',
        type: 'mcq',
        difficulty: 'Easy',
        question: 'How many significant figures are in $0.04050\\text{ m}$?',
        options: [
          { text: '3', isCorrect: false, explanation: 'You missed the trailing zero after 5, which counts because there is a decimal point.' },
          { text: '4', isCorrect: true, explanation: 'Leading zeros (0.0) do not count. 4, the trapped 0, 5, and the trailing 0 after the decimal point all count.' },
          { text: '5', isCorrect: false, explanation: 'The zero right after the decimal point is a leading zero and does not count.' },
          { text: '6', isCorrect: false, explanation: 'Leading zeros never count.' },
        ],
      },
      {
        id: 'l1-q3',
        chapterId: 'L1',
        type: 'numerical',
        difficulty: 'Easy',
        question: 'Convert a conveyor speed of $54\\text{ km/h}$ into $\\text{m/s}$.',
        correctValue: kmhToMs(54),
        unit: 'm/s',
        tolerancePct: 2,
        solutionExplanation: '$54 \\times \\frac{5}{18} = 3 \\times 5 = 15\\text{ m/s}$.',
      },
      {
        id: 'l1-q4',
        chapterId: 'L1',
        type: 'numerical',
        difficulty: 'Easy',
        question: 'A robotic arm moves at $2.5\\text{ m/s}$. What is this speed in $\\text{km/h}$?',
        correctValue: msToKmh(2.5),
        unit: 'km/h',
        tolerancePct: 2,
        solutionExplanation: '$2.5 \\times 3.6 = 9\\text{ km/h}$.',
      },
      {
        id: 'l1-q5',
        chapterId: 'L1',
        type: 'mcq',
        difficulty: 'Moderate',
        question: 'What is the dimensional formula of Angular Momentum ($L = I\\omega$)?',
        options: [
          { text: '$[\\text{M L}^2 \\text{T}^{-2}]$', isCorrect: false, explanation: 'That is torque or energy/work ($\\tau = r \\times F$).' },
          { text: '$[\\text{M L}^2 \\text{T}^{-1}]$', isCorrect: true, explanation: '$I$ has dimensions $[\\text{M L}^2]$ and $\\omega$ has $[\\text{T}^{-1}]$, giving $[\\text{M L}^2 \\text{T}^{-1}]$.' },
          { text: '$[\\text{M L T}^{-1}]$', isCorrect: false, explanation: 'That is linear momentum ($p = mv$).' },
          { text: '$[\\text{M L}^{-1} \\text{T}^{-2}]$', isCorrect: false, explanation: 'That is pressure ($F/A$).' },
        ],
      },
      {
        id: 'l1-q6',
        chapterId: 'L1',
        type: 'mcq',
        difficulty: 'Moderate',
        question: 'What is the order of magnitude of $6.4 \\times 10^{6}\\text{ m}$ (Earth’s radius)?',
        options: [
          { text: '$10^6\\text{ m}$', isCorrect: false, explanation: 'Since $a = 6.4 \\ge 5$, the exponent increases by 1.' },
          { text: '$10^7\\text{ m}$', isCorrect: true, explanation: 'Writing $N = a \\times 10^n$ with $a = 6.4 \\ge 5$ gives order $10^{n+1} = 10^7\\text{ m}$.' },
          { text: '$10^5\\text{ m}$', isCorrect: false, explanation: 'The exponent never decreases below $n$.' },
          { text: '$6 \\times 10^6\\text{ m}$', isCorrect: false, explanation: 'Order of magnitude is always a pure power of 10.' },
        ],
      },
      {
        id: 'l1-q7',
        chapterId: 'L1',
        type: 'numerical',
        difficulty: 'Moderate',
        question: 'How many significant figures does $6.020 \\times 10^{23}$ have?',
        correctValue: analyzeSignificantFigures('6.020e23').count,
        unit: 'sig figs',
        tolerancePct: 0.1,
        solutionExplanation: 'By Rule 7, only the coefficient $6.020$ counts. 6, trapped 0, 2, and trailing 0 after the decimal point = 4.',
      },
      {
        id: 'l1-q8',
        chapterId: 'L1',
        type: 'short',
        difficulty: 'Easy',
        question: 'State the Principle of Homogeneity and explain how it helps catch formula errors.',
        modelAnswer:
          'The Principle of Homogeneity states that every term on both sides of a valid physical equation must have the same dimensions. If an equation adds terms with different dimensions (for example, $s = ut + at$ instead of $\\frac{1}{2}at^2$), checking dimensions reveals $[\\text{L}] \\ne [\\text{L T}^{-1}]$, proving the formula is wrong.',
        checklist: [
          'Every term in a valid equation has the same dimensions.',
          'Both LHS and RHS dimensions must match.',
          'Terms added or subtracted must share identical dimensions.',
        ],
        explanation: 'Dimensional analysis is the fastest sanity check in physics and engineering exams.',
      },
      {
        id: 'l1-q9',
        chapterId: 'L1',
        type: 'mcq',
        difficulty: 'Difficult',
        question: 'In a damping force model $F = \\alpha v + \\beta x^2$ (where $F$ is force, $v$ is speed, and $x$ is displacement), what are the dimensions of $\\alpha / \\beta$?',
        options: [
          { text: '$[\\text{M}^0 \\text{L T}]$', isCorrect: true, explanation: '$[\\alpha] = [F/v] = [\\text{M T}^{-1}]$ and $[\\beta] = [F/x^2] = [\\text{M L}^{-1} \\text{T}^{-2}]$, so $[\\alpha/\\beta] = [\\text{M}^0 \\text{L T}]$.' },
          { text: '$[\\text{M L}^{-1} \\text{T}]$', isCorrect: false, explanation: 'Notice mass M cancels when dividing $\\alpha$ by $\\beta$.' },
          { text: '$[\\text{M}^0 \\text{L}^2 \\text{T}^{-1}]$', isCorrect: false, explanation: 'Check the exponent of $L$: $1 / L^{-1} = L^{+1}$, not $L^2$.' },
          { text: '$[\\text{M}^0 \\text{L T}^{-1}]$', isCorrect: false, explanation: 'Check time: $T^{-1} / T^{-2} = T^{+1}$.' },
        ],
      },
      {
        id: 'l1-q10',
        chapterId: 'L1',
        type: 'numerical',
        difficulty: 'Difficult',
        question: 'Error propagation: in $K = \\frac{1}{2}mv^2$, if mass $m$ has $2\\%$ uncertainty and speed $v$ has $3\\%$ uncertainty, what is the maximum percentage uncertainty in $K$?',
        correctValue: 2 + 2 * 3,
        unit: '%',
        tolerancePct: 2,
        solutionExplanation: 'Using error propagation for powers, $\\frac{\\Delta K}{K} = \\frac{\\Delta m}{m} + 2\\frac{\\Delta v}{v} = 2\\% + 2(3\\%) = 8\\%$.',
      },
      {
        id: 'l1-q11',
        chapterId: 'L1',
        type: 'numerical',
        difficulty: 'Difficult',
        question: 'Convert an acceleration of $32400\\text{ km/h}^2$ into SI units ($\\text{m/s}^2$).',
        correctValue: (32400 * 1000) / (3600 * 3600),
        unit: 'm/s²',
        tolerancePct: 2,
        solutionExplanation: '$1\\text{ km/h}^2 = \\frac{1000\\text{ m}}{(3600\\text{ s})^2}$, so $32400 \\times \\frac{1000}{12960000} = 2.5\\text{ m/s}^2$.',
      },
    ],
    summary: {
      takeaway:
        'Measurement = number × unit. Keep all equations dimensionally homogeneous, convert km/h to m/s via × 5/18, and read significant digits carefully.',
      definitions: [
        '7 SI base units: m, kg, s, A, K, mol, cd.',
        'Principle of homogeneity: every term in an equation has identical dimensions.',
        'Order of magnitude: $a < 5 \\to 10^n$; $a \\ge 5 \\to 10^{n+1}$.',
      ],
      formulas: [
        { label: 'Speed conversion', latex: '1\\text{ km/h} = \\frac{5}{18}\\text{ m/s}' },
        { label: 'Force & Work dims', latex: '[F] = [\\text{M L T}^{-2}], \\quad [W] = [\\text{M L}^2 \\text{T}^{-2}]' },
      ],
    },
  },
  {
    id: 'L2',
    code: 'L2',
    title: 'Vectors and Calculus Review',
    shortTitle: 'Vectors & Calculus',
    unit: 'A',
    whyThisMatters:
      'A robot arm lives in 2D/3D space: wheel velocities, actuator forces, and joint torques all have direction. Dot products give you mechanical work, cross products give you joint torque, and calculus turns position into velocity and acceleration.',
    intuition: [
      'Scalars (like battery mass or time) are just single numbers. Vectors (like force or velocity) are arrows: both how strong and which way matter.',
      'To add two arrows, walk along the first arrow and then walk along the second (triangle law). Or draw both from the same corner and complete the parallelogram—the diagonal is the combined effect.',
      'When two forces act at an awkward angle, splitting each arrow into horizontal ($x$) and vertical ($y$) shadows lets you add pure numbers along each axis separately.',
    ],
    definitions: [
      {
        id: 'l2-scalar',
        term: 'Scalar',
        definition: 'A physical quantity with magnitude only (e.g. mass, time, distance, speed, work, energy).',
      },
      {
        id: 'l2-vector',
        term: 'Vector',
        definition: 'A physical quantity with both magnitude and direction (e.g. displacement, velocity, force, acceleration, momentum).',
      },
      {
        id: 'l2-triangle',
        term: 'Triangle Law of Vector Addition',
        definition: 'Put vector B’s tail on vector A’s head; the resultant R runs from A’s tail to B’s head.',
      },
      {
        id: 'l2-parallelogram',
        term: 'Parallelogram Law of Vector Addition',
        definition: 'Draw two vectors from one common point as adjacent sides of a parallelogram; the diagonal from that point is the resultant.',
      },
      {
        id: 'l2-sub',
        term: 'Vector Subtraction',
        definition: '$\\vec A - \\vec B = \\vec A + (-\\vec B)$, where $-\\vec B$ has the same magnitude as $\\vec B$ but the opposite direction.',
      },
      {
        id: 'l2-scalar-mult',
        term: 'Scalar Multiplication',
        definition: 'Multiplying a vector by a scalar changes its magnitude; a negative scalar also flips its direction by $180^\\circ$.',
      },
      {
        id: 'l2-res',
        term: 'Resolution of a Vector',
        definition: 'Splitting a vector into perpendicular components along chosen axes (e.g. $A_x$ and $A_y$).',
      },
    ],
    formulas: [
      {
        id: 'l2-f-res',
        name: 'Vector Resultant & Direction',
        latex: 'R = \\sqrt{A^2 + B^2 + 2AB\\cos\\theta}, \\qquad \\tan\\alpha = \\frac{B\\sin\\theta}{A + B\\cos\\theta}',
        symbols: [
          { symbol: '$A, B$', meaning: 'Magnitudes of the two vectors', unit: 'same vector unit' },
          { symbol: '$\\theta$', meaning: 'Angle between $\\vec A$ and $\\vec B$', unit: 'deg or rad' },
          { symbol: '$R$', meaning: 'Magnitude of resultant', unit: 'same vector unit' },
          { symbol: '$\\alpha$', meaning: 'Angle of $\\vec R$ measured from $\\vec A$', unit: 'deg or rad' },
        ],
        whenApplies: 'Adding any two vectors of the same physical kind separated by angle $\\theta$.',
        whenNotApplies: 'Never add vectors with different units (e.g. force + velocity).',
        derivation:
          'Place $\\vec A$ along the x-axis: $R_x = A + B\\cos\\theta$, $R_y = B\\sin\\theta$. By Pythagoras, $R^2 = (A + B\\cos\\theta)^2 + (B\\sin\\theta)^2 = A^2 + B^2 + 2AB\\cos\\theta$, and $\\tan\\alpha = R_y / R_x$.',
        dimensionalCheck: '$A^2, B^2, 2AB\\cos\\theta$ all have squared vector units, so $\\sqrt{\\dots}$ restores the original unit.',
      },
      {
        id: 'l2-f-comp',
        name: 'Rectangular Components',
        latex: 'A_x = A\\cos\\theta, \\quad A_y = A\\sin\\theta, \\quad A = \\sqrt{A_x^2 + A_y^2}',
        symbols: [
          { symbol: '$A$', meaning: 'Magnitude of vector $\\vec A$', unit: 'vector unit' },
          { symbol: '$\\theta$', meaning: 'Angle measured from $+x$ axis', unit: 'deg or rad' },
          { symbol: '$A_x, A_y$', meaning: 'Components along $x$ and $y$', unit: 'vector unit' },
        ],
        whenApplies: 'Resolving any 2D vector onto orthogonal $x$–$y$ axes.',
        whenNotApplies: 'If $\\theta$ is measured from the $y$-axis instead of $x$, $\\cos$ and $\\sin$ swap.',
        derivation: 'Follows directly from right-triangle trigonometry with hypotenuse $A$ and adjacent/opposite legs $A_x, A_y$.',
        dimensionalCheck: '$\\cos\\theta$ and $\\sin\\theta$ are dimensionless, so $A_x$ and $A_y$ share the unit of $A$.',
      },
      {
        id: 'l2-f-dot',
        name: 'Dot (Scalar) Product',
        latex: '\\vec A \\cdot \\vec B = AB\\cos\\theta = A_xB_x + A_yB_y + A_zB_z',
        symbols: [
          { symbol: '$\\vec A \\cdot \\vec B$', meaning: 'Scalar product (e.g. Work $W = \\vec F \\cdot \\vec d$)', unit: 'unit(A)·unit(B)' },
          { symbol: '$\\theta$', meaning: 'Angle between tails of $\\vec A$ and $\\vec B$', unit: 'deg or rad' },
        ],
        whenApplies: 'Finding work ($W = \\vec F \\cdot \\vec d$), power ($P = \\vec F \\cdot \\vec v$), or the angle/projection between two vectors.',
        whenNotApplies: 'Do not expect a direction—the dot product outputs a pure scalar.',
        derivation:
          'Multiply the magnitude of $\\vec A$ by the shadow (projection) of $\\vec B$ along $\\vec A$, which is $B\\cos\\theta$. Using $\\hat{i}\\cdot\\hat{i}=1$ and $\\hat{i}\\cdot\\hat{j}=0$ expands it to $A_xB_x + A_yB_y + A_zB_z$.',
        dimensionalCheck: 'Product of the dimensions of $A$ and $B$ (e.g. Force $\\times$ Distance = $[\\text{M L}^2 \\text{T}^{-2}]$ = Joules).',
      },
      {
        id: 'l2-f-cross',
        name: 'Cross (Vector) Product',
        latex: '|\\vec A \\times \\vec B| = AB\\sin\\theta \\quad (\\text{direction by right-hand rule})',
        symbols: [
          { symbol: '$|\\vec A \\times \\vec B|$', meaning: 'Magnitude (area of parallelogram spanned by $\\vec A, \\vec B$)', unit: 'unit(A)·unit(B)' },
          { symbol: '$\\theta$', meaning: 'Smaller angle between $\\vec A$ and $\\vec B$', unit: 'deg or rad' },
        ],
        whenApplies: 'Finding rotational effects like torque ($\\vec\\tau = \\vec r \\times \\vec F$) or angular momentum ($\\vec L = \\vec r \\times \\vec p$).',
        whenNotApplies: 'Not commutative: $\\vec A \\times \\vec B = -\\vec B \\times \\vec A$. Parallel vectors give zero.',
        derivation:
          'Only the perpendicular component $B\\sin\\theta$ turns a wrench or spans parallelogram area $A(B\\sin\\theta)$. Curl right-hand fingers from $\\vec A$ to $\\vec B$; thumb points along $\\vec A \\times \\vec B$.',
        dimensionalCheck: 'Product of dimensions of $A$ and $B$ (e.g. $r \\times F$ gives $[\\text{M L}^2 \\text{T}^{-2}]$ = N·m).',
      },
    ],
    extraNotes: [
      {
        title: 'Unit Vector Rules & Physical Uses',
        items: [
          'Unit-vector dot products: $\\hat{i}\\cdot\\hat{i} = \\hat{j}\\cdot\\hat{j} = \\hat{k}\\cdot\\hat{k} = 1$, and $\\hat{i}\\cdot\\hat{j} = 0$.',
          'Unit-vector cross products: $\\hat{i}\\times\\hat{j} = \\hat{k}$, $\\hat{j}\\times\\hat{k} = \\hat{i}$, $\\hat{k}\\times\\hat{i} = \\hat{j}$, and $\\vec A\\times\\vec B = -\\vec B\\times\\vec A$.',
          'Cross product use: torque $\\tau = r \\times F$, magnitude $rF\\sin\\theta$. Greatest when pushing at the door handle perpendicular to the door ($\\theta = 90^\\circ$).',
        ],
      },
      {
        title: 'Calculus Refresher',
        items: [
          'Differentiation = rate of change: $\\frac{d}{dx}(x^n) = nx^{n-1}$; $\\frac{d}{dx}(\\sin x) = \\cos x$; $\\frac{d}{dx}(\\cos x) = -\\sin x$; $\\frac{d}{dx}(e^x) = e^x$.',
          'Integration = reverse of differentiation (area under curve): $\\int x^n\\,dx = \\frac{x^{n+1}}{n+1} + C$ ($n \\ne -1$).',
        ],
      },
    ],
    workedExamples: [
      {
        id: 'l2-ex-work',
        title: 'Dot Product Work Calculation',
        problem: 'A force of $100\\text{ N}$ pulls a crate at $30^\\circ$ to the horizontal displacement of $5\\text{ m}$. Find the work done.',
        steps: [
          {
            prompt: 'Write the dot product formula for work',
            explanation: 'Work uses the component of force along the displacement.',
            latex: 'W = \\vec F \\cdot \\vec d = Fd\\cos\\theta',
          },
          {
            prompt: 'Substitute $F = 100\\text{ N}$, $d = 5\\text{ m}$, $\\theta = 30^\\circ$',
            explanation: 'Compute $100 \\times 5 \\times \\cos 30^\\circ$ where $\\cos 30^\\circ \\approx 0.8660$.',
            result: `$W \\approx ${roundTo(exL2Work, 1)}\\text{ J}$`,
          },
        ],
        finalAnswer: `$${roundTo(exL2Work, 1)}\\text{ J}$ (approx. 433 J)`,
        numericValue: exL2Work,
        numericUnit: 'J',
      },
      {
        id: 'l2-ex-aircraft',
        title: 'Aircraft Velocity with Crosswind',
        problem: 'An aircraft flies at $200\\text{ km/h}$ north while a crosswind blows at $40\\text{ km/h}$ east. Find its ground speed and direction.',
        steps: [
          {
            prompt: 'Use Pythagoras since North and East are perpendicular ($\\theta = 90^\\circ$)',
            explanation: '$\\cos 90^\\circ = 0$, so $R = \\sqrt{A^2 + B^2}$.',
            latex: 'v = \\sqrt{200^2 + 40^2} = \\sqrt{41600}',
            result: `$${roundTo(exL2Plane.R, 1)}\\text{ km/h}$ (approx. 204 km/h)`,
          },
          {
            prompt: 'Find the angle east of north',
            explanation: 'Use $\\tan\\phi = \\frac{\\text{East}}{\\text{North}} = \\frac{40}{200} = 0.2$.',
            latex: '\\phi = \\arctan(0.2)',
            result: `$${roundTo(exL2PlaneAngle, 1)}^\\circ$ east of north`,
          },
        ],
        finalAnswer: `$\\approx ${roundTo(exL2Plane.R, 0)}\\text{ km/h}$ at $${roundTo(exL2PlaneAngle, 1)}^\\circ$ east of north`,
        numericValue: exL2Plane.R,
        numericUnit: 'km/h',
      },
    ],
    traps: [
      {
        id: 'l2-trap-1',
        wrong: '$\\vec A \\times \\vec B = \\vec B \\times \\vec A$ just like normal multiplication.',
        correct: '$\\vec A \\times \\vec B = -(\\vec B \\times \\vec A)$.',
        why: 'Swapping the order reverses the right-hand rule thumb direction.',
      },
      {
        id: 'l2-trap-2',
        wrong: 'Work is a vector because force and displacement are vectors.',
        correct: 'Work is a scalar ($W = \\vec F \\cdot \\vec d$).',
        why: 'The dot product collapses two vectors into a single scalar energy transfer.',
      },
      {
        id: 'l2-trap-3',
        wrong: 'In $\\int x^{-1}\\,dx$, apply $x^{n+1}/(n+1)$ to get $x^0/0$.',
        correct: 'The power rule fails for $n = -1$ (where $\\int (1/x)\\,dx = \\ln|x| + C$).',
        why: 'Dividing by $n+1 = 0$ is undefined.',
      },
    ],
    practiceQuestions: [
      {
        id: 'l2-q1',
        chapterId: 'L2',
        type: 'numerical',
        difficulty: 'Easy',
        question: 'Two perpendicular forces of $6\\text{ N}$ and $8\\text{ N}$ act on a robot bracket. What is the magnitude of the resultant force?',
        correctValue: vectorResultant(6, 8, 90).R,
        unit: 'N',
        tolerancePct: 2,
        solutionExplanation: 'Since $\\theta = 90^\\circ$, $R = \\sqrt{6^2 + 8^2} = \\sqrt{100} = 10\\text{ N}$.',
      },
      {
        id: 'l2-q2',
        chapterId: 'L2',
        type: 'numerical',
        difficulty: 'Moderate',
        question: 'A vector of magnitude $10\\text{ m/s}$ points at $60^\\circ$ above the $+x$ axis. Find its $x$-component.',
        correctValue: vectorComponents(10, 60).x,
        unit: 'm/s',
        tolerancePct: 2,
        solutionExplanation: '$A_x = A\\cos 60^\\circ = 10 \\times 0.5 = 5\\text{ m/s}$.',
      },
      {
        id: 'l2-q3',
        chapterId: 'L2',
        type: 'numerical',
        difficulty: 'Moderate',
        question: 'A robot arm applies $50\\text{ N}$ at a lever arm of $0.4\\text{ m}$ at an angle of $30^\\circ$ to the arm. Find the torque magnitude.',
        correctValue: roundTo(0.4 * 50 * Math.sin((30 * Math.PI) / 180), 4),
        unit: 'N·m',
        tolerancePct: 2,
        solutionExplanation: '$\\tau = rF\\sin\\theta = 0.4 \\times 50 \\times \\sin 30^\\circ = 20 \\times 0.5 = 10\\text{ N}\\cdot\\text{m}$.',
      },
      {
        id: 'l2-q4',
        chapterId: 'L2',
        type: 'mcq',
        difficulty: 'Easy',
        question: 'What is $\\hat{j} \\times \\hat{i}$?',
        options: [
          { text: '$\\hat{k}$', isCorrect: false, explanation: '$\\hat{i} \\times \\hat{j} = \\hat{k}$; reversing the order flips the sign.' },
          { text: '$-\\hat{k}$', isCorrect: true, explanation: 'Since $\\hat{i} \\times \\hat{j} = \\hat{k}$ and cross product is anti-commutative, $\\hat{j} \\times \\hat{i} = -\\hat{k}$.' },
          { text: '$0$', isCorrect: false, explanation: 'Dot product $\\hat{j} \\cdot \\hat{i}$ is $0$, not cross product.' },
          { text: '$1$', isCorrect: false, explanation: 'Cross product gives a vector, not a scalar.' },
        ],
      },
      {
        id: 'l2-q5',
        chapterId: 'L2',
        type: 'mcq',
        difficulty: 'Easy',
        question: 'If $\\vec A \\cdot \\vec B = 0$ for two non-zero vectors, what is the angle between them?',
        options: [
          { text: '$0^\\circ$', isCorrect: false, explanation: 'At $0^\\circ$, $\\cos 0^\\circ = 1$, giving maximum dot product $AB$.' },
          { text: '$90^\\circ$', isCorrect: true, explanation: '$AB\\cos 90^\\circ = 0$, so the vectors are perpendicular.' },
          { text: '$180^\\circ$', isCorrect: false, explanation: 'At $180^\\circ$, $\\cos 180^\\circ = -1$, giving $-AB$.' },
          { text: '$45^\\circ$', isCorrect: false, explanation: '$\\cos 45^\\circ \\ne 0$.' },
        ],
      },
      {
        id: 'l2-q6',
        chapterId: 'L2',
        type: 'numerical',
        difficulty: 'Moderate',
        question: 'Compute the dot product of $\\vec A = 3\\hat{i} + 4\\hat{j}$ and $\\vec B = 2\\hat{i} - 1\\hat{j}$.',
        correctValue: 3 * 2 + 4 * -1,
        unit: '',
        tolerancePct: 2,
        solutionExplanation: '$\\vec A \\cdot \\vec B = A_x B_x + A_y B_y = (3)(2) + (4)(-1) = 6 - 4 = 2$.',
      },
      {
        id: 'l2-q7',
        chapterId: 'L2',
        type: 'mcq',
        difficulty: 'Easy',
        question: 'What is $\\frac{d}{dx}(x^3)$?',
        options: [
          { text: '$3x^2$', isCorrect: true, explanation: 'By the power rule $\\frac{d}{dx}(x^n) = nx^{n-1}$, $3x^{3-1} = 3x^2$.' },
          { text: '$x^4/4$', isCorrect: false, explanation: 'That is the integral $\\int x^3\\,dx$, not the derivative.' },
          { text: '$3x^3$', isCorrect: false, explanation: 'You forgot to reduce the exponent by 1.' },
          { text: '$x^2$', isCorrect: false, explanation: 'You forgot to bring down the factor of 3.' },
        ],
      },
      {
        id: 'l2-q8',
        chapterId: 'L2',
        type: 'short',
        difficulty: 'Moderate',
        question: 'Explain why pushing a door near the handle perpendicular to the door gives the largest torque.',
        modelAnswer:
          'Torque magnitude is $\\tau = rF\\sin\\theta$. Pushing at the handle maximises the lever arm $r$ from the hinge, and pushing perpendicular to the door makes $\\theta = 90^\\circ$ so $\\sin\\theta = 1$ (its maximum value).',
        checklist: [
          'State $\\tau = rF\\sin\\theta$.',
          'Handle maximises distance $r$ from the axis.',
          'Perpendicular push makes $\\theta = 90^\\circ$ so $\\sin\\theta = 1$.',
        ],
        explanation: 'Robots place actuators at large effective lever arms or use gears for the same torque advantage.',
      },
      {
        id: 'l2-q9',
        chapterId: 'L2',
        type: 'numerical',
        difficulty: 'Difficult',
        question: 'Two equal forces of $10\\text{ N}$ each produce a resultant of $10\\sqrt{3}\\text{ N}$ ($\\approx 17.32\\text{ N}$). Find the angle $\\theta$ between them.',
        correctValue: (Math.acos(((10 * Math.sqrt(3)) ** 2 - 10 ** 2 - 10 ** 2) / (2 * 10 * 10)) * 180) / Math.PI,
        unit: 'deg',
        tolerancePct: 2,
        solutionExplanation: '$R^2 = A^2 + B^2 + 2AB\\cos\\theta \\implies 300 = 100 + 100 + 200\\cos\\theta \\implies \\cos\\theta = 0.5 \\implies \\theta = 60^\\circ$.',
      },
      {
        id: 'l2-q10',
        chapterId: 'L2',
        type: 'numerical',
        difficulty: 'Difficult',
        question: 'A force $\\vec F = (4\\hat{i} - 5\\hat{j})\\text{ N}$ acts at position $\\vec r = (2\\hat{i} + 3\\hat{j})\\text{ m}$ from a pivot. Find the torque magnitude $|\\vec r \\times \\vec F|$.',
        correctValue: Math.abs(2 * -5 - 3 * 4),
        unit: 'N·m',
        tolerancePct: 2,
        solutionExplanation: '$\\vec r \\times \\vec F = (r_x F_y - r_y F_x)\\hat{k} = (2(-5) - 3(4))\\hat{k} = -22\\hat{k}\\text{ N}\\cdot\\text{m}$, so magnitude is $22\\text{ N}\\cdot\\text{m}$.',
      },
      {
        id: 'l2-q11',
        chapterId: 'L2',
        type: 'mcq',
        difficulty: 'Difficult',
        question: 'What is the scalar projection of $\\vec A = 6\\hat{i} + 8\\hat{j}$ along the direction of $\\vec B = 3\\hat{i} + 4\\hat{j}$?',
        options: [
          { text: '$5$', isCorrect: false, explanation: '$5$ is $|\\vec B|$, not the projection of $\\vec A$.' },
          { text: '$10$', isCorrect: true, explanation: 'Projection $= \\frac{\\vec A\\cdot\\vec B}{|\\vec B|} = \\frac{18 + 32}{\\sqrt{9+16}} = \\frac{50}{5} = 10$ (notice $\\vec A = 2\\vec B$ is parallel to $\\vec B$).' },
          { text: '$50$', isCorrect: false, explanation: '$50$ is the dot product $\\vec A\\cdot\\vec B$; you must divide by $|\\vec B|$.' },
          { text: '$0$', isCorrect: false, explanation: 'They are parallel, not perpendicular.' },
        ],
      },
    ],
    summary: {
      takeaway:
        'Add vectors via components or $R = \\sqrt{A^2 + B^2 + 2AB\\cos\\theta}$. Use dot product for work/projections ($AB\\cos\\theta$) and cross product for torque/area ($AB\\sin\\theta$).',
      definitions: [
        'Triangle & Parallelogram laws add vectors geometrically.',
        'Scalar = magnitude only; Vector = magnitude + direction.',
        'Differentiation = rate of change; Integration = reverse / area.',
      ],
      formulas: [
        { label: 'Resultant', latex: 'R = \\sqrt{A^2 + B^2 + 2AB\\cos\\theta}' },
        { label: 'Dot & Cross', latex: '\\vec A\\cdot\\vec B = AB\\cos\\theta, \\quad |\\vec A\\times\\vec B| = AB\\sin\\theta' },
      ],
    },
  },
  {
    id: 'L3',
    code: 'L3',
    title: 'Kinematics in a Straight Line',
    shortTitle: '1D Kinematics',
    unit: 'A',
    whyThisMatters:
      'Every linear actuator, elevator, and warehouse AGV plans motion profiles using position, velocity, acceleration, and jerk. Keeping jerk bounded prevents mechanical shock and spilled payloads.',
    intuition: [
      'Speed cares only how many metres your wheels rolled (odometer). Velocity cares where you actually ended up relative to the start (GPS straight-line arrow).',
      'Acceleration happens whenever velocity changes—either speeding up, braking, or turning. Jerk is how abruptly acceleration itself changes (what makes you lurch when a bus slams its brakes).',
      'The three classic SUVAT formulas are shortcuts for one special case: constant acceleration. On a graph, slope reads rates of change forward ($x \\to v \\to a$) and area integrates backward ($a \\to v \\to x$).',
    ],
    definitions: [
      {
        id: 'l3-rest',
        term: 'Rest & Motion',
        definition: 'Whether position changes with time. Both depend on the observer (they are relative).',
      },
      {
        id: 'l3-dist',
        term: 'Distance vs Displacement',
        definition:
          'Distance is the actual path length covered (scalar, never negative). Displacement is the shortest straight line from start to end, with direction (vector).',
      },
      {
        id: 'l3-vel',
        term: 'Speed vs Velocity',
        definition:
          'Speed is the rate of covering distance (scalar). Velocity is the rate of change of position (vector). SI unit: m/s.',
      },
      {
        id: 'l3-acc',
        term: 'Acceleration',
        definition:
          'The rate of change of velocity (vector, $\\text{m/s}^2$). It can come from a change in speed, a change in direction, or both.',
      },
      {
        id: 'l3-jerk',
        term: 'Jerk',
        definition: 'The rate of change of acceleration ($\\text{m/s}^3$). Zero jerk means constant acceleration.',
      },
    ],
    formulas: [
      {
        id: 'l3-f-calc',
        name: 'Instantaneous & Average Kinematics',
        latex: 'v_{avg} = \\frac{\\Delta x}{\\Delta t}, \\quad v = \\frac{dx}{dt}, \\quad a = \\frac{dv}{dt} = \\frac{d^2x}{dt^2}, \\quad j = \\frac{da}{dt}',
        symbols: [
          { symbol: '$x$', meaning: 'Position', unit: 'm' },
          { symbol: '$v$', meaning: 'Velocity', unit: 'm/s' },
          { symbol: '$a$', meaning: 'Acceleration', unit: 'm/s²' },
          { symbol: '$j$', meaning: 'Jerk', unit: 'm/s³' },
        ],
        whenApplies: 'Always valid for any 1D motion, even when acceleration varies with time.',
        whenNotApplies: 'Average velocity $\\Delta x/\\Delta t$ gives net displacement/time, NOT average speed if the body reverses direction.',
        derivation:
          'Take smaller and smaller time intervals $\\Delta t \\to 0$ so secant slopes on $x$–$t$ and $v$–$t$ graphs become tangent derivatives.',
        dimensionalCheck: '$[dx/dt] = [\\text{L T}^{-1}]$, $[dv/dt] = [\\text{L T}^{-2}]$, $[da/dt] = [\\text{L T}^{-3}]$.',
      },
      {
        id: 'l3-f-suvat',
        name: 'Equations of Motion (Constant Acceleration)',
        latex: 'v = u + at, \\qquad s = ut + \\tfrac{1}{2}at^2, \\qquad v^2 = u^2 + 2as',
        symbols: [
          { symbol: '$u$', meaning: 'Initial velocity at $t = 0$', unit: 'm/s' },
          { symbol: '$v$', meaning: 'Final velocity at time $t$', unit: 'm/s' },
          { symbol: '$a$', meaning: 'Constant acceleration', unit: 'm/s²' },
          { symbol: '$t$', meaning: 'Elapsed time', unit: 's' },
          { symbol: '$s$', meaning: 'Displacement', unit: 'm' },
        ],
        whenApplies: 'ONLY when acceleration $a$ is constant over the entire interval.',
        whenNotApplies: 'Never apply across multiple phases (accelerate → cruise → brake) or when $a$ depends on $t$ or $x$.',
        derivation:
          'Integrating $dv/dt = a$ (constant) gives $v = u + at$. Integrating $dx/dt = u + at$ gives $s = ut + \\frac{1}{2}at^2$. Eliminating $t = (v-u)/a$ gives $v^2 = u^2 + 2as$.',
        dimensionalCheck: '$ut$: $[\\text{L T}^{-1}\\cdot\\text{T}] = [\\text{L}]$; $\\frac{1}{2}at^2$: $[\\text{L T}^{-2}\\cdot\\text{T}^2] = [\\text{L}]$.',
      },
      {
        id: 'l3-f-nth',
        name: 'Displacement in the $n$-th Second',
        latex: 's_{n^{th}} = u + \\frac{a}{2}(2n - 1)',
        symbols: [
          { symbol: '$s_{n^{th}}$', meaning: 'Displacement specifically during second $n$ (from $t=n-1$ to $t=n$)', unit: 'm' },
          { symbol: '$n$', meaning: 'Second index ($1, 2, 3\\dots$)', unit: 's (1 s interval)' },
        ],
        whenApplies: 'Constant acceleration, finding how far the body moves during the $n$-th second alone.',
        whenNotApplies: 'Do not confuse with total displacement after $n$ seconds; also fails if $a$ is not constant.',
        derivation:
          'Subtract displacement at $t = n-1$ from displacement at $t = n$: $[un + \\frac{1}{2}an^2] - [u(n-1) + \\frac{1}{2}a(n-1)^2] = u + \\frac{a}{2}(2n-1)$.',
        dimensionalCheck: 'Each term has dimensions of displacement $[\\text{L}]$ once multiplied by the hidden $1\\text{ s}$ interval.',
      },
    ],
    extraNotes: [
      {
        title: 'Motion Graph Rules',
        items: [
          'Slope of $x$–$t$ graph = velocity.',
          'Slope of $v$–$t$ graph = acceleration.',
          'Area under $v$–$t$ graph = displacement.',
          'Area under $a$–$t$ graph = change in velocity ($\\Delta v$).',
          'If acceleration varies with time, integrate: $v = \\int a\\,dt$ and $x = \\int v\\,dt$.',
        ],
      },
    ],
    workedExamples: [
      {
        id: 'l3-ex-avg',
        title: 'Average Speed',
        problem: 'A mobile robot travels $120\\text{ m}$ in $20\\text{ s}$ along a straight track. Find its average speed.',
        steps: [
          {
            prompt: 'Apply average speed = total distance / total time',
            explanation: 'Divide total distance $120\\text{ m}$ by $20\\text{ s}$.',
            latex: 'v_{avg} = \\frac{120}{20}',
            result: `${exL3AvgSpeed} m/s`,
          },
        ],
        finalAnswer: `${exL3AvgSpeed} m/s`,
        numericValue: exL3AvgSpeed,
        numericUnit: 'm/s',
      },
      {
        id: 'l3-ex-suvat',
        title: 'Constant-Acceleration Displacement & Velocity',
        problem: 'An AGV starts at $u = 4\\text{ m/s}$ and accelerates uniformly at $a = 2\\text{ m/s}^2$ for $t = 5\\text{ s}$. Find $v$ and $s$.',
        steps: [
          {
            prompt: 'Find final velocity using $v = u + at$',
            explanation: 'Substitute $u = 4$, $a = 2$, $t = 5$.',
            latex: 'v = 4 + 2(5)',
            result: `${exL3Kin.v} m/s`,
          },
          {
            prompt: 'Find displacement using $s = ut + \\frac{1}{2}at^2$',
            explanation: 'Compute $4(5) + 0.5(2)(5^2) = 20 + 25$.',
            result: `${exL3Kin.s} m`,
          },
        ],
        finalAnswer: `$v = ${exL3Kin.v}\\text{ m/s}, \\ s = ${exL3Kin.s}\\text{ m}$`,
        numericValue: exL3Kin.s,
        numericUnit: 'm',
      },
      {
        id: 'l3-ex-nth',
        title: 'Distance in the 3rd Second',
        problem: 'A slider starts with $u = 2\\text{ m/s}$ and constant $a = 4\\text{ m/s}^2$. How far does it travel in the 3rd second?',
        steps: [
          {
            prompt: 'Use $s_{n^{th}} = u + \\frac{a}{2}(2n - 1)$ with $n = 3$',
            explanation: 'Substitute $u = 2, a = 4, n = 3$.',
            latex: 's_{3^{rd}} = 2 + \\frac{4}{2}(2(3) - 1) = 2 + 2(5)',
            result: `${exL3Nth} m`,
          },
        ],
        finalAnswer: `${exL3Nth} m`,
        numericValue: exL3Nth,
        numericUnit: 'm',
      },
    ],
    traps: [
      {
        id: 'l3-trap-1',
        wrong: 'You can use $s = ut + \\frac{1}{2}at^2$ in one shot for an entire metro trip (accelerate → cruise → brake).',
        correct: 'Split multi-phase motion into separate phases, each with its own constant acceleration.',
        why: 'Acceleration changes between phases; SUVAT formulas hold only while $a$ is constant.',
      },
      {
        id: 'l3-trap-2',
        wrong: 'Average velocity is always equal to average speed.',
        correct: 'Average speed uses total distance; average velocity uses net displacement.',
        why: 'If a robot drives $10\\text{ m}$ forward and $10\\text{ m}$ back, distance is $20\\text{ m}$ while displacement is $0\\text{ m}$.',
      },
      {
        id: 'l3-trap-3',
        wrong: 'Zero velocity means zero acceleration.',
        correct: 'A ball thrown straight up has $v = 0$ at the top while $a = g$ downward.',
        why: 'Acceleration is the rate of change of velocity, not velocity itself.',
      },
    ],
    practiceQuestions: [
      {
        id: 'l3-q1',
        chapterId: 'L3',
        type: 'numerical',
        difficulty: 'Easy',
        question: 'A delivery bot covers $150\\text{ m}$ in $25\\text{ s}$. What is its average speed?',
        correctValue: 150 / 25,
        unit: 'm/s',
        tolerancePct: 2,
        solutionExplanation: '$\\text{Average speed} = 150 / 25 = 6\\text{ m/s}$.',
      },
      {
        id: 'l3-q2',
        chapterId: 'L3',
        type: 'numerical',
        difficulty: 'Easy',
        question: 'Starting from rest ($u = 0$), a linear stage accelerates at $3\\text{ m/s}^2$ for $4\\text{ s}$. Find its displacement.',
        correctValue: kinematics1D(0, 3, 4).s,
        unit: 'm',
        tolerancePct: 2,
        solutionExplanation: '$s = 0 + \\frac{1}{2}(3)(4^2) = 24\\text{ m}$.',
      },
      {
        id: 'l3-q3',
        chapterId: 'L3',
        type: 'numerical',
        difficulty: 'Moderate',
        question: 'A cart moves at $12\\text{ m/s}$ and brakes uniformly at $-3\\text{ m/s}^2$ until it stops. How far does it travel before stopping?',
        correctValue: (12 * 12) / (2 * 3),
        unit: 'm',
        tolerancePct: 2,
        solutionExplanation: 'Use $v^2 = u^2 + 2as$: $0 = 12^2 + 2(-3)s \\implies s = 144 / 6 = 24\\text{ m}$.',
      },
      {
        id: 'l3-q4',
        chapterId: 'L3',
        type: 'numerical',
        difficulty: 'Moderate',
        question: 'A body starts from rest with $a = 6\\text{ m/s}^2$. Find the distance travelled in the 4th second.',
        correctValue: nthSecondDisplacement(0, 6, 4),
        unit: 'm',
        tolerancePct: 2,
        solutionExplanation: '$s_4 = 0 + \\frac{6}{2}(2\\times 4 - 1) = 3 \\times 7 = 21\\text{ m}$.',
      },
      {
        id: 'l3-q5',
        chapterId: 'L3',
        type: 'mcq',
        difficulty: 'Easy',
        question: 'What does the area under a velocity–time ($v$–$t$) graph represent?',
        options: [
          { text: 'Acceleration', isCorrect: false, explanation: 'Acceleration is the slope of the $v$–$t$ graph, not the area.' },
          { text: 'Displacement', isCorrect: true, explanation: 'Since $v = dx/dt$, integrating $\\int v\\,dt$ gives displacement.' },
          { text: 'Jerk', isCorrect: false, explanation: 'Jerk is the slope of the $a$–$t$ graph.' },
          { text: 'Change in acceleration', isCorrect: false, explanation: 'Area under $a$–$t$ gives change in velocity.' },
        ],
      },
      {
        id: 'l3-q6',
        chapterId: 'L3',
        type: 'mcq',
        difficulty: 'Easy',
        question: 'If jerk $j = 0$ throughout a motion, what must be true?',
        options: [
          { text: 'Velocity is zero', isCorrect: false, explanation: 'Zero jerk only means acceleration is constant, not zero velocity.' },
          { text: 'Acceleration is constant', isCorrect: true, explanation: 'Since $j = da/dt = 0$, acceleration does not change with time.' },
          { text: 'Displacement is zero', isCorrect: false, explanation: 'A body with constant acceleration keeps moving.' },
          { text: 'Speed is constant', isCorrect: false, explanation: 'Constant non-zero acceleration still changes speed.' },
        ],
      },
      {
        id: 'l3-q7',
        chapterId: 'L3',
        type: 'numerical',
        difficulty: 'Moderate',
        question: 'Position is given by $x(t) = 3t^2 + 2t$ (in metres). What is the instantaneous velocity at $t = 4\\text{ s}$?',
        correctValue: 6 * 4 + 2,
        unit: 'm/s',
        tolerancePct: 2,
        solutionExplanation: '$v(t) = dx/dt = 6t + 2$. At $t = 4\\text{ s}$, $v = 6(4) + 2 = 26\\text{ m/s}$.',
      },
      {
        id: 'l3-q8',
        chapterId: 'L3',
        type: 'short',
        difficulty: 'Easy',
        question: 'Why can you NOT use one constant-acceleration equation for a full metro trip between two stations?',
        modelAnswer:
          'A metro trip has distinct phases: positive acceleration leaving the station, zero-acceleration cruising, and negative acceleration braking. Because $a$ is not constant over the whole trip, you must split the trip into separate phases and apply the equations of motion to each phase individually.',
        checklist: [
          'Acceleration changes across phases (accelerate, cruise, brake).',
          'SUVAT equations require constant $a$.',
          'Must split into separate constant-acceleration phases.',
        ],
        explanation: 'This is one of the most common end-sem numerical mistakes.',
      },
      {
        id: 'l3-q9',
        chapterId: 'L3',
        type: 'numerical',
        difficulty: 'Difficult',
        question: 'A metro train accelerates from rest at $2\\text{ m/s}^2$ for $5\\text{ s}$, cruises at constant speed for $10\\text{ s}$, and brakes uniformly at $-2.5\\text{ m/s}^2$ to rest. Find total distance covered.',
        correctValue:
          kinematics1D(0, 2, 5).s +
          kinematics1D(0, 2, 5).v * 10 +
          kinematics1D(0, 2, 5).v ** 2 / (2 * 2.5),
        unit: 'm',
        tolerancePct: 2,
        solutionExplanation: 'Phase 1: $s_1 = \\frac{1}{2}(2)(25) = 25\\text{ m}$, $v_1 = 10\\text{ m/s}$. Phase 2: $s_2 = 10 \\times 10 = 100\\text{ m}$. Phase 3: $s_3 = 10^2 / (2\\times 2.5) = 20\\text{ m}$. Total $= 25 + 100 + 20 = 145\\text{ m}$.',
      },
      {
        id: 'l3-q10',
        chapterId: 'L3',
        type: 'numerical',
        difficulty: 'Difficult',
        question: 'A slider has variable acceleration $a(t) = 6t\\text{ m/s}^2$, starting at $x(0) = 0$ with $v(0) = 2\\text{ m/s}$. Find its position $x$ at $t = 3\\text{ s}$.',
        correctValue: 2 * 3 + 3 ** 3,
        unit: 'm',
        tolerancePct: 2,
        solutionExplanation: '$v(t) = 2 + \\int 6t\\,dt = 2 + 3t^2$. $x(t) = \\int (2 + 3t^2)\\,dt = 2t + t^3$. At $t = 3\\text{ s}$, $x = 6 + 27 = 33\\text{ m}$.',
      },
      {
        id: 'l3-q11',
        chapterId: 'L3',
        type: 'mcq',
        difficulty: 'Difficult',
        question: 'A body starts from rest ($u = 0$) with constant acceleration $a$. What is the ratio of distances covered during the 1st, 2nd, and 3rd seconds?',
        options: [
          { text: '$1 : 2 : 3$', isCorrect: false, explanation: 'That is the ratio of velocities at $t = 1, 2, 3\\text{ s}$, not single-second distances.' },
          { text: '$1 : 4 : 9$', isCorrect: false, explanation: 'That is the ratio of cumulative total distances after $1, 2, 3\\text{ s}$.' },
          { text: '$1 : 3 : 5$', isCorrect: true, explanation: 'From $s_{n^{th}} = \\frac{a}{2}(2n - 1)$, $n = 1, 2, 3$ gives odd numbers $1 : 3 : 5$.' },
          { text: '$1 : 1 : 1$', isCorrect: false, explanation: 'Equal distances occur only at zero acceleration.' },
        ],
      },
    ],
    summary: {
      takeaway:
        'Differentiate $x \\to v \\to a \\to j$; integrate back via graph areas. Use SUVAT equations only within a single constant-acceleration phase.',
      definitions: [
        'Distance = path length (scalar); Displacement = straight-line change (vector).',
        'Jerk $j = da/dt$; zero jerk means constant acceleration.',
      ],
      formulas: [
        { label: 'SUVAT', latex: 'v = u + at, \\ s = ut + \\tfrac{1}{2}at^2, \\ v^2 = u^2 + 2as' },
        { label: 'n-th second', latex: 's_{n^{th}} = u + \\frac{a}{2}(2n - 1)' },
      ],
    },
  },
  {
    id: 'L4',
    code: 'L4',
    title: 'Projectile, Relative & 2D Motion',
    shortTitle: 'Projectile & 2D Motion',
    unit: 'A',
    whyThisMatters:
      'Throwing or catching objects, drone flight in crosswinds, and autonomous vehicles tracking moving pedestrians all rely on splitting 2D motion into independent $x$ and $y$ axes and transforming velocities into the observer’s frame.',
    intuition: [
      'Gravity only pulls straight down—it never pulls sideways. So once a ball or robot payload leaves the launcher, its horizontal speed $u\\cos\\theta$ stays frozen while its vertical speed rises and falls like a ball tossed straight up.',
      'Because horizontal and vertical motions share only the clock time $t$, a high arc spends longer in the air while a flat throw flies faster horizontally. That is why $45^\\circ$ maximizes horizontal range $R$, while $\\theta$ and $90^\\circ - \\theta$ hit the exact same spot.',
      'Relative velocity simply asks: "What does A look like if I sit on B and pretend B is stationary?" Subtract B’s velocity vector from A’s: $\\vec v_{AB} = \\vec v_A - \\vec v_B$.',
    ],
    definitions: [
      {
        id: 'l4-proj',
        term: 'Projectile Motion',
        definition:
          '2D motion under gravity alone after launch (no air resistance, constant $g$). Horizontal ($a_x = 0$) and vertical ($a_y = -g$) motions are independent and share the same time $t$.',
      },
      {
        id: 'l4-rel',
        term: 'Relative Velocity',
        definition:
          'Motion depends on the observer’s frame. Velocity of A relative to B is $\\vec v_{AB} = \\vec v_A - \\vec v_B$.',
      },
    ],
    formulas: [
      {
        id: 'l4-f-xy',
        name: 'Projectile Coordinates & Trajectory',
        latex: 'x = (u\\cos\\theta)\\,t, \\qquad y = (u\\sin\\theta)\\,t - \\tfrac{1}{2}gt^2, \\qquad y = x\\tan\\theta - \\frac{gx^2}{2u^2\\cos^2\\theta}',
        symbols: [
          { symbol: '$u$', meaning: 'Launch speed', unit: 'm/s' },
          { symbol: '$\\theta$', meaning: 'Launch angle above horizontal', unit: 'deg or rad' },
          { symbol: '$g$', meaning: 'Acceleration due to gravity ($9.8\\text{ m/s}^2$)', unit: 'm/s²' },
          { symbol: '$x, y$', meaning: 'Horizontal and vertical positions at time $t$', unit: 'm' },
        ],
        whenApplies: 'Point projectile launched in uniform gravity with zero air resistance.',
        whenNotApplies: 'Fails when aerodynamic drag, wind, or lift is significant.',
        derivation:
          'Use $x = u_x t$ with $a_x = 0$ and $y = u_y t - \\frac{1}{2}gt^2$ with $a_y = -g$. Substitute $t = x/(u\\cos\\theta)$ into $y$ to eliminate $t$, producing a parabola.',
        dimensionalCheck: '$x\\tan\\theta$: $[\\text{L}]$; $\\frac{gx^2}{u^2}$: $[\\frac{\\text{L T}^{-2}\\cdot\\text{L}^2}{\\text{L}^2\\text{T}^{-2}}] = [\\text{L}]$.',
      },
      {
        id: 'l4-f-htr',
        name: 'Max Height, Time of Flight & Range',
        latex: 'H = \\frac{u^2\\sin^2\\theta}{2g}, \\qquad T = \\frac{2u\\sin\\theta}{g}, \\qquad R = \\frac{u^2\\sin 2\\theta}{g}',
        symbols: [
          { symbol: '$H$', meaning: 'Maximum height above launch level', unit: 'm' },
          { symbol: '$T$', meaning: 'Total time of flight (same launch & landing height)', unit: 's' },
          { symbol: '$R$', meaning: 'Horizontal range on level ground', unit: 'm' },
        ],
        whenApplies: 'Level ground (launch and landing at the same elevation $y = 0$), no air drag.',
        whenNotApplies: 'Do NOT use $T$ or $R$ formulas directly when launching from a cliff onto a lower level (solve $y(t) = -h$ instead).',
        derivation:
          'At top $v_y = 0 \\implies t_{top} = u\\sin\\theta/g$ and $0 = u_y^2 - 2gH \\implies H$. Symmetry gives $T = 2t_{top}$. Then $R = u_x T = (u\\cos\\theta)(2u\\sin\\theta/g) = u^2\\sin(2\\theta)/g$.',
        dimensionalCheck: '$[u^2/g] = [\\text{L}^2\\text{T}^{-2} / (\\text{L T}^{-2})] = [\\text{L}]$; $[u/g] = [\\text{T}]$.',
      },
      {
        id: 'l4-f-rel',
        name: 'Relative Velocity & 2D Constant Acceleration',
        latex: '\\vec v_{AB} = \\vec v_A - \\vec v_B, \\qquad v_x = u_x + a_x t, \\quad x = x_0 + u_x t + \\tfrac{1}{2}a_x t^2',
        symbols: [
          { symbol: '$\\vec v_{AB}$', meaning: 'Velocity of A as seen by observer B', unit: 'm/s' },
          { symbol: '$a_x, a_y$', meaning: 'Constant acceleration components', unit: 'm/s²' },
        ],
        whenApplies: 'Relative velocity applies to all frames; 2D SUVAT applies when $a_x$ and $a_y$ are constant.',
        whenNotApplies: 'Never add speeds scalar-wise when motions are at an angle—subtract/add vectors.',
        derivation:
          'Position vector of A relative to B is $\\vec r_{AB} = \\vec r_A - \\vec r_B$. Differentiating with respect to $t$ gives $\\vec v_{AB} = \\vec v_A - \\vec v_B$.',
        dimensionalCheck: 'All terms in $\\vec v_{AB}$ have units of velocity $[\\text{L T}^{-1}]$.',
      },
    ],
    extraNotes: [
      {
        title: 'Key Projectile Facts & Cricket Intuition',
        items: [
          'Maximum range occurs at $\\theta = 45^\\circ$: $R_{\\max} = u^2/g$.',
          'Complementary angles $\\theta$ and $(90^\\circ - \\theta)$ give the exact same horizontal range (e.g. $30^\\circ$ and $60^\\circ$).',
          'At the highest point, velocity is $u\\cos\\theta$ (purely horizontal, NOT zero!) and acceleration is $g$ downward (never zero).',
          'Cricket idea: a low, fast, flat throw arrives sooner (run-out, smaller $T$). A $45^\\circ$ throw needs the least launch speed for a given distance (routine return).',
          'Relative speed 1D: same direction → subtract ($25\\text{ m/s}$ and $20\\text{ m/s}$ east → $5\\text{ m/s}$ east); opposite directions → add.',
        ],
      },
    ],
    workedExamples: [
      {
        id: 'l4-ex-proj',
        title: 'Projectile $H, T, R$ and Complementary Angle Check',
        problem: 'A ball is launched at $u = 20\\text{ m/s}$ and $\\theta = 30^\\circ$ ($g = 9.8\\text{ m/s}^2$). Find $H$, $T$, and $R$, and verify $R$ at $60^\\circ$.',
        steps: [
          {
            prompt: 'Compute maximum height $H$',
            explanation: '$H = \\frac{u^2\\sin^2 30^\\circ}{2g} = \\frac{400 \\times 0.25}{19.6}$.',
            result: `$H \\approx ${roundTo(exL4Proj.H, 2)}\\text{ m}$`,
          },
          {
            prompt: 'Compute time of flight $T$',
            explanation: '$T = \\frac{2u\\sin 30^\\circ}{g} = \\frac{2(20)(0.5)}{9.8}$.',
            result: `$T \\approx ${roundTo(exL4Proj.T, 2)}\\text{ s}$`,
          },
          {
            prompt: 'Compute range $R$ at $30^\\circ$ and $60^\\circ$',
            explanation: '$R = \\frac{u^2\\sin 60^\\circ}{g}$ for $\\theta = 30^\\circ$, and $\\frac{u^2\\sin 120^\\circ}{g}$ for $\\theta = 60^\\circ$ — both give the same range!',
            result: `$R \\approx ${roundTo(exL4Proj.R, 2)}\\text{ m}$ (at $60^\\circ$: $${roundTo(exL4Proj60.R, 2)}\\text{ m}$)`,
          },
        ],
        finalAnswer: `$H \\approx ${roundTo(exL4Proj.H, 2)}\\text{ m}, \\ T \\approx ${roundTo(exL4Proj.T, 2)}\\text{ s}, \\ R \\approx ${roundTo(exL4Proj.R, 2)}\\text{ m}$`,
        numericValue: exL4Proj.R,
        numericUnit: 'm',
      },
      {
        id: 'l4-ex-boat',
        title: 'Boat Crossing a River',
        problem: 'A boat steers at $3\\text{ m/s}$ north across a river flowing at $4\\text{ m/s}$ east. Find its speed relative to the ground.',
        steps: [
          {
            prompt: 'Add the perpendicular velocity vectors $\\vec v_{\\text{ground}} = \\vec v_{\\text{boat}} + \\vec v_{\\text{river}}$',
            explanation: 'North ($3$) and East ($4$) are perpendicular, forming a 3–4–5 right triangle.',
            latex: 'v = \\sqrt{3^2 + 4^2}',
            result: `${exL4Boat.vGround} m/s`,
          },
        ],
        finalAnswer: `${exL4Boat.vGround} m/s (at $${roundTo(exL4Boat.driftAngleDeg, 1)}^\\circ$ east of north)`,
        numericValue: exL4Boat.vGround,
        numericUnit: 'm/s',
      },
    ],
    traps: [
      {
        id: 'l4-trap-1',
        wrong: 'At the highest point of a projectile, both velocity and acceleration are zero.',
        correct: 'At the top, $v_y = 0$, so speed is $u\\cos\\theta$ (horizontal), and acceleration is still $g$ downward.',
        why: 'Gravity never turns off mid-flight, and horizontal velocity is unchanged.',
      },
      {
        id: 'l4-trap-2',
        wrong: 'A $45^\\circ$ throw reaches the fielder in the shortest time.',
        correct: 'A low flat throw arrives in less time; $45^\\circ$ only maximizes range for a given launch speed.',
        why: 'Time of flight $T = 2u\\sin\\theta/g$ grows with $\\theta$.',
      },
      {
        id: 'l4-trap-3',
        wrong: 'For a boat crossing a river, $v_{AB} = v_A - v_B$ means subtract $4 - 3 = 1\\text{ m/s}$.',
        correct: 'Velocity relative to the ground adds the boat’s water-velocity and the river’s velocity as 2D vectors: $\\sqrt{3^2+4^2} = 5\\text{ m/s}$.',
        why: 'River current carries the boat sideways perpendicular to its heading.',
      },
    ],
    practiceQuestions: [
      {
        id: 'l4-q1',
        chapterId: 'L4',
        type: 'numerical',
        difficulty: 'Easy',
        question: 'A projectile is launched at $u = 19.6\\text{ m/s}$ at $\\theta = 45^\\circ$ ($g = 9.8\\text{ m/s}^2$). What is its maximum horizontal range $R_{\\max}$?',
        correctValue: projectileMetrics(19.6, 45).R,
        unit: 'm',
        tolerancePct: 2,
        solutionExplanation: '$R_{\\max} = u^2/g = 19.6^2 / 9.8 = 39.2\\text{ m}$.',
      },
      {
        id: 'l4-q2',
        chapterId: 'L4',
        type: 'numerical',
        difficulty: 'Easy',
        question: 'Car A moves east at $25\\text{ m/s}$ and Car B moves east at $20\\text{ m/s}$. What is the speed of A as seen from B?',
        correctValue: 25 - 20,
        unit: 'm/s',
        tolerancePct: 2,
        solutionExplanation: 'Same direction: $v_{AB} = v_A - v_B = 25 - 20 = 5\\text{ m/s}$ east.',
      },
      {
        id: 'l4-q3',
        chapterId: 'L4',
        type: 'numerical',
        difficulty: 'Moderate',
        question: 'A projectile is fired at $u = 29.4\\text{ m/s}$ at $\\theta = 30^\\circ$ ($g = 9.8\\text{ m/s}^2$). Find its total time of flight $T$.',
        correctValue: projectileMetrics(29.4, 30).T,
        unit: 's',
        tolerancePct: 2,
        solutionExplanation: '$T = \\frac{2u\\sin 30^\\circ}{g} = \\frac{2(29.4)(0.5)}{9.8} = 3\\text{ s}$.',
      },
      {
        id: 'l4-q4',
        chapterId: 'L4',
        type: 'numerical',
        difficulty: 'Moderate',
        question: 'For a projectile with $u = 28\\text{ m/s}$ and $\\theta = 60^\\circ$ ($g = 9.8\\text{ m/s}^2$), what is its speed at the very top of its trajectory?',
        correctValue: projectileMetrics(28, 60).ux,
        unit: 'm/s',
        tolerancePct: 2,
        solutionExplanation: 'At the top, $v_y = 0$, so speed equals $u\\cos 60^\\circ = 28 \\times 0.5 = 14\\text{ m/s}$.',
      },
      {
        id: 'l4-q5',
        chapterId: 'L4',
        type: 'mcq',
        difficulty: 'Easy',
        question: 'Which pair of launch angles gives the same horizontal range for the same launch speed on level ground?',
        options: [
          { text: '$25^\\circ$ and $55^\\circ$', isCorrect: false, explanation: '$25^\\circ + 55^\\circ = 80^\\circ \\ne 90^\\circ$.' },
          { text: '$30^\\circ$ and $60^\\circ$', isCorrect: true, explanation: 'Complementary angles $\\theta$ and $90^\\circ - \\theta$ share the same $\\sin(2\\theta)$ and hence the same range.' },
          { text: '$45^\\circ$ and $90^\\circ$', isCorrect: false, explanation: 'At $90^\\circ$ range is 0; at $45^\\circ$ range is maximum.' },
          { text: '$20^\\circ$ and $40^\\circ$', isCorrect: false, explanation: 'They are not complementary.' },
        ],
      },
      {
        id: 'l4-q6',
        chapterId: 'L4',
        type: 'mcq',
        difficulty: 'Easy',
        question: 'In projectile motion (no air resistance), what is the acceleration at the highest point?',
        options: [
          { text: '$0\\text{ m/s}^2$', isCorrect: false, explanation: 'Velocity vertically is 0, not acceleration.' },
          { text: '$g$ downward', isCorrect: true, explanation: 'Gravity acts continuously downward at $g$ throughout the flight.' },
          { text: '$g$ upward', isCorrect: false, explanation: 'Gravity always pulls downward.' },
          { text: '$g\\cos\\theta$ horizontal', isCorrect: false, explanation: 'There is zero horizontal acceleration ($a_x = 0$).' },
        ],
      },
      {
        id: 'l4-q7',
        chapterId: 'L4',
        type: 'numerical',
        difficulty: 'Moderate',
        question: 'A drone flies north at $5\\text{ m/s}$ relative to the air while wind blows east at $12\\text{ m/s}$. What is the drone’s ground speed?',
        correctValue: boatRiverVelocity(5, 12).vGround,
        unit: 'm/s',
        tolerancePct: 2,
        solutionExplanation: '$v = \\sqrt{5^2 + 12^2} = \\sqrt{169} = 13\\text{ m/s}$.',
      },
      {
        id: 'l4-q8',
        chapterId: 'L4',
        type: 'short',
        difficulty: 'Moderate',
        question: 'Why does a cricket fielder throw flat for a run-out, but around $45^\\circ$ for a routine long return?',
        modelAnswer:
          'A low, flat throw has a small angle $\\theta$, so time of flight $T = 2u\\sin\\theta/g$ is short and the ball arrives quickly for a run-out. A $45^\\circ$ throw maximizes range $R = u^2\\sin 2\\theta/g$, so it needs the smallest launch speed (least effort) to cover a given distance.',
        checklist: [
          'Flat throw minimizes time of flight $T$ (small $\\sin\\theta$).',
          '$45^\\circ$ maximizes range $R$ for a given speed (least effort).',
        ],
        explanation: 'Connects the $T$ and $R$ formulas to real trade-offs between speed of arrival and launch energy.',
      },
      {
        id: 'l4-q9',
        chapterId: 'L4',
        type: 'numerical',
        difficulty: 'Difficult',
        question: 'A delivery drone drops a package horizontally at $u = 15\\text{ m/s}$ from a cliff $h = 20\\text{ m}$ high ($g = 9.8\\text{ m/s}^2$). How far horizontally from the base does it land?',
        correctValue: 15 * Math.sqrt((2 * 20) / 9.8),
        unit: 'm',
        tolerancePct: 2,
        solutionExplanation: 'Time to fall $20\\text{ m}$ is $t = \\sqrt{2h/g} = \\sqrt{40/9.8} \\approx 2.020\\text{ s}$. Horizontal distance $x = u_x t = 15 \\times 2.020 \\approx 30.30\\text{ m}$.',
      },
      {
        id: 'l4-q10',
        chapterId: 'L4',
        type: 'numerical',
        difficulty: 'Difficult',
        question: 'At what launch angle $\\theta$ (between $0^\\circ$ and $90^\\circ$) is a projectile’s horizontal range $R$ equal to $3$ times its maximum height $H$?',
        correctValue: (Math.atan(4 / 3) * 180) / Math.PI,
        unit: 'deg',
        tolerancePct: 2,
        solutionExplanation: '$R = 3H \\implies \\frac{u^2(2\\sin\\theta\\cos\\theta)}{g} = 3\\frac{u^2\\sin^2\\theta}{2g} \\implies \\tan\\theta = \\frac{4}{3} \\implies \\theta \\approx 53.13^\\circ$.',
      },
      {
        id: 'l4-q11',
        chapterId: 'L4',
        type: 'numerical',
        difficulty: 'Difficult',
        question: 'A boat with still-water speed $5\\text{ m/s}$ must cross straight north across a river flowing east at $3\\text{ m/s}$ with ZERO downstream drift. At what angle west of north must it steer?',
        correctValue: (Math.asin(3 / 5) * 180) / Math.PI,
        unit: 'deg',
        tolerancePct: 2,
        solutionExplanation: 'To cancel the $3\\text{ m/s}$ east current, $v_{\\text{boat}}\\sin\\theta = v_{\\text{river}} \\implies \\sin\\theta = 3/5 = 0.6 \\implies \\theta \\approx 36.87^\\circ$ west of north.',
      },
    ],
    summary: {
      takeaway:
        'Split 2D projectiles into $a_x = 0$ and $a_y = -g$ sharing time $t$. Complementary angles give equal range; $45^\\circ$ gives $R_{\\max} = u^2/g$. Relative velocity subtracts vectors: $\\vec v_{AB} = \\vec v_A - \\vec v_B$.',
      definitions: [
        'Horizontal and vertical projectile motions are independent.',
        'Relative velocity $\\vec v_{AB} = \\vec v_A - \\vec v_B$.',
      ],
      formulas: [
        { label: 'H, T, R', latex: 'H = \\frac{u^2\\sin^2\\theta}{2g}, \\ T = \\frac{2u\\sin\\theta}{g}, \\ R = \\frac{u^2\\sin 2\\theta}{g}' },
        { label: 'Trajectory', latex: 'y = x\\tan\\theta - \\frac{gx^2}{2u^2\\cos^2\\theta}' },
      ],
    },
  },
];
