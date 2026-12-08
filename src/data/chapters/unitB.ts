import { ChapterData } from '../../types/course';
import {
  G_STD,
  atwoodMachine,
  bankedRoadAngleDeg,
  circularKinematics,
  collision1D,
  com1D,
  dotWork,
  flatTurnMaxSpeed,
  freeFallSpeed,
  inclineFriction,
  kineticEnergy,
  liftNormal,
  roundTo,
  springEnergy,
  verticalCircleSpeeds,
  verticalCircleTension,
} from '../../utils/physics';

const exL5LiftUp = liftNormal(60, 2, 'up');
const exL5Atwood = atwoodMachine(5, 3);
const exL6Incline = inclineFriction(4, 30, 0.5, 0.4);
const exL6Repose = inclineFriction(1, 30, 0.577, 0.4);

const exL7Car = (1000 * 10 * 10) / 50;
const exL7Freq = 5 / 10;
const exL7Period = 1 / exL7Freq;
const exL7Omega = 2 * Math.PI * exL7Freq;
const exL7Vel = exL7Omega * 0.3;
const exL7Kin = circularKinematics(0.5, 4, 3);
const exL7Vert = verticalCircleSpeeds(1);

const exL8Work = dotWork(20, 4, 60);
const exL8K1 = kineticEnergy(2, 2);
const exL8K2 = exL8K1 + 12;
const exL8Vf = Math.sqrt((2 * exL8K2) / 2);
const exL8Spring1 = springEnergy(200, 0.1);
const exL8Spring2 = springEnergy(100, 0.2);
const exL8Fall5m = freeFallSpeed(5);
const exL8FromRest = Math.sqrt((2 * 8) / 1);

const exL9Com = com1D([
  { m: 2, x: 0 },
  { m: 4, x: 3 },
]);
const exL9Boat = -(60 * 4) / 120;

const exL10Elastic = collision1D(2, 2, 6, 0, 1);
const exL10Inelastic = collision1D(4, 2, 6, 0, 0);

