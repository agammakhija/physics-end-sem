import { ChapterData } from '../../types/course';
import { computeMOI, motorDeceleration, roundTo, rpmToRadPerSec } from '../../utils/physics';

const exMotor = motorDeceleration(100, 15);
const exRingDia = computeMOI('ring', 2, 0.5, 0, 'diameter').Icm;
const exDiscDia = 0.8 / 2;
const exCylTrans = computeMOI('cylinder', 3, 0.2, 0.8, 'transverse').Icm;

export const UNIT_C_CHAPTERS: ChapterData[] = [
  {
    id: 'L11-12',
    code: 'L11–12',
    title: 'Rotational Motion and Moment of Inertia',
    shortTitle: 'Rotation & MOI',
    unit: 'C',
    whyThisMatters:
      'A robotic arm joint motor does not care only about how heavy the arm is—it cares how far that mass sits from the shoulder axis ($I = \\sum mr^2$). Putting heavy batteries or motors near the base instead of the wrist cuts required torque dramatically.',
    intuition: [
      'Every straight-line concept has an exact rotational twin: position $x$ becomes angle $\\theta$, velocity $v$ becomes angular velocity $\\omega$, force $F$ becomes torque $\\tau$, and mass $m$ becomes moment of inertia $I$.',
      'Unlike mass, $I$ is NOT a fixed property of the object alone—it depends on WHERE you place the rotation axis! Mass far from the axis counts by $r^2$, so spinning a rod around its end is 4× harder than spinning it around its middle.',
      'Parallel-axis ($I = I_{cm} + Md^2$) shifts any axis away from the centre of mass; perpendicular-axis ($I_z = I_x + I_y$) relates two in-plane axes of a flat sheet to the axis sticking straight out of it.',
    ],
    definitions: [
      {
        id: 'l11-rigid',
        term: 'Rigid Body Rotation About a Fixed Axis',
        definition:
          'Every point in the body moves in a circle centred on the axis. Every point turns through the same $\\theta$, $\\omega$, and $\\alpha$, while linear $v = r\\omega$ and $a_t = r\\alpha$ grow with distance $r$ from the axis.',
      },
      {
        id: 'l11-torque',
        term: 'Torque ($\\tau$)',
        definition:
          'The turning effect of a force about an axis: $\\vec\\tau = \\vec r \\times \\vec F$, magnitude $rF\\sin\\theta$, SI unit $\\text{N}\\cdot\\text{m}$. Largest when the force is perpendicular and far from the axis.',
      },
      {
        id: 'l11-moi',
        term: 'Moment of Inertia ($I$)',
        definition:
          'Resistance to angular acceleration—the rotational analogue of mass. It depends on total mass AND on how that mass is distributed relative to the chosen axis. SI unit: $\\text{kg}\\cdot\\text{m}^2$.',
      },
      {
        id: 'l11-parallel',
        term: 'Parallel-Axis Theorem',
        definition:
          '$I = I_{cm} + Md^2$. Works for ANY rigid body (2D or 3D), provided one of the two parallel axes passes through the centre of mass (COM).',
      },
      {
        id: 'l11-perp',
        term: 'Perpendicular-Axis Theorem',
        definition:
          '$I_z = I_x + I_y$. Works ONLY for thin flat (planar) laminas; all three mutually perpendicular axes must meet at one point ($z$ perpendicular to the sheet).',
      },
    ],
    formulas: [
      {
        id: 'l11-f-kin',
        name: 'Rotational Kinematics & RPM Conversion',
        latex: '\\omega = \\frac{2\\pi N}{60}, \\quad v = r\\omega, \\quad a_t = r\\alpha, \\quad \\omega = \\omega_0 + \\alpha t, \\quad \\theta = \\omega_0 t + \\tfrac{1}{2}\\alpha t^2, \\quad \\omega^2 = \\omega_0^2 + 2\\alpha\\theta',
        symbols: [
          { symbol: '$N$', meaning: 'Rotational speed in revolutions per minute', unit: 'rpm' },
          { symbol: '$\\omega$', meaning: 'Angular velocity', unit: 'rad/s' },
          { symbol: '$\\alpha$', meaning: 'Angular acceleration', unit: 'rad/s²' },
          { symbol: '$\\theta$', meaning: 'Angular displacement ($1\\text{ rev} = 2\\pi\\text{ rad}$)', unit: 'rad' },
        ],
        whenApplies: 'Fixed-axis rotation; the three kinematic equations assume constant angular acceleration $\\alpha$.',
        whenNotApplies: 'Always convert rpm to rad/s before using $\\omega$, and radians to revolutions by dividing by $2\\pi$.',
        derivation:
          'Each revolution is $2\\pi$ rad and 1 minute is $60\\text{ s}$, so $N\\text{ rpm} = 2\\pi N / 60\\text{ rad/s}$. Constant-$\\alpha$ equations integrate $\\alpha = d\\omega/dt$ and $\\omega = d\\theta/dt$.',
        dimensionalCheck: '$[2\\pi N/60] = [\\text{T}^{-1}]$ = rad/s.',
      },
      {
        id: 'l11-f-moi',
        name: 'Torque, Moment of Inertia & Rotational Dynamics',
        latex: '\\tau = rF\\sin\\theta = I\\alpha, \\qquad I = \\sum m_i r_i^2 = \\int r^2\\,dm',
        symbols: [
          { symbol: '$\\tau$', meaning: 'Net torque about the rotation axis', unit: 'N·m' },
          { symbol: '$I$', meaning: 'Moment of inertia about that axis', unit: 'kg·m²' },
          { symbol: '$r_i$', meaning: 'Perpendicular distance of mass $m_i$ from axis', unit: 'm' },
        ],
        whenApplies: 'Rigid body rotating about a fixed axis (or COM axis).',
        whenNotApplies: 'Do not mix up $I$ from one axis with torque about a different axis.',
        derivation:
          'For each particle, tangential force $F_{t,i} = m_i a_{t,i} = m_i r_i \\alpha$. Multiplying by $r_i$ gives torque $\\tau_i = m_i r_i^2 \\alpha$; summing over all particles gives $\\tau = (\\sum m_i r_i^2)\\alpha = I\\alpha$.',
        dimensionalCheck: '$[I\\alpha] = [\\text{M L}^2][\\text{T}^{-2}] = [\\text{M L}^2 \\text{T}^{-2}]$ = N·m.',
      },
      {
        id: 'l11-f-theorems',
        name: 'Parallel-Axis & Perpendicular-Axis Theorems',
        latex: 'I = I_{cm} + Md^2 \\ (\\text{parallel axis}), \\qquad I_z = I_x + I_y \\ (\\text{perpendicular axis})',
        symbols: [
          { symbol: '$I_{cm}$', meaning: 'MOI about an axis through the COM', unit: 'kg·m²' },
          { symbol: '$d$', meaning: 'Perpendicular distance between the two parallel axes', unit: 'm' },
          { symbol: '$I_x, I_y$', meaning: 'MOI about two perpendicular axes in the lamina plane', unit: 'kg·m²' },
          { symbol: '$I_z$', meaning: 'MOI about axis perpendicular to the lamina through the intersection', unit: 'kg·m²' },
        ],
        whenApplies: 'Parallel-axis: ANY body, as long as $I_{cm}$ is at the COM! Perpendicular-axis: ONLY thin flat planar laminas.',
        whenNotApplies: 'NEVER apply $I_z = I_x + I_y$ to a 3D solid sphere or thick cylinder! NEVER apply parallel-axis between two non-COM axes directly.',
        derivation:
          'Parallel: shifting $r_i \\to r_{cm,i} + d$ expands $\\sum m_i (r_{cm,i}+d)^2 = I_{cm} + Md^2 + 2d\\sum m_i r_{cm,i}$, where the cross term vanishes at the COM. Perpendicular: for a flat sheet $z=0$, $r^2 = x^2 + y^2 \\implies \\int (x^2+y^2)\\,dm = I_y + I_x$.',
        dimensionalCheck: '$[Md^2] = [\\text{M L}^2]$ = kg·m², matching $I_{cm}$.',
      },
      {
        id: 'l11-f-extras',
        name: 'Rotational KE, Angular Momentum & Radius of Gyration',
        latex: 'KE_{\\text{rot}} = \\tfrac{1}{2}I\\omega^2, \\qquad L = I\\omega, \\qquad k = \\sqrt{\\frac{I}{M}}',
        symbols: [
          { symbol: '$KE_{\\text{rot}}$', meaning: 'Rotational kinetic energy', unit: 'J' },
          { symbol: '$L$', meaning: 'Angular momentum about axis', unit: 'kg·m²/s' },
          { symbol: '$k$', meaning: 'Radius of gyration (effective distance of all mass)', unit: 'm' },
        ],
        whenApplies: 'Standard rigid-body rotation formulas (noted as standard extras in notes.md).',
        whenNotApplies: 'For rolling without slipping, total KE is translational + rotational: $\\frac{1}{2}mv^2 + \\frac{1}{2}I\\omega^2$.',
        derivation:
          'Summing particle KEs $\\sum \\frac{1}{2}m_i(r_i\\omega)^2 = \\frac{1}{2}(\\sum m_i r_i^2)\\omega^2 = \\frac{1}{2}I\\omega^2$.',
        dimensionalCheck: '$[\\sqrt{I/M}] = [\\sqrt{\\text{M L}^2 / \\text{M}}] = [\\text{L}]$ = m.',
      },
    ],
    extraTables: [
      {
        title: 'Linear ↔ Rotational Analogy',
        headers: ['Linear', 'Rotational'],
        rows: [
          ['$x$', '$\\theta$'],
          ['$v$', '$\\omega$'],
          ['$a$', '$\\alpha$'],
          ['$m$', '$I$'],
          ['$F = ma$', '$\\tau = I\\alpha$'],
          ['$KE = \\frac{1}{2}mv^2$', '$KE = \\frac{1}{2}I\\omega^2$'],
          ['$p = mv$', '$L = I\\omega$'],
        ],
      },
      {
        title: 'Moment of Inertia Table (mass $M$, radius $R$, length $L$)',
        headers: ['Body', 'Axis', '$I$'],
        rows: [
          ['Thin ring', 'Central, perpendicular to plane', '$MR^2$'],
          ['Thin ring', 'Diameter', '$\\frac{1}{2}MR^2$'],
          ['Thin ring', 'Tangent, parallel to diameter', '$\\frac{3}{2}MR^2$'],
          ['Thin ring', 'Tangent, perpendicular to plane', '$2MR^2$'],
          ['Uniform disc', 'Central, perpendicular to plane', '$\\frac{1}{2}MR^2$'],
          ['Uniform disc', 'Diameter', '$\\frac{1}{4}MR^2$'],
          ['Uniform disc', 'Tangent, parallel to diameter', '$\\frac{5}{4}MR^2$'],
          ['Uniform disc', 'Tangent, perpendicular to plane', '$\\frac{3}{2}MR^2$'],
          ['Solid cylinder', 'Long (central) axis', '$\\frac{1}{2}MR^2$'],
          ['Solid cylinder', 'Transverse axis through COM', '$M(3R^2 + L^2)/12$'],
          ['Thin rod', 'Through centre, perpendicular', '$ML^2/12$'],
          ['Thin rod', 'Through one end, perpendicular', '$ML^2/3$'],
          ['Solid sphere', 'Diameter', '$\\frac{2}{5}MR^2$'],
          ['Hollow sphere', 'Diameter', '$\\frac{2}{3}MR^2$'],
        ],
        note: 'Per notes.md: the rows for perpendicular-tangent axes, rod, and spheres are standard results not derived in the slides.',
      },
    ],
    extraNotes: [
      {
        title: 'How the Slides Derived Key MOIs (Must Know!)',
        items: [
          'Ring diameter: by symmetry $I_x = I_y$, and perpendicular-axis gives $I_z = MR^2 = 2I_x \\implies I_x = \\frac{1}{2}MR^2$.',
          'Disc central axis: split into thin rings of area $2\\pi r\\,dr$ so $dm = \\sigma \\cdot 2\\pi r\\,dr$. Integrating $\\int_0^R r^2\\,dm = \\frac{1}{2}MR^2$. Diameter axis is half of that: $\\frac{1}{4}MR^2$.',
          'Tangent axes: apply parallel-axis theorem $I = I_{cm} + Md^2$ with $d = R$.',
        ],
      },
    ],
    workedExamples: [
      {
        id: 'l11-ex-motor',
        title: 'Motor Decelerating from 100 rpm to Rest',
        problem: 'A motor running at $100\\text{ rpm}$ stops uniformly in $15\\text{ s}$. Find $\\omega_0$, $\\alpha$, $\\theta$ in radians, and total revolutions.',
        steps: [
          {
            prompt: 'Convert $100\\text{ rpm}$ to $\\text{rad/s}$',
            explanation: '$\\omega_0 = 2\\pi(100)/60 = 10\\pi/3\\text{ rad/s}$.',
            result: `$\\omega_0 = 10\\pi/3 \\approx ${roundTo(exMotor.omega0, 3)}\\text{ rad/s}$`,
          },
          {
            prompt: 'Find angular acceleration $\\alpha$',
            explanation: '$\\omega = \\omega_0 + \\alpha t \\implies 0 = 10\\pi/3 + 15\\alpha \\implies \\alpha = -2\\pi/9\\text{ rad/s}^2$.',
            result: `$\\alpha = -2\\pi/9 \\approx ${roundTo(exMotor.alpha, 3)}\\text{ rad/s}^2$`,
          },
          {
            prompt: 'Find angle $\\theta$ and convert to revolutions',
            explanation: '$\\theta = \\omega_0 t + \\frac{1}{2}\\alpha t^2 = 25\\pi\\text{ rad}$. Divide by $2\\pi$ to get revolutions.',
            result: `$25\\pi\\text{ rad} = ${exMotor.revolutions}$ revolutions`,
          },
        ],
        finalAnswer: `$${exMotor.revolutions}$ revolutions ($25\\pi\\text{ rad}$)`,
        numericValue: exMotor.revolutions,
        numericUnit: 'rev',
      },
      {
        id: 'l11-ex-ring',
        title: 'Thin Ring About a Diameter',
        problem: 'Find the MOI of a thin ring with $M = 2\\text{ kg}$ and $R = 0.5\\text{ m}$ about a diameter.',
        steps: [
          {
            prompt: 'Apply $I_{\\text{dia}} = \\frac{1}{2}MR^2$',
            explanation: '$I = 0.5 \\times 2 \\times 0.5^2 = 1 \\times 0.25$.',
            result: `${exRingDia} kg·m²`,
          },
        ],
        finalAnswer: `${exRingDia} kg·m²`,
        numericValue: exRingDia,
        numericUnit: 'kg·m²',
      },
      {
        id: 'l11-ex-disc',
        title: 'Disc Diameter from Central MOI',
        problem: 'A uniform disc has $I = 0.8\\text{ kg}\\cdot\\text{m}^2$ about its central perpendicular axis. Find its MOI about a diameter.',
        steps: [
          {
            prompt: 'Use perpendicular-axis theorem $I_z = I_x + I_y = 2I_{\\text{dia}}$',
            explanation: 'By symmetry, $I_{\\text{dia}} = I_z / 2 = 0.8 / 2$.',
            result: `${exDiscDia} kg·m²`,
          },
        ],
        finalAnswer: `${exDiscDia} kg·m²`,
        numericValue: exDiscDia,
        numericUnit: 'kg·m²',
      },
      {
        id: 'l11-ex-cyl',
        title: 'Solid Cylinder Transverse Axis',
        problem: 'Find the MOI of a solid cylinder ($M = 3\\text{ kg}$, $R = 0.2\\text{ m}$, $L = 0.8\\text{ m}$) about its transverse axis through the COM.',
        steps: [
          {
            prompt: 'Apply $I = M(3R^2 + L^2)/12$',
            explanation: '$3R^2 = 3(0.04) = 0.12$; $L^2 = 0.64$. So $I = 3(0.12 + 0.64)/12 = 3(0.76)/12$.',
            result: `${roundTo(exCylTrans, 3)} kg·m²`,
          },
        ],
        finalAnswer: `${roundTo(exCylTrans, 2)} kg·m²`,
        numericValue: exCylTrans,
        numericUnit: 'kg·m²',
      },
    ],
    traps: [
      {
        id: 'l11-trap-1',
        wrong: 'You can apply the parallel-axis theorem between ANY two parallel axes: $I_2 = I_1 + Md^2$.',
        correct: 'One of the two axes MUST pass through the centre of mass ($I = I_{cm} + Md^2$).',
        why: 'If neither axis passes through the COM, you must step through $I_{cm}$ first!',
      },
      {
        id: 'l11-trap-2',
        wrong: 'The perpendicular-axis theorem $I_z = I_x + I_y$ applies to a solid sphere or cylinder.',
        correct: 'It applies ONLY to thin flat (planar) laminas where thickness along $z$ is negligible.',
        why: 'For a 3D body, $r^2 = x^2 + y^2 + z^2$, not $x^2 + y^2$.',
      },
    ],
    practiceQuestions: [
      {
        id: 'l11-q1',
        chapterId: 'L11-12',
        type: 'numerical',
        difficulty: 'Easy',
        question: 'Convert $300\\text{ rpm}$ into $\\text{rad/s}$.',
        correctValue: rpmToRadPerSec(300),
        unit: 'rad/s',
        tolerancePct: 2,
        solutionExplanation: '$\\omega = \\frac{2\\pi(300)}{60} = 10\\pi \\approx 31.42\\text{ rad/s}$.',
      },
      {
        id: 'l11-q2',
        chapterId: 'L11-12',
        type: 'numerical',
        difficulty: 'Easy',
        question: 'A uniform disc has $M = 4\\text{ kg}$ and $R = 0.5\\text{ m}$. Find its MOI about its central perpendicular axis.',
        correctValue: computeMOI('disc', 4, 0.5, 0, 'central').Icm,
        unit: 'kg·m²',
        tolerancePct: 2,
        solutionExplanation: '$I = \\frac{1}{2}MR^2 = 0.5 \\times 4 \\times 0.25 = 0.5\\text{ kg}\\cdot\\text{m}^2$.',
      },
      {
        id: 'l11-q3',
        chapterId: 'L11-12',
        type: 'numerical',
        difficulty: 'Moderate',
        question: 'Using the parallel-axis theorem, find the MOI of that same disc ($M = 4\\text{ kg}, R = 0.5\\text{ m}$) about a tangent axis perpendicular to its plane.',
        correctValue: computeMOI('disc', 4, 0.5, 0, 'central', 0.5).IParallel,
        unit: 'kg·m²',
        tolerancePct: 2,
        solutionExplanation: '$I = I_{cm} + MR^2 = \\frac{3}{2}MR^2 = 1.5 \\times 4 \\times 0.25 = 1.5\\text{ kg}\\cdot\\text{m}^2$.',
      },
      {
        id: 'l11-q4',
        chapterId: 'L11-12',
        type: 'numerical',
        difficulty: 'Moderate',
        question: 'A thin rod of mass $3\\text{ kg}$ and length $2\\text{ m}$ rotates about one end (perpendicular to the rod). Find its MOI.',
        correctValue: computeMOI('rod', 3, 0, 2, 'central', 1).IParallel,
        unit: 'kg·m²',
        tolerancePct: 2,
        solutionExplanation: '$I_{\\text{end}} = \\frac{1}{3}ML^2 = \\frac{1}{3}(3)(2^2) = 4\\text{ kg}\\cdot\\text{m}^2$ (also $ML^2/12 + M(L/2)^2 = 1 + 3 = 4$).',
      },
      {
        id: 'l11-q5',
        chapterId: 'L11-12',
        type: 'numerical',
        difficulty: 'Moderate',
        question: 'A flywheel with $I = 0.5\\text{ kg}\\cdot\\text{m}^2$ receives a net torque of $2.5\\text{ N}\\cdot\\text{m}$. What is its angular acceleration $\\alpha$?',
        correctValue: 2.5 / 0.5,
        unit: 'rad/s²',
        tolerancePct: 2,
        solutionExplanation: '$\\alpha = \\tau / I = 2.5 / 0.5 = 5\\text{ rad/s}^2$.',
      },
      {
        id: 'l11-q6',
        chapterId: 'L11-12',
        type: 'numerical',
        difficulty: 'Moderate',
        question: 'A flywheel ($I = 2\\text{ kg}\\cdot\\text{m}^2$) spins at $\\omega = 6\\text{ rad/s}$. Find its rotational kinetic energy.',
        correctValue: 0.5 * 2 * 6 * 6,
        unit: 'J',
        tolerancePct: 2,
        solutionExplanation: '$KE_{\\text{rot}} = \\frac{1}{2}I\\omega^2 = 0.5 \\times 2 \\times 36 = 36\\text{ J}$.',
      },
      {
        id: 'l11-q7',
        chapterId: 'L11-12',
        type: 'mcq',
        difficulty: 'Easy',
        question: 'For which object is the perpendicular-axis theorem $I_z = I_x + I_y$ valid?',
        options: [
          { text: 'Solid sphere', isCorrect: false, explanation: 'A sphere is 3D, not a thin flat lamina.' },
          { text: 'Long solid cylinder', isCorrect: false, explanation: 'A cylinder has significant thickness along $z$.' },
          { text: 'Thin flat circular disc', isCorrect: true, explanation: 'A thin disc is a planar lamina, so $I_z = I_x + I_y$ holds.' },
          { text: 'Hollow cube', isCorrect: false, explanation: 'A cube is 3D.' },
        ],
      },
      {
        id: 'l11-q8',
        chapterId: 'L11-12',
        type: 'short',
        difficulty: 'Moderate',
        question: 'Derive the MOI of a uniform disc ($M, R$) about its central perpendicular axis starting from a ring element.',
        modelAnswer:
          'Divide the disc of area $\\pi R^2$ and surface density $\\sigma = M/(\\pi R^2)$ into concentric thin rings of radius $r$ and thickness $dr$. Each ring has mass $dm = \\sigma (2\\pi r\\,dr)$ and MOI $dI = r^2\\,dm$. Integrating from $0$ to $R$: $I = 2\\pi\\sigma \\int_0^R r^3\\,dr = 2\\pi\\frac{M}{\\pi R^2}\\frac{R^4}{4} = \\frac{1}{2}MR^2$.',
        checklist: [
          'Define $\\sigma = M/(\\pi R^2)$ and ring element $dm = \\sigma\\cdot 2\\pi r\\,dr$.',
          'Write $I = \\int_0^R r^2\\,dm$.',
          'Integrate $r^3\\,dr$ to $R^4/4$ and simplify to $\\frac{1}{2}MR^2$.',
        ],
        explanation: 'Directly requested in the notes.md self-test method!',
      },
      {
        id: 'l11-q9',
        chapterId: 'L11-12',
        type: 'numerical',
        difficulty: 'Difficult',
        question: 'A uniform disc ($M = 4\\text{ kg}, R = 0.5\\text{ m}$) rotates about a tangent axis PARALLEL to a diameter. Combine perpendicular- and parallel-axis theorems to find $I$.',
        correctValue: computeMOI('disc', 4, 0.5, 0, 'diameter', 0.5).IParallel,
        unit: 'kg·m²',
        tolerancePct: 2,
        solutionExplanation: 'By perpendicular-axis, $I_{\\text{dia}} = \\frac{1}{4}MR^2 = 0.25\\text{ kg}\\cdot\\text{m}^2$. Shift by $d = R = 0.5\\text{ m}$: $I = I_{\\text{dia}} + MR^2 = \\frac{5}{4}MR^2 = 1.25 \\times 4 \\times 0.25 = 1.25\\text{ kg}\\cdot\\text{m}^2$.',
      },
      {
        id: 'l11-q10',
        chapterId: 'L11-12',
        type: 'numerical',
        difficulty: 'Difficult',
        question: 'A motor pulley ($I = 0.4\\text{ kg}\\cdot\\text{m}^2$) is accelerated from rest by constant torque $\\tau = 1.6\\text{ N}\\cdot\\text{m}$ for $t = 5\\text{ s}$. How many revolutions does it turn?',
        correctValue: (0.5 * (1.6 / 0.4) * 5 * 5) / (2 * Math.PI),
        unit: 'rev',
        tolerancePct: 2,
        solutionExplanation: '$\\alpha = \\tau / I = 1.6 / 0.4 = 4\\text{ rad/s}^2$. $\\theta = \\frac{1}{2}\\alpha t^2 = 0.5(4)(25) = 50\\text{ rad} \\implies 50/(2\\pi) \\approx 7.96\\text{ rev}$.',
      },
      {
        id: 'l11-q11',
        chapterId: 'L11-12',
        type: 'numerical',
        difficulty: 'Difficult',
        question: 'Find the radius of gyration $k = \\sqrt{I/M}$ of a thin rod of length $L = 3\\text{ m}$ rotating about an axis perpendicular to the rod through ONE END.',
        correctValue: Math.sqrt(computeMOI('rod', 1, 0, 3, 'central', 1.5).IParallel),
        unit: 'm',
        tolerancePct: 2,
        solutionExplanation: '$I_{\\text{end}} = \\frac{1}{3}ML^2$, so $k = \\sqrt{I/M} = L/\\sqrt{3} = 3/\\sqrt{3} = \\sqrt{3} \\approx 1.732\\text{ m}$.',
      },
    ],
    summary: {
      takeaway:
        'Convert rpm via $2\\pi N/60$. Use $\\tau = I\\alpha$, parallel-axis $I = I_{cm} + Md^2$ (any body, one COM axis), and perpendicular-axis $I_z = I_x + I_y$ (flat laminas only).',
      definitions: [
        'Every point in rigid rotation shares $\\theta, \\omega, \\alpha$; linear $v = r\\omega$.',
        'MOI depends on mass AND distribution ($\\sum mr^2$).',
      ],
      formulas: [
        { label: 'Torque & Dynamics', latex: '\\tau = rF\\sin\\theta = I\\alpha, \\quad KE_{\\text{rot}} = \\tfrac{1}{2}I\\omega^2' },
        { label: 'Axis Theorems', latex: 'I = I_{cm} + Md^2, \\quad I_z = I_x + I_y' },
        { label: 'Key MOIs', latex: 'I_{\\text{ring}}=MR^2, \\ I_{\\text{disc}}=\\tfrac{1}{2}MR^2, \\ I_{\\text{rod,cm}}=\\tfrac{1}{12}ML^2' },
      ],
    },
  },
];
