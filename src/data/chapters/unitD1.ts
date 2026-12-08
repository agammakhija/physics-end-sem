import { ChapterData } from '../../types/course';
import {
  beltPulleyOutputRpm,
  classifyFourBar,
  compoundGearTrain,
  kutzbachDOF,
  simpleGearTrain,
} from '../../utils/physics';

const exL15FourBar = kutzbachDOF(4, 4, 0);
const exL15Diag1 = kutzbachDOF(5, 6, 0);
const exL15Diag2 = kutzbachDOF(6, 8, 0);

const exL17Case1 = classifyFourBar([20, 45, 35, 50], 0);
const exL17Case2 = classifyFourBar([20, 30, 40, 50], 0);
const exL17Case3 = classifyFourBar([30, 60, 80, 70], 2);

const exL18Belt = beltPulleyOutputRpm(600, 100, 250);
const exL19Simple = simpleGearTrain([20, 60], 1200, 5);
const exL19Compound = compoundGearTrain(20, 60, 15, 45, 900, 10);

export const UNIT_D1_CHAPTERS: ChapterData[] = [
  {
    id: 'L15',
    code: 'L15',
    title: 'Mechanisms: Links, Joints & Pairs',
    shortTitle: 'Links, Joints & Pairs',
    unit: 'D',
    whyThisMatters:
      'Every robot arm, gripper, suspension, and walking leg is built out of links connected by joints. Knowing whether a joint has surface contact (lower pair) or point/line contact (higher pair) tells you its load capacity, wear, and degrees of freedom.',
    intuition: [
      'A single rigid bar floating free cannot guide motion on its own—you connect bars with joints (kinematic pairs) to block unwanted directions and allow only the motion you want.',
      'Hold a door hinge: the pin fills a cylindrical sleeve, touching over a whole surface (a lower pair). Now picture a gear tooth touching another tooth along a thin line, or a wheel touching the ground at one spot (a higher pair).',
      'Fix one link of a closed chain to the table and you get a mechanism (like windscreen wipers). Bolt motors, sensors, a wrist, and a gripper onto an open chain and you get a robotic manipulator.',
    ],
    definitions: [
      {
        id: 'l15-mechanics',
        term: 'Mechanics',
        definition: 'The branch of physics studying bodies at rest or in motion under the action of forces.',
      },
      {
        id: 'l15-rigid',
        term: 'Rigid Body',
        definition: 'A body in which the distance between any two internal points never changes.',
      },
      {
        id: 'l15-link',
        term: 'Link (Binary, Ternary, Quaternary)',
        definition:
          'A resistant member that transmits motion or force. Classified by number of connections: binary (2 joints), ternary (3), quaternary (4). By nature: rigid, flexible (belt, chain), or fluid.',
      },
      {
        id: 'l15-joint',
        term: 'Joint & Kinematic Pair',
        definition:
          'A joint is a connection allowing some relative motions and blocking others. A kinematic pair consists of two links joined so their relative motion is constrained.',
      },
      {
        id: 'l15-lower',
        term: 'Lower Pair',
        definition:
          'A kinematic pair with SURFACE (area) contact between the two links (e.g. pin in a bearing, slider in a guide).',
        examNote: 'Even if a pin joint is drawn as a dot on a schematic, physically it has cylindrical surface contact, so it is a LOWER pair!',
      },
      {
        id: 'l15-higher',
        term: 'Higher Pair',
        definition:
          'A kinematic pair with POINT or LINE contact between the two links (e.g. wheel on road, cam and follower, meshing gear teeth).',
      },
      {
        id: 'l15-chain',
        term: 'Kinematic Chain & Mechanism',
        definition:
          'A kinematic chain is a set of links joined by pairs so they can move relative to one another. A mechanism is a kinematic chain with ONE link fixed, built to transmit or transform motion.',
      },
      {
        id: 'l15-manipulator',
        term: 'Manipulator',
        definition:
          'A system of links and joints that positions and orients a tool or end-effector in a workspace. Its 7 parts: links, joints, actuators, wrist, end-effector, controller, and sensors.',
      },
    ],
    formulas: [
      {
        id: 'l15-f-screw',
        name: 'Screw Pair (Helical) Pitch Relation',
        latex: '\\Delta s = \\left(\\frac{p}{2\\pi}\\right)\\Delta\\theta',
        symbols: [
          { symbol: '$\\Delta s$', meaning: 'Axial linear travel along screw', unit: 'm' },
          { symbol: '$p$', meaning: 'Thread lead (distance per 1 full turn)', unit: 'm' },
          { symbol: '$\\Delta\\theta$', meaning: 'Angular rotation of screw', unit: 'rad' },
        ],
        whenApplies: 'Helical (screw) lower pair where rotation and translation are mechanically coupled.',
        whenNotApplies: 'Not for a cylindrical pair (where rotation and sliding are independent, giving 2 DOF instead of 1).',
        derivation: 'One full turn ($\\Delta\\theta = 2\\pi\\text{ rad}$) advances the nut by one lead $p$, so travel scales linearly as $(p/2\\pi)\\Delta\\theta$.',
        dimensionalCheck: '$[p/2\\pi]\\cdot[\\text{rad}] = [\\text{L}]$ = m.',
      },
    ],
    extraTables: [
      {
        title: 'The Six Lower Pairs (3D Degrees of Freedom)',
        headers: ['Joint', 'Allowed Motion', '3D DOF'],
        rows: [
          ['Revolute (R)', 'Rotation about one axis', '1'],
          ['Prismatic (P)', 'Sliding along one axis', '1'],
          ['Screw (H)', 'Rotation + translation linked by lead: $\\Delta s = (p/2\\pi)\\Delta\\theta$', '1'],
          ['Cylindrical (C)', 'Independent rotation + sliding on the same axis', '2'],
          ['Spherical (S)', 'Rotation about all 3 axes, no sliding (ball-and-socket)', '3'],
          ['Planar / flat (E)', '2 sliding directions + rotation about the normal', '3'],
        ],
        note: 'Important takeaway from notes.md: Lower pairs do NOT all have the same DOF! They range from 1 to 3 DOF.',
      },
    ],
    workedExamples: [
      {
        id: 'l15-ex-screw',
        title: 'Screw Pair Travel',
        problem: 'A lead-screw joint has lead $p = 6\\text{ mm}$ per revolution. How far does the carriage advance when the motor rotates by $\\Delta\\theta = 5\\pi\\text{ rad}$?',
        steps: [
          {
            prompt: 'Convert or plug directly into $\\Delta s = (p/2\\pi)\\Delta\\theta$',
            explanation: '$5\\pi\\text{ rad}$ is $2.5$ revolutions.',
            latex: '\\Delta s = \\frac{6\\text{ mm}}{2\\pi} \\times 5\\pi = 6 \\times 2.5',
            result: `${(6 / (2 * Math.PI)) * 5 * Math.PI} mm`,
          },
        ],
        finalAnswer: `${(6 / (2 * Math.PI)) * 5 * Math.PI} mm`,
        numericValue: (6 / (2 * Math.PI)) * 5 * Math.PI,
        numericUnit: 'mm',
      },
      {
        id: 'l15-ex-classify',
        title: 'Classify Pairs in a Cam–Follower + Guide Mechanism',
        problem: 'A disc cam rotates on a frame pin and pushes a flat-faced follower sliding inside a linear guide. Classify every pair as lower or higher.',
        steps: [
          {
            prompt: 'Cam–to–frame pin joint',
            explanation: 'Pin rotates inside a bearing hole (cylindrical surface contact).',
            result: 'Lower pair (Revolute, R)',
          },
          {
            prompt: 'Follower–to–guide sleeve',
            explanation: 'Slider moves in a straight sleeve (flat/cylindrical surface contact).',
            result: 'Lower pair (Prismatic, P)',
          },
          {
            prompt: 'Cam profile–to–follower face',
            explanation: 'Curved cam touches follower along a line (or point in 2D).',
            result: 'Higher pair',
          },
        ],
        finalAnswer: 'Cam-frame = Lower (R); Follower-guide = Lower (P); Cam-follower = Higher',
      },
    ],
    traps: [
      {
        id: 'l15-trap-1',
        wrong: 'A pin joint is drawn as a dot on paper, so it has point contact and is a higher pair.',
        correct: 'A pin joint is a LOWER pair because physically it is a cylinder inside a bearing bore (surface contact).',
        why: 'Always classify by physical 3D contact geometry, not by the 2D schematic dot!',
      },
      {
        id: 'l15-trap-2',
        wrong: 'All lower pairs have 1 degree of freedom.',
        correct: 'Lower pairs have 1 DOF (R, P, H), 2 DOF (Cylindrical), or 3 DOF (Spherical, Planar).',
        why: 'Surface contact can allow 1, 2, or 3 independent motions depending on geometry.',
      },
    ],
    practiceQuestions: [
      {
        id: 'l15-q1',
        chapterId: 'L15',
        type: 'mcq',
        difficulty: 'Easy',
        question: 'Which of the following is a HIGHER pair?',
        options: [
          { text: 'Pin in a door hinge', isCorrect: false, explanation: 'A hinge pin has cylindrical surface contact (lower pair).' },
          { text: 'Piston sliding in a cylinder', isCorrect: false, explanation: 'A piston has cylindrical surface contact (lower pair).' },
          { text: 'Two meshing gear teeth', isCorrect: true, explanation: 'Gear teeth touch along a line/point, making it a higher pair.' },
          { text: 'Lead screw and nut', isCorrect: false, explanation: 'Threads touch over helical surfaces (lower pair).' },
        ],
      },
      {
        id: 'l15-q2',
        chapterId: 'L15',
        type: 'mcq',
        difficulty: 'Easy',
        question: 'Which lower pair has 2 degrees of freedom in 3D?',
        options: [
          { text: 'Revolute (R)', isCorrect: false, explanation: 'Revolute allows only 1 rotation (1 DOF).' },
          { text: 'Screw (H)', isCorrect: false, explanation: 'Screw links rotation and translation, leaving 1 DOF.' },
          { text: 'Cylindrical (C)', isCorrect: true, explanation: 'Cylindrical allows independent rotation and sliding along the same axis (2 DOF).' },
          { text: 'Spherical (S)', isCorrect: false, explanation: 'Spherical allows 3 rotations (3 DOF).' },
        ],
      },
      {
        id: 'l15-q3',
        chapterId: 'L15',
        type: 'mcq',
        difficulty: 'Easy',
        question: 'What turns a kinematic chain into a mechanism?',
        options: [
          { text: 'Adding a motor', isCorrect: false, explanation: 'A kinematic chain becomes a mechanism by fixing one link, even before adding actuators.' },
          { text: 'Fixing one link as the frame', isCorrect: true, explanation: 'A mechanism is a kinematic chain with one link fixed.' },
          { text: 'Replacing all lower pairs with gears', isCorrect: false, explanation: 'Linkages with only lower pairs are still mechanisms.' },
          { text: 'Adding a gripper', isCorrect: false, explanation: 'That turns it toward a manipulator.' },
        ],
      },
      {
        id: 'l15-q4',
        chapterId: 'L15',
        type: 'numerical',
        difficulty: 'Moderate',
        question: 'A screw pair (H) has lead $p = 8\\text{ mm}$. How many mm does it translate when rotated by $\\Delta\\theta = 3\\pi\\text{ rad}$?',
        correctValue: (8 / (2 * Math.PI)) * 3 * Math.PI,
        unit: 'mm',
        tolerancePct: 2,
        solutionExplanation: '$\\Delta s = (8 / 2\\pi) \\times 3\\pi = 4 \\times 3 = 12\\text{ mm}$.',
      },
      {
        id: 'l15-q5',
        chapterId: 'L15',
        type: 'numerical',
        difficulty: 'Easy',
        question: 'How many independent rotations does a spherical (ball-and-socket) lower pair allow?',
        correctValue: 3,
        unit: 'DOF',
        tolerancePct: 0.1,
        solutionExplanation: 'A spherical joint (S) allows rotation about all 3 axes and zero sliding → 3 DOF.',
      },
      {
        id: 'l15-q6',
        chapterId: 'L15',
        type: 'mcq',
        difficulty: 'Moderate',
        question: 'A link that connects to 3 separate joints is called a:',
        options: [
          { text: 'Binary link', isCorrect: false, explanation: 'Binary has 2 joints.' },
          { text: 'Ternary link', isCorrect: true, explanation: 'Binary = 2, Ternary = 3, Quaternary = 4 connections.' },
          { text: 'Quaternary link', isCorrect: false, explanation: 'Quaternary has 4 joints.' },
          { text: 'Higher pair', isCorrect: false, explanation: 'Pairs are connections between links, not links themselves.' },
        ],
      },
      {
        id: 'l15-q7',
        chapterId: 'L15',
        type: 'mcq',
        difficulty: 'Moderate',
        question: 'Why does a screw pair (H) have 1 DOF while a cylindrical pair (C) has 2 DOF?',
        options: [
          { text: 'Screw has point contact', isCorrect: false, explanation: 'Both are lower pairs with surface contact.' },
          { text: 'Screw threads couple translation to rotation via $\\Delta s = (p/2\\pi)\\Delta\\theta$', isCorrect: true, explanation: 'Because translation is forced by rotation, only 1 independent coordinate remains.' },
          { text: 'Cylindrical pairs allow 2 perpendicular rotations', isCorrect: false, explanation: 'Cylindrical allows 1 rotation + 1 slide along the same axis.' },
          { text: 'Screw pairs are fixed to the ground', isCorrect: false, explanation: 'Any joint can join moving links.' },
        ],
      },
      {
        id: 'l15-q8',
        chapterId: 'L15',
        type: 'short',
        difficulty: 'Easy',
        question: 'Distinguish between a lower pair and a higher pair with two examples each, and state the pin-joint diagram trap.',
        modelAnswer:
          'A lower pair has surface contact between two links (e.g. pin in a bearing, slider in a guide). A higher pair has point or line contact (e.g. cam and follower, meshing gear teeth, wheel on road). Trap: a pin joint is drawn as a dot on diagrams, but it is still a lower pair because physically it has cylindrical surface contact.',
        checklist: [
          'Lower pair = surface contact + 2 examples.',
          'Higher pair = point or line contact + 2 examples.',
          'Pin drawn as a dot is still a lower pair.',
        ],
        explanation: 'Directly tests a top-priority word-perfect definition and trap from notes.md.',
      },
      {
        id: 'l15-q9',
        chapterId: 'L15',
        type: 'numerical',
        difficulty: 'Difficult',
        question: 'A screw-driven Z-stage (pair H, lead $p = 5\\text{ mm}$) rotates at $120\\text{ rpm}$ for $3\\text{ s}$. Find the total axial translation $\\Delta s$ in mm.',
        correctValue: 5 * (120 / 60) * 3,
        unit: 'mm',
        tolerancePct: 2,
        solutionExplanation: 'Speed $= 120/60 = 2\\text{ rev/s}$, so in $3\\text{ s}$ it makes $6$ turns ($\\Delta\\theta = 12\\pi\\text{ rad}$). $\\Delta s = (5/2\\pi)(12\\pi) = 30\\text{ mm}$.',
      },
      {
        id: 'l15-q10',
        chapterId: 'L15',
        type: 'mcq',
        difficulty: 'Difficult',
        question: 'A robot wrist uses a Revolute (R), a Cylindrical (C), and a Spherical (S) lower pair in series. What is the sum of their individual 3D joint DOFs?',
        options: [
          { text: '3 DOF', isCorrect: false, explanation: 'Only 1-DOF joints sum to 3.' },
          { text: '5 DOF', isCorrect: false, explanation: 'Check spherical (3) and cylindrical (2).' },
          { text: '6 DOF', isCorrect: true, explanation: 'From the 6-lower-pairs table: R = 1, C = 2, S = 3 → $1 + 2 + 3 = 6$ DOF.' },
          { text: '9 DOF', isCorrect: false, explanation: 'No lower pair exceeds 3 DOF.' },
        ],
      },
      {
        id: 'l15-q11',
        chapterId: 'L15',
        type: 'mcq',
        difficulty: 'Difficult',
        question: 'Which statement explains why a planar (E) lower pair has 3 DOF while a cylindrical (C) lower pair has 2 DOF?',
        options: [
          { text: 'E has point contact while C has line contact', isCorrect: false, explanation: 'Both are lower pairs with surface contact.' },
          { text: 'E permits 2 perpendicular slides + 1 normal rotation on a flat surface; C permits only 1 slide + 1 rotation on one axis', isCorrect: true, explanation: 'Flat-plane contact constrains out-of-plane translation and 2 tilts, leaving 3 DOF; a shaft-in-sleeve constrains 4 motions, leaving 2 DOF.' },
          { text: 'E allows 3 independent rotations', isCorrect: false, explanation: '3 independent rotations belong to a Spherical (S) pair.' },
          { text: 'C is a higher pair', isCorrect: false, explanation: 'Cylindrical is a lower pair.' },
        ],
      },
    ],
    summary: {
      takeaway:
        'Classify pairs by physical contact: surface = lower pair (1–3 DOF across R, P, H, C, S, E); point/line = higher pair. Fix one link of a chain to make a mechanism.',
      definitions: [
        'Lower pair: surface contact; Higher pair: point/line contact.',
        'Manipulator = links, joints, actuators, wrist, end-effector, controller, sensors.',
      ],
      formulas: [{ label: 'Screw lead', latex: '\\Delta s = \\left(\\frac{p}{2\\pi}\\right)\\Delta\\theta' }],
    },
  },
  {
    id: 'L15-16',
    code: 'L15–16',
    title: 'Degrees of Freedom and Mobility',
    shortTitle: 'DOF & Mobility',
    unit: 'D',
    whyThisMatters:
      'Before machining a robot gripper or walking leg, you MUST calculate its mobility $M$. If $M = 1$, a single motor drives the whole mechanism predictably; if $M = 0$, you accidentally built a welded truss that cannot move!',
    intuition: [
      'Take a flat ruler on a desk: you need 3 numbers to lock it down—$(x, y)$ position and tilt angle $\\theta$. So every free planar link starts with 3 DOF.',
      'Fixing 1 link to the desk removes its 3 DOF, leaving $3(n - 1)$ raw DOF for the remaining $(n - 1)$ moving links. Each pin or slider joint steals 2 DOF (leaving 1), while each gear/cam higher pair steals only 1 DOF.',
      'If $k$ links share the SAME pin, think of joining link 1 to link 2, then link 3 to that pin, and so on—that takes $k - 1$ binary joints, never $k$!',
    ],
    definitions: [
      {
        id: 'l16-dof',
        term: 'Degree of Freedom (DOF)',
        definition: 'The number of independent coordinates needed to uniquely specify the configuration of a body or mechanism.',
      },
      {
        id: 'l16-free',
        term: 'Free Rigid Body DOF (2D vs 3D)',
        definition:
          'A free rigid body has 3 DOF in a plane ($x, y$, rotation) and 6 DOF in 3D space (3 translations + 3 rotations). Remaining DOF = initial DOF − independent constraints.',
      },
      {
        id: 'l16-constraints',
        term: 'Planar Joint Constraints',
        definition:
          'A planar lower pair (R or P) imposes 2 constraints (leaving 1 DOF). A planar higher pair imposes 1 constraint (leaving 2 DOF).',
      },
      {
        id: 'l16-m-meaning',
        term: 'Physical Meaning of $M > 0, M = 0, M < 0$',
        definition:
          '$M > 0$: a mechanism with $M$ independent inputs. $M = 0$: a rigid structure (truss). $M < 0$: a statically indeterminate structure with redundant constraints—its real physical DOF is still 0 (negative physical DOF does not exist).',
      },
    ],
    formulas: [
      {
        id: 'l16-f-kutzbach',
        name: 'Grübler–Kutzbach Mobility Equation (Planar)',
        latex: 'M = 3(n - 1) - 2J_1 - J_2',
        symbols: [
          { symbol: '$M$', meaning: 'Planar mobility (number of independent inputs)', unit: 'dimensionless' },
          { symbol: '$n$', meaning: 'Total number of links INCLUDING the fixed frame link', unit: 'count' },
          { symbol: '$J_1$', meaning: 'Number of 1-DOF lower pairs (counting $k-1$ at shared pins)', unit: 'count' },
          { symbol: '$J_2$', meaning: 'Number of 2-DOF higher pairs', unit: 'count' },
        ],
        whenApplies: 'Planar mechanisms with rigid links and standard lower/higher pairs.',
        whenNotApplies: 'Special redundant geometry (e.g. parallel equal-length links or redundant diagonals) can still move even if $M \\le 0$; use 3D Kutzbach $6(n-1) - \\sum$ for spatial arms.',
        derivation:
          'Each of the $(n-1)$ moving links starts with 3 planar DOF, giving $3(n-1)$. Each $J_1$ pair removes 2 DOF; each $J_2$ pair removes 1 DOF.',
        dimensionalCheck: 'All terms are dimensionless integer counts.',
      },
      {
        id: 'l16-f-pinrule',
        name: 'Shared Pin Counting Rule',
        latex: 'J_1\\text{ at a }k\\text{-link pin} = k - 1',
        symbols: [
          { symbol: '$k$', meaning: 'Number of links meeting at the same pin joint', unit: 'count' },
        ],
        whenApplies: 'Whenever 3 or more links share a single hinge pin (e.g. a braced four-bar with a diagonal).',
        whenNotApplies: 'If two links do NOT have a pin at their crossing point (e.g. X-bracing passing behind each other), there is NO joint at the crossing.',
        derivation:
          'To connect $k$ links together at one point, link 1 joins link 2 (1 joint), then link 3 joins the pin (2nd joint), …, requiring $k - 1$ binary joints.',
        dimensionalCheck: 'Dimensionless joint count.',
      },
    ],
    extraTables: [
      {
        title: 'Standard Mobility Answers (from notes.md)',
        headers: ['System', '$n$', '$J_1$', '$J_2$', '$M$'],
        rows: [
          ['Triangle (3 links, 3 pins)', '3', '3', '0', '0 (rigid)'],
          ['Two-link arm (ground + 2 links, 2 pins)', '3', '2', '0', '2'],
          ['Four-bar', '4', '4', '0', '1'],
          ['Slider-crank ($3\\text{R} + 1\\text{P}$)', '4', '4', '0', '1'],
          ['Five-bar', '5', '5', '0', '2'],
          ['Wheel on ground (sliding allowed)', '2', '0', '1', '2'],
          ['Four-bar + 1 diagonal', '5', '6', '0', '0'],
          ['Four-bar + 2 diagonals', '6', '8', '0', '$-1$ (real DOF 0)'],
        ],
        note: 'Pure rolling without slipping adds one constraint, so the wheel has $M = 1$.',
      },
    ],
    workedExamples: [
      {
        id: 'l16-ex-4bar',
        title: 'Four-Bar & Slider-Crank Mobility',
        problem: 'Verify the mobility $M$ of a four-bar linkage ($n = 4, J_1 = 4, J_2 = 0$).',
        steps: [
          {
            prompt: 'Count $n$ including the ground link',
            explanation: 'Frame (1) + crank (2) + coupler (3) + follower (4) gives $n = 4$.',
            result: '$n = 4, \\ J_1 = 4, \\ J_2 = 0$',
          },
          {
            prompt: 'Apply $M = 3(n-1) - 2J_1 - J_2$',
            explanation: '$M = 3(4 - 1) - 2(4) - 0 = 9 - 8$.',
            result: `$M = ${exL15FourBar.M}$ (1 input drives the entire mechanism)`,
          },
        ],
        finalAnswer: `$M = ${exL15FourBar.M}$`,
        numericValue: exL15FourBar.M,
        numericUnit: 'DOF',
      },
      {
        id: 'l16-ex-braced',
        title: 'Four-Bar Braced with 1 and 2 Diagonals',
        problem: 'Find $M$ when you add (a) 1 diagonal link and (b) 2 non-pinned crossing diagonal links to a four-bar.',
        steps: [
          {
            prompt: '(a) 1 diagonal connects two opposite corners',
            explanation: '$n = 5$ links. At two corners, 3 links meet ($J_1 = 3-1 = 2$ each); at the other two corners, 2 links meet ($J_1 = 1$ each). Total $J_1 = 2+2+1+1 = 6$.',
            latex: 'M = 3(5 - 1) - 2(6) = 12 - 12',
            result: `$M = ${exL15Diag1.M}$ (rigid)`,
          },
          {
            prompt: '(b) Add a 2nd diagonal across the other two corners',
            explanation: '$n = 6$ links. Now all 4 corners have 3 links ($J_1 = 2$ each), so $J_1 = 8$.',
            latex: 'M = 3(6 - 1) - 2(8) = 15 - 16',
            result: `$M = ${exL15Diag2.M}$ (real DOF = ${exL15Diag2.realDOF}, indeterminate)`,
          },
        ],
        finalAnswer: `(a) $M = ${exL15Diag1.M}$; (b) $M = ${exL15Diag2.M}$ (real physical DOF = 0)`,
        numericValue: exL15Diag2.M,
        numericUnit: 'DOF',
      },
    ],
    traps: [
      {
        id: 'l16-trap-1',
        wrong: 'If Kutzbach gives $M = -1$, the mechanism has a negative physical degree of freedom.',
        correct: '$M < 0$ means a statically indeterminate structure with redundant constraints; the real DOF is still 0.',
        why: 'You cannot have fewer than zero ways to move!',
      },
      {
        id: 'l16-trap-2',
        wrong: 'Forget to count the fixed frame link in $n$, or count a 3-link pin as 1 joint.',
        correct: '$n$ MUST include the fixed ground link, and $k$ links on one pin count as $J_1 = k - 1$ lower pairs.',
        why: 'Omitting the ground link undercounts $3(n-1)$ by 3.',
      },
    ],
    practiceQuestions: [
      {
        id: 'l16-q1',
        chapterId: 'L15-16',
        type: 'numerical',
        difficulty: 'Easy',
        question: 'Calculate the mobility $M$ of a five-bar planar linkage ($n = 5$ links including frame, $J_1 = 5$ revolute joints, $J_2 = 0$).',
        correctValue: kutzbachDOF(5, 5, 0).M,
        unit: 'DOF',
        tolerancePct: 0.1,
        solutionExplanation: '$M = 3(5 - 1) - 2(5) = 12 - 10 = 2$. Two motor inputs are needed.',
      },
      {
        id: 'l16-q2',
        chapterId: 'L15-16',
        type: 'numerical',
        difficulty: 'Easy',
        question: 'A planar triangle frame has $3$ links joined by $3$ pin joints. Find $M$.',
        correctValue: kutzbachDOF(3, 3, 0).M,
        unit: 'DOF',
        tolerancePct: 0.1,
        solutionExplanation: '$M = 3(3 - 1) - 2(3) = 6 - 6 = 0$ (rigid structure).',
      },
      {
        id: 'l16-q3',
        chapterId: 'L15-16',
        type: 'numerical',
        difficulty: 'Moderate',
        question: 'A cam-and-follower mechanism has $n = 3$ links (frame, cam, follower), $J_1 = 2$ lower pairs, and $J_2 = 1$ higher pair (cam-to-follower). Find $M$.',
        correctValue: kutzbachDOF(3, 2, 1).M,
        unit: 'DOF',
        tolerancePct: 0.1,
        solutionExplanation: '$M = 3(3 - 1) - 2(2) - 1 = 6 - 4 - 1 = 1$.',
      },
      {
        id: 'l16-q4',
        chapterId: 'L15-16',
        type: 'numerical',
        difficulty: 'Moderate',
        question: 'Four links meet at a single shared hinge pin. How many binary lower pairs $J_1$ does this pin contribute?',
        correctValue: 4 - 1,
        unit: 'pairs',
        tolerancePct: 0.1,
        solutionExplanation: 'By the counting rule $J_1 = k - 1 = 4 - 1 = 3$.',
      },
      {
        id: 'l16-q5',
        chapterId: 'L15-16',
        type: 'numerical',
        difficulty: 'Moderate',
        question: 'A wheel rests on the ground ($n = 2$, $J_1 = 0$, $J_2 = 1$) with sliding allowed. What is $M$?',
        correctValue: kutzbachDOF(2, 0, 1).M,
        unit: 'DOF',
        tolerancePct: 0.1,
        solutionExplanation: '$M = 3(2 - 1) - 2(0) - 1 = 2$ (can roll and slide independently; pure rolling adds 1 constraint to make $M=1$).',
      },
      {
        id: 'l16-q6',
        chapterId: 'L15-16',
        type: 'mcq',
        difficulty: 'Easy',
        question: 'How many degrees of freedom does a free rigid body have in a plane vs in 3D space?',
        options: [
          { text: '2 in a plane, 3 in space', isCorrect: false, explanation: 'In a plane rotation adds a 3rd DOF; in 3D there are 3 translations + 3 rotations.' },
          { text: '3 in a plane, 6 in space', isCorrect: true, explanation: 'Planar: $(x, y, \\theta) \\to 3$ DOF. Space: $(x, y, z, \\text{roll, pitch, yaw}) \\to 6$ DOF.' },
          { text: '1 in a plane, 3 in space', isCorrect: false, explanation: 'That describes a constrained joint, not a free body.' },
          { text: '6 in a plane, 6 in space', isCorrect: false, explanation: 'Planar bodies cannot translate in $z$ or tilt out of plane.' },
        ],
      },
      {
        id: 'l16-q7',
        chapterId: 'L15-16',
        type: 'mcq',
        difficulty: 'Moderate',
        question: 'If Kutzbach gives $M = -2$, what have you built?',
        options: [
          { text: 'A 2-DOF robot arm', isCorrect: false, explanation: 'A 2-DOF arm has $M = +2$.' },
          { text: 'A rigid, statically indeterminate structure with 2 redundant constraints (real DOF = 0)', isCorrect: true, explanation: 'Negative $M$ means over-constrained rigid structure; real DOF is 0.' },
          { text: 'An impossible geometry that cannot be assembled', isCorrect: false, explanation: 'You can weld or bolt extra braces easily—it is over-constrained, not impossible.' },
          { text: 'A mechanism that moves backward', isCorrect: false, explanation: 'Sign of $M$ is not direction of motion.' },
        ],
      },
      {
        id: 'l16-q8',
        chapterId: 'L15-16',
        type: 'short',
        difficulty: 'Moderate',
        question: 'Derive why $M = 3(n-1) - 2J_1 - J_2$ in a plane, and explain what $n, J_1, J_2$ stand for.',
        modelAnswer:
          'Each free link in a plane has 3 DOF ($x, y, \\theta$). Fixing 1 link leaves $n - 1$ moving links with $3(n - 1)$ initial DOF. Each planar lower pair ($J_1$, e.g. R or P) removes 2 DOF, and each planar higher pair ($J_2$) removes 1 DOF. Subtracting constraints gives $M = 3(n - 1) - 2J_1 - J_2$, where $n$ includes the fixed link.',
        checklist: [
          'Free planar link has 3 DOF; fixing 1 leaves $3(n-1)$.',
          'Lower pair ($J_1$) removes 2 DOF; higher pair ($J_2$) removes 1 DOF.',
          '$n$ includes the fixed frame link.',
        ],
        explanation: 'Understanding this derivation lets you rebuild the formula in 10 seconds during an exam.',
      },
      {
        id: 'l16-q9',
        chapterId: 'L15-16',
        type: 'numerical',
        difficulty: 'Difficult',
        question: 'A planar Watt-type 6-bar linkage ($n = 6$ including ground) has two ternary links connected to four binary links using only binary pin joints ($J_2 = 0$) to give $M = 1$. How many pin joints $J_1$ does it have?',
        correctValue: (3 * (6 - 1) - 1) / 2,
        unit: 'joints',
        tolerancePct: 0.1,
        solutionExplanation: '$1 = 3(6 - 1) - 2J_1 \\implies 2J_1 = 15 - 1 = 14 \\implies J_1 = 7$.',
      },
      {
        id: 'l16-q10',
        chapterId: 'L15-16',
        type: 'numerical',
        difficulty: 'Difficult',
        question: 'A planar truss is built from $n = 6$ bars where 2 corner joints each connect 3 bars and 2 corner joints each connect 2 bars (total 4 physical pins; diagonal bars do not pin at crossing), plus a 3rd diagonal pinned at two existing 3-bar pins making $n = 7$. Actually wait: for a 4-bar + 2 diagonals ($n = 6$) with an EXTRA 7th link joining two existing 3-link corners ($k=4$ at those two pins), compute $M$.',
        correctValue: kutzbachDOF(7, 2 * (4 - 1) + 2 * (3 - 1), 0).M,
        unit: 'DOF',
        tolerancePct: 0.1,
        solutionExplanation: 'Two pins have $4$ links ($J_1 = 3$ each) and two pins have $3$ links ($J_1 = 2$ each), so $J_1 = 3+3+2+2 = 10$. $M = 3(7-1) - 2(10) = 18 - 20 = -2$ (real DOF 0).',
      },
      {
        id: 'l16-q11',
        chapterId: 'L15-16',
        type: 'mcq',
        difficulty: 'Difficult',
        question: 'In a planar mechanism, a wheel rolls WITHOUT slipping on the ground ($n = 2$). Why does Kutzbach with $J_2 = 1$ give $M = 2$ instead of $M = 1$?',
        options: [
          { text: 'Because $n$ should be 3', isCorrect: false, explanation: 'There are only 2 bodies: ground and wheel.' },
          { text: 'Because $J_2 = 1$ allows rolling AND slipping; pure rolling adds one extra no-slip constraint', isCorrect: true, explanation: 'Notes.md explicitly notes: wheel sliding allowed has $M = 2$; pure rolling without slipping adds 1 constraint, giving $M = 1$.' },
          { text: 'Because a wheel has 6 DOF in a plane', isCorrect: false, explanation: 'A free planar body has 3 DOF.' },
          { text: 'Because rolling is a lower pair', isCorrect: false, explanation: 'Wheel on ground is point/line contact (higher pair).' },
        ],
      },
    ],
    summary: {
      takeaway:
        'Use $M = 3(n-1) - 2J_1 - J_2$ with $n$ including the ground link and $J_1 = k-1$ at shared pins. $M > 0$ moves, $M = 0$ is rigid, $M < 0$ is over-constrained (real DOF 0).',
      definitions: [
        'Free rigid body: 3 DOF in 2D, 6 DOF in 3D.',
        'Lower pair removes 2 planar DOF; higher pair removes 1.',
      ],
      formulas: [
        { label: 'Kutzbach', latex: 'M = 3(n - 1) - 2J_1 - J_2' },
        { label: 'Shared pin', latex: 'J_1 = k - 1' },
      ],
    },
  },
  {
    id: 'L17',
    code: 'L17',
    title: 'Four-Bar Mechanism and Grashof Criterion',
    shortTitle: 'Four-Bar & Grashof',
    unit: 'D',
    verifyBadge: {
      label: 'Verify against class notes (s + l = p + q conflict with L27)',
      detail:
        'L17 calls $s + l = p + q$ a "change point" (where links can become collinear), whereas L27 says $s + l = p + q$ gives "only double rocker". If asked in an exam, say "change-point mechanism" and mention the collinear (branch) position.',
    },
    whyThisMatters:
      'A four-bar linkage has $M = 1$, so one cheap DC motor can drive complex gripper jaws, walking legs, or wipers. Grashof’s test tells you in two seconds whether your motor shaft can spin continuously $360^\\circ$ or will jam halfway!',
    intuition: [
      'A continuous spinning motor needs a crank that can make full $360^\\circ$ circles. If two links lock straight before completing a turn, the motor stalls or snaps a pin.',
      'Grashof’s simple inequality $s + l < p + q$ checks if the shortest and longest links together are shorter than the other two. If yes, the shortest link can spin a full $360^\\circ$ relative to its neighbours!',
      'Fixing different links of the SAME 4 bars (kinematic inversion) changes what spins: fix the shortest link → both sides spin (double crank); fix a neighbour → shortest spins while opposite rocks (crank-rocker); fix the opposite link → neither side can spin $360^\\circ$ (double rocker).',
    ],
    definitions: [
      {
        id: 'l17-fourbar',
        term: 'Four-Bar Chain',
        definition:
          'A closed loop of 4 rigid links and 4 joints with one link fixed ($M = 3(4-1) - 2(4) = 1$). Link names: frame (fixed), input (crank), coupler (floating link), output (follower).',
      },
      {
        id: 'l17-crank-rocker',
        term: 'Crank vs Rocker',
        definition:
          'A crank makes full $360^\\circ$ rotations relative to the frame. A rocker only oscillates back and forth through a limited angle.',
      },
      {
        id: 'l17-variants',
        term: 'Four-Bar Variants (RRRR, RRRP, RRPP)',
        definition:
          'RRRR: four pin joints (wipers, grippers). RRRP: slider-crank (engines, pumps). RRPP: double slider (elliptical trammel, Scotch yoke, Oldham coupling).',
      },
      {
        id: 'l17-inversion',
        term: 'Kinematic Inversion',
        definition: 'Fixing a different link of the same kinematic chain to obtain a different mechanism with distinct motion.',
      },
    ],
    formulas: [
      {
        id: 'l17-f-grashof',
        name: 'Grashof Criterion',
        latex: 's + l < p + q \\ (\\text{Grashof: full rotation possible}), \\quad s + l = p + q \\ (\\text{change point}), \\quad s + l > p + q \\ (\\text{non-Grashof: no full rotation})',
        symbols: [
          { symbol: '$s$', meaning: 'Shortest link length', unit: 'm or mm' },
          { symbol: '$l$', meaning: 'Longest link length', unit: 'm or mm' },
          { symbol: '$p, q$', meaning: 'Remaining two intermediate link lengths', unit: 'm or mm' },
        ],
        whenApplies: 'Planar 4R four-bar linkages where $l < s + p + q$ (triangle/loop closure can assemble).',
        whenNotApplies: 'Do not confuse Grashof (rotatability) with Kutzbach mobility ($M = 1$ for ALL four-bar types!).',
        derivation:
          'For the shortest link $s$ to pass straight past the longest link $l$ in both folded and extended alignments without tearing the loop, $s + l$ must fit inside $p + q$.',
        dimensionalCheck: 'Lengths on both sides share the same length unit (cm, mm, or m).',
        teacherCheckNote:
          'L17 labels $s + l = p + q$ as a "change point" (links become collinear), whereas L27 says "only double rocker". Check with your teacher; in exams write "change-point mechanism" and note the collinear branch position.',
      },
      {
        id: 'l17-f-freud',
        name: "Loop Closure & Freudenstein's Equation",
        latex: '\\vec r_2 + \\vec r_3 - \\vec r_4 - \\vec r_1 = 0, \\qquad K_1\\cos\\theta_4 - K_2\\cos\\theta_2 + K_3 = \\cos(\\theta_2 - \\theta_4)',
        symbols: [
          { symbol: '$r_1, r_2, r_3, r_4$', meaning: 'Frame, input, coupler, and output link lengths', unit: 'm' },
          { symbol: '$\\theta_2, \\theta_4$', meaning: 'Input and output angles from frame', unit: 'deg or rad' },
          { symbol: '$K_1, K_2, K_3$', meaning: '$K_1 = r_1/r_2, \\ K_2 = r_1/r_4, \\ K_3 = (r_1^2+r_2^2+r_4^2-r_3^2)/(2r_2 r_4)$', unit: 'dimensionless' },
        ],
        whenApplies: 'Relating input angle $\\theta_2$ directly to output angle $\\theta_4$ in a 4R linkage (eliminates coupler angle $\\theta_3$).',
        whenNotApplies: 'Not needed if you only need coupler path or simple Grashof classification.',
        derivation:
          'Isolate $\\vec r_3 = \\vec r_1 + \\vec r_4 - \\vec r_2$ and square both sides ($\\vec r_3\\cdot\\vec r_3 = r_3^2$). Using $\\cos\\theta_2\\cos\\theta_4 + \\sin\\theta_2\\sin\\theta_4 = \\cos(\\theta_2-\\theta_4)$ eliminates $\\theta_3$.',
        dimensionalCheck: '$K_1, K_2, K_3$ are length ratios, hence dimensionless like $\\cos$.',
      },
    ],
    extraTables: [
      {
        title: 'Inversions of a Grashof Chain ($s + l < p + q$)',
        headers: ['Which Link is Fixed', 'Resulting Mechanism'],
        rows: [
          ['Shortest link ($s$)', 'Double crank (both side links rotate $360^\\circ$)'],
          ['A link next to the shortest', 'Crank-rocker (shortest link is the crank)'],
          ['Link opposite the shortest', 'Double rocker (shortest link is the floating coupler)'],
        ],
        note: 'A non-Grashof chain ($s + l > p + q$) is ALWAYS a double rocker, whichever link is fixed.',
      },
    ],
    extraNotes: [
      {
        title: 'Important Conceptual Notes (notes.md)',
        items: [
          'A revolute joint does NOT guarantee $360^\\circ$ motion: the closed loop limits the range.',
          'Mobility counts inputs; Grashof tells you whether full rotation is possible. Double crank, crank-rocker, and double rocker ALL have $M = 1$.',
          'A continuously rotating motor cannot directly drive a double rocker—a motion converter or different inversion is needed.',
        ],
      },
    ],
    workedExamples: [
      {
        id: 'l17-ex-1',
        title: 'Grashof Check: 20, 45, 35, 50 cm',
        problem: 'A four-bar has links $AB = 20\\text{ cm}, BC = 45\\text{ cm}, CD = 35\\text{ cm}, DA = 50\\text{ cm}$. Classify it and name all inversions.',
        steps: [
          {
            prompt: 'Identify $s, l, p, q$ and compare $s + l$ vs $p + q$',
            explanation: '$s = 20, l = 50, p = 35, q = 45$.',
            result: `$s + l = ${exL17Case1.sumSL} < p + q = ${exL17Case1.sumPQ} \\implies$ Grashof`,
          },
          {
            prompt: 'Check each fixed link',
            explanation: 'Shortest is AB (20). Opposite is CD (35). Neighbours are BC (45) and DA (50).',
            result: 'Fix AB → Double crank; Fix BC or DA → Crank-rocker; Fix CD → Double rocker',
          },
        ],
        finalAnswer: 'Grashof: Fix AB → Double crank; BC or DA → Crank-rocker; CD → Double rocker',
      },
      {
        id: 'l17-ex-2',
        title: 'Change Point: 20, 30, 40, 50',
        problem: 'Classify the four-bar with lengths $20, 30, 40, 50$.',
        steps: [
          {
            prompt: 'Compute $s + l$ and $p + q$',
            explanation: '$s + l = 20 + 50 = 70$; $p + q = 30 + 40 = 70$.',
            result: `$s + l = p + q = ${exL17Case2.sumSL} \\implies$ Change point`,
          },
        ],
        finalAnswer: 'Change-point mechanism ($20 + 50 = 30 + 40 = 70$); links become collinear at dead points',
      },
      {
        id: 'l17-ex-3',
        title: '30, 60, 80, 70 mm Inversion Check',
        problem: 'Given links $30, 60, 80, 70\\text{ mm}$, test Grashof and find the inversion when (a) $30\\text{ mm}$ is fixed and (b) $80\\text{ mm}$ (opposite to 30) is fixed.',
        steps: [
          {
            prompt: 'Check $s + l$ vs $p + q$',
            explanation: '$s = 30, l = 80 \\implies s + l = 110$. $p + q = 60 + 70 = 130$.',
            result: `$110 < 130 \\implies$ Grashof`,
          },
          {
            prompt: 'Determine inversions',
            explanation: 'Fixing $30\\text{ mm}$ fixes the shortest link. Fixing $80\\text{ mm}$ (opposite $30\\text{ mm}$) makes $30\\text{ mm}$ the coupler.',
            result: `Fix 30 → Double crank; Fix 80 → ${exL17Case3.inversion}`,
          },
        ],
        finalAnswer: 'Grashof ($110 < 130$): Fix 30 → Double crank; Fix 80 → Double rocker',
      },
    ],
    traps: [
      {
        id: 'l17-trap-1',
        wrong: 'A double rocker has $M = 0$ because neither crank spins $360^\\circ$.',
        correct: 'Double crank, crank-rocker, and double rocker ALL have $M = 1$.',
        why: 'Mobility counts degrees of freedom (1 input), whereas Grashof tests whether full $360^\\circ$ rotation is possible.',
      },
      {
        id: 'l17-trap-2',
        wrong: 'You can hook a continuous DC motor directly to a double rocker input link.',
        correct: 'A continuous motor cannot directly drive a double rocker—the link will jam against loop limits.',
        why: 'A double rocker’s input link can only oscillate through a restricted angle.',
      },
    ],
    practiceQuestions: [
      {
        id: 'l17-q1',
        chapterId: 'L17',
        type: 'mcq',
        difficulty: 'Easy',
        question: 'A Grashof four-bar has links $15, 30, 40, 45\\text{ cm}$ in loop order. Which link must be fixed to build a double-crank mechanism?',
        options: [
          { text: 'The $45\\text{ cm}$ link', isCorrect: false, explanation: 'Fixing the longest link gives crank-rocker (if adjacent) or double rocker (if opposite).' },
          { text: 'The $15\\text{ cm}$ shortest link', isCorrect: true, explanation: 'Since $15 + 45 = 60 < 30 + 40 = 70$, fixing the shortest link gives a double crank.' },
          { text: 'The $40\\text{ cm}$ link opposite to $15\\text{ cm}$', isCorrect: false, explanation: 'Fixing the link opposite the shortest gives a double rocker.' },
          { text: 'Any link works', isCorrect: false, explanation: 'Different inversions yield different behaviours.' },
        ],
      },
      {
        id: 'l17-q2',
        chapterId: 'L17',
        type: 'mcq',
        difficulty: 'Easy',
        question: 'Links are $25, 40, 45, 70\\text{ mm}$. What type of four-bar is it?',
        options: [
          { text: 'Grashof crank-rocker', isCorrect: false, explanation: 'Check $s+l = 25+70 = 95 > p+q = 40+45 = 85$.' },
          { text: 'Non-Grashof double rocker', isCorrect: true, explanation: '$s + l = 95 > p + q = 85$, so no link can make a full revolution regardless of frame.' },
          { text: 'Change-point mechanism', isCorrect: false, explanation: '$95 \\ne 85$.' },
          { text: 'Cannot be assembled', isCorrect: false, explanation: '$70 < 25 + 40 + 45 = 110$, so it assembles fine.' },
        ],
      },
      {
        id: 'l17-q3',
        chapterId: 'L17',
        type: 'mcq',
        difficulty: 'Moderate',
        question: 'In a Grashof chain ($s + l < p + q$), you fix a link ADJACENT to the shortest link. What do you get?',
        options: [
          { text: 'Double crank', isCorrect: false, explanation: 'Double crank happens when the shortest link itself is fixed.' },
          { text: 'Crank-rocker (with the shortest link as the crank)', isCorrect: true, explanation: 'Fixing a link next to $s$ lets $s$ rotate $360^\\circ$ while the opposite side rocks.' },
          { text: 'Double rocker', isCorrect: false, explanation: 'Double rocker happens when the link opposite to $s$ is fixed.' },
          { text: 'Rigid truss ($M=0$)', isCorrect: false, explanation: 'Every 4R loop has $M=1$.' },
        ],
      },
      {
        id: 'l17-q4',
        chapterId: 'L17',
        type: 'numerical',
        difficulty: 'Easy',
        question: 'For a four-bar with links $r_1 = 40, r_2 = 20, r_3 = 50, r_4 = 35\\text{ mm}$, compute Freudenstein constant $K_1 = r_1/r_2$.',
        correctValue: 40 / 20,
        unit: '',
        tolerancePct: 2,
        solutionExplanation: '$K_1 = r_1 / r_2 = 40 / 20 = 2$.',
      },
      {
        id: 'l17-q5',
        chapterId: 'L17',
        type: 'numerical',
        difficulty: 'Moderate',
        question: 'For $r_1 = 40, r_2 = 20, r_3 = 50, r_4 = 35\\text{ mm}$, compute $K_3 = \\frac{r_1^2 + r_2^2 + r_4^2 - r_3^2}{2 r_2 r_4}$.',
        correctValue: (40 ** 2 + 20 ** 2 + 35 ** 2 - 50 ** 2) / (2 * 20 * 35),
        unit: '',
        tolerancePct: 2,
        solutionExplanation: '$K_3 = (1600 + 400 + 1225 - 2500) / (1400) = 725 / 1400 \\approx 0.518$.',
      },
      {
        id: 'l17-q6',
        chapterId: 'L17',
        type: 'mcq',
        difficulty: 'Moderate',
        question: 'Which mechanism is an RRPP (double-slider) variant of a four-bar?',
        options: [
          { text: 'Windscreen wiper', isCorrect: false, explanation: 'Wipers use an RRRR crank-rocker.' },
          { text: 'Elliptical trammel / Scotch yoke / Oldham coupling', isCorrect: true, explanation: 'All three are RRPP double-slider inversions.' },
          { text: 'Single-cylinder IC engine', isCorrect: false, explanation: 'An engine piston uses RRRP (single slider-crank).' },
          { text: 'Spur gear pair', isCorrect: false, explanation: 'Gears use higher-pair teeth contact.' },
        ],
      },
      {
        id: 'l17-q7',
        chapterId: 'L17',
        type: 'numerical',
        difficulty: 'Easy',
        question: 'For links $25, 35, 45, 55\\text{ mm}$, compute $(p+q) - (s+l)$ to check if it is a change point.',
        correctValue: 35 + 45 - (25 + 55),
        unit: 'mm',
        tolerancePct: 0.1,
        solutionExplanation: '$(35+45) - (25+55) = 80 - 80 = 0\\text{ mm}$, so $s+l = p+q$ (change point).',
      },
      {
        id: 'l17-q8',
        chapterId: 'L17',
        type: 'short',
        difficulty: 'Moderate',
        question: 'What happens when $s + l = p + q$, and what should you write in an exam given the L17 vs L27 note?',
        modelAnswer:
          'When $s + l = p + q$, all four links can align collinearly during rotation, creating a branch/dead-point ambiguity. L17 calls it a change-point mechanism (where links can cross into a folded or open branch), whereas L27 calls it only a double rocker. In an exam, state "change-point mechanism" and explicitly mention the collinear branch position.',
        checklist: [
          'Identify $s + l = p + q$ as a change-point mechanism.',
          'Explain that links become collinear (branch position).',
          'Note L27 refers to it as double rocker.',
        ],
        explanation: 'Directly addresses the L17/L27 conflict highlighted in notes.md.',
      },
      {
        id: 'l17-q9',
        chapterId: 'L17',
        type: 'numerical',
        difficulty: 'Difficult',
        question: 'In Freudenstein’s equation for a four-bar with $r_1 = 100\\text{ mm}, r_2 = 40\\text{ mm}, r_3 = 80\\text{ mm}, r_4 = 60\\text{ mm}$ at $\\theta_2 = 0^\\circ$ and $\\theta_4 = 90^\\circ$, compute LHS $= K_1\\cos\\theta_4 - K_2\\cos\\theta_2 + K_3$.',
        correctValue:
          (100 / 40) * Math.cos(Math.PI / 2) -
          (100 / 60) * Math.cos(0) +
          (100 ** 2 + 40 ** 2 + 60 ** 2 - 80 ** 2) / (2 * 40 * 60),
        unit: '',
        tolerancePct: 2,
        solutionExplanation: '$K_1 = 2.5, K_2 = 5/3, K_3 = (10000+1600+3600-6400)/4800 = 8800/4800 = 11/6$. At $\\theta_2=0^\\circ, \\theta_4=90^\\circ$: $0 - 5/3 + 11/6 = 1/6 \\approx 0.167$.',
      },
      {
        id: 'l17-q10',
        chapterId: 'L17',
        type: 'mcq',
        difficulty: 'Difficult',
        question: 'A designer wants a 4R linkage with link lengths $30, 50, 70, x\\text{ mm}$ where $x$ is the LONGEST link ($x > 70$) and the chain is strictly Grashof ($s + l < p + q$). What is the upper bound on $x$?',
        options: [
          { text: '$x < 90\\text{ mm}$', isCorrect: true, explanation: '$s = 30, l = x, p = 50, q = 70$. Grashof requires $30 + x < 50 + 70 = 120 \\implies x < 90\\text{ mm}$.' },
          { text: '$x < 120\\text{ mm}$', isCorrect: false, explanation: 'At $x = 110$, $30 + 110 = 140 > 120$ (non-Grashof).' },
          { text: '$x < 150\\text{ mm}$', isCorrect: false, explanation: '$150$ is the assembly limit $30+50+70$, not the Grashof limit.' },
          { text: '$x < 80\\text{ mm}$', isCorrect: false, explanation: 'Values between $80$ and $90$ still satisfy $30 + x < 120$.' },
        ],
      },
      {
        id: 'l17-q11',
        chapterId: 'L17',
        type: 'mcq',
        difficulty: 'Difficult',
        question: 'You have links $20, 45, 35, 50\\text{ cm}$ in loop order $AB=20, BC=45, CD=35, DA=50$. You need a mechanism where BOTH side links rotate $360^\\circ$ continuously, vs one where NEITHER rotates $360^\\circ$. Which links do you fix respectively?',
        options: [
          { text: 'Fix $AB$ for double crank; fix $CD$ for double rocker', isCorrect: true, explanation: '$s = AB = 20$ ($20+50 < 45+35$). Fixing $s$ ($AB$) gives double crank; fixing opposite $CD$ gives double rocker.' },
          { text: 'Fix $DA$ for double crank; fix $BC$ for double rocker', isCorrect: false, explanation: 'Fixing $DA$ or $BC$ (adjacent to $AB$) gives a crank-rocker.' },
          { text: 'Fix $CD$ for double crank; fix $AB$ for double rocker', isCorrect: false, explanation: 'Reversed!' },
          { text: 'Fix $BC$ for double crank; fix $DA$ for double rocker', isCorrect: false, explanation: 'Both $BC$ and $DA$ yield crank-rockers.' },
        ],
      },
    ],
    summary: {
      takeaway:
        'Test $s + l$ vs $p + q$: Grashof ($<$) allows full rotation of $s$; fixing $s$ = double crank, neighbour = crank-rocker, opposite = double rocker. Non-Grashof ($>$) = always double rocker.',
      definitions: [
        'RRR-R (4R), RRRP (slider-crank), RRPP (double slider).',
        'Freudenstein eliminates $\\theta_3$ to relate $\\theta_2$ and $\\theta_4$.',
      ],
      formulas: [
        { label: 'Grashof', latex: 's + l < p + q \\ (\\text{Grashof}), \\ s+l = p+q \\ (\\text{change point})' },
        { label: 'Freudenstein', latex: 'K_1\\cos\\theta_4 - K_2\\cos\\theta_2 + K_3 = \\cos(\\theta_2 - \\theta_4)' },
      ],
    },
  },
  {
    id: 'L18',
    code: 'L18',
    title: 'Rotation-to-Rotation & Rotation-to-Translation',
    shortTitle: 'R2R & R2T Drives',
    unit: 'D',
    whyThisMatters:
      'Motors spin fast at low torque, while robot wheels and linear actuators often need slower, stronger rotation or straight-line pushing. Chains, belts, gears, cams, and slider-cranks bridge that gap.',
    intuition: [
      'Imagine a bicycle chain or belt connecting two wheels: every tooth or centimetre of belt moving off the driver wheel MUST land on the driven wheel at the same tangential speed ($v = R_1\\omega_1 = R_2\\omega_2$).',
      'Because the rim speed is shared, a larger driven wheel takes longer to complete one full turn—so it spins MORE SLOWLY ($N_1 D_1 = N_2 D_2$).',
      'Belts are smooth and quiet over long spans, but they can slip under heavy load; chains and gears lock tooth-to-tooth for positive, zero-slip drive.',
    ],
    definitions: [
      {
        id: 'l18-r2r',
        term: 'R2R (Rotation-to-Rotation Motion Transmission)',
        definition: 'Input and output both rotate. Examples: chain-sprocket, belt-pulley, gears, and RRRR linkage.',
      },
      {
        id: 'l18-r2t',
        term: 'R2T (Rotation-to-Translation Motion Conversion)',
        definition: 'Rotary input becomes linear or reciprocating motion. Examples: cam-follower, slider-crank, rack-and-pinion.',
      },
      {
        id: 'l18-chain',
        term: 'Chain and Sprocket',
        definition:
          'A toothed chain engages sprocket teeth with NO slip. Parts: driving sprocket, driven sprocket, chain, shafts, and tensioner.',
      },
      {
        id: 'l18-belt',
        term: 'Belt and Pulley',
        definition:
          'A flexible belt runs over pulleys and CAN slip (unless toothed/timing belt). Parts: driving pulley, driven pulley, belt, shafts, and tensioner.',
      },
      {
        id: 'l18-cam',
        term: 'Cam Mechanism',
        definition:
          'A shaped rotating part that gives a follower a prescribed motion. Parts: cam, follower, guide, return spring, and shaft.',
      },
      {
        id: 'l18-sc',
        term: 'Slider-Crank',
        definition: 'Crank + connecting rod + slider; converts continuous rotation into reciprocating linear motion, or the reverse.',
      },
    ],
    formulas: [
      {
        id: 'l18-f-speed',
        name: 'Belt, Chain & Gear Tangential Speed Relations',
        latex: 'N_1 T_1 = N_2 T_2 \\ (\\text{sprockets, gears}), \\qquad N_1 D_1 = N_2 D_2 \\ (\\text{pulleys}), \\qquad R_1\\omega_1 = R_2\\omega_2',
        symbols: [
          { symbol: '$N_1, N_2$', meaning: 'Rotational speeds of driver and driven wheels', unit: 'rpm' },
          { symbol: '$T_1, T_2$', meaning: 'Tooth counts of sprockets/gears', unit: 'teeth' },
          { symbol: '$D_1, D_2$', meaning: 'Pulley diameters ($D = 2R$)', unit: 'm or mm' },
          { symbol: '$\\omega_1, \\omega_2$', meaning: 'Angular velocities', unit: 'rad/s' },
        ],
        whenApplies: 'Zero-slip transmission where tangential rim/chain/belt speed is equal on both wheels.',
        whenNotApplies: 'Belt slip lowers $N_2$ slightly below the ideal $N_1 D_1 / D_2$.',
        derivation:
          'Equal belt/chain linear speed $v = R_1\\omega_1 = R_2\\omega_2$. Substituting $\\omega = 2\\pi N/60$ and $R = D/2$ gives $N_1 D_1 = N_2 D_2$. Since circumference $\\propto$ tooth count $T$, $N_1 T_1 = N_2 T_2$.',
        dimensionalCheck: 'Both sides have units of $\\text{rpm}\\cdot\\text{mm}$ or $\\text{m/s}$ ($R\\omega$).',
      },
    ],
    workedExamples: [
      {
        id: 'l18-ex-belt',
        title: 'Belt-Pulley Speed Reduction',
        problem: 'A motor pulley of diameter $D_1 = 100\\text{ mm}$ spins at $N_1 = 600\\text{ rpm}$ and drives a $D_2 = 250\\text{ mm}$ pulley. Find $N_2$.',
        steps: [
          {
            prompt: 'Apply $N_1 D_1 = N_2 D_2$',
            explanation: 'Rearrange for $N_2 = N_1 (D_1 / D_2)$.',
            latex: 'N_2 = 600 \\times \\frac{100}{250}',
            result: `${exL18Belt} rpm (bigger driven wheel turns more slowly)`,
          },
        ],
        finalAnswer: `${exL18Belt} rpm`,
        numericValue: exL18Belt,
        numericUnit: 'rpm',
      },
      {
        id: 'l18-ex-chain',
        title: 'Chain-Sprocket Drive',
        problem: 'A 16-tooth driving sprocket spins at $300\\text{ rpm}$ and drives a 48-tooth rear sprocket. Find the driven speed.',
        steps: [
          {
            prompt: 'Apply $N_1 T_1 = N_2 T_2$',
            explanation: '$N_2 = 300 \\times (16 / 48)$.',
            result: `${(300 * 16) / 48} rpm`,
          },
        ],
        finalAnswer: `${(300 * 16) / 48} rpm`,
        numericValue: (300 * 16) / 48,
        numericUnit: 'rpm',
      },
    ],
    traps: [
      {
        id: 'l18-trap-1',
        wrong: 'A larger driven pulley spins faster because it has a bigger diameter.',
        correct: 'A bigger driven wheel turns MORE SLOWLY ($N_2 = N_1 D_1 / D_2$).',
        why: 'At the same belt speed $v$, a bigger circumference takes more time per revolution.',
      },
      {
        id: 'l18-trap-2',
        wrong: 'Flat belt drives and chain drives both have zero slip.',
        correct: 'Chains engage sprocket teeth (no slip); flat belts rely on friction and can slip.',
        why: 'Timing belts add teeth to avoid slip like chains.',
      },
    ],
    practiceQuestions: [
      {
        id: 'l18-q1',
        chapterId: 'L18',
        type: 'numerical',
        difficulty: 'Easy',
        question: 'A $120\\text{ mm}$ pulley spinning at $1000\\text{ rpm}$ drives a $300\\text{ mm}$ pulley via a belt (no slip). Find the output speed.',
        correctValue: beltPulleyOutputRpm(1000, 120, 300),
        unit: 'rpm',
        tolerancePct: 2,
        solutionExplanation: '$N_2 = 1000 \\times (120/300) = 400\\text{ rpm}$.',
      },
      {
        id: 'l18-q2',
        chapterId: 'L18',
        type: 'numerical',
        difficulty: 'Easy',
        question: 'A 18-tooth sprocket turns at $500\\text{ rpm}$ and drives a 45-tooth sprocket. Find the output rpm.',
        correctValue: (500 * 18) / 45,
        unit: 'rpm',
        tolerancePct: 2,
        solutionExplanation: '$N_2 = 500 \\times (18/45) = 200\\text{ rpm}$.',
      },
      {
        id: 'l18-q3',
        chapterId: 'L18',
        type: 'numerical',
        difficulty: 'Moderate',
        question: 'A pulley of radius $R_1 = 0.05\\text{ m}$ spins at $\\omega_1 = 40\\text{ rad/s}$. What is the linear speed of the belt?',
        correctValue: 0.05 * 40,
        unit: 'm/s',
        tolerancePct: 2,
        solutionExplanation: '$v = R_1\\omega_1 = 0.05 \\times 40 = 2\\text{ m/s}$.',
      },
      {
        id: 'l18-q4',
        chapterId: 'L18',
        type: 'numerical',
        difficulty: 'Moderate',
        question: 'You need to drop speed from $1500\\text{ rpm}$ to $300\\text{ rpm}$ using a $60\\text{ mm}$ motor pulley. What diameter driven pulley $D_2$ is required?',
        correctValue: (1500 * 60) / 300,
        unit: 'mm',
        tolerancePct: 2,
        solutionExplanation: '$D_2 = D_1 (N_1 / N_2) = 60 \\times (1500/300) = 300\\text{ mm}$.',
      },
      {
        id: 'l18-q5',
        chapterId: 'L18',
        type: 'mcq',
        difficulty: 'Easy',
        question: 'Which mechanism performs Rotation-to-Translation (R2T) conversion?',
        options: [
          { text: 'Spur gears', isCorrect: false, explanation: 'Spur gears convert rotation to rotation (R2R).' },
          { text: 'Belt and pulley', isCorrect: false, explanation: 'Belt-pulley is R2R.' },
          { text: 'Rack and pinion', isCorrect: true, explanation: 'Rotating pinion translates the linear rack (R2T).' },
          { text: 'Chain and sprocket', isCorrect: false, explanation: 'Chain-sprocket is R2R.' },
        ],
      },
      {
        id: 'l18-q6',
        chapterId: 'L18',
        type: 'mcq',
        difficulty: 'Easy',
        question: 'Which 5 parts make up a chain-and-sprocket drive?',
        options: [
          { text: 'Cam, follower, guide, spring, shaft', isCorrect: false, explanation: 'Those are the 5 parts of a cam mechanism.' },
          { text: 'Driving sprocket, driven sprocket, chain, shafts, tensioner', isCorrect: true, explanation: 'Matches the exact 5 parts listed in notes.md.' },
          { text: 'Sun, planets, carrier, ring, spring', isCorrect: false, explanation: 'Those belong to an epicyclic gear train.' },
          { text: 'Crank, coupler, rocker, guide, frame', isCorrect: false, explanation: 'Those belong to linkages.' },
        ],
      },
      {
        id: 'l18-q7',
        chapterId: 'L18',
        type: 'mcq',
        difficulty: 'Moderate',
        question: 'In an open belt drive (not crossed), how does the driven pulley rotate relative to the driver?',
        options: [
          { text: 'Opposite direction', isCorrect: false, explanation: 'Opposite rotation happens with a crossed belt or external gear mesh.' },
          { text: 'Same direction', isCorrect: true, explanation: 'Both pulleys wrap inside the open belt loop and spin in the same sense.' },
          { text: 'Oscillates back and forth', isCorrect: false, explanation: 'Both rotate continuously.' },
          { text: 'Perpendicular axis', isCorrect: false, explanation: 'Both shafts are parallel.' },
        ],
      },
      {
        id: 'l18-q8',
        chapterId: 'L18',
        type: 'short',
        difficulty: 'Easy',
        question: 'Compare R2R vs R2T mechanisms and explain why $N_1 T_1 = N_2 T_2$ holds for sprockets.',
        modelAnswer:
          'R2R (rotation-to-rotation) transmits rotary input to rotary output (gears, belts, chains, RRRR). R2T (rotation-to-translation) converts rotary input to linear/reciprocating motion (cam-follower, slider-crank, rack-pinion). For sprockets, the chain moves at one uniform linear speed, so equal tooth pitch passes both sprockets per second: $N_1 T_1 = N_2 T_2$.',
        checklist: [
          'R2R definition + example.',
          'R2T definition + example.',
          'Equal chain speed / tooth rate gives $N_1 T_1 = N_2 T_2$.',
        ],
        explanation: 'Reinforces the physical reason behind the speed equation.',
      },
      {
        id: 'l18-q9',
        chapterId: 'L18',
        type: 'numerical',
        difficulty: 'Difficult',
        question: 'A motor drives a $D_1 = 80\\text{ mm}$ pulley at $1200\\text{ rpm}$, belted to a $D_2 = 240\\text{ mm}$ pulley. Coaxial on that second shaft is a $15$-tooth sprocket driving a $45$-tooth wheel sprocket. Find the final wheel rpm.',
        correctValue: (beltPulleyOutputRpm(1200, 80, 240) * 15) / 45,
        unit: 'rpm',
        tolerancePct: 2,
        solutionExplanation: 'Stage 1 (belt): $N_2 = 1200(80/240) = 400\\text{ rpm}$. Stage 2 (chain): $N_3 = 400(15/45) = 133.33\\text{ rpm}$.',
      },
      {
        id: 'l18-q10',
        chapterId: 'L18',
        type: 'numerical',
        difficulty: 'Difficult',
        question: 'A pulley of diameter $D = 200\\text{ mm}$ drives a belt with zero slip at linear belt speed $v = 6.283\\text{ m/s}$ ($2\\pi\\text{ m/s}$). Find the pulley speed in rpm.',
        correctValue: (6.2831853 / (Math.PI * 0.2)) * 60,
        unit: 'rpm',
        tolerancePct: 2,
        solutionExplanation: '$\\omega = v/R = 2\\pi / 0.1 = 20\\pi\\text{ rad/s} \\implies N = 60\\omega/(2\\pi) = 600\\text{ rpm}$.',
      },
      {
        id: 'l18-q11',
        chapterId: 'L18',
        type: 'mcq',
        difficulty: 'Difficult',
        question: 'Why does a flat belt drive experience slight speed loss under heavy torque while a chain-sprocket drive does not?',
        options: [
          { text: 'Flat belts obey $N_1 D_1 = N_2 D_2$ only in reverse', isCorrect: false, explanation: 'Both obey the same ideal tangential speed relation.' },
          { text: 'Flat belts transmit torque by friction (which can creep/slip), whereas chain links positively interlock with sprocket teeth', isCorrect: true, explanation: 'Positive tooth engagement prevents slip in chains; belts rely on friction and tension.' },
          { text: 'Chains have zero tensioner requirement', isCorrect: false, explanation: 'Both chains and belts use tensioners.' },
          { text: 'Belts are R2T mechanisms', isCorrect: false, explanation: 'Belts are R2R.' },
        ],
      },
    ],
    summary: {
      takeaway:
        'R2R keeps rotation (gears, belts, chains, RRRR); R2T turns rotation into linear travel (cam, slider-crank, rack-pinion). Equal tangential speed gives $N_1 T_1 = N_2 T_2$ and $N_1 D_1 = N_2 D_2$.',
      definitions: [
        'Chain = positive teeth (no slip); Belt = friction (can slip).',
        'Cam parts: cam, follower, guide, spring, shaft.',
      ],
      formulas: [{ label: 'Drive speeds', latex: 'N_1 T_1 = N_2 T_2, \\quad N_1 D_1 = N_2 D_2, \\quad R_1\\omega_1 = R_2\\omega_2' }],
    },
  },
  {
    id: 'L19',
    code: 'L19',
    title: 'Gears and Cams',
    shortTitle: 'Gears & Cams',
    unit: 'D',
    whyThisMatters:
      'High-speed brushless motors spin at thousands of rpm with small torque; compound and planetary (epicyclic) gearboxes multiply that torque to lift heavy robot payloads, while cams generate custom programmed motion profiles purely mechanically.',
    intuition: [
      'In a simple gear train (one gear per shaft), every middle gear acts as an idler: it spins the output in the opposite/same direction, yet its tooth count cancels out of the speed ratio!',
      'To get huge speed reduction in a compact robot joint, you put TWO different-sized gears locked onto the SAME shaft (a compound train). Now the ratios multiply: $(T_2/T_1)\\cdot(T_4/T_3)$.',
      'Each external gear mesh flips rotation direction—so 2 gears (1 mesh) spin opposite, while 3 gears (2 meshes, with 1 idler) spin the SAME way.',
    ],
    definitions: [
      {
        id: 'l19-gear',
        term: 'Gear',
        definition: 'A toothed wheel that meshes with another toothed wheel to transmit rotary motion and power without slip.',
      },
      {
        id: 'l19-geartypes',
        term: 'Spur, Helical, Herringbone, Bevel, Worm & Rack-Pinion',
        definition:
          'Spur: straight teeth, parallel shafts. Helical: angled teeth, quieter. Double helical (herringbone): two opposite helices in a V shape that cancel axial thrust. Bevel: conical teeth for intersecting shafts (usually $90^\\circ$). Worm & wheel: non-parallel, non-intersecting shafts with large reduction. Rack & pinion: rotary ↔ linear.',
      },
      {
        id: 'l19-trains',
        term: 'Simple, Compound, Reverted & Epicyclic Gear Trains',
        definition:
          'Simple: one gear per shaft. Compound: at least one shaft carries two gears fixed together. Reverted: input and output shafts are coaxial (on the same axis). Epicyclic: sun, planets, carrier, and ring; the planet axes revolve around the sun.',
      },
      {
        id: 'l19-camtypes',
        term: 'Cam Types & Follower Motion Laws',
        definition:
          'Cam types: radial/disc, cylindrical/barrel, wedge/translating, conjugate, spherical. Follower motion laws: uniform velocity, SHM, uniform acceleration & retardation, cycloidal—analysed using displacement, velocity, and acceleration diagrams.',
      },
    ],
    formulas: [
      {
        id: 'l19-f-ratio',
        name: 'Simple & Compound Gear Ratio',
        latex: 'G = \\frac{T_2}{T_1} = \\frac{N_1}{N_2}, \\qquad \\text{simple: } \\frac{N_1}{N_n} = \\frac{T_n}{T_1}, \\qquad \\text{compound: } \\frac{N_1}{N_4} = \\frac{T_2}{T_1}\\cdot\\frac{T_4}{T_3}',
        symbols: [
          { symbol: '$G$', meaning: 'Gear ratio ($>1$ reduces speed, boosts torque)', unit: 'dimensionless' },
          { symbol: '$T_i$', meaning: 'Number of teeth on gear $i$', unit: 'teeth' },
          { symbol: '$N_i$', meaning: 'Speed of gear $i$', unit: 'rpm' },
        ],
        whenApplies: 'Meshing gears without slip. Note: in a reverted train with equal tooth module, $T_1 + T_2 = T_3 + T_4$ so centre distances match.',
        whenNotApplies: 'For epicyclic trains with a rotating carrier, do NOT use simple $T_2/T_1$ directly—use relative velocity (tabular) method.',
        derivation:
          'In a simple chain, $N_1 T_1 = N_2 T_2 = \\dots = N_n T_n$, so every intermediate $T_i$ cancels! In a compound train, gears 2 and 3 share the same shaft ($N_2 = N_3$), so $(N_1/N_2)(N_3/N_4) = (T_2/T_1)(T_4/T_3)$.',
        dimensionalCheck: 'Ratio of teeth or rpm is dimensionless.',
      },
      {
        id: 'l19-f-reverted',
        name: 'Reverted Gear Train Centre-Distance Condition',
        latex: 'T_1 + T_2 = T_3 + T_4 \\quad (\\text{same module } m)',
        symbols: [
          { symbol: '$T_1, T_2$', meaning: 'First stage driver and driven teeth', unit: 'teeth' },
          { symbol: '$T_3, T_4$', meaning: 'Second stage driver and driven teeth', unit: 'teeth' },
        ],
        whenApplies: 'Coaxial input/output shafts (reverted train) when both gear pairs share the same tooth module.',
        whenNotApplies: 'Fails if stage 1 and stage 2 use different modules (tooth sizes).',
        derivation:
          'Centre distance is $C = m(T_1+T_2)/2$ for stage 1 and $m(T_3+T_4)/2$ for stage 2; coaxial shafts require equal centre distances.',
        dimensionalCheck: 'Tooth counts are dimensionless.',
      },
    ],
    workedExamples: [
      {
        id: 'l19-ex-simple',
        title: 'Simple Gear Pair Speed & Output Torque',
        problem: 'A 20-tooth driver at $1200\\text{ rpm}$ and $5\\text{ N}\\cdot\\text{m}$ drives a 60-tooth gear. Find $G$, $N_2$, and ideal $\\tau_2$.',
        steps: [
          {
            prompt: 'Compute $G = T_2 / T_1$',
            explanation: '$G = 60 / 20 = 3$.',
            result: `$G = ${exL19Simple.ratioG}$`,
          },
          {
            prompt: 'Compute output speed $N_2$ and torque $\\tau_2$',
            explanation: '$N_2 = N_1 / G = 1200 / 3$; ideal $\\tau_2 = \\tau_1 G = 5 \\times 3$.',
            result: `$N_2 = ${exL19Simple.outputRpm}\\text{ rpm}, \\ \\tau_2 = ${exL19Simple.outputTorque}\\text{ N}\\cdot\\text{m}$ (opposite direction)`,
          },
        ],
        finalAnswer: `$G = ${exL19Simple.ratioG}, \\ N_2 = ${exL19Simple.outputRpm}\\text{ rpm}, \\ \\tau_2 = ${exL19Simple.outputTorque}\\text{ N}\\cdot\\text{m}$`,
        numericValue: exL19Simple.outputRpm,
        numericUnit: 'rpm',
      },
      {
        id: 'l19-ex-compound',
        title: 'Compound Gear Train Ratio',
        problem: 'A compound train has $T_1 = 20, T_2 = 60$ (stage 1) and $T_3 = 15, T_4 = 45$ (stage 2), with input $900\\text{ rpm}$. Find overall $G$ and $N_4$.',
        steps: [
          {
            prompt: 'Multiply stage ratios: $G = (T_2/T_1)(T_4/T_3)$',
            explanation: '$(60/20) \\times (45/15) = 3 \\times 3$.',
            result: `$G = ${exL19Compound.ratioG}$`,
          },
          {
            prompt: 'Find output speed $N_4$',
            explanation: '$N_4 = 900 / 9$. Two external meshes mean same rotation sense as input.',
            result: `$N_4 = ${exL19Compound.outputRpm}\\text{ rpm}$ (same direction)`,
          },
        ],
        finalAnswer: `$G = ${exL19Compound.ratioG}, \\ N_4 = ${exL19Compound.outputRpm}\\text{ rpm}$`,
        numericValue: exL19Compound.outputRpm,
        numericUnit: 'rpm',
      },
    ],
    traps: [
      {
        id: 'l19-trap-1',
        wrong: 'Adding a 30-tooth idler between a 20-tooth driver and 80-tooth driven gear changes the gear ratio.',
        correct: 'An idler in a simple train changes ONLY the rotation direction, NOT the speed ratio ($T_n/T_1$).',
        why: 'In $(T_2/T_1)\\cdot(T_3/T_2)$, the idler tooth count $T_2$ cancels out completely!',
      },
      {
        id: 'l19-trap-2',
        wrong: 'Double helical (herringbone) gears create twice as much axial thrust.',
        correct: 'Double helical gears CANCEL axial thrust because the two opposite V-helices push axially against each other.',
        why: 'Left-hand and right-hand helix forces balance internally.',
      },
    ],
    practiceQuestions: [
      {
        id: 'l19-q1',
        chapterId: 'L19',
        type: 'numerical',
        difficulty: 'Easy',
        question: 'A 25-tooth gear drives a 100-tooth gear. What is the gear ratio $G = T_2/T_1$?',
        correctValue: 100 / 25,
        unit: '',
        tolerancePct: 2,
        solutionExplanation: '$G = 100 / 25 = 4$.',
      },
      {
        id: 'l19-q2',
        chapterId: 'L19',
        type: 'numerical',
        difficulty: 'Easy',
        question: 'In a simple train $20 \\to 45 \\to 80$ teeth, the 20-tooth input spins at $800\\text{ rpm}$ clockwise. What is the speed (rpm) of the 80-tooth output?',
        correctValue: simpleGearTrain([20, 45, 80], 800, 1).outputRpm,
        unit: 'rpm',
        tolerancePct: 2,
        solutionExplanation: 'The 45-tooth idler cancels! $N_3 = 800 \\times (20/80) = 200\\text{ rpm}$ (clockwise, same direction).',
      },
      {
        id: 'l19-q3',
        chapterId: 'L19',
        type: 'numerical',
        difficulty: 'Moderate',
        question: 'A compound train has $T_1 = 15, T_2 = 45, T_3 = 20, T_4 = 60$. Input speed is $1800\\text{ rpm}$. Find output speed $N_4$.',
        correctValue: compoundGearTrain(15, 45, 20, 60, 1800, 1).outputRpm,
        unit: 'rpm',
        tolerancePct: 2,
        solutionExplanation: '$G = (45/15)(60/20) = 3 \\times 3 = 9$. $N_4 = 1800 / 9 = 200\\text{ rpm}$.',
      },
      {
        id: 'l19-q4',
        chapterId: 'L19',
        type: 'numerical',
        difficulty: 'Moderate',
        question: 'In a reverted gear train (same module), $T_1 = 20, T_2 = 60, T_3 = 25$. How many teeth must $T_4$ have?',
        correctValue: 20 + 60 - 25,
        unit: 'teeth',
        tolerancePct: 0.1,
        solutionExplanation: '$T_1 + T_2 = T_3 + T_4 \\implies 20 + 60 = 25 + T_4 \\implies T_4 = 55\\text{ teeth}$.',
      },
      {
        id: 'l19-q5',
        chapterId: 'L19',
        type: 'mcq',
        difficulty: 'Easy',
        question: 'Which gear type connects non-parallel, non-intersecting shafts with a large speed reduction?',
        options: [
          { text: 'Spur gear', isCorrect: false, explanation: 'Spur gears connect parallel shafts.' },
          { text: 'Bevel gear', isCorrect: false, explanation: 'Bevel gears connect intersecting shafts.' },
          { text: 'Worm and worm wheel', isCorrect: true, explanation: 'Worm drives connect skew (non-parallel, non-intersecting) shafts at large reduction ratios.' },
          { text: 'Herringbone gear', isCorrect: false, explanation: 'Herringbone gears connect parallel shafts.' },
        ],
      },
      {
        id: 'l19-q6',
        chapterId: 'L19',
        type: 'mcq',
        difficulty: 'Easy',
        question: 'Which gear train has sun, planet, carrier, and ring gears where planet axes revolve?',
        options: [
          { text: 'Simple train', isCorrect: false, explanation: 'Simple trains have fixed shaft axes, one gear per shaft.' },
          { text: 'Compound train', isCorrect: false, explanation: 'Compound trains have fixed shaft axes.' },
          { text: 'Epicyclic (planetary) train', isCorrect: true, explanation: 'In an epicyclic train, the planet carrier revolves the planet axes around the sun.' },
          { text: 'Rack and pinion', isCorrect: false, explanation: 'Rack and pinion converts rotary to linear motion.' },
        ],
      },
      {
        id: 'l19-q7',
        chapterId: 'L19',
        type: 'mcq',
        difficulty: 'Moderate',
        question: 'Five external spur gears are meshed in a row (gear 1 drives 2, 3, 4, 5). If gear 1 turns clockwise, which way does gear 5 turn?',
        options: [
          { text: 'Counter-clockwise', isCorrect: false, explanation: 'Count meshes: 4 external meshes (even) restore the original direction.' },
          { text: 'Clockwise', isCorrect: true, explanation: 'Each external mesh flips direction: 1(CW)→2(CCW)→3(CW)→4(CCW)→5(CW).' },
          { text: 'Cannot move', isCorrect: false, explanation: 'An open chain of external gears rotates freely.' },
          { text: 'Depends on tooth counts', isCorrect: false, explanation: 'Direction depends only on the number of external meshes, not tooth counts.' },
        ],
      },
      {
        id: 'l19-q8',
        chapterId: 'L19',
        type: 'short',
        difficulty: 'Easy',
        question: 'Explain the purpose of an idler gear and why compound gear trains are needed for large speed reductions.',
        modelAnswer:
          'An idler gear in a simple train bridges a centre distance or reverses output rotation direction without changing the gear ratio $N_1/N_n = T_n/T_1$. For large speed reductions (e.g. $G = 25$), a single simple pair would need a huge driven gear; a compound train mounts two gears on one shaft so stage ratios multiply compactly: $(T_2/T_1)(T_4/T_3)$.',
        checklist: [
          'Idler changes direction / spans distance without changing ratio.',
          'Compound train has two gears fixed on one intermediate shaft.',
          'Stage ratios multiply compactly for high reduction.',
        ],
        explanation: 'Explains why gearboxes look the way they do inside real robots.',
      },
      {
        id: 'l19-q9',
        chapterId: 'L19',
        type: 'numerical',
        difficulty: 'Difficult',
        question: 'A reverted compound gear train (equal module) has total ratio $G = 9$ with equal stage ratios ($T_2/T_1 = T_4/T_3 = 3$). If $T_1 = 15$ teeth, find $T_3$ using $T_1 + T_2 = T_3 + T_4$.',
        correctValue: (15 + 45) / (1 + 3),
        unit: 'teeth',
        tolerancePct: 0.1,
        solutionExplanation: '$T_2 = 3(15) = 45$, so $T_1 + T_2 = 60$. Since $T_4 = 3T_3$, $T_3 + 3T_3 = 60 \\implies T_3 = 15\\text{ teeth}$.',
      },
      {
        id: 'l19-q10',
        chapterId: 'L19',
        type: 'numerical',
        difficulty: 'Difficult',
        question: 'A reverted gear train has $T_1 = 20, T_2 = 80, T_3 = 25, T_4 = 75$ (check $20+80 = 25+75 = 100$). Input runs at $1200\\text{ rpm}$ and $4\\text{ N}\\cdot\\text{m}$. Find ideal output torque $\\tau_4$.',
        correctValue: compoundGearTrain(20, 80, 25, 75, 1200, 4).outputTorque,
        unit: 'N·m',
        tolerancePct: 2,
        solutionExplanation: '$G = (80/20)(75/25) = 4 \\times 3 = 12$. Ideal output torque $= G \\times \\tau_1 = 12 \\times 4 = 48\\text{ N}\\cdot\\text{m}$.',
      },
      {
        id: 'l19-q11',
        chapterId: 'L19',
        type: 'mcq',
        difficulty: 'Difficult',
        question: 'Why are cycloidal or SHM cam-follower motion laws preferred over uniform velocity for high-speed robotic cams?',
        options: [
          { text: 'Uniform velocity creates infinite acceleration spikes (shock) at the start and end of the stroke', isCorrect: true, explanation: 'Instant velocity jumps on displacement–time diagrams produce huge acceleration/jerk spikes; SHM and cycloidal profiles keep motion smooth.' },
          { text: 'Uniform velocity gives zero displacement', isCorrect: false, explanation: 'It moves linearly, just with harsh corners.' },
          { text: 'Cycloidal cams have no follower', isCorrect: false, explanation: 'All cams drive a follower.' },
          { text: 'Uniform velocity reverses cam shaft spin', isCorrect: false, explanation: 'The cam still rotates steadily.' },
        ],
      },
    ],
    summary: {
      takeaway:
        'Simple trains cancel middle idlers ($N_1/N_n = T_n/T_1$); compound trains multiply ratios ($(T_2/T_1)(T_4/T_3)$). Each external mesh reverses direction; reverted trains obey $T_1+T_2 = T_3+T_4$.',
      definitions: [
        'Spur/helical/herringbone (parallel), bevel (intersecting), worm (skew), rack-pinion (R2T).',
        'Cam follower laws: uniform velocity, SHM, uniform accel/retardation, cycloidal.',
      ],
      formulas: [
        { label: 'Gear ratio', latex: 'G = \\frac{T_2}{T_1} = \\frac{N_1}{N_2}, \\quad \\text{compound: } \\frac{N_1}{N_4} = \\frac{T_2}{T_1}\\cdot\\frac{T_4}{T_3}' },
        { label: 'Reverted', latex: 'T_1 + T_2 = T_3 + T_4' },
      ],
    },
  },
];