export const UNIT_B_CHAPTERS: ChapterData[] = [
  {
    id: 'L5',
    code: 'L5',
    title: "Forces and Newton's Laws",
    shortTitle: "Newton's Laws",
    unit: 'B',
    verifyBadge: {
      label: 'Verify against class notes',
      detail:
        'The L5 slide file only linked to the course website, so this chapter uses standard syllabus content as noted in notes.md.',
    },
    whyThisMatters:
      'To size motor torque for a lifting robot arm or keep a humanoid balanced on an incline, you must isolate each link with a Free Body Diagram and equate the net force to $m\\vec a$.',
    intuition: [
      'Objects are stubborn: they keep whatever velocity they already have unless an unbalanced push or pull forces them to change. Mass measures that stubbornness (inertia).',
      'Always draw one body by itself (FBD) and list only forces acting ON it—gravity, contact pushes, rope pulls. Never put action and reaction on the same diagram because they act on two different bodies.',
      'If you sit inside an accelerating lift or turning car, your frame is non-inertial; you feel a phantom "pseudo force" $-m\\vec a_{\\text{frame}}$ pushing opposite to the vehicle’s acceleration.',
    ],
    definitions: [
      {
        id: 'l5-force',
        term: 'Force',
        definition:
          'A push or pull that changes, or tends to change, a body’s state of rest or uniform motion. SI unit: newton (N) = $\\text{kg}\\cdot\\text{m/s}^2$.',
      },
      {
        id: 'l5-contact-field',
        term: 'Contact vs Field Forces',
        definition:
          'Contact forces require physical touch (normal, friction, tension, spring). Field (non-contact) forces act at a distance (gravity, electric, magnetic).',
      },
      {
        id: 'l5-inertia',
        term: 'Inertia',
        definition: 'The tendency of a body to resist changes to its state of rest or motion. Mass is the quantitative measure of inertia.',
      },
      {
        id: 'l5-frames',
        term: 'Inertial vs Non-Inertial Frame',
        definition:
          'An inertial frame is non-accelerating, where Newton’s laws hold directly. A non-inertial frame is accelerating, requiring pseudo forces.',
      },
      {
        id: 'l5-pseudo',
        term: 'Pseudo (Fictitious) Force',
        definition:
          'An apparent extra force $\\vec F_{\\text{pseudo}} = -m\\vec a_{\\text{frame}}$ added when analysing motion from a non-inertial (accelerating) frame, directed opposite to the frame’s acceleration.',
      },
      {
        id: 'l5-fbd',
        term: 'Free Body Diagram (FBD)',
        definition: 'A sketch of one body isolated alone, showing every external force acting on it as an arrow.',
      },
    ],
    formulas: [
      {
        id: 'l5-f-n2',
        name: "Newton's Second Law & Impulse",
        latex: '\\vec F_{net} = \\frac{d\\vec p}{dt} = m\\vec a \\quad (\\text{constant } m), \\qquad \\text{Impulse } J = F\\,\\Delta t = \\Delta p',
        symbols: [
          { symbol: '$\\vec F_{net}$', meaning: 'Vector sum of all external forces on the body', unit: 'N' },
          { symbol: '$\\vec p$', meaning: 'Linear momentum $m\\vec v$', unit: 'kg·m/s' },
          { symbol: '$m$', meaning: 'Mass', unit: 'kg' },
          { symbol: '$\\vec a$', meaning: 'Acceleration', unit: 'm/s²' },
          { symbol: '$J$', meaning: 'Impulse (area under $F$–$t$ curve)', unit: 'N·s' },
        ],
        whenApplies: '$\\vec F_{net} = m\\vec a$ applies to constant-mass bodies in an inertial frame.',
        whenNotApplies: 'Do not forget pseudo forces in accelerating frames, and use $d\\vec p/dt$ if mass varies (e.g. rockets).',
        derivation:
          'Momentum is $\\vec p = m\\vec v$. Differentiating at constant mass gives $d\\vec p/dt = m(d\\vec v/dt) = m\\vec a$. Integrating $\\vec F\\,dt = d\\vec p$ gives impulse $J = \\Delta p$.',
        dimensionalCheck: '$[m\\vec a] = [\\text{M L T}^{-2}]$ (N); $[F\\Delta t] = [\\text{M L T}^{-2}\\cdot\\text{T}] = [\\text{M L T}^{-1}] = [\\Delta p]$.',
      },
      {
        id: 'l5-f-lift',
        name: 'Lift Normal Force & Inclined Plane Components',
        latex: 'N_{\\text{up}} = m(g + a), \\quad N_{\\text{down}} = m(g - a), \\quad F_{\\parallel,\\text{incline}} = mg\\sin\\theta, \\quad N_{\\text{incline}} = mg\\cos\\theta',
        symbols: [
          { symbol: '$N$', meaning: 'Normal reaction force from floor/ramp', unit: 'N' },
          { symbol: '$g$', meaning: 'Gravitational acceleration ($9.8\\text{ m/s}^2$)', unit: 'm/s²' },
          { symbol: '$a$', meaning: 'Vertical acceleration magnitude of lift', unit: 'm/s²' },
          { symbol: '$\\theta$', meaning: 'Incline angle above horizontal', unit: 'deg or rad' },
        ],
        whenApplies: 'Vertical lift with constant $a$, or smooth inclined plane of angle $\\theta$.',
        whenNotApplies: 'In free fall ($a = g$ downward), $N = 0$. On a rough incline, add friction along the slope.',
        derivation:
          'For lift accelerating upward: $N - mg = ma \\implies N = m(g + a)$. On an incline, split vertical weight $mg$ along the slope ($mg\\sin\\theta$) and perpendicular to it ($mg\\cos\\theta$).',
        dimensionalCheck: '$m(g \\pm a)$ has dimensions $[\\text{M L T}^{-2}]$ = N.',
      },
      {
        id: 'l5-f-atwood',
        name: 'Atwood Machine & Pushed Two-Block System',
        latex: 'a_{\\text{Atwood}} = \\frac{(m_1 - m_2)g}{m_1 + m_2}, \\quad T = \\frac{2m_1 m_2 g}{m_1 + m_2}, \\qquad a_{\\text{blocks}} = \\frac{F}{m_1 + m_2}',
        symbols: [
          { symbol: '$m_1, m_2$', meaning: 'Two connected masses', unit: 'kg' },
          { symbol: '$T$', meaning: 'String tension (massless string, frictionless pulley)', unit: 'N' },
          { symbol: '$F$', meaning: 'External pushing force on two touching blocks', unit: 'N' },
        ],
        whenApplies: 'Ideal massless inextensible string and massless frictionless pulley; horizontal frictionless blocks.',
        whenNotApplies: 'Heavy pulley (add $I\\alpha$) or rough surface (subtract friction).',
        derivation:
          'For Atwood ($m_1 > m_2$): $m_1 g - T = m_1 a$ and $T - m_2 g = m_2 a$. Adding equations cancels $T$ to give $a$; substituting back gives $T$.',
        dimensionalCheck: 'Mass ratio $(m_1-m_2)/(m_1+m_2)$ is dimensionless, so $a$ has units of $g$ ($\\text{m/s}^2$) and $T$ has units of $mg$ (N).',
      },
    ],
    extraNotes: [
      {
        title: "Newton's Three Laws & FBD Method",
        items: [
          '1st law (inertia): a body stays at rest or in uniform straight-line motion unless a net external force acts.',
          '2nd law: net force = rate of change of momentum.',
          '3rd law: every action has an equal and opposite reaction acting on DIFFERENT bodies, so they never cancel.',
          'FBD method: isolate the body → draw all forces → choose axes (along & perpendicular to motion) → write $\\Sigma F = ma$ for each axis → solve.',
        ],
      },
    ],
    workedExamples: [
      {
        id: 'l5-ex-lift',
        title: 'Apparent Weight in an Accelerating Lift',
        problem: 'A $60\\text{ kg}$ technician stands on a scale in a lift accelerating upward at $a = 2\\text{ m/s}^2$ ($g = 9.8\\text{ m/s}^2$). Find the normal force $N$.',
        steps: [
          {
            prompt: 'Write the vertical equation of motion for the person',
            explanation: 'Upward acceleration means $N$ beats $mg$: $N - mg = ma$.',
            latex: 'N = m(g + a)',
          },
          {
            prompt: 'Substitute $m = 60\\text{ kg}, g = 9.8\\text{ m/s}^2, a = 2\\text{ m/s}^2$',
            explanation: '$N = 60(9.8 + 2) = 60 \\times 11.8$.',
            result: `${roundTo(exL5LiftUp, 1)} N`,
          },
        ],
        finalAnswer: `${roundTo(exL5LiftUp, 1)} N`,
        numericValue: exL5LiftUp,
        numericUnit: 'N',
      },
      {
        id: 'l5-ex-atwood',
        title: 'Atwood Machine Acceleration & Tension',
        problem: 'Masses $m_1 = 5\\text{ kg}$ and $m_2 = 3\\text{ kg}$ hang over a light frictionless pulley ($g = 9.8\\text{ m/s}^2$). Find $a$ and $T$.',
        steps: [
          {
            prompt: 'Compute acceleration $a$',
            explanation: 'Net driving weight is $(m_1 - m_2)g$ pulling total mass $(m_1 + m_2)$.',
            latex: 'a = \\frac{(5 - 3)(9.8)}{5 + 3} = \\frac{19.6}{8}',
            result: `${roundTo(exL5Atwood.a, 2)} m/s²`,
          },
          {
            prompt: 'Compute string tension $T$',
            explanation: 'Use $T = \\frac{2m_1 m_2 g}{m_1 + m_2} = \\frac{2(5)(3)(9.8)}{8}$.',
            result: `${roundTo(exL5Atwood.T, 2)} N`,
          },
        ],
        finalAnswer: `$a = ${roundTo(exL5Atwood.a, 2)}\\text{ m/s}^2, \\ T = ${roundTo(exL5Atwood.T, 2)}\\text{ N}$`,
        numericValue: exL5Atwood.a,
        numericUnit: 'm/s²',
      },
    ],
    traps: [
      {
        id: 'l5-trap-1',
        wrong: 'Action and reaction forces cancel out, so net force is always zero.',
        correct: 'Action and reaction act on DIFFERENT bodies, so they never cancel in one body’s FBD.',
        why: 'Only forces acting on the SAME chosen body appear in $\\Sigma F = ma$.',
      },
      {
        id: 'l5-trap-2',
        wrong: 'The normal force $N$ is always equal to $mg$.',
        correct: 'On an incline $N = mg\\cos\\theta$; in a lift accelerating up, $N = m(g+a)$; in free fall, $N = 0$.',
        why: '$N$ is whatever perpendicular contact force is needed to prevent penetrating the surface.',
      },
    ],
    practiceQuestions: [
      {
        id: 'l5-q1',
        chapterId: 'L5',
        type: 'numerical',
        difficulty: 'Easy',
        question: 'A $50\\text{ kg}$ box sits in a lift accelerating downward at $1.8\\text{ m/s}^2$ ($g = 9.8\\text{ m/s}^2$). Find the normal force on the box.',
        correctValue: liftNormal(50, 1.8, 'down'),
        unit: 'N',
        tolerancePct: 2,
        solutionExplanation: '$N = m(g - a) = 50(9.8 - 1.8) = 50 \\times 8 = 400\\text{ N}$.',
      },
      {
        id: 'l5-q2',
        chapterId: 'L5',
        type: 'numerical',
        difficulty: 'Easy',
        question: 'Two blocks of mass $4\\text{ kg}$ and $6\\text{ kg}$ are pushed together on a smooth floor by a $30\\text{ N}$ force. What is their acceleration?',
        correctValue: 30 / (4 + 6),
        unit: 'm/s²',
        tolerancePct: 2,
        solutionExplanation: '$a = F / (m_1 + m_2) = 30 / 10 = 3\\text{ m/s}^2$.',
      },
      {
        id: 'l5-q3',
        chapterId: 'L5',
        type: 'numerical',
        difficulty: 'Moderate',
        question: 'A $10\\text{ kg}$ crate rests on a smooth $30^\\circ$ incline ($g = 9.8\\text{ m/s}^2$). Find the normal force $N$.',
        correctValue: 10 * G_STD * Math.cos((30 * Math.PI) / 180),
        unit: 'N',
        tolerancePct: 2,
        solutionExplanation: '$N = mg\\cos 30^\\circ = 10 \\times 9.8 \\times 0.8660 \\approx 84.87\\text{ N}$.',
      },
      {
        id: 'l5-q4',
        chapterId: 'L5',
        type: 'numerical',
        difficulty: 'Moderate',
        question: 'A $0.5\\text{ kg}$ robot puck changes velocity from $2\\text{ m/s}$ to $10\\text{ m/s}$ in $0.2\\text{ s}$. What average net force acted on it?',
        correctValue: (0.5 * (10 - 2)) / 0.2,
        unit: 'N',
        tolerancePct: 2,
        solutionExplanation: 'Impulse $J = \\Delta p = 0.5(10 - 2) = 4\\text{ N}\\cdot\\text{s}$, so $F = J / \\Delta t = 4 / 0.2 = 20\\text{ N}$.',
      },
      {
        id: 'l5-q5',
        chapterId: 'L5',
        type: 'mcq',
        difficulty: 'Easy',
        question: 'Why do action and reaction forces NOT cancel each other?',
        options: [
          { text: 'They have slightly different magnitudes', isCorrect: false, explanation: 'Newton’s 3rd law states they have exact equal magnitude.' },
          { text: 'They act on two different bodies', isCorrect: true, explanation: 'Because one acts on body A and the other on body B, they never add in the same FBD.' },
          { text: 'They act in the same direction', isCorrect: false, explanation: 'They act in opposite directions.' },
          { text: 'One is always friction', isCorrect: false, explanation: 'They can be any pair of interaction forces (normal, gravity, tension).' },
        ],
      },
      {
        id: 'l5-q6',
        chapterId: 'L5',
        type: 'mcq',
        difficulty: 'Easy',
        question: 'In a lift whose cable snaps (free fall, $a = g$ downward), what is the normal force $N$ on a passenger of mass $m$?',
        options: [
          { text: '$2mg$', isCorrect: false, explanation: '$2mg$ happens when accelerating upward at $a = g$.' },
          { text: '$mg$', isCorrect: false, explanation: '$mg$ is when the lift is stationary or at constant velocity.' },
          { text: '$0\\text{ N}$', isCorrect: true, explanation: '$N = m(g - a) = m(g - g) = 0\\text{ N}$ (weightlessness).' },
          { text: '$-mg$', isCorrect: false, explanation: 'Normal force from a floor cannot pull downward.' },
        ],
      },
      {
        id: 'l5-q7',
        chapterId: 'L5',
        type: 'numerical',
        difficulty: 'Moderate',
        question: 'In an Atwood machine with $m_1 = 6\\text{ kg}$ and $m_2 = 4\\text{ kg}$ ($g = 9.8\\text{ m/s}^2$), find the tension in the string.',
        correctValue: atwoodMachine(6, 4).T,
        unit: 'N',
        tolerancePct: 2,
        solutionExplanation: '$T = \\frac{2m_1 m_2 g}{m_1 + m_2} = \\frac{2(6)(4)(9.8)}{10} = 47.04\\text{ N}$.',
      },
      {
        id: 'l5-q8',
        chapterId: 'L5',
        type: 'short',
        difficulty: 'Easy',
        question: 'List the 5 steps of the Free Body Diagram (FBD) method for solving mechanics problems.',
        modelAnswer:
          '1. Isolate the single body of interest. 2. Draw all external forces acting on it as arrows. 3. Choose convenient perpendicular axes (along and perpendicular to motion). 4. Write $\\Sigma F = ma$ along each axis. 5. Solve the equations simultaneously.',
        checklist: [
          'Isolate the body.',
          'Draw all external forces.',
          'Choose axes along and perpendicular to motion.',
          'Apply $\\Sigma F = ma$ per axis and solve.',
        ],
        explanation: 'Following this discipline prevents sign mistakes and forgotten normal forces.',
      },
      {
        id: 'l5-q9',
        chapterId: 'L5',
        type: 'numerical',
        difficulty: 'Difficult',
        question: 'Two touching blocks ($m_1 = 3\\text{ kg}$, $m_2 = 5\\text{ kg}$) rest on a smooth floor. You push $m_1$ with $F = 32\\text{ N}$. Find the contact force pushing $m_2$.',
        correctValue: (5 * 32) / (3 + 5),
        unit: 'N',
        tolerancePct: 2,
        solutionExplanation: 'Common acceleration $a = 32/(3+5) = 4\\text{ m/s}^2$. Only the contact force pushes $m_2$, so $N_{12} = m_2 a = 5 \\times 4 = 20\\text{ N}$.',
      },
      {
        id: 'l5-q10',
        chapterId: 'L5',
        type: 'numerical',
        difficulty: 'Difficult',
        question: 'An Atwood machine ($m_1 = 4\\text{ kg}, m_2 = 2\\text{ kg}$) is mounted inside a lift accelerating upward at $a_{\\text{lift}} = 2.2\\text{ m/s}^2$ ($g = 9.8\\text{ m/s}^2$). Find the string tension $T$.',
        correctValue: atwoodMachine(4, 2, G_STD + 2.2).T,
        unit: 'N',
        tolerancePct: 2,
        solutionExplanation: 'In the lift frame, effective gravity is $g_{\\text{eff}} = g + a_{\\text{lift}} = 12\\text{ m/s}^2$. So $T = \\frac{2(4)(2)(12)}{4+2} = 32\\text{ N}$.',
      },
      {
        id: 'l5-q11',
        chapterId: 'L5',
        type: 'mcq',
        difficulty: 'Difficult',
        question: 'A pendulum hangs from the ceiling of a robot cart accelerating forward ($+x$) at $a$. In the cart’s non-inertial frame, how do you model the pseudo force on the bob?',
        options: [
          { text: '$+ma$ forward along $+x$', isCorrect: false, explanation: 'Pseudo force always acts OPPOSITE to the frame’s acceleration.' },
          { text: '$-ma$ backward along $-x$', isCorrect: true, explanation: '$\\vec F_{\\text{pseudo}} = -m\\vec a_{\\text{frame}}$ pushes backward, tilting the pendulum behind the vertical.' },
          { text: '$mg$ upward', isCorrect: false, explanation: 'Gravity is a real force downward; horizontal frame acceleration creates a horizontal pseudo force.' },
          { text: 'Zero, because the pendulum is attached to the ceiling', isCorrect: false, explanation: 'Every mass inside an accelerating frame experiences $-m\\vec a_{\\text{frame}}$.' },
        ],
      },
    ],
    summary: {
      takeaway:
        'Isolate one body, draw real external forces (add $-m\\vec a_{\\text{frame}}$ only inside an accelerating frame), resolve along and perpendicular to motion, and apply $\\Sigma F = ma$.',
      definitions: [
        'Mass measures inertia; weight $W = mg$.',
        'Action–reaction pairs act on different bodies.',
        'Impulse $J = F\\Delta t = \\Delta p$.',
      ],
      formulas: [
        { label: 'Newton II & Impulse', latex: '\\vec F_{net} = m\\vec a, \\quad J = F\\Delta t = \\Delta p' },
        { label: 'Lift & Incline', latex: 'N_{\\text{lift}} = m(g \\pm a), \\quad N_{\\text{incline}} = mg\\cos\\theta' },
      ],
    },
  },
  {
    id: 'L6',
    code: 'L6',
    title: 'Friction',
    shortTitle: 'Friction',
    unit: 'B',
    verifyBadge: {
      label: 'Verify against class notes',
      detail:
        'The L6 slide file only linked to the course website, so this chapter uses standard syllabus content as noted in notes.md.',
    },
    whyThisMatters:
      'Without friction, wheeled robots could not accelerate, grippers could not hold parts, and brakes could not stop. Yet excessive friction wastes battery power and overheats joints.',
    intuition: [
      'Static friction is a smart guardian: if you push a heavy box gently with $5\\text{ N}$, friction pushes back with exactly $5\\text{ N}$. It adjusts from $0$ up to a ceiling $\\mu_s N$.',
      'Once you push past $\\mu_s N$, microscopic welds snap and the box slides. Kinetic friction $\\mu_k N$ is slightly smaller than maximum static friction—that is why it is harder to start moving a heavy crate than to keep it sliding.',
      'Pulling slightly upward reduces the normal squeeze $N$ (lowering friction), while pushing downward increases $N$ (raising friction).',
    ],
    definitions: [
      {
        id: 'l6-friction',
        term: 'Friction',
        definition:
          'A contact force acting parallel to the contact surface that opposes relative motion, or attempted relative motion, between two surfaces.',
      },
      {
        id: 'l6-normal',
        term: 'Normal Force ($N$)',
        definition: 'The contact force acting perpendicular to the surface.',
      },
      {
        id: 'l6-static',
        term: 'Static Friction',
        definition:
          'Acts when there is no sliding. It is self-adjusting, from $0$ up to a maximum value (limiting friction) $\\mu_s N$.',
      },
      {
        id: 'l6-kinetic',
        term: 'Kinetic (Sliding) Friction',
        definition:
          'Acts during relative sliding. It is roughly constant ($\\mu_k N$) and smaller than limiting static friction ($\\mu_k < \\mu_s$).',
      },
      {
        id: 'l6-rolling',
        term: 'Rolling Friction',
        definition: 'Resistance to rolling motion, much smaller than sliding friction.',
      },
      {
        id: 'l6-mu',
        term: 'Coefficient of Friction ($\\mu$)',
        definition:
          'A dimensionless ratio ($f/N$) with no units. It depends on the pair of contacting materials, not on apparent contact area.',
      },
    ],
    formulas: [
      {
        id: 'l6-f-laws',
        name: 'Static & Kinetic Friction Laws',
        latex: 'f_s \\le \\mu_s N, \\qquad f_k = \\mu_k N, \\qquad \\mu_k < \\mu_s',
        symbols: [
          { symbol: '$f_s, f_k$', meaning: 'Static and kinetic friction forces', unit: 'N' },
          { symbol: '$\\mu_s, \\mu_k$', meaning: 'Coefficients of static and kinetic friction', unit: 'dimensionless' },
          { symbol: '$N$', meaning: 'Normal contact force', unit: 'N' },
        ],
        whenApplies: 'Dry solid surfaces in contact.',
        whenNotApplies: 'Do NOT write $f_s = \\mu_s N$ unless the body is on the verge of slipping!',
        derivation:
          'Higher normal force presses microscopic asperities tighter together, increasing real contact area proportionally to $N$, hence maximum $f \\propto N$.',
        dimensionalCheck: '$\\mu$ is dimensionless, so $\\mu N$ has units of force (N).',
      },
      {
        id: 'l6-f-repose',
        name: 'Angle of Repose & Incline Acceleration',
        latex: '\\tan\\theta_{\\text{repose}} = \\mu_s, \\qquad a_{\\text{down}} = g(\\sin\\theta - \\mu_k\\cos\\theta)',
        symbols: [
          { symbol: '$\\theta$', meaning: 'Slope angle', unit: 'deg or rad' },
          { symbol: '$a_{\\text{down}}$', meaning: 'Acceleration sliding down a rough ramp', unit: 'm/s²' },
        ],
        whenApplies: 'Block on an inclined plane of angle $\\theta$.',
        whenNotApplies: '$a_{\\text{down}}$ formula applies only when sliding has begun ($\\tan\\theta > \\mu_s$).',
        derivation:
          'At incipient slip: $mg\\sin\\theta = f_{s,\\max} = \\mu_s (mg\\cos\\theta) \\implies \\tan\\theta = \\mu_s$. When sliding: $ma = mg\\sin\\theta - \\mu_k mg\\cos\\theta$.',
        dimensionalCheck: '$\\sin\\theta, \\cos\\theta, \\mu_k$ are dimensionless, so $a$ has dimensions of $g$ ($\\text{m/s}^2$).',
      },
      {
        id: 'l6-f-turn',
        name: 'Push/Pull Normal Force & Flat Turn Max Speed',
        latex: 'N_{\\text{pull}} = mg - F\\sin\\theta, \\quad N_{\\text{push}} = mg + F\\sin\\theta, \\quad v_{\\max} = \\sqrt{\\mu g r}',
        symbols: [
          { symbol: '$F$', meaning: 'Applied force at angle $\\theta$ to horizontal', unit: 'N' },
          { symbol: '$r$', meaning: 'Radius of flat circular turn', unit: 'm' },
          { symbol: '$v_{\\max}$', meaning: 'Maximum safe speed without skidding', unit: 'm/s' },
        ],
        whenApplies: 'Angled pulling/pushing on a level floor; car or wheeled robot taking an unbanked turn.',
        whenNotApplies: 'On a banked turn, normal force also helps provide centripetal force.',
        derivation:
          'On a flat turn, static friction provides centripetal force: $mv^2/r \\le \\mu_s mg \\implies v \\le \\sqrt{\\mu_s gr}$.',
        dimensionalCheck: '$[\\sqrt{\\mu g r}] = [\\sqrt{\\text{L T}^{-2}\\cdot\\text{L}}] = [\\text{L T}^{-1}]$ = m/s.',
      },
    ],
    extraNotes: [
      {
        title: 'All Standard Friction Results (from notes.md)',
        items: [
          'Block pushed up an incline: needed steady force $F = mg(\\sin\\theta + \\mu\\cos\\theta)$.',
          'Horizontal surface pushed by $F$: if $F \\le \\mu_s mg$, friction $= F$ and nothing moves. If $F > \\mu_s mg$, it slides and $a = (F - \\mu_k mg)/m$.',
        ],
      },
    ],
    workedExamples: [
      {
        id: 'l6-ex-incline',
        title: 'Does the Block Slip on the Incline?',
        problem:
          'A $4\\text{ kg}$ block rests on a $30^\\circ$ incline with $\\mu_s = 0.5$ and $\\mu_k = 0.4$ ($g = 9.8\\text{ m/s}^2$). Does it slip? If so, find its acceleration.',
        steps: [
          {
            prompt: 'Find $N$, gravity along slope $mg\\sin\\theta$, and max static friction $f_{\\max}$',
            explanation: '$N = mg\\cos 30^\\circ$, $f_{\\max} = \\mu_s N$.',
            result: `$N \\approx ${roundTo(exL6Incline.N, 2)}\\text{ N}, \\ mg\\sin 30^\\circ = ${roundTo(exL6Incline.mgSin, 2)}\\text{ N}, \\ f_{\\max} \\approx ${roundTo(exL6Incline.fMax, 2)}\\text{ N}$`,
          },
          {
            prompt: 'Compare $mg\\sin\\theta$ vs $f_{\\max}$',
            explanation: `Since $${roundTo(exL6Incline.mgSin, 2)}\\text{ N} > ${roundTo(exL6Incline.fMax, 2)}\\text{ N}$ (equivalently $\\tan 30^\\circ \\approx 0.577 > 0.5$), the block slips!`,
            result: 'Block slides down',
          },
          {
            prompt: 'Use kinetic friction $\\mu_k = 0.4$ to find acceleration',
            explanation: '$a = g(\\sin 30^\\circ - 0.4\\cos 30^\\circ)$.',
            result: `$a \\approx ${roundTo(exL6Incline.accel, 2)}\\text{ m/s}^2$`,
          },
        ],
        finalAnswer: `Slips; $a \\approx ${roundTo(exL6Incline.accel, 2)}\\text{ m/s}^2$`,
        numericValue: exL6Incline.accel,
        numericUnit: 'm/s²',
      },
      {
        id: 'l6-ex-repose',
        title: 'Angle of Repose Check',
        problem: 'If a block just starts to slide when the ramp reaches $30^\\circ$, what is $\\mu_s$?',
        steps: [
          {
            prompt: 'Apply $\\mu_s = \\tan\\theta$',
            explanation: 'At the angle of repose, $mg\\sin\\theta = \\mu_s mg\\cos\\theta$.',
            latex: '\\mu_s = \\tan 30^\\circ = \\frac{1}{\\sqrt{3}}',
            result: `${roundTo(Math.tan((30 * Math.PI) / 180), 3)} (also note repose angle for μs=0.577 is ${roundTo(exL6Repose.reposeAngleDeg, 1)}°)`,
          },
        ],
        finalAnswer: `$\\mu_s \\approx ${roundTo(Math.tan((30 * Math.PI) / 180), 3)}$`,
        numericValue: Math.tan((30 * Math.PI) / 180),
        numericUnit: '',
      },
    ],
    traps: [
      {
        id: 'l6-trap-1',
        wrong: 'Static friction is always equal to $\\mu_s N$.',
        correct: 'Static friction is self-adjusting and equals whatever force is needed to prevent sliding, up to $\\mu_s N$.',
        why: 'If you push a $100\\text{ N}$ limit box with $10\\text{ N}$, friction is $10\\text{ N}$—not $100\\text{ N}$ (otherwise the box would accelerate backward!).',
      },
      {
        id: 'l6-trap-2',
        wrong: 'Wider tyres double friction because contact area is doubled.',
        correct: 'Dry friction ($\\mu N$) depends on surface materials and normal force, not contact area.',
        why: 'Bigger area spreads the same $N$ over more area, lowering pressure proportionally.',
      },
    ],
    practiceQuestions: [
      {
        id: 'l6-q1',
        chapterId: 'L6',
        type: 'numerical',
        difficulty: 'Easy',
        question: 'A $10\\text{ kg}$ crate sits on a flat floor with $\\mu_s = 0.5$ ($g = 9.8\\text{ m/s}^2$). You push horizontally with $30\\text{ N}$. What is the friction force acting on the crate?',
        correctValue: 30,
        unit: 'N',
        tolerancePct: 2,
        solutionExplanation: 'Limiting static friction is $\\mu_s mg = 0.5 \\times 10 \\times 9.8 = 49\\text{ N}$. Since $30\\text{ N} \\le 49\\text{ N}$, it does not move and static friction equals the applied $30\\text{ N}$.',
      },
      {
        id: 'l6-q2',
        chapterId: 'L6',
        type: 'numerical',
        difficulty: 'Moderate',
        question: 'In Q1 ($m = 10\\text{ kg}, \\mu_s = 0.5, \\mu_k = 0.3, g = 9.8$), if you push horizontally with $60\\text{ N}$, what is the crate’s acceleration?',
        correctValue: (60 - 0.3 * 10 * G_STD) / 10,
        unit: 'm/s²',
        tolerancePct: 2,
        solutionExplanation: '$60\\text{ N} > 49\\text{ N}$, so it slides! Kinetic friction $f_k = 0.3 \\times 98 = 29.4\\text{ N}$. $a = (60 - 29.4)/10 = 3.06\\text{ m/s}^2$.',
      },
      {
        id: 'l6-q3',
        chapterId: 'L6',
        type: 'numerical',
        difficulty: 'Easy',
        question: 'A block on a ramp just begins to slide when the ramp angle reaches $45^\\circ$. What is $\\mu_s$?',
        correctValue: Math.tan((45 * Math.PI) / 180),
        unit: '',
        tolerancePct: 2,
        solutionExplanation: 'At angle of repose, $\\mu_s = \\tan 45^\\circ = 1$.',
      },
      {
        id: 'l6-q4',
        chapterId: 'L6',
        type: 'numerical',
        difficulty: 'Moderate',
        question: 'An autonomous rover takes a flat circular turn of radius $r = 20\\text{ m}$ where $\\mu_s = 0.5$ ($g = 9.8\\text{ m/s}^2$). What is its maximum safe speed without skidding?',
        correctValue: flatTurnMaxSpeed(0.5, 20),
        unit: 'm/s',
        tolerancePct: 2,
        solutionExplanation: '$v_{\\max} = \\sqrt{\\mu_s g r} = \\sqrt{0.5 \\times 9.8 \\times 20} = \\sqrt{98} \\approx 9.90\\text{ m/s}$.',
      },
      {
        id: 'l6-q5',
        chapterId: 'L6',
        type: 'mcq',
        difficulty: 'Easy',
        question: 'Why is it easier to pull a heavy suitcase with an upward-angled handle than to push it with a downward-angled handle?',
        options: [
          { text: 'Pulling lowers $\\mu_k$', isCorrect: false, explanation: '$\\mu_k$ depends on materials, not pulling vs pushing.' },
          { text: 'Pulling reduces the normal force $N = mg - F\\sin\\theta$', isCorrect: true, explanation: 'Smaller $N$ reduces friction $\\mu N$, whereas pushing downward increases $N = mg + F\\sin\\theta$.' },
          { text: 'Pulling eliminates gravity', isCorrect: false, explanation: 'Weight $mg$ stays unchanged.' },
          { text: 'Pushing makes static friction zero', isCorrect: false, explanation: 'Pushing increases normal force and friction.' },
        ],
      },
      {
        id: 'l6-q6',
        chapterId: 'L6',
        type: 'mcq',
        difficulty: 'Easy',
        question: 'How do $\\mu_s$ and $\\mu_k$ compare for the same pair of dry surfaces?',
        options: [
          { text: '$\\mu_k > \\mu_s$', isCorrect: false, explanation: 'Kinetic friction is smaller than limiting static friction.' },
          { text: '$\\mu_k < \\mu_s$', isCorrect: true, explanation: 'Once sliding begins, kinetic friction is smaller than the peak static friction.' },
          { text: '$\\mu_k = 2\\mu_s$', isCorrect: false, explanation: 'False; $\\mu_k < \\mu_s$.' },
          { text: 'Rolling friction is larger than $\\mu_s$', isCorrect: false, explanation: 'Rolling friction is much smaller than sliding friction.' },
        ],
      },
      {
        id: 'l6-q7',
        chapterId: 'L6',
        type: 'numerical',
        difficulty: 'Moderate',
        question: 'A $5\\text{ kg}$ block is pushed steadily up a $30^\\circ$ incline with $\\mu_k = 0.2$ ($g = 9.8\\text{ m/s}^2$). Find the parallel push force $F$ needed for constant velocity.',
        correctValue: 5 * G_STD * (Math.sin((30 * Math.PI) / 180) + 0.2 * Math.cos((30 * Math.PI) / 180)),
        unit: 'N',
        tolerancePct: 2,
        solutionExplanation: '$F = mg(\\sin 30^\\circ + 0.2\\cos 30^\\circ) = 49(0.5 + 0.1732) \\approx 32.99\\text{ N}$.',
      },
      {
        id: 'l6-q8',
        chapterId: 'L6',
        type: 'short',
        difficulty: 'Easy',
        question: 'Explain the trap: "Static friction always equals $\\mu_s N$."',
        modelAnswer:
          'False. $\\mu_s N$ is only the maximum (limiting) static friction right before sliding starts. When the applied force is smaller than $\\mu_s N$, static friction self-adjusts to exactly match the applied force ($f_s \\le \\mu_s N$) so the object stays at rest.',
        checklist: [
          '$\\mu_s N$ is only the maximum possible static friction.',
          'Static friction is self-adjusting ($f_s \\le \\mu_s N$).',
          'Equals applied force when no slip occurs.',
        ],
        explanation: 'This prevents wrong answers on horizontal-block equilibrium questions.',
      },
      {
        id: 'l6-q9',
        chapterId: 'L6',
        type: 'numerical',
        difficulty: 'Difficult',
        question: 'A $10\\text{ kg}$ crate on a level floor ($g = 9.8\\text{ m/s}^2$) is pulled with $F = 40\\text{ N}$ angled $30^\\circ$ ABOVE the horizontal. Find the normal force $N$.',
        correctValue: 10 * G_STD - 40 * Math.sin((30 * Math.PI) / 180),
        unit: 'N',
        tolerancePct: 2,
        solutionExplanation: 'Pulling upward relieves normal contact: $N = mg - F\\sin 30^\\circ = 98 - 20 = 78\\text{ N}$.',
      },
      {
        id: 'l6-q10',
        chapterId: 'L6',
        type: 'numerical',
        difficulty: 'Difficult',
        question: 'For that same $10\\text{ kg}$ crate ($N = 78\\text{ N}$) with $\\mu_s = 0.4$, what is the limiting (maximum) static friction force $f_{s,\\max}$?',
        correctValue: 0.4 * (10 * G_STD - 40 * Math.sin((30 * Math.PI) / 180)),
        unit: 'N',
        tolerancePct: 2,
        solutionExplanation: '$f_{s,\\max} = \\mu_s N = 0.4 \\times 78 = 31.2\\text{ N}$. (Since $F\\cos 30^\\circ \\approx 34.64\\text{ N} > 31.2\\text{ N}$, the crate slips!)',
      },
      {
        id: 'l6-q11',
        chapterId: 'L6',
        type: 'numerical',
        difficulty: 'Difficult',
        question: 'A gripper presses a $2\\text{ kg}$ block horizontally against a vertical wall ($\\mu_s = 0.4, g = 9.8\\text{ m/s}^2$). What minimum horizontal clamp force $F$ prevents slipping?',
        correctValue: (2 * G_STD) / 0.4,
        unit: 'N',
        tolerancePct: 2,
        solutionExplanation: 'The horizontal clamp supplies normal force $N = F$. Vertical friction must support weight: $\\mu_s F \\ge mg \\implies F \\ge 19.6 / 0.4 = 49\\text{ N}$.',
      },
    ],
    summary: {
      takeaway:
        'Static friction self-adjusts up to $\\mu_s N$; kinetic friction is $\\mu_k N < \\mu_s N$. Angle of repose satisfies $\\tan\\theta = \\mu_s$, and flat turn max speed is $\\sqrt{\\mu gr}$.',
      definitions: [
        'Friction opposes relative (or attempted) motion parallel to surface.',
        'Rolling friction $\\ll$ sliding friction.',
      ],
      formulas: [
        { label: 'Friction laws', latex: 'f_s \\le \\mu_s N, \\quad f_k = \\mu_k N' },
        { label: 'Incline & Turn', latex: '\\tan\\theta = \\mu_s, \\quad a = g(\\sin\\theta - \\mu_k\\cos\\theta), \\quad v_{\\max} = \\sqrt{\\mu gr}' },
      ],
    },
  },
  {
    id: 'L7',
    code: 'L7',
    title: 'Circular Motion',
    shortTitle: 'Circular Motion',
    unit: 'B',
    whyThisMatters:
      'Every robotic joint, wheel, centrifuge, and curved AGV path follows circular arcs. Knowing centripetal acceleration $v^2/r$ prevents wheeled robots from tipping or skidding on turns and sizes bearings safely.',
    intuition: [
      'Even if a robot drives at a constant $2\\text{ m/s}$ around a circle, its velocity arrow is constantly rotating—so it IS accelerating inward! That inward pull is called centripetal force.',
      'Centripetal force is not a magic new force of nature; it is a job description filled by whatever real force pulls inward—string tension, road friction, gravity, or a banked normal force.',
      'On a vertical loop, gravity helps you at the top and fights you at the bottom. If you go slower than $\\sqrt{gr}$ at the top, the string goes slack and the ball drops out of the circle.',
    ],
    definitions: [
      {
        id: 'l7-angpos',
        term: 'Angular Position & Radian Conversion',
        definition:
          'Polar coordinates $(r, \\theta)$ with $\\theta$ in radians. $\\theta(\\text{rad}) = \\theta(\\text{deg}) \\times \\pi/180$. One full revolution $= 2\\pi\\text{ rad} = 360^\\circ$.',
      },
      {
        id: 'l7-unitvec',
        term: 'Radial & Tangential Unit Vectors',
        definition: '$\\hat{r}$ points radially outward from the centre. $\\hat{\\theta}$ (tangential) points along the direction of increasing $\\theta$.',
      },
      {
        id: 'l7-angvel',
        term: 'Angular Displacement, Velocity & Acceleration',
        definition:
          'Angular displacement $\\Delta\\theta = \\theta_{\\text{final}} - \\theta_{\\text{initial}}$ (rad). Angular velocity $\\omega = d\\theta/dt$ (rad/s). Angular acceleration $\\alpha = d\\omega/dt$ ($\\text{rad/s}^2$).',
      },
      {
        id: 'l7-tf',
        term: 'Time Period ($T$) & Frequency ($f$)',
        definition:
          'Time period $T$ (s) is the time for one revolution. Frequency $f$ (Hz) is revolutions per second: $f = 1/T$.',
      },
      {
        id: 'l7-ucm',
        term: 'Uniform Circular Motion (UCM)',
        definition:
          'Circular motion at constant speed ($\\alpha = 0$). Velocity still changes because its direction rotates, so the body has inward centripetal acceleration.',
      },
      {
        id: 'l7-centripetal',
        term: 'Centripetal Force',
        definition:
          'The net inward force needed for circular motion ($mv^2/r$). Tension, friction, gravity, or normal force supplies it—it is NOT a separate force.',
      },
      {
        id: 'l7-centrifugal',
        term: 'Centrifugal Force',
        definition:
          'A fictitious outward force $m\\omega^2 r$ used ONLY in a rotating (non-inertial) frame.',
      },
    ],
    formulas: [
      {
        id: 'l7-f-ang',
        name: 'Arc Length, Linear Speed & Angular Frequency',
        latex: 's = r\\theta, \\qquad v = r\\omega, \\qquad \\omega = 2\\pi f = \\frac{2\\pi}{T}',
        symbols: [
          { symbol: '$s$', meaning: 'Arc length along circle', unit: 'm' },
          { symbol: '$r$', meaning: 'Radius of circle', unit: 'm' },
          { symbol: '$\\theta$', meaning: 'Angle in radians', unit: 'rad' },
          { symbol: '$\\omega$', meaning: 'Angular speed', unit: 'rad/s' },
          { symbol: '$f, T$', meaning: 'Frequency (Hz) and period (s)', unit: 'Hz, s' },
        ],
        whenApplies: 'Any circular motion with $\\theta$ measured in radians.',
        whenNotApplies: 'Fails if you plug $\\theta$ in degrees into $s = r\\theta$!',
        derivation: 'By definition of radian, $\\theta = s/r \\implies s = r\\theta$. Differentiating wrt $t$ at constant $r$ gives $v = r\\omega$. One revolution covers $2\\pi$ rad in time $T$.',
        dimensionalCheck: 'Radians are dimensionless, so $[r\\theta] = [\\text{L}]$ and $[r\\omega] = [\\text{L T}^{-1}]$.',
      },
      {
        id: 'l7-f-acc',
        name: 'Radial & Tangential Acceleration and Centripetal Force',
        latex: 'a_r = \\frac{v^2}{r} = r\\omega^2 \\ (\\text{inward}), \\quad a_t = r\\alpha, \\quad a = \\sqrt{a_r^2 + a_t^2}, \\quad F_c = \\frac{mv^2}{r} = mr\\omega^2',
        symbols: [
          { symbol: '$a_r$', meaning: 'Radial (centripetal) acceleration changing direction', unit: 'm/s²' },
          { symbol: '$a_t$', meaning: 'Tangential acceleration changing speed', unit: 'm/s²' },
          { symbol: '$F_c$', meaning: 'Required net inward centripetal force', unit: 'N' },
        ],
        whenApplies: 'Any curved/circular path of radius $r$.',
        whenNotApplies: 'In UCM, $a_t = 0$ so $a = a_r$. Do not draw $F_c$ as an extra arrow alongside tension/friction!',
        derivation:
          'Rotating $\\hat{r}$ and $\\hat{\\theta}$ gives $d\\hat{\\theta}/dt = -\\omega\\hat{r}$, so velocity change from direction rotation is $v\\omega = r\\omega^2 = v^2/r$ inward.',
        dimensionalCheck: '$[v^2/r] = [\\text{L}^2\\text{T}^{-2}/\\text{L}] = [\\text{L T}^{-2}]$; $[mv^2/r] = [\\text{M L T}^{-2}]$ = N.',
      },
      {
        id: 'l7-f-rotkin',
        name: 'Constant Angular Acceleration Equations',
        latex: '\\omega = \\omega_0 + \\alpha t, \\qquad \\theta = \\omega_0 t + \\tfrac{1}{2}\\alpha t^2, \\qquad \\omega^2 = \\omega_0^2 + 2\\alpha\\theta',
        symbols: [
          { symbol: '$\\omega_0, \\omega$', meaning: 'Initial and final angular velocity', unit: 'rad/s' },
          { symbol: '$\\alpha$', meaning: 'Constant angular acceleration', unit: 'rad/s²' },
        ],
        whenApplies: 'Constant angular acceleration $\\alpha$.',
        whenNotApplies: 'Does not apply if torque or $\\alpha$ varies with time or angle.',
        derivation: 'Exact rotational twin of 1D SUVAT equations via $x\\leftrightarrow\\theta, v\\leftrightarrow\\omega, a\\leftrightarrow\\alpha$.',
        dimensionalCheck: '$[\\alpha t] = [\\text{T}^{-2}\\cdot\\text{T}] = [\\text{T}^{-1}]$ = rad/s.',
      },
      {
        id: 'l7-f-vert',
        name: 'Vertical Circle & Banked Road',
        latex: 'T_{\\text{bottom}} = mg + \\frac{mv^2}{r}, \\quad T_{\\text{top}} = \\frac{mv^2}{r} - mg, \\quad v_{\\text{top,min}} = \\sqrt{gr}, \\quad \\tan\\theta_{\\text{bank}} = \\frac{v^2}{rg}',
        symbols: [
          { symbol: '$T$', meaning: 'String tension in vertical loop', unit: 'N' },
          { symbol: '$v_{\\text{top,min}}$', meaning: 'Minimum speed at top before string goes slack ($T=0$)', unit: 'm/s' },
          { symbol: '$\\theta_{\\text{bank}}$', meaning: 'Ideal frictionless road banking angle', unit: 'deg or rad' },
        ],
        whenApplies: 'Vertical loop on a string (or track normal force); frictionless banked road.',
        whenNotApplies: 'A rigid rod (unlike a string) can push outward, so $v_{\\text{top,min}} = 0$ for a rod.',
        derivation:
          'At top, both $T$ and $mg$ point down toward the centre: $T + mg = mv^2/r$. Setting $T = 0$ gives $v_{\\text{top,min}} = \\sqrt{gr}$. Energy conservation from bottom to top ($\\Delta h = 2r$) gives $v_{\\text{bottom,min}} = \\sqrt{5gr}$.',
        dimensionalCheck: '$[\\sqrt{gr}] = [\\text{L T}^{-1}]$ = m/s; $v^2/(rg)$ is dimensionless.',
      },
    ],
    extraNotes: [
      {
        title: 'Problem-Solving Method (notes.md)',
        items: [
          '1. Sketch the path and mark the centre.',
          '2. Draw the FBD with real forces only (inertial frame).',
          '3. Resolve radially and tangentially: $\\Sigma F_r = mv^2/r$ and $\\Sigma F_t = ma_t$.',
          '4. Check units.',
        ],
      },
    ],
    workedExamples: [
      {
        id: 'l7-ex-car',
        title: 'Car on a Flat Bend',
        problem: 'A $1000\\text{ kg}$ car rounds a flat bend of radius $r = 50\\text{ m}$ at $v = 10\\text{ m/s}$. Find the friction force required.',
        steps: [
          {
            prompt: 'Identify the inward centripetal force',
            explanation: 'Friction supplies the entire centripetal force $F_c = mv^2/r$.',
            latex: 'f = \\frac{1000 \\times 10^2}{50}',
            result: `${exL7Car} N`,
          },
        ],
        finalAnswer: `${exL7Car} N`,
        numericValue: exL7Car,
        numericUnit: 'N',
      },
      {
        id: 'l7-ex-wheel',
        title: 'Revolutions to Frequency, Period & Speed',
        problem: 'A wheel makes $5$ revolutions in $10\\text{ s}$ with radius $r = 0.30\\text{ m}$. Find $f$, $T$, $\\omega$, and $v$.',
        steps: [
          {
            prompt: 'Compute $f$ and $T$',
            explanation: '$f = 5 / 10 = 0.5\\text{ Hz}$, $T = 1/f = 2\\text{ s}$.',
            result: `$f = ${exL7Freq}\\text{ Hz}, \\ T = ${exL7Period}\\text{ s}$`,
          },
          {
            prompt: 'Compute $\\omega$ and $v$',
            explanation: '$\\omega = 2\\pi f = \\pi\\text{ rad/s}$, and $v = r\\omega = 0.30\\pi$.',
            result: `$\\omega \\approx ${roundTo(exL7Omega, 3)}\\text{ rad/s}, \\ v \\approx ${roundTo(exL7Vel, 3)}\\text{ m/s}$`,
          },
        ],
        finalAnswer: `$f = 0.5\\text{ Hz}, \\ T = 2\\text{ s}, \\ \\omega = \\pi\\text{ rad/s}, \\ v \\approx ${roundTo(exL7Vel, 3)}\\text{ m/s}$`,
        numericValue: exL7Vel,
        numericUnit: 'm/s',
      },
      {
        id: 'l7-ex-accel',
        title: 'Radial vs Tangential Acceleration',
        problem: 'At an instant, $r = 0.5\\text{ m}$, $\\omega = 4\\text{ rad/s}$, and $\\alpha = 3\\text{ rad/s}^2$. Find $v$, $a_t$, and $a_r$.',
        steps: [
          {
            prompt: 'Compute $v = r\\omega$',
            explanation: '$v = 0.5 \\times 4$.',
            result: `${exL7Kin.v} m/s`,
          },
          {
            prompt: 'Compute $a_t = r\\alpha$ and $a_r = r\\omega^2$',
            explanation: '$a_t = 0.5 \\times 3 = 1.5\\text{ m/s}^2$ and $a_r = 0.5 \\times 4^2 = 8\\text{ m/s}^2$.',
            result: `$a_t = ${exL7Kin.at}\\text{ m/s}^2, \\ a_r = ${exL7Kin.ar}\\text{ m/s}^2$`,
          },
        ],
        finalAnswer: `$v = ${exL7Kin.v}\\text{ m/s}, \\ a_t = ${exL7Kin.at}\\text{ m/s}^2, \\ a_r = ${exL7Kin.ar}\\text{ m/s}^2$`,
        numericValue: exL7Kin.ar,
        numericUnit: 'm/s²',
      },
    ],
    traps: [
      {
        id: 'l7-trap-1',
        wrong: 'Centrifugal force is a real outward force acting in every circular motion problem.',
        correct: 'Centrifugal force is a fictitious force used ONLY in the rotating (non-inertial) frame.',
        why: 'In an inertial ground frame, only inward centripetal forces (tension, friction, gravity, normal) act.',
      },
      {
        id: 'l7-trap-2',
        wrong: 'Uniform circular motion has zero acceleration because speed is constant.',
        correct: 'Velocity changes direction continuously, so $a_r = v^2/r$ inward is non-zero.',
        why: 'Acceleration is rate of change of the velocity vector, not just speed.',
      },
    ],
    practiceQuestions: [
      {
        id: 'l7-q1',
        chapterId: 'L7',
        type: 'numerical',
        difficulty: 'Easy',
        question: 'A disc spins at $f = 2\\text{ Hz}$. What is its angular speed $\\omega$?',
        correctValue: 2 * Math.PI * 2,
        unit: 'rad/s',
        tolerancePct: 2,
        solutionExplanation: '$\\omega = 2\\pi f = 4\\pi \\approx 12.57\\text{ rad/s}$.',
      },
      {
        id: 'l7-q2',
        chapterId: 'L7',
        type: 'numerical',
        difficulty: 'Easy',
        question: 'A $2\\text{ kg}$ mass swings in a horizontal circle of radius $0.5\\text{ m}$ at $v = 3\\text{ m/s}$. Find the string tension.',
        correctValue: (2 * 3 * 3) / 0.5,
        unit: 'N',
        tolerancePct: 2,
        solutionExplanation: '$T = mv^2/r = (2 \\times 9)/0.5 = 36\\text{ N}$.',
      },
      {
        id: 'l7-q3',
        chapterId: 'L7',
        type: 'numerical',
        difficulty: 'Moderate',
        question: 'What is the minimum speed at the top of a $1\\text{ m}$ radius vertical string loop ($g = 9.8\\text{ m/s}^2$) so the string stays taut?',
        correctValue: exL7Vert.vTopMin,
        unit: 'm/s',
        tolerancePct: 2,
        solutionExplanation: '$v_{\\text{top,min}} = \\sqrt{gr} = \\sqrt{9.8 \\times 1} \\approx 3.13\\text{ m/s}$.',
      },
      {
        id: 'l7-q4',
        chapterId: 'L7',
        type: 'numerical',
        difficulty: 'Moderate',
        question: 'For the same $r = 1\\text{ m}$ loop ($g = 9.8\\text{ m/s}^2$), what is the minimum speed at the bottom to complete the vertical loop?',
        correctValue: exL7Vert.vBottomMin,
        unit: 'm/s',
        tolerancePct: 2,
        solutionExplanation: '$v_{\\text{bottom,min}} = \\sqrt{5gr} = \\sqrt{49} = 7\\text{ m/s}$.',
      },
      {
        id: 'l7-q5',
        chapterId: 'L7',
        type: 'numerical',
        difficulty: 'Moderate',
        question: 'A $1\\text{ kg}$ ball on a $1\\text{ m}$ string passes the bottom of a vertical circle at $5\\text{ m/s}$ ($g = 9.8\\text{ m/s}^2$). Find the tension at the bottom.',
        correctValue: verticalCircleTension(1, 5, 1, 0),
        unit: 'N',
        tolerancePct: 2,
        solutionExplanation: '$T_{\\text{bottom}} = mg + mv^2/r = 9.8 + 25 = 34.8\\text{ N}$.',
      },
      {
        id: 'l7-q6',
        chapterId: 'L7',
        type: 'numerical',
        difficulty: 'Moderate',
        question: 'Find the ideal frictionless banking angle $\\theta$ for a curve of radius $40\\text{ m}$ at $v = 14\\text{ m/s}$ ($g = 9.8\\text{ m/s}^2$).',
        correctValue: bankedRoadAngleDeg(14, 40),
        unit: 'deg',
        tolerancePct: 2,
        solutionExplanation: '$\\tan\\theta = \\frac{14^2}{40 \\times 9.8} = \\frac{196}{392} = 0.5 \\implies \\theta = \\arctan(0.5) \\approx 26.57^\\circ$.',
      },
      {
        id: 'l7-q7',
        chapterId: 'L7',
        type: 'mcq',
        difficulty: 'Easy',
        question: 'In an inertial ground frame, which statement about centripetal force is true?',
        options: [
          { text: 'It is a new fundamental force created by rotation', isCorrect: false, explanation: 'Centripetal force is NOT a separate force.' },
          { text: 'It is the net inward force supplied by tension, friction, gravity, or normal force', isCorrect: true, explanation: 'Real physical forces supply the required $mv^2/r$ inward pull.' },
          { text: 'It points outward from the centre', isCorrect: false, explanation: 'Centripetal means centre-seeking (inward).' },
          { text: 'It does positive work in UCM', isCorrect: false, explanation: 'It is perpendicular to velocity, so it does zero work.' },
        ],
      },
      {
        id: 'l7-q8',
        chapterId: 'L7',
        type: 'short',
        difficulty: 'Easy',
        question: 'Explain why a body in uniform circular motion is accelerating even though its speed is constant.',
        modelAnswer:
          'Velocity is a vector with both magnitude (speed) and direction. In uniform circular motion, speed stays constant ($\\alpha = 0, a_t = 0$), but the direction of velocity rotates continuously. Because $\\vec v$ changes, there is an inward radial acceleration $a_r = v^2/r$.',
        checklist: [
          'Velocity is a vector (magnitude + direction).',
          'Direction changes continuously even at constant speed.',
          'Produces inward acceleration $a_r = v^2/r$.',
        ],
        explanation: 'Separates speed from velocity vector in students’ minds.',
      },
      {
        id: 'l7-q9',
        chapterId: 'L7',
        type: 'numerical',
        difficulty: 'Difficult',
        question: 'A $2\\text{ kg}$ ball on a $1\\text{ m}$ string passes the BOTTOM of a vertical circle at $8\\text{ m/s}$ ($g = 9.8\\text{ m/s}^2$). Using energy conservation ($v_{\\text{top}}^2 = v_{\\text{bot}}^2 - 4gr$), find the tension at the TOP.',
        correctValue: verticalCircleTension(2, Math.sqrt(8 * 8 - 4 * G_STD * 1), 1, 180),
        unit: 'N',
        tolerancePct: 2,
        solutionExplanation: '$v_{\\text{top}}^2 = 64 - 4(9.8)(1) = 24.8\\text{ m}^2/\\text{s}^2$. $T_{\\text{top}} = \\frac{2(24.8)}{1} - 2(9.8) = 49.6 - 19.6 = 30\\text{ N}$.',
      },
      {
        id: 'l7-q10',
        chapterId: 'L7',
        type: 'numerical',
        difficulty: 'Difficult',
        question: 'A point on a flywheel ($r = 0.5\\text{ m}$) starts from rest with constant $\\alpha = 2\\text{ rad/s}^2$. At $t = 2\\text{ s}$, find its total acceleration magnitude $a = \\sqrt{a_r^2 + a_t^2}$.',
        correctValue: circularKinematics(0.5, 2 * 2, 2).aTotal,
        unit: 'm/s²',
        tolerancePct: 2,
        solutionExplanation: 'At $t = 2\\text{ s}$, $\\omega = \\alpha t = 4\\text{ rad/s}$, so $a_r = r\\omega^2 = 8\\text{ m/s}^2$ and $a_t = r\\alpha = 1\\text{ m/s}^2$. Total $a = \\sqrt{8^2 + 1^2} \\approx 8.06\\text{ m/s}^2$.',
      },
      {
        id: 'l7-q11',
        chapterId: 'L7',
        type: 'numerical',
        difficulty: 'Difficult',
        question: 'A $3\\text{ kg}$ mass completes a vertical loop on a string ($g = 9.8\\text{ m/s}^2$). What is the constant tension difference $T_{\\text{bottom}} - T_{\\text{top}}$?',
        correctValue: 6 * 3 * G_STD,
        unit: 'N',
        tolerancePct: 2,
        solutionExplanation: 'Since $v_{\\text{bot}}^2 - v_{\\text{top}}^2 = 4gr$, $T_{\\text{bot}} - T_{\\text{top}} = 2mg + \\frac{m}{r}(4gr) = 6mg = 6(3)(9.8) = 176.4\\text{ N}$.',
      },
    ],
    summary: {
      takeaway:
        'Use $v = r\\omega$, $a_r = v^2/r = r\\omega^2$ (inward), $a_t = r\\alpha$. Draw only real forces in an inertial frame; vertical loop needs $\\sqrt{gr}$ at top and $\\sqrt{5gr}$ at bottom.',
      definitions: [
        'Centripetal force is supplied by real forces (tension/friction/gravity/normal).',
        'Centrifugal force $m\\omega^2 r$ exists only in rotating frames.',
      ],
      formulas: [
        { label: 'Circular kinematics', latex: 'v = r\\omega, \\ a_r = \\frac{v^2}{r} = r\\omega^2, \\ a_t = r\\alpha' },
        { label: 'Vertical circle', latex: 'T_{\\text{top}} = \\frac{mv^2}{r}-mg, \\ v_{\\text{top,min}} = \\sqrt{gr}' },
      ],
    },
  },
  {
    id: 'L8',
    code: 'L8',
    title: 'Work, Energy and Power',
    shortTitle: 'Work, Energy & Power',
    unit: 'B',
    whyThisMatters:
      'Energy methods let you find a robot’s speed or spring deflection in two lines without tracking time or complicated intermediate forces—and Power ($\\vec F\\cdot\\vec v$) sizes every motor and battery pack.',
    intuition: [
      'Work is force acting through a distance along the motion. Carrying a heavy crate horizontally at steady speed takes zero mechanical work against gravity because gravity pulls straight down ($90^\\circ$ to sideways motion).',
      'Think of Kinetic Energy ($K$) and Potential Energy ($U$) as two bank accounts for mechanical energy. Conservative forces like gravity and springs only transfer money between $K$ and $U$ with zero fee. Friction is a tax ($W_{nc} < 0$) that leaks energy away as heat.',
      'Spring force grows linearly as you stretch it ($F = -kx$), so the triangular area under its $F$–$x$ graph gives stored spring energy $\\frac{1}{2}kx^2$.',
    ],
    definitions: [
      {
        id: 'l8-work',
        term: 'Work',
        definition:
          '$W = Fd\\cos\\theta$, where $\\theta$ is the angle between force and displacement. It is a scalar, measured in joules (J).',
      },
      {
        id: 'l8-pos-neg-zero',
        term: 'Positive, Negative & Zero Work',
        definition:
          'Positive work: force helps displacement. Negative work: force opposes displacement (e.g. friction). Zero work: force is perpendicular to displacement or displacement is zero (e.g. normal force on level ground, centripetal force).',
      },
      {
        id: 'l8-ke',
        term: 'Kinetic Energy',
        definition:
          'Energy of motion, $K = \\frac{1}{2}mv^2$. It is never negative; doubling the speed makes $K$ four times larger.',
      },
      {
        id: 'l8-pe',
        term: 'Potential Energy',
        definition: 'Energy stored because of position or configuration (height $mgh$ or spring compression $\\frac{1}{2}kx^2$).',
      },
      {
        id: 'l8-cons',
        term: 'Conservative Force',
        definition:
          'A force whose work depends only on the start and end points (not the path), equals zero around any closed loop, and has an associated potential energy function (e.g. gravity, ideal spring).',
      },
      {
        id: 'l8-noncons',
        term: 'Non-Conservative Force',
        definition:
          'A force whose work depends on the path taken (e.g. kinetic friction). Mechanical energy is not conserved, though total energy still is.',
      },
      {
        id: 'l8-hooke',
        term: "Hooke's Law (Spring Force)",
        definition:
          '$F = -kx$. The minus sign means the spring force is restoring: it always opposes the displacement $x$ from equilibrium.',
      },
    ],
    formulas: [
      {
        id: 'l8-f-work',
        name: 'Work & Variable Force Integral',
        latex: 'W = \\vec F \\cdot \\vec d = Fd\\cos\\theta, \\qquad W = \\int F(x)\\,dx \\ \\ (\\text{area under } F\\text{–}x \\text{ graph})',
        symbols: [
          { symbol: '$W$', meaning: 'Mechanical work', unit: 'J' },
          { symbol: '$F$', meaning: 'Force magnitude', unit: 'N' },
          { symbol: '$d$', meaning: 'Displacement magnitude', unit: 'm' },
        ],
        whenApplies: '$Fd\\cos\\theta$ for constant force; $\\int F(x)\\,dx$ for any variable force along $x$.',
        whenNotApplies: 'Never use $Fd\\cos\\theta$ directly for a spring whose force $kx$ varies with $x$.',
        derivation: 'Sum infinitesimal chunks $dW = F(x)\\,dx$, which geometrically equals the signed area under the $F$–$x$ curve.',
        dimensionalCheck: '$[\\text{N}\\cdot\\text{m}] = [\\text{M L}^2 \\text{T}^{-2}]$ = J.',
      },
      {
        id: 'l8-f-energies',
        name: 'Kinetic, Gravitational & Spring Energy',
        latex: 'K = \\tfrac{1}{2}mv^2 = \\frac{p^2}{2m}, \\qquad U_g = mgh, \\qquad U_{\\text{spring}} = \\tfrac{1}{2}kx^2',
        symbols: [
          { symbol: '$K$', meaning: 'Kinetic energy', unit: 'J' },
          { symbol: '$U_g$', meaning: 'Gravitational potential energy', unit: 'J' },
          { symbol: '$k$', meaning: 'Spring stiffness constant', unit: 'N/m' },
          { symbol: '$x$', meaning: 'Stretch/compression from natural length', unit: 'm' },
        ],
        whenApplies: '$mgh$ near Earth’s surface (constant $g$); $\\frac{1}{2}kx^2$ for an ideal linear spring.',
        whenNotApplies: 'Spring formula fails beyond elastic limit.',
        derivation:
          'Spring work from $0$ to $x$ against restoring force $kx$ is $\\int_0^x kx\\,dx = \\frac{1}{2}kx^2$.',
        dimensionalCheck: '$[kx^2] = [(\\text{N/m})\\cdot\\text{m}^2] = [\\text{N}\\cdot\\text{m}] = \\text{J}$.',
      },
      {
        id: 'l8-f-wet',
        name: 'Work–Energy Theorem & Energy Conservation',
        latex: 'W_{\\text{net}} = \\Delta K, \\qquad W_c = -\\Delta U, \\qquad \\Delta(K + U) = W_{nc}, \\qquad W_{\\text{friction}} = -\\mu_k N d',
        symbols: [
          { symbol: '$W_{\\text{net}}$', meaning: 'Net work done by ALL forces', unit: 'J' },
          { symbol: '$W_c, W_{nc}$', meaning: 'Work by conservative and non-conservative forces', unit: 'J' },
        ],
        whenApplies: '$W_{\\text{net}} = \\Delta K$ ALWAYS holds; $K + U = \\text{constant}$ holds when $W_{nc} = 0$.',
        whenNotApplies: 'Mechanical energy $K+U$ is NOT constant when friction ($W_{nc} < 0$) or an external motor acts.',
        derivation:
          '$F = ma = mv(dv/dx) \\implies dW = F\\,dx = mv\\,dv$. Integrating from $v_i$ to $v_f$ yields $W_{\\text{net}} = \\frac{1}{2}mv_f^2 - \\frac{1}{2}mv_i^2 = \\Delta K$.',
        dimensionalCheck: 'Every term has energy dimensions $[\\text{M L}^2 \\text{T}^{-2}]$ = J.',
      },
      {
        id: 'l8-f-power',
        name: 'Spring Work & Power',
        latex: 'W_{\\text{spring}}(x_1 \\to x_2) = \\tfrac{1}{2}k(x_1^2 - x_2^2), \\qquad P = \\frac{dW}{dt} = \\vec F\\cdot\\vec v',
        symbols: [
          { symbol: '$P$', meaning: 'Instantaneous power ($1\\text{ hp} = 746\\text{ W}$)', unit: 'W (J/s)' },
          { symbol: '$\\vec v$', meaning: 'Instantaneous velocity', unit: 'm/s' },
        ],
        whenApplies: 'Always for instantaneous power; spring work uses $x_1, x_2$ from natural equilibrium.',
        whenNotApplies: 'Do not use average speed in $F\\cdot v$ if asking for instantaneous peak power.',
        derivation: 'Divide $dW = \\vec F\\cdot d\\vec r$ by $dt$ to obtain $P = \\vec F\\cdot (d\\vec r/dt) = \\vec F\\cdot\\vec v$.',
        dimensionalCheck: '$[F\\cdot v] = [\\text{N}\\cdot\\text{m/s}] = [\\text{J/s}] = \\text{W}$.',
      },
    ],
    workedExamples: [
      {
        id: 'l8-ex-work',
        title: 'Pulling Force & Zero Normal-Force Work',
        problem: 'A $20\\text{ N}$ force at $60^\\circ$ above the floor pulls a block $4\\text{ m}$ horizontally. Find work done by the pull and by the normal force.',
        steps: [
          {
            prompt: 'Compute work by the $20\\text{ N}$ pull',
            explanation: '$W = Fd\\cos 60^\\circ = 20 \\times 4 \\times 0.5$.',
            result: `${roundTo(exL8Work, 1)} J`,
          },
          {
            prompt: 'Compute work by the normal force',
            explanation: 'Normal force is perpendicular ($90^\\circ$) to horizontal displacement, and $\\cos 90^\\circ = 0$.',
            result: '0 J',
          },
        ],
        finalAnswer: `Pull: ${roundTo(exL8Work, 1)} J; Normal force: 0 J`,
        numericValue: exL8Work,
        numericUnit: 'J',
      },
      {
        id: 'l8-ex-wet',
        title: 'Work–Energy Theorem on a 2 kg Block',
        problem: 'A $2\\text{ kg}$ block moving at $2\\text{ m/s}$ receives $12\\text{ J}$ of net work. Find its new kinetic energy and final speed.',
        steps: [
          {
            prompt: 'Find initial $K_i$ and add $W_{\\text{net}}$',
            explanation: '$K_i = \\frac{1}{2}(2)(2^2) = 4\\text{ J}$. Then $K_f = K_i + 12 = 16\\text{ J}$.',
            result: `$K_i = ${exL8K1}\\text{ J} \\to K_f = ${exL8K2}\\text{ J}$`,
          },
          {
            prompt: 'Solve $\\frac{1}{2}mv_f^2 = 16\\text{ J}$ for $v_f$',
            explanation: '$v_f = \\sqrt{2(16)/2} = \\sqrt{16}$.',
            result: `${exL8Vf} m/s`,
          },
        ],
        finalAnswer: `$K_f = ${exL8K2}\\text{ J}, \\ v_f = ${exL8Vf}\\text{ m/s}$`,
        numericValue: exL8Vf,
        numericUnit: 'm/s',
      },
      {
        id: 'l8-ex-springs',
        title: 'Spring Energy & Free Fall Speed',
        problem: 'Compute spring energy for (a) $k = 200\\text{ N/m}, x = 0.10\\text{ m}$ and (b) $k = 100\\text{ N/m}, x = 0.20\\text{ m}$, plus free-fall speed from $h = 5\\text{ m}$ ($g = 9.8\\text{ m/s}^2$).',
        steps: [
          {
            prompt: 'Apply $U = \\frac{1}{2}kx^2$ to both springs',
            explanation: '(a) $0.5(200)(0.10^2) = 1\\text{ J}$; (b) $0.5(100)(0.20^2) = 2\\text{ J}$.',
            result: `(a) ${exL8Spring1} J, (b) ${exL8Spring2} J`,
          },
          {
            prompt: 'Apply $v = \\sqrt{2gh}$ for $h = 5\\text{ m}$',
            explanation: '$v = \\sqrt{2(9.8)(5)} = \\sqrt{98}$.',
            result: `${roundTo(exL8Fall5m, 1)} m/s`,
          },
        ],
        finalAnswer: `Springs: ${exL8Spring1} J and ${exL8Spring2} J; Free fall: $\\approx ${roundTo(exL8Fall5m, 1)}\\text{ m/s}$`,
        numericValue: exL8Fall5m,
        numericUnit: 'm/s',
      },
      {
        id: 'l8-ex-rest',
        title: '1 kg Block Given 8 J from Rest',
        problem: 'A $1\\text{ kg}$ block starts from rest and receives $8\\text{ J}$ of net work. Find its speed.',
        steps: [
          {
            prompt: 'Set $\\frac{1}{2}mv^2 = 8\\text{ J}$',
            explanation: '$0.5(1)v^2 = 8 \\implies v^2 = 16$.',
            result: `${exL8FromRest} m/s`,
          },
        ],
        finalAnswer: `${exL8FromRest} m/s`,
        numericValue: exL8FromRest,
        numericUnit: 'm/s',
      },
    ],
    traps: [
      {
        id: 'l8-trap-1',
        wrong: 'Total energy disappears when friction slows a sliding robot down.',
        correct: 'Mechanical energy ($K+U$) decreases by $|W_{\\text{friction}}|$, while total energy is still conserved (converted into heat).',
        why: 'Friction is non-conservative, so $K+U$ is not conserved, but energy itself is never destroyed.',
      },
      {
        id: 'l8-trap-2',
        wrong: 'Centripetal force does work because the object moves fast around the circle.',
        correct: 'Centripetal force is always at $90^\\circ$ to displacement, so it does zero work ($\\cos 90^\\circ = 0$).',
        why: 'Work requires a force component parallel to displacement.',
      },
    ],
    practiceQuestions: [
      {
        id: 'l8-q1',
        chapterId: 'L8',
        type: 'numerical',
        difficulty: 'Easy',
        question: 'A $50\\text{ N}$ force pulls a crate $6\\text{ m}$ at $60^\\circ$ to the floor. Find the work done.',
        correctValue: dotWork(50, 6, 60),
        unit: 'J',
        tolerancePct: 2,
        solutionExplanation: '$W = 50 \\times 6 \\times \\cos 60^\\circ = 300 \\times 0.5 = 150\\text{ J}$.',
      },
      {
        id: 'l8-q2',
        chapterId: 'L8',
        type: 'numerical',
        difficulty: 'Easy',
        question: 'A spring with $k = 400\\text{ N/m}$ is compressed by $0.15\\text{ m}$. How much potential energy is stored?',
        correctValue: springEnergy(400, 0.15),
        unit: 'J',
        tolerancePct: 2,
        solutionExplanation: '$U = \\frac{1}{2}(400)(0.15^2) = 200 \\times 0.0225 = 4.5\\text{ J}$.',
      },
      {
        id: 'l8-q3',
        chapterId: 'L8',
        type: 'numerical',
        difficulty: 'Moderate',
        question: 'A $4\\text{ kg}$ block drops from rest down a frictionless $5\\text{ m}$ high ramp ($g = 9.8\\text{ m/s}^2$). What is its speed at the bottom?',
        correctValue: freeFallSpeed(5),
        unit: 'm/s',
        tolerancePct: 2,
        solutionExplanation: '$v = \\sqrt{2gh} = \\sqrt{2 \\times 9.8 \\times 5} \\approx 9.90\\text{ m/s}$.',
      },
      {
        id: 'l8-q4',
        chapterId: 'L8',
        type: 'numerical',
        difficulty: 'Moderate',
        question: 'An actuator pushes with $150\\text{ N}$ at $2\\text{ m/s}$ along the motion. Find its power output in Watts.',
        correctValue: 150 * 2,
        unit: 'W',
        tolerancePct: 2,
        solutionExplanation: '$P = \\vec F\\cdot\\vec v = 150 \\times 2 = 300\\text{ W}$.',
      },
      {
        id: 'l8-q5',
        chapterId: 'L8',
        type: 'numerical',
        difficulty: 'Moderate',
        question: 'A $2\\text{ kg}$ block slides $4\\text{ m}$ across a floor with $\\mu_k = 0.25$ ($g = 9.8\\text{ m/s}^2$). What is the magnitude of energy lost to friction?',
        correctValue: 0.25 * 2 * G_STD * 4,
        unit: 'J',
        tolerancePct: 2,
        solutionExplanation: '$|W_{\\text{friction}}| = \\mu_k mg d = 0.25 \\times 2 \\times 9.8 \\times 4 = 19.6\\text{ J}$.',
      },
      {
        id: 'l8-q6',
        chapterId: 'L8',
        type: 'mcq',
        difficulty: 'Easy',
        question: 'If you double the speed of a mobile robot, how does its kinetic energy change?',
        options: [
          { text: 'Doubles ($2\\times$)', isCorrect: false, explanation: '$K \\propto v^2$, not $v$.' },
          { text: 'Quadruples ($4\\times$)', isCorrect: true, explanation: '$K = \\frac{1}{2}m(2v)^2 = 4(\\frac{1}{2}mv^2)$.' },
          { text: 'Halves ($0.5\\times$)', isCorrect: false, explanation: 'Higher speed increases kinetic energy.' },
          { text: 'Stays the same', isCorrect: false, explanation: 'Only mass stays the same.' },
        ],
      },
      {
        id: 'l8-q7',
        chapterId: 'L8',
        type: 'mcq',
        difficulty: 'Easy',
        question: 'Which pair lists ONLY conservative forces?',
        options: [
          { text: 'Gravity and kinetic friction', isCorrect: false, explanation: 'Kinetic friction is non-conservative.' },
          { text: 'Gravity and ideal spring force', isCorrect: true, explanation: 'Both do path-independent work and store potential energy.' },
          { text: 'Spring force and air drag', isCorrect: false, explanation: 'Air drag is non-conservative.' },
          { text: 'Friction and air drag', isCorrect: false, explanation: 'Both dissipate mechanical energy.' },
        ],
      },
      {
        id: 'l8-q8',
        chapterId: 'L8',
        type: 'short',
        difficulty: 'Moderate',
        question: 'Define a conservative force and list two tests to identify one.',
        modelAnswer:
          'A conservative force is one whose work depends only on the initial and final positions, not the path taken between them. Tests: (1) its work around any closed loop is zero; (2) a potential energy function $U$ can be defined such that $W_c = -\\Delta U$. Examples: gravity and ideal springs.',
        checklist: [
          'Work depends only on start and end points (path-independent).',
          'Closed-loop work is zero.',
          'Potential energy function $U$ exists ($W_c = -\\Delta U$).',
        ],
        explanation: 'Conservative force definition is a top-priority word-perfect exam question.',
      },
      {
        id: 'l8-q9',
        chapterId: 'L8',
        type: 'numerical',
        difficulty: 'Difficult',
        question: 'A variable actuator force $F(x) = 6x^2 + 4x$ (in N) moves a slider from $x = 0$ to $x = 2\\text{ m}$. Calculate the work done.',
        correctValue: 2 * 2 ** 3 + 2 * 2 ** 2,
        unit: 'J',
        tolerancePct: 2,
        solutionExplanation: '$W = \\int_0^2 (6x^2 + 4x)\\,dx = [2x^3 + 2x^2]_0^2 = 16 + 8 = 24\\text{ J}$.',
      },
      {
        id: 'l8-q10',
        chapterId: 'L8',
        type: 'numerical',
        difficulty: 'Difficult',
        question: 'A $2\\text{ kg}$ block slides from rest down a frictionless $5\\text{ m}$ tall curved ramp and then stops after sliding $10\\text{ m}$ across a rough flat floor. Find $\\mu_k$ on the floor.',
        correctValue: 5 / 10,
        unit: '',
        tolerancePct: 2,
        solutionExplanation: 'Initial $U = mgh$ is completely lost to friction $\\mu_k mg d$: $mgh = \\mu_k mg d \\implies \\mu_k = h/d = 5/10 = 0.5$.',
      },
      {
        id: 'l8-q11',
        chapterId: 'L8',
        type: 'numerical',
        difficulty: 'Difficult',
        question: 'A $1\\text{ kg}$ trolley moving at $4\\text{ m/s}$ hits a horizontal bumper spring ($k = 400\\text{ N/m}$) on a smooth track. Find the maximum spring compression $x$.',
        correctValue: 4 * Math.sqrt(1 / 400),
        unit: 'm',
        tolerancePct: 2,
        solutionExplanation: '$\\frac{1}{2}mv^2 = \\frac{1}{2}kx^2 \\implies x = v\\sqrt{m/k} = 4\\sqrt{1/400} = 4(0.05) = 0.2\\text{ m}$.',
      },
    ],
    summary: {
      takeaway:
        '$W_{\\text{net}} = \\Delta K$ always; $\\Delta(K+U) = W_{nc}$. Conservative forces (gravity, spring) store energy; friction drains it as $-\\mu_k N d$.',
      definitions: [
        'Conservative force: path-independent, closed-loop work = 0.',
        "Hooke's law: $F = -kx$ (restoring).",
      ],
      formulas: [
        { label: 'Work & Power', latex: 'W = \\vec F\\cdot\\vec d = \\int F\\,dx, \\quad P = \\vec F\\cdot\\vec v' },
        { label: 'Energy', latex: 'K = \\tfrac{1}{2}mv^2, \\ U_g = mgh, \\ U_s = \\tfrac{1}{2}kx^2, \\ \\Delta(K+U) = W_{nc}' },
      ],
    },
  },
  {
    id: 'L9',
    code: 'L9',
    title: 'Centre of Mass and Linear Momentum',
    shortTitle: 'Centre of Mass & Momentum',
    unit: 'B',
    whyThisMatters:
      'A walking robot stays balanced only while its Centre of Mass (COM) projects inside its foot support polygon. Momentum conservation governs thruster firing and recoilless launchers.',
    intuition: [
      'The Centre of Mass is the balance point of a system—where the whole mass behaves as if concentrated when an external push acts.',
      'Heavier parts pull the COM closer to themselves. And the COM does not have to sit inside solid metal: a ring’s COM is in empty air at its centre.',
      'With zero net external force, internal pushes (like a person walking on a boat, or a robot arm extending) cancel in pairs, so the system’s COM refuses to shift.',
    ],
    definitions: [
      {
        id: 'l9-com',
        term: 'Centre of Mass (COM)',
        definition:
          'The point where the whole mass of a body or system can be treated as concentrated; it is the mass-weighted average of all particle positions. It need not lie on the material (e.g. a ring’s COM is at its empty centre).',
      },
      {
        id: 'l9-mom',
        term: 'Linear Momentum',
        definition: 'The product of mass and velocity, $\\vec p = m\\vec v$ (vector, SI unit $\\text{kg}\\cdot\\text{m/s}$).',
      },
      {
        id: 'l9-cons',
        term: 'Conservation of Linear Momentum',
        definition: 'If the net external force on a system is zero, the total linear momentum $\\vec P$ stays constant.',
      },
    ],
    formulas: [
      {
        id: 'l9-f-com',
        name: 'Centre of Mass (Discrete & Continuous)',
        latex: 'x_{cm} = \\frac{\\sum m_i x_i}{\\sum m_i} = \\frac{m_1 x_1 + m_2 x_2}{m_1 + m_2}, \\qquad \\vec r_{cm} = \\frac{1}{M}\\int \\vec r\\,dm',
        symbols: [
          { symbol: '$m_i, x_i$', meaning: 'Mass and position of particle $i$', unit: 'kg, m' },
          { symbol: '$M$', meaning: 'Total system mass', unit: 'kg' },
          { symbol: '$dm$', meaning: 'Mass element ($\\lambda dx$, $\\sigma dA$, or $\\rho dV$)', unit: 'kg' },
        ],
        whenApplies: 'Any discrete collection or continuous rigid body.',
        whenNotApplies: 'Do not confuse COM with geometric midpoint when density or shape is asymmetric.',
        derivation:
          'Take a weighted average where each particle’s coordinate gets weight $m_i / M$. For continuous bodies, replace $\\Sigma$ with $\\int$.',
        dimensionalCheck: '$[\\text{kg}\\cdot\\text{m} / \\text{kg}] = [\\text{L}]$ = m.',
      },
      {
        id: 'l9-f-sys',
        name: 'System Momentum & Zero-External-Force Boat Rule',
        latex: '\\vec F_{ext} = \\frac{d\\vec P}{dt} = M\\vec a_{cm}; \\qquad F_{ext} = 0 \\implies \\vec P = \\text{const}, \\ m_1\\Delta x_1 + m_2\\Delta x_2 = 0',
        symbols: [
          { symbol: '$\\vec F_{ext}$', meaning: 'Net external force on system', unit: 'N' },
          { symbol: '$\\vec P$', meaning: 'Total momentum $M\\vec v_{cm}$', unit: 'kg·m/s' },
          { symbol: '$\\Delta x_1, \\Delta x_2$', meaning: 'Ground-frame displacements when starting from rest', unit: 'm' },
        ],
        whenApplies: '$m_1\\Delta x_1 + m_2\\Delta x_2 = 0$ applies when starting at rest with $F_{ext} = 0$.',
        whenNotApplies: 'Fails if water drag or external friction pushes on the boat.',
        derivation:
          'Internal action–reaction forces cancel by Newton’s 3rd law, leaving $\\vec F_{ext} = M\\vec a_{cm}$. If $\\vec F_{ext} = 0$ and $\\vec v_{cm,0} = 0$, $\\Delta x_{cm} = 0$.',
        dimensionalCheck: '$[m\\Delta x] = [\\text{M L}]$ on both terms.',
      },
    ],
    extraTables: [
      {
        title: 'Standard Centre of Mass Locations (from notes.md)',
        headers: ['Body', 'COM Location'],
        rows: [
          ['Uniform rod, length $L$', '$L/2$ (midpoint)'],
          ['Semicircular ring (wire), radius $R$', '$2R/\\pi$ from the centre'],
          ['Semicircular disc (plate), radius $R$', '$4R/(3\\pi)$ from the centre'],
          ['Hemispherical shell', '$R/2$ from the centre'],
          ['Solid hemisphere', '$3R/8$ from the centre'],
          ['Solid cone, height $h$', '$h/4$ from the base'],
          ['Ring, disc, sphere', 'Geometric centre'],
        ],
        note: 'As noted in notes.md, the last three rows (hemispherical shell, solid hemisphere, solid cone) are standard results not derived in the slides.',
      },
    ],
    workedExamples: [
      {
        id: 'l9-ex-2mass',
        title: 'Two-Mass COM Position',
        problem: 'A $2\\text{ kg}$ mass sits at $x = 0\\text{ m}$ and a $4\\text{ kg}$ mass sits at $x = 3\\text{ m}$. Find $x_{cm}$.',
        steps: [
          {
            prompt: 'Apply $x_{cm} = \\frac{m_1 x_1 + m_2 x_2}{m_1 + m_2}$',
            explanation: '$x_{cm} = \\frac{2(0) + 4(3)}{2 + 4} = \\frac{12}{6}$.',
            result: `${exL9Com} m`,
          },
        ],
        finalAnswer: `${exL9Com} m (closer to the heavier 4 kg mass)`,
        numericValue: exL9Com,
        numericUnit: 'm',
      },
      {
        id: 'l9-ex-boat',
        title: 'Person Walking on a Stationary Boat',
        problem: 'A $60\\text{ kg}$ person stands on a $120\\text{ kg}$ boat in still water (no friction). The person walks $4\\text{ m}$ right relative to the ground. How far does the boat move?',
        steps: [
          {
            prompt: 'Apply $m_1\\Delta x_1 + m_2\\Delta x_2 = 0$',
            explanation: '$60(+4) + 120(\\Delta x_{\\text{boat}}) = 0$.',
            latex: '\\Delta x_{\\text{boat}} = -\\frac{240}{120}',
            result: `${exL9Boat} m (2 m to the left)`,
          },
        ],
        finalAnswer: `${Math.abs(exL9Boat)} m opposite to the person`,
        numericValue: Math.abs(exL9Boat),
        numericUnit: 'm',
      },
    ],
    traps: [
      {
        id: 'l9-trap-1',
        wrong: 'The centre of mass must always lie inside the solid material of the object.',
        correct: 'The COM can lie in empty space (e.g. a ring, hollow sphere, or L-shaped bracket).',
        why: 'It is a mathematical mass-weighted average of coordinates, not a physical particle.',
      },
      {
        id: 'l9-trap-2',
        wrong: 'Semicircular wire and semicircular plate share the same COM at $4R/(3\\pi)$.',
        correct: 'Semicircular ring (wire) is at $2R/\\pi \\approx 0.637R$; semicircular disc (plate) is at $4R/(3\\pi) \\approx 0.424R$.',
        why: 'A plate has more area/mass closer to the flat diameter than a wire rim does.',
      },
    ],
    practiceQuestions: [
      {
        id: 'l9-q1',
        chapterId: 'L9',
        type: 'numerical',
        difficulty: 'Easy',
        question: 'Masses of $3\\text{ kg}$ at $x = 1\\text{ m}$ and $6\\text{ kg}$ at $x = 4\\text{ m}$ lie along the x-axis. Find $x_{cm}$.',
        correctValue: com1D([
          { m: 3, x: 1 },
          { m: 6, x: 4 },
        ]),
        unit: 'm',
        tolerancePct: 2,
        solutionExplanation: '$x_{cm} = \\frac{3(1) + 6(4)}{3 + 6} = \\frac{27}{9} = 3\\text{ m}$.',
      },
      {
        id: 'l9-q2',
        chapterId: 'L9',
        type: 'numerical',
        difficulty: 'Easy',
        question: 'Find the $y$-coordinate of the COM of a semicircular wire of radius $R = \\pi\\text{ m}$ lying above the $x$-axis.',
        correctValue: (2 * Math.PI) / Math.PI,
        unit: 'm',
        tolerancePct: 2,
        solutionExplanation: '$y_{cm} = 2R/\\pi = 2\\pi/\\pi = 2\\text{ m}$.',
      },
      {
        id: 'l9-q3',
        chapterId: 'L9',
        type: 'numerical',
        difficulty: 'Moderate',
        question: 'A semicircular flat disc has radius $R = 3\\pi\\text{ m}$. How far is its COM from the centre?',
        correctValue: (4 * 3 * Math.PI) / (3 * Math.PI),
        unit: 'm',
        tolerancePct: 2,
        solutionExplanation: '$y_{cm} = \\frac{4R}{3\\pi} = \\frac{4(3\\pi)}{3\\pi} = 4\\text{ m}$.',
      },
      {
        id: 'l9-q4',
        chapterId: 'L9',
        type: 'numerical',
        difficulty: 'Moderate',
        question: 'A $50\\text{ kg}$ astronaut pushes off a $200\\text{ kg}$ floating satellite (both initially at rest). If the astronaut moves $8\\text{ m}$ right, how far left does the satellite move?',
        correctValue: (50 * 8) / 200,
        unit: 'm',
        tolerancePct: 2,
        solutionExplanation: '$m_1\\Delta x_1 + m_2\\Delta x_2 = 0 \\implies 50(8) = 200|\\Delta x_2| \\implies |\\Delta x_2| = 2\\text{ m}$.',
      },
      {
        id: 'l9-q5',
        chapterId: 'L9',
        type: 'mcq',
        difficulty: 'Easy',
        question: 'Where is the COM of a solid cone of height $h$?',
        options: [
          { text: '$h/2$ from base', isCorrect: false, explanation: '$L/2$ is for a uniform rod.' },
          { text: '$h/4$ from base', isCorrect: true, explanation: 'Most of the cone’s volume is near its wide base, placing its COM at $h/4$ from the base.' },
          { text: '$h/3$ from base', isCorrect: false, explanation: '$h/3$ is for a flat triangle, not a 3D cone.' },
          { text: '$3h/8$ from base', isCorrect: false, explanation: '$3R/8$ is for a solid hemisphere.' },
        ],
      },
      {
        id: 'l9-q6',
        chapterId: 'L9',
        type: 'mcq',
        difficulty: 'Easy',
        question: 'If net external force $\\vec F_{ext} = 0$ on a system of particles, which quantity MUST remain constant?',
        options: [
          { text: 'Individual particle velocities', isCorrect: false, explanation: 'Internal collisions change individual velocities.' },
          { text: 'Total linear momentum $\\vec P = M\\vec v_{cm}$', isCorrect: true, explanation: '$\\vec F_{ext} = d\\vec P/dt = 0$ means total momentum and $\\vec v_{cm}$ stay constant.' },
          { text: 'Total kinetic energy', isCorrect: false, explanation: 'Internal explosions or inelastic hits can change KE while conserving momentum.' },
          { text: 'Shape of the system', isCorrect: false, explanation: 'Parts can separate or rotate freely.' },
        ],
      },
      {
        id: 'l9-q7',
        chapterId: 'L9',
        type: 'numerical',
        difficulty: 'Moderate',
        question: 'A $4\\text{ kg}$ robot fires a $0.1\\text{ kg}$ ball forward at $20\\text{ m/s}$ from rest. What is the robot’s recoil speed?',
        correctValue: (0.1 * 20) / 4,
        unit: 'm/s',
        tolerancePct: 2,
        solutionExplanation: '$0 = m_r v_r + m_b v_b \\implies |v_r| = (0.1 \\times 20)/4 = 0.5\\text{ m/s}$.',
      },
      {
        id: 'l9-q8',
        chapterId: 'L9',
        type: 'short',
        difficulty: 'Easy',
        question: 'Why does the COM of a uniform ring lie outside its material, and why does $\\Delta x_{cm} = 0$ for a person walking on a frictionless boat?',
        modelAnswer:
          'A ring is symmetric around its geometric centre, so opposite mass elements cancel out at the empty centre—the COM does not have to lie on solid matter. On a frictionless boat starting from rest, water offers no horizontal external force ($F_{ext} = 0$), so $a_{cm} = 0$ and $v_{cm}$ stays $0$; thus the COM stays fixed while the boat shifts opposite to the person.',
        checklist: [
          'COM is a mass-weighted average and can lie in empty space (ring centre).',
          'No horizontal external force ($F_{ext} = 0$).',
          'System starts at rest so $v_{cm} = 0$ and COM stays fixed.',
        ],
        explanation: 'Combines COM geometry with system momentum conservation.',
      },
      {
        id: 'l9-q9',
        chapterId: 'L9',
        type: 'numerical',
        difficulty: 'Difficult',
        question: 'Three masses lie in the $x$–$y$ plane: $2\\text{ kg}$ at $(0, 0)$, $3\\text{ kg}$ at $(4, 0)$, and $5\\text{ kg}$ at $(2, 4)$ m. Find the distance of their COM from the origin.',
        correctValue: Math.hypot((2 * 0 + 3 * 4 + 5 * 2) / 10, (2 * 0 + 3 * 0 + 5 * 4) / 10),
        unit: 'm',
        tolerancePct: 2,
        solutionExplanation: '$x_{cm} = 22/10 = 2.2\\text{ m}$ and $y_{cm} = 20/10 = 2.0\\text{ m}$. Distance $r_{cm} = \\sqrt{2.2^2 + 2.0^2} \\approx 2.973\\text{ m}$.',
      },
      {
        id: 'l9-q10',
        chapterId: 'L9',
        type: 'numerical',
        difficulty: 'Difficult',
        question: 'A $10\\text{ kg}$ drone pod moving east at $4\\text{ m/s}$ splits internally into a $4\\text{ kg}$ piece moving west at $2\\text{ m/s}$ ($-2\\text{ m/s}$) and a $6\\text{ kg}$ piece. Find the $6\\text{ kg}$ piece’s eastward speed.',
        correctValue: (10 * 4 - 4 * -2) / 6,
        unit: 'm/s',
        tolerancePct: 2,
        solutionExplanation: 'Total momentum is $10(4) = 40\\text{ kg}\\cdot\\text{m/s}$. $40 = 4(-2) + 6v \\implies 6v = 48 \\implies v = 8\\text{ m/s}$.',
      },
      {
        id: 'l9-q11',
        chapterId: 'L9',
        type: 'mcq',
        difficulty: 'Difficult',
        question: 'From a uniform disc of radius $R$, a circular hole of radius $R/2$ is punched out with its centre at $+R/2$ on the $x$-axis. Where is the new COM?',
        options: [
          { text: '$-R/2$ from the centre', isCorrect: false, explanation: 'The remaining disc is much heavier than the removed piece.' },
          { text: '$-R/6$ from the centre', isCorrect: true, explanation: 'Area scales as $r^2$, so full disc $= 4m$ at $0$ and hole $= -m$ at $+R/2$: $x_{cm} = \\frac{-m(R/2)}{4m - m} = -R/6$.' },
          { text: '$-R/4$ from the centre', isCorrect: false, explanation: 'You divided by $2m$ instead of remaining mass $3m$.' },
          { text: '$+R/6$ from the centre', isCorrect: false, explanation: 'Removing mass from $+x$ shifts the COM toward $-x$.' },
        ],
      },
    ],
    summary: {
      takeaway:
        'COM is the mass-weighted average position. With $F_{ext} = 0$, total momentum $\\vec P$ and $\\vec v_{cm}$ stay constant ($m_1\\Delta x_1 + m_2\\Delta x_2 = 0$).',
      definitions: [
        'COM need not lie inside solid matter.',
        'Semicircular ring $2R/\\pi$; semicircular disc $4R/(3\\pi)$; solid hemisphere $3R/8$; solid cone $h/4$.',
      ],
      formulas: [
        { label: 'COM', latex: 'x_{cm} = \\frac{\\sum m_i x_i}{\\sum m_i}, \\quad \\vec r_{cm} = \\frac{1}{M}\\int \\vec r\\,dm' },
        { label: 'Momentum', latex: '\\vec F_{ext} = \\frac{d\\vec P}{dt} = M\\vec a_{cm}' },
      ],
    },
  },
  {
    id: 'L10',
    code: 'L10',
    title: 'Collisions',
    shortTitle: 'Collisions',
    unit: 'B',
    whyThisMatters:
      'Whether designing a soft gripper to catch parts without bouncing ($e \\approx 0$), a bumper to absorb impact energy, or predicting billiard-like collisions between warehouse robots, momentum and restitution tell you the exact post-impact speeds.',
    intuition: [
      'During a short, sharp impact, internal collision forces are huge compared to gravity or gentle friction—so total momentum is conserved right before and right after contact.',
      'What separates bouncy vs dead hits is the Coefficient of Restitution $e$: the ratio of how fast they separate after hitting to how fast they approached before hitting.',
      'Elastic ($e = 1$) means zero kinetic energy lost (like hard steel spheres). Perfectly inelastic ($e = 0$) means they stick together and lose the maximum possible kinetic energy into heat/deformation.',
    ],
    definitions: [
      {
        id: 'l10-coll',
        term: 'Collision',
        definition: 'A short interaction with large internal forces. Total momentum is conserved if net external force $\\approx 0$.',
      },
      {
        id: 'l10-elastic',
        term: 'Elastic Collision',
        definition: 'A collision in which BOTH total linear momentum AND total kinetic energy are conserved ($e = 1$).',
      },
      {
        id: 'l10-inelastic',
        term: 'Inelastic Collision',
        definition: 'Total momentum is conserved, but some kinetic energy is converted into heat, sound, or deformation ($0 < e < 1$).',
      },
      {
        id: 'l10-perf',
        term: 'Perfectly Inelastic Collision',
        definition: 'The colliding bodies stick together and move as one mass ($e = 0$). This causes the maximum possible loss of kinetic energy.',
      },
      {
        id: 'l10-e',
        term: 'Coefficient of Restitution ($e$)',
        definition: 'The ratio of relative speed of separation to relative speed of approach along the line of impact: $e = (v_2 - v_1)/(u_1 - u_2)$.',
      },
    ],
    formulas: [
      {
        id: 'l10-f-cons',
        name: 'Momentum Conservation & Restitution',
        latex: 'm_1 u_1 + m_2 u_2 = m_1 v_1 + m_2 v_2, \\qquad e = \\frac{v_2 - v_1}{u_1 - u_2}',
        symbols: [
          { symbol: '$m_1, m_2$', meaning: 'Masses of bodies 1 and 2', unit: 'kg' },
          { symbol: '$u_1, u_2$', meaning: 'Velocities before impact (along line)', unit: 'm/s' },
          { symbol: '$v_1, v_2$', meaning: 'Velocities after impact', unit: 'm/s' },
          { symbol: '$e$', meaning: 'Coefficient of restitution ($0 \\le e \\le 1$)', unit: 'dimensionless' },
        ],
        whenApplies: '1D head-on collisions with negligible external impulse during contact.',
        whenNotApplies: 'Remember velocities are signed! A body moving left has negative $u$ or $v$.',
        derivation:
          'Internal forces are equal and opposite, so $\\Delta p_1 + \\Delta p_2 = 0$. For $e=1$, kinetic energy conservation $\\frac{1}{2}m_1(u_1^2-v_1^2) = \\frac{1}{2}m_2(v_2^2-u_2^2)$ divides by momentum conservation to yield $u_1 + v_1 = u_2 + v_2 \\implies v_2 - v_1 = u_1 - u_2$.',
        dimensionalCheck: 'Both sides of momentum have $[\\text{M L T}^{-1}]$; $e$ is a ratio of speeds so it is dimensionless.',
      },
      {
        id: 'l10-f-elastic',
        name: '1D Elastic Collision ($e = 1$) & Perfectly Inelastic ($e = 0$)',
        latex: 'v_1 = \\frac{m_1 - m_2}{m_1 + m_2}u_1 + \\frac{2m_2}{m_1 + m_2}u_2, \\quad v_2 = \\frac{2m_1}{m_1 + m_2}u_1 + \\frac{m_2 - m_1}{m_1 + m_2}u_2, \\quad v_{\\text{stick}} = \\frac{m_1 u_1 + m_2 u_2}{m_1 + m_2}',
        symbols: [
          { symbol: '$v_1, v_2$', meaning: 'Post-impact velocities for $e = 1$', unit: 'm/s' },
          { symbol: '$v_{\\text{stick}}$', meaning: 'Common velocity when $e = 0$', unit: 'm/s' },
        ],
        whenApplies: '1D collisions along a single line; for 2D collisions conserve momentum separately along $x$ and $y$.',
        whenNotApplies: 'Do NOT use the $e=1$ formulas when $e < 1$; solve momentum + $e(u_1-u_2) = v_2-v_1$ together instead.',
        derivation: 'Solve $m_1 u_1 + m_2 u_2 = m_1 v_1 + m_2 v_2$ simultaneously with $v_2 - v_1 = u_1 - u_2$.',
        dimensionalCheck: 'Mass ratios $(m_1-m_2)/(m_1+m_2)$ are dimensionless, so $v_1, v_2$ have units of $u_1, u_2$ (m/s).',
      },
    ],
    extraTables: [
      {
        title: '1D Elastic Collision Special Cases ($u_2 = 0$ for the second body)',
        headers: ['Case', '$v_1$', '$v_2$', 'Physical Meaning'],
        rows: [
          ['$m_1 = m_2$', '$u_2$ ($0$)', '$u_1$', 'The bodies swap velocities'],
          ['$m_1 \\gg m_2$ (heavy hits light)', '$\\approx u_1$', '$\\approx 2u_1 - u_2$ ($2u_1$)', 'The heavy body barely slows'],
          ['$m_1 \\ll m_2$ (light hits heavy)', '$\\approx -u_1 + 2u_2$ ($-u_1$)', '$\\approx u_2$ ($0$)', 'The light body bounces back'],
        ],
      },
    ],
    workedExamples: [
      {
        id: 'l10-ex-eq',
        title: 'Equal-Mass Elastic Swap',
        problem: 'A $2\\text{ kg}$ cart moving at $6\\text{ m/s}$ collides elastically ($e = 1$) with a stationary $2\\text{ kg}$ cart. Find $v_1$, $v_2$, and $\\Delta K$.',
        steps: [
          {
            prompt: 'Plug $m_1 = m_2 = 2\\text{ kg}, u_1 = 6\\text{ m/s}, u_2 = 0$ into elastic formulas',
            explanation: '$m_1 - m_2 = 0$, so $v_1 = 0$ and $v_2 = \\frac{2(2)}{4}(6) = 6\\text{ m/s}$.',
            result: `$v_1 = ${exL10Elastic.v1}\\text{ m/s}, \\ v_2 = ${exL10Elastic.v2}\\text{ m/s}$`,
          },
          {
            prompt: 'Verify KE is conserved',
            explanation: '$K_{\\text{before}} = 0.5(2)(6^2) = 36\\text{ J}$, $K_{\\text{after}} = 0.5(2)(6^2) = 36\\text{ J}$.',
            result: `$\\Delta K = ${exL10Elastic.keLoss}\\text{ J}$`,
          },
        ],
        finalAnswer: `$v_1 = ${exL10Elastic.v1}\\text{ m/s}, \\ v_2 = ${exL10Elastic.v2}\\text{ m/s}$ (velocity swap)`,
        numericValue: exL10Elastic.v2,
        numericUnit: 'm/s',
      },
      {
        id: 'l10-ex-stick',
        title: 'Perfectly Inelastic Docking',
        problem: 'A $4\\text{ kg}$ module at $6\\text{ m/s}$ docks and locks onto a stationary $2\\text{ kg}$ module ($e = 0$). Find the common speed and KE lost.',
        steps: [
          {
            prompt: 'Compute common velocity $v = \\frac{m_1 u_1 + m_2 u_2}{m_1 + m_2}$',
            explanation: '$v = \\frac{4(6) + 2(0)}{4 + 2} = \\frac{24}{6}$.',
            result: `$v = ${exL10Inelastic.v1}\\text{ m/s}$`,
          },
          {
            prompt: 'Compute kinetic energy lost',
            explanation: '$K_i = \\frac{1}{2}(4)(36) = 72\\text{ J}$; $K_f = \\frac{1}{2}(6)(4^2) = 48\\text{ J}$.',
            result: `KE lost = ${exL10Inelastic.keLoss} J`,
          },
        ],
        finalAnswer: `Common speed = ${exL10Inelastic.v1} m/s; KE lost = ${exL10Inelastic.keLoss} J`,
        numericValue: exL10Inelastic.keLoss,
        numericUnit: 'J',
      },
    ],
    traps: [
      {
        id: 'l10-trap-1',
        wrong: 'In a perfectly inelastic collision, all kinetic energy is lost ($K_f = 0$).',
        correct: 'The maximum POSSIBLE KE is lost consistent with momentum conservation; if total momentum $\\ne 0$, the stuck mass still moves and has KE.',
        why: 'Momentum cannot vanish, so the combined body keeps velocity $P/(m_1+m_2)$.',
      },
      {
        id: 'l10-trap-2',
        wrong: 'Drop minus signs on velocities moving left in $m_1 u_1 + m_2 u_2$.',
        correct: 'Velocities are 1D vectors—opposite direction MUST carry a minus sign.',
        why: 'Forgetting a minus sign turns a head-on crash into a rear-end tap.',
      },
    ],
    practiceQuestions: [
      {
        id: 'l10-q1',
        chapterId: 'L10',
        type: 'numerical',
        difficulty: 'Easy',
        question: 'A $3\\text{ kg}$ cart at $4\\text{ m/s}$ hits and sticks to a stationary $1\\text{ kg}$ cart. What is their final speed?',
        correctValue: collision1D(3, 1, 4, 0, 0).v1,
        unit: 'm/s',
        tolerancePct: 2,
        solutionExplanation: '$v = (3\\times 4 + 0)/(3 + 1) = 12/4 = 3\\text{ m/s}$.',
      },
      {
        id: 'l10-q2',
        chapterId: 'L10',
        type: 'numerical',
        difficulty: 'Moderate',
        question: 'In Q1 ($3\\text{ kg}$ at $4\\text{ m/s}$ sticks to $1\\text{ kg}$ at rest), how much kinetic energy is lost?',
        correctValue: collision1D(3, 1, 4, 0, 0).keLoss,
        unit: 'J',
        tolerancePct: 2,
        solutionExplanation: '$K_i = 0.5(3)(16) = 24\\text{ J}$, $K_f = 0.5(4)(3^2) = 18\\text{ J}$. Loss = $24 - 18 = 6\\text{ J}$.',
      },
      {
        id: 'l10-q3',
        chapterId: 'L10',
        type: 'numerical',
        difficulty: 'Moderate',
        question: 'A $4\\text{ kg}$ ball at $5\\text{ m/s}$ collides elastically ($e=1$) with a stationary $1\\text{ kg}$ ball. Find $v_2$ of the lighter ball.',
        correctValue: collision1D(4, 1, 5, 0, 1).v2,
        unit: 'm/s',
        tolerancePct: 2,
        solutionExplanation: '$v_2 = \\frac{2m_1}{m_1+m_2}u_1 = \\frac{2(4)}{5}(5) = 8\\text{ m/s}$.',
      },
      {
        id: 'l10-q4',
        chapterId: 'L10',
        type: 'numerical',
        difficulty: 'Moderate',
        question: 'Two carts approach at $u_1 = 6\\text{ m/s}$ (right) and $u_2 = -2\\text{ m/s}$ (left), and separate with $v_1 = -1\\text{ m/s}$ and $v_2 = 3\\text{ m/s}$. Find $e$.',
        correctValue: (3 - -1) / (6 - -2),
        unit: '',
        tolerancePct: 2,
        solutionExplanation: '$e = \\frac{v_2 - v_1}{u_1 - u_2} = \\frac{3 - (-1)}{6 - (-2)} = \\frac{4}{8} = 0.5$.',
      },
      {
        id: 'l10-q5',
        chapterId: 'L10',
        type: 'numerical',
        difficulty: 'Moderate',
        question: 'A $1\\text{ kg}$ ball at $10\\text{ m/s}$ hits a $1000\\text{ kg}$ wall elastically ($e=1$). Approximate $v_1$ (speed after bounce, magnitude).',
        correctValue: Math.abs(collision1D(1, 1000, 10, 0, 1).v1),
        unit: 'm/s',
        tolerancePct: 2,
        solutionExplanation: 'Light hitting heavy ($m_1 \\ll m_2$) bounces back at nearly $-u_1$, so speed is $\\approx 9.98\\text{ m/s}$ (or $10\\text{ m/s}$).',
      },
      {
        id: 'l10-q6',
        chapterId: 'L10',
        type: 'mcq',
        difficulty: 'Easy',
        question: 'Which quantity is conserved in ALL collisions (assuming negligible external impulse)?',
        options: [
          { text: 'Kinetic energy', isCorrect: false, explanation: 'KE drops in inelastic collisions.' },
          { text: 'Total linear momentum', isCorrect: true, explanation: 'Internal forces cancel in pairs, so total momentum is always conserved.' },
          { text: 'Speed of each body', isCorrect: false, explanation: 'Individual speeds change.' },
          { text: 'Potential energy', isCorrect: false, explanation: 'Collision is instantaneous at the same height.' },
        ],
      },
      {
        id: 'l10-q7',
        chapterId: 'L10',
        type: 'mcq',
        difficulty: 'Easy',
        question: 'For a heavy truck ($m_1 \\gg m_2$) hitting a stationary bicycle ($u_2 = 0$) elastically, roughly how fast does the bicycle shoot forward?',
        options: [
          { text: '$u_1$', isCorrect: false, explanation: 'Equal masses swap to $u_1$; a heavy truck launches a light object faster.' },
          { text: '$2u_1$', isCorrect: true, explanation: '$v_2 = \\frac{2m_1}{m_1+m_2}u_1 \\approx 2u_1$ when $m_1 \\gg m_2$.' },
          { text: '$0.5u_1$', isCorrect: false, explanation: 'It goes faster than the truck, not slower.' },
          { text: '$-u_1$', isCorrect: false, explanation: 'That happens when a light ball hits a heavy wall.' },
        ],
      },
      {
        id: 'l10-q8',
        chapterId: 'L10',
        type: 'short',
        difficulty: 'Easy',
        question: 'Define the coefficient of restitution $e$ and state its values for elastic, inelastic, and perfectly inelastic collisions.',
        modelAnswer:
          'Coefficient of restitution $e$ is the ratio of relative speed of separation to relative speed of approach along the line of impact: $e = (v_2 - v_1)/(u_1 - u_2)$. For an elastic collision $e = 1$; for an inelastic collision $0 < e < 1$; and for a perfectly inelastic collision (bodies stick together) $e = 0$.',
        checklist: [
          'Speed of separation divided by speed of approach: $e = (v_2 - v_1)/(u_1 - u_2)$.',
          '$e = 1$ (elastic), $0 < e < 1$ (inelastic), $e = 0$ (perfectly inelastic).',
        ],
        explanation: 'High-yield exam definition from notes.md.',
      },
      {
        id: 'l10-q9',
        chapterId: 'L10',
        type: 'numerical',
        difficulty: 'Difficult',
        question: 'A $2\\text{ kg}$ cart at $u_1 = +6\\text{ m/s}$ collides head-on with a $4\\text{ kg}$ cart moving toward it at $u_2 = -3\\text{ m/s}$, with restitution $e = 0.5$. Find $v_2$ after impact.',
        correctValue: collision1D(2, 4, 6, -3, 0.5).v2,
        unit: 'm/s',
        tolerancePct: 2,
        solutionExplanation: 'Momentum: $2(6)+4(-3) = 0 = 2v_1 + 4v_2 \\implies v_1 = -2v_2$. Restitution: $v_2 - v_1 = 0.5(6 - (-3)) = 4.5 \\implies 3v_2 = 4.5 \\implies v_2 = 1.5\\text{ m/s}$.',
      },
      {
        id: 'l10-q10',
        chapterId: 'L10',
        type: 'numerical',
        difficulty: 'Difficult',
        question: 'A $3\\text{ kg}$ block at $8\\text{ m/s}$ hits and sticks ($e = 0$) to a stationary $5\\text{ kg}$ block. What percentage of the initial kinetic energy is lost?',
        correctValue: (collision1D(3, 5, 8, 0, 0).keLoss / collision1D(3, 5, 8, 0, 0).keBefore) * 100,
        unit: '%',
        tolerancePct: 2,
        solutionExplanation: '$\\text{Fraction lost} = \\frac{m_2}{m_1 + m_2} = \\frac{5}{3+5} = 0.625 = 62.5\\%$.',
      },
      {
        id: 'l10-q11',
        chapterId: 'L10',
        type: 'numerical',
        difficulty: 'Difficult',
        question: 'A rubber ball drops from $h_0 = 8\\text{ m}$ onto a fixed floor with restitution $e = 0.5$. To what maximum height $h_1$ does it rebound after the first bounce?',
        correctValue: 0.5 * 0.5 * 8,
        unit: 'm',
        tolerancePct: 2,
        solutionExplanation: 'Rebound speed is $v_1 = e u_1$, and $h \\propto v^2$, so $h_1 = e^2 h_0 = (0.5)^2 \\times 8 = 2\\text{ m}$.',
      },
    ],
    summary: {
      takeaway:
        'Momentum is always conserved ($F_{ext} \\approx 0$). Restitution $e = (v_2 - v_1)/(u_1 - u_2)$ separates elastic ($1$), inelastic ($0<e<1$), and sticking ($0$).',
      definitions: [
        'Elastic: momentum + KE conserved.',
        'Perfectly inelastic: bodies stick, maximum KE lost.',
      ],
      formulas: [
        { label: 'Momentum & e', latex: 'm_1 u_1 + m_2 u_2 = m_1 v_1 + m_2 v_2, \\quad e = \\frac{v_2 - v_1}{u_1 - u_2}' },
        { label: 'Elastic 1D', latex: 'v_1 = \\frac{(m_1-m_2)u_1 + 2m_2 u_2}{m_1+m_2}, \\ v_2 = \\frac{2m_1 u_1 + (m_2-m_1)u_2}{m_1+m_2}' },
      ],
    },
  },
];
