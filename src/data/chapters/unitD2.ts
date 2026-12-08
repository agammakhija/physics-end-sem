import { ChapterData } from '../../types/course';
import {
  axialStressStrain,
  bulkCompression,
  elongationPercent,
  kutzbachDOF,
  materialBeamCheck,
  roundTo,
  shearDeformation,
  simpleGearTrain,
  sliderCrankStroke,
} from '../../utils/physics';

const exL20Ratio = 1200 / 300;
const exL20DrivenTeeth = 20 * exL20Ratio;
const exL20Torque = 5 * exL20Ratio;
const exL20CrankR = 100 / 2;
const exL20ThreeGear = simpleGearTrain([20, 30, 80], 1000, 1);

const exL22Link = axialStressStrain(200, 0.5, 20e-6, 70e9);
const exL22Pad = shearDeformation(0.01e6, 0.5e6, 0.01);
const exL22Fluid = bulkCompression(2e6, 2e9);
const exL22Strain = 0.2 / 200;

const exL23Elong = elongationPercent(50, 60);
const exL23Al = materialBeamCheck(2700, 70e9, 500, 0.3, 200e-6);
const exL23Steel = materialBeamCheck(7850, 210e9, 500, 0.3, 200e-6);
const exL23PA6 = materialBeamCheck(1140, 3.3e9, 500, 0.3, 200e-6);

export const UNIT_D2_CHAPTERS: ChapterData[] = [
  {
    id: 'L20',
    code: 'L20',
    title: 'Mechanism Synthesis',
    shortTitle: 'Mechanism Synthesis',
    unit: 'D',
    whyThisMatters:
      'Analysis checks an existing robot; synthesis creates one from scratch to deliver an exact stroke, speed, or walking gait. Following the 4 synthesis stages stops you from picking random link lengths before even choosing the right mechanism type.',
    intuition: [
      'Think of synthesis as designing a robot in reverse: you start with the desired output motion ("push a tray $100\\text{ mm}$ back and forth") and work backward to choose the mechanism.',
      'First choose the type (Type synthesis: slider-crank for straight push), then count links and joints so $M = 1$ (Number synthesis), then arrange how links connect (Topology), and finally pick exact millimetre lengths (Dimensional synthesis).',
      'For a slider-crank, the piston travels from full right ($L + r$) to full left ($L - r$), so its stroke is ALWAYS $2r$—independent of connecting-rod length $L$ (as long as $L > r$ so it does not jam).',
    ],
    definitions: [
      {
        id: 'l20-anal-synth',
        term: 'Analysis vs Synthesis',
        definition:
          'Analysis: you are given a mechanism and find its motion/forces. Synthesis: you are given the desired motion/task and design the mechanism.',
      },
      {
        id: 'l20-4stages',
        term: 'The Four Stages of Mechanism Synthesis (in Order)',
        definition:
          '1. Type synthesis (which kind of mechanism: gears/belts for R→R, slider-crank/cam for R→T, crank-rocker for R→oscillation). 2. Number synthesis (how many links and joints using $M$). 3. Topology synthesis (order and arrangement of links, e.g. serial 1–2–3 vs 2–1–3). 4. Dimensional synthesis (exact link lengths and joint positions).',
      },
      {
        id: 'l20-phase',
        term: 'Phase-Wise Connected Four-Bars',
        definition:
          'Several four-bars driven off one motor with a fixed phase difference $\\phi$ between their input cranks ($\\theta_B = \\theta_A + \\phi$). Used in walking robots so some legs stay in stance while others swing.',
      },
    ],
    formulas: [
      {
        id: 'l20-f-num',
        name: 'Number Synthesis Joint Formula',
        latex: 'J_1 = \\frac{3(n - 1) - M}{2}',
        symbols: [
          { symbol: '$J_1$', meaning: 'Required number of 1-DOF lower pairs (assuming $J_2 = 0$)', unit: 'count' },
          { symbol: '$n$', meaning: 'Number of links including ground', unit: 'count' },
          { symbol: '$M$', meaning: 'Target mobility (usually $1$)', unit: 'DOF' },
        ],
        whenApplies: 'Planar linkages with lower pairs only ($J_2 = 0$). Note $3(n-1)-M$ must be even so $J_1$ is a whole integer.',
        whenNotApplies: 'Fails if higher pairs ($J_2 > 0$) are present.',
        derivation: 'Solve Kutzbach $M = 3(n-1) - 2J_1$ directly for $J_1$.',
        dimensionalCheck: 'Integer counts on both sides.',
      },
      {
        id: 'l20-f-stroke',
        name: 'Slider-Crank Stroke & Ideal Gear Torque/Speed Relation',
        latex: '\\text{Slider-crank stroke} = 2r, \\qquad G = \\frac{\\omega_1}{\\omega_2} = \\frac{N_2}{N_1} = \\frac{\\tau_2}{\\tau_1} \\ (\\text{ideal: } \\tau_1\\omega_1 = \\tau_2\\omega_2)',
        symbols: [
          { symbol: '$r$', meaning: 'Crank radius (half of total stroke)', unit: 'm or mm' },
          { symbol: '$G$', meaning: 'Gear ratio ($>1$: speed down, torque up; $<1$: speed up, torque down)', unit: 'dimensionless' },
          { symbol: '$\\omega_1, \\omega_2$', meaning: 'Input and output angular speeds', unit: 'rad/s' },
          { symbol: '$\\tau_1, \\tau_2$', meaning: 'Input and output torques (ideal, zero friction loss)', unit: 'N·m' },
        ],
        whenApplies: 'In-line slider-crank ($L > r$); ideal lossless gear/belt transmission.',
        whenNotApplies: 'Real gearboxes have efficiency $\\eta < 1$, so actual $\\tau_2 = \\eta G\\tau_1$.',
        derivation:
          'In-line slider reaches max $x = L+r$ and min $x = L-r$, difference $= 2r$. Ideal power conservation $\\tau_1\\omega_1 = \\tau_2\\omega_2$ gives $\\tau_2/\\tau_1 = \\omega_1/\\omega_2$.',
        dimensionalCheck: 'Stroke $[\\text{L}]$; ratios $G$ are dimensionless.',
        teacherCheckNote:
          'Look closely at $G = \\omega_1/\\omega_2 = N_2/N_1$ copied verbatim from L20 of notes.md: since $\\omega = 2\\pi N/60$, $\\omega_1/\\omega_2$ actually equals $N_1/N_2$ (matching L19’s $G = T_2/T_1 = N_1/N_2$ and L20’s own worked example $1200/300 = 4$). Keep the notes’ formula in mind and verify with your teacher that $N_2/N_1$ is a swapped-subscript typo.',
      },
    ],
    workedExamples: [
      {
        id: 'l20-ex-gear',
        title: 'Gearbox Sizing for Torque & Speed',
        problem: 'Input motor runs at $1200\\text{ rpm}$ and $5\\text{ N}\\cdot\\text{m}$. Output needed is $300\\text{ rpm}$, and the driver has $20$ teeth. Find $G$, driven gear teeth, and ideal output torque.',
        steps: [
          {
            prompt: 'Compute required gear ratio $G = N_{\\text{in}} / N_{\\text{out}}$',
            explanation: '$G = 1200 / 300 = 4$.',
            result: `$G = ${exL20Ratio}$`,
          },
          {
            prompt: 'Find driven teeth $T_2 = G \\cdot T_1$ and output torque $\\tau_2 = G \\cdot \\tau_1$',
            explanation: '$T_2 = 4 \\times 20 = 80\\text{ teeth}$; $\\tau_2 = 4 \\times 5 = 20\\text{ N}\\cdot\\text{m}$.',
            result: `$T_2 = ${exL20DrivenTeeth}\\text{ teeth}, \\ \\tau_2 = ${exL20Torque}\\text{ N}\\cdot\\text{m}$`,
          },
        ],
        finalAnswer: `$G = ${exL20Ratio}$, driven gear = $${exL20DrivenTeeth}$ teeth, output torque = $${exL20Torque}\\text{ N}\\cdot\\text{m}$`,
        numericValue: exL20Torque,
        numericUnit: 'N·m',
      },
      {
        id: 'l20-ex-stroke',
        title: 'Slider-Crank Crank Radius for 100 mm Stroke',
        problem: 'Design an in-line slider-crank for a $100\\text{ mm}$ stroke. Find crank length $r$ and pick a valid connecting rod length $L$.',
        steps: [
          {
            prompt: 'Solve $\\text{Stroke} = 2r$',
            explanation: '$100 = 2r \\implies r = 50\\text{ mm}$.',
            result: `$r = ${exL20CrankR}\\text{ mm}$`,
          },
          {
            prompt: 'Choose connecting rod length $L > r$',
            explanation: 'Take $L > r$ (e.g. $L = 150\\text{ mm}$) so the crank can rotate $360^\\circ$ smoothly without locking.',
            result: '$L = 150\\text{ mm}$ (any $L > 50\\text{ mm}$)',
          },
        ],
        finalAnswer: `$r = ${exL20CrankR}\\text{ mm}$, take $L > r$ (e.g. $150\\text{ mm}$)`,
        numericValue: exL20CrankR,
        numericUnit: 'mm',
      },
      {
        id: 'l20-ex-3gears',
        title: 'Three External Gears (20 → 30 → 80)',
        problem: 'Three external spur gears with $20$, $30$, and $80$ teeth mesh in series. Find the output speed ratio and direction.',
        steps: [
          {
            prompt: 'Check direction (count external meshes)',
            explanation: '2 external meshes ($20\\leftrightarrow 30$ and $30\\leftrightarrow 80$) flip twice, so output turns the SAME way as input.',
            result: 'Same direction as input',
          },
          {
            prompt: 'Compute speed ratio $N_3 / N_1 = T_1 / T_3$',
            explanation: 'The 30-tooth idler cancels out: $20/80 = 1/4$ (so $G = 4$).',
            result: `Speed ratio $N_{\\text{out}}/N_{\\text{in}} = ${roundTo(1 / exL20ThreeGear.ratioG, 2)}$ ($1/4$)`,
          },
        ],
        finalAnswer: 'Same direction as input, speed ratio $20/80 = 1/4$ ($G = 4$)',
        numericValue: 1 / exL20ThreeGear.ratioG,
        numericUnit: '',
      },
    ],
    traps: [
      {
        id: 'l20-trap-1',
        wrong: 'Changing the connecting rod length $L$ in an in-line slider-crank changes the total stroke.',
        correct: 'For an in-line slider-crank, stroke is ALWAYS $2r$, determined solely by crank radius $r$.',
        why: 'Extreme positions are $L+r$ and $L-r$; their difference cancels $L$ out ($L+r - (L-r) = 2r$).',
      },
      {
        id: 'l20-trap-2',
        wrong: 'Starting with Dimensional Synthesis before Type or Number Synthesis.',
        correct: 'Always follow: 1. Type → 2. Number → 3. Topology → 4. Dimensional.',
        why: 'Picking link lengths makes no sense until you know what mechanism type and how many links you have.',
      },
    ],
    practiceQuestions: [
      {
        id: 'l20-q1',
        chapterId: 'L20',
        type: 'numerical',
        difficulty: 'Easy',
        question: 'A slider-crank has crank radius $r = 35\\text{ mm}$ and connecting rod $L = 120\\text{ mm}$. What is its stroke?',
        correctValue: sliderCrankStroke(35),
        unit: 'mm',
        tolerancePct: 2,
        solutionExplanation: '$\\text{Stroke} = 2r = 2 \\times 35 = 70\\text{ mm}$.',
      },
      {
        id: 'l20-q2',
        chapterId: 'L20',
        type: 'numerical',
        difficulty: 'Easy',
        question: 'An ideal gearbox has ratio $G = 5$ (speed reduction). If input torque is $3\\text{ N}\\cdot\\text{m}$, what is the ideal output torque?',
        correctValue: 3 * 5,
        unit: 'N·m',
        tolerancePct: 2,
        solutionExplanation: '$\\tau_2 = G \\tau_1 = 5 \\times 3 = 15\\text{ N}\\cdot\\text{m}$.',
      },
      {
        id: 'l20-q3',
        chapterId: 'L20',
        type: 'numerical',
        difficulty: 'Moderate',
        question: 'Number synthesis: you want a $1$-DOF planar mechanism ($M = 1$) made of $n = 6$ links with lower pairs only ($J_2 = 0$). How many joints $J_1$ are needed?',
        correctValue: (3 * (6 - 1) - 1) / 2,
        unit: 'joints',
        tolerancePct: 0.1,
        solutionExplanation: '$J_1 = (3(6 - 1) - 1)/2 = (15 - 1)/2 = 7$. (Note: a 5-link $M=1$ chain is impossible because $3(4)-1 = 11$ is odd!).',
      },
      {
        id: 'l20-q4',
        chapterId: 'L20',
        type: 'numerical',
        difficulty: 'Moderate',
        question: 'A motor at $1800\\text{ rpm}$ and $2\\text{ N}\\cdot\\text{m}$ drives a $15$-tooth pinion meshing with a $60$-tooth gear. Find the output speed.',
        correctValue: simpleGearTrain([15, 60], 1800, 2).outputRpm,
        unit: 'rpm',
        tolerancePct: 2,
        solutionExplanation: '$G = 60/15 = 4$, so $N_2 = 1800 / 4 = 450\\text{ rpm}$.',
      },
      {
        id: 'l20-q5',
        chapterId: 'L20',
        type: 'mcq',
        difficulty: 'Easy',
        question: 'What is the correct order of the 4 mechanism synthesis stages?',
        options: [
          { text: 'Dimensional → Number → Topology → Type', isCorrect: false, explanation: 'Dimensional comes last, not first.' },
          { text: 'Type → Number → Topology → Dimensional', isCorrect: true, explanation: 'Matches notes.md: Type → Number → Topology → Dimensional.' },
          { text: 'Number → Type → Dimensional → Topology', isCorrect: false, explanation: 'Type must be picked before counting links.' },
          { text: 'Topology → Type → Number → Dimensional', isCorrect: false, explanation: 'Type precedes Topology.' },
        ],
      },
      {
        id: 'l20-q6',
        chapterId: 'L20',
        type: 'mcq',
        difficulty: 'Easy',
        question: 'When a gearbox has gear ratio $G < 1$ (speed-increasing drive), what happens to output speed and torque?',
        options: [
          { text: 'Speed goes up, torque goes down', isCorrect: true, explanation: 'Because ideal power $\\tau_1\\omega_1 = \\tau_2\\omega_2$ is constant, raising speed lowers torque.' },
          { text: 'Speed goes down, torque goes up', isCorrect: false, explanation: 'That happens when $G > 1$.' },
          { text: 'Both speed and torque go up', isCorrect: false, explanation: 'Impossible—that would create free energy.' },
          { text: 'Both stay unchanged', isCorrect: false, explanation: 'Only $G = 1$ keeps both unchanged.' },
        ],
      },
      {
        id: 'l20-q7',
        chapterId: 'L20',
        type: 'mcq',
        difficulty: 'Moderate',
        question: 'Why do walking robots use phase-wise connected four-bars ($\\theta_B = \\theta_A + \\phi$)?',
        options: [
          { text: 'To cancel gear axial thrust', isCorrect: false, explanation: 'Herringbone gears cancel axial thrust.' },
          { text: 'So one motor drives multiple legs with fixed phase offsets—some in stance while others swing', isCorrect: true, explanation: 'Phase offset $\\phi$ keeps the robot supported on stance legs while other legs swing forward.' },
          { text: 'To eliminate all revolute joints', isCorrect: false, explanation: 'Four-bars use revolute joints.' },
          { text: 'To increase stroke beyond $2r$', isCorrect: false, explanation: 'Stroke $2r$ belongs to slider-cranks.' },
        ],
      },
      {
        id: 'l20-q8',
        chapterId: 'L20',
        type: 'short',
        difficulty: 'Easy',
        question: 'Name the 4 stages of mechanism synthesis in order and explain briefly what each stage decides.',
        modelAnswer:
          '1. Type synthesis: chooses the kind of mechanism (e.g. gears, slider-crank, crank-rocker). 2. Number synthesis: chooses the number of links $n$ and joints $J_1$ to get the desired mobility $M$. 3. Topology synthesis: decides how the links are ordered and connected. 4. Dimensional synthesis: determines the exact link lengths and joint locations.',
        checklist: [
          '1. Type synthesis (kind of mechanism).',
          '2. Number synthesis (link/joint counts from $M$).',
          '3. Topology synthesis (connection arrangement).',
          '4. Dimensional synthesis (exact lengths/positions).',
        ],
        explanation: 'Top-priority word-perfect exam question in notes.md.',
      },
      {
        id: 'l20-q9',
        chapterId: 'L20',
        type: 'numerical',
        difficulty: 'Difficult',
        question: 'Number synthesis: you need an $M = 2$ DOF planar linkage made of $n = 7$ links using ONLY lower pairs ($J_2 = 0$). How many lower pairs $J_1$ are required?',
        correctValue: (3 * (7 - 1) - 2) / 2,
        unit: 'pairs',
        tolerancePct: 0.1,
        solutionExplanation: '$J_1 = \\frac{3(n - 1) - M}{2} = \\frac{3(6) - 2}{2} = \\frac{16}{2} = 8$ pairs.',
      },
      {
        id: 'l20-q10',
        chapterId: 'L20',
        type: 'numerical',
        difficulty: 'Difficult',
        question: 'A motor at $2400\\text{ rpm}$ and $1.5\\text{ N}\\cdot\\text{m}$ drives a $16$-tooth pinion into a driven gear to lift a load requiring $9\\text{ N}\\cdot\\text{m}$ (ideal gearbox). How many teeth must the driven gear have?',
        correctValue: 16 * (9 / 1.5),
        unit: 'teeth',
        tolerancePct: 0.1,
        solutionExplanation: 'Required $G = \\tau_2 / \\tau_1 = 9 / 1.5 = 6$. So $T_2 = G \\cdot T_1 = 6 \\times 16 = 96\\text{ teeth}$.',
      },
      {
        id: 'l20-q11',
        chapterId: 'L20',
        type: 'mcq',
        difficulty: 'Difficult',
        question: 'In a hexapod walking robot driven by one motor, six identical crank-rocker legs are connected phase-wise with $\\phi = 180^\\circ$ between alternating tripods ($\\theta_B = \\theta_A + 180^\\circ$). Why?',
        options: [
          { text: 'To double the stroke of each leg', isCorrect: false, explanation: 'Phase offset changes timing, not stroke length.' },
          { text: 'So one tripod of 3 legs stays firmly in stance on the ground while the other 3 swing forward', isCorrect: true, explanation: 'A $180^\\circ$ phase difference puts half the legs in support stance while the other half swing.' },
          { text: 'To turn a Grashof linkage into a non-Grashof one', isCorrect: false, explanation: 'Phase does not change link lengths.' },
          { text: 'To reduce mobility $M$ from 1 to 0', isCorrect: false, explanation: 'The whole coupled tripod gait still moves with $M = 1$ input.' },
        ],
      },
    ],
    summary: {
      takeaway:
        'Synthesize in order: Type → Number ($J_1 = (3(n-1)-M)/2$) → Topology → Dimensional. Slider-crank stroke is $2r$; ideal gearboxes trade speed for torque via $\\tau_1\\omega_1 = \\tau_2\\omega_2$.',
      definitions: [
        'Analysis: mechanism → motion. Synthesis: desired motion → mechanism.',
        'Phase-wise four-bars coordinate stance/swing legs with $\\theta_B = \\theta_A + \\phi$.',
      ],
      formulas: [
        { label: 'Number synthesis', latex: 'J_1 = \\frac{3(n - 1) - M}{2}' },
        { label: 'Stroke & Power', latex: '\\text{Stroke} = 2r, \\quad \\tau_1\\omega_1 = \\tau_2\\omega_2' },
      ],
    },
  },
  {
    id: 'L21',
    code: 'L21',
    title: 'Mechanism Design for Useful Motion',
    shortTitle: 'Useful Motion Design',
    unit: 'D',
    whyThisMatters:
      'Whether you want a welding torch to trace an exact curve (path), a pick-and-place tray to stay horizontal (motion), or a pedal to drive a nonlinear flap angle (function), naming the task correctly picks the right design equation.',
    intuition: [
      'A point on a floating coupler link traces wild, useful loops (figure-eights, straight segments, D-shapes) that no simple circle can make. If you only care about that dot’s trajectory, it is Path Generation.',
      'If you bolt a tray of drinks onto that coupler, you care about BOTH where the tray goes AND keeping it level—that is Motion Generation (rigid-body pose = position + orientation).',
      'If you only care about how the output crank angle $\\phi$ responds to your motor angle $\\theta$, you are building a mechanical calculator—Function Generation $\\phi = f(\\theta)$.',
    ],
    definitions: [
      {
        id: 'l21-path',
        term: 'Path Generation',
        definition:
          'Controlling ONE point’s path (trajectory), without specifying orientation. Example: a pen tip tracing a curve; point P on a four-bar coupler.',
      },
      {
        id: 'l21-motion',
        term: 'Motion Generation',
        definition:
          'Controlling a whole rigid body’s POSE (both position AND orientation). Example: moving a tray while keeping it level.',
      },
      {
        id: 'l21-func',
        term: 'Function Generation',
        definition:
          'Controlling an input-to-output angle/displacement relation $\\phi = f(\\theta)$ (the ratio may vary). Example: $\\theta = 0^\\circ, 30^\\circ, 60^\\circ \\to \\phi = 0^\\circ, 7.5^\\circ, 30^\\circ$.',
      },
      {
        id: 'l21-err',
        term: 'Function-Generation Error',
        definition: '$\\text{Error} = \\text{actual output} - \\text{target output}$.',
      },
    ],
    formulas: [
      {
        id: 'l21-f-err',
        name: 'Function-Generation Error',
        latex: '\\text{Error}(\\theta) = \\phi_{\\text{actual}}(\\theta) - \\phi_{\\text{target}}(\\theta)',
        symbols: [
          { symbol: '$\\phi_{\\text{actual}}$', meaning: 'Angle produced by the physical linkage', unit: 'deg or rad' },
          { symbol: '$\\phi_{\\text{target}}$', meaning: 'Desired function value $f(\\theta)$', unit: 'deg or rad' },
        ],
        whenApplies: 'Evaluating accuracy of a function-generating linkage across its range.',
        whenNotApplies: 'Not used for path generation (which measures distance from target curve) or motion generation (position + angle error).',
        derivation: 'Standard definition of signed output error (actual minus target).',
        dimensionalCheck: 'Both angles share units (deg or rad).',
      },
    ],
    extraTables: [
      {
        title: 'The Three Linkage Design Tasks (Memory line: path = point, motion = body, function = relationship)',
        headers: ['Task', 'What You Control', 'Example'],
        rows: [
          ['Path generation', 'One point’s path (orientation not specified)', 'Pen tip tracing a curve; coupler point P'],
          ['Motion generation', 'Whole body’s **pose** (position + orientation)', 'Moving a tray while keeping it level'],
          ['Function generation', 'Input → output relation $\\phi = f(\\theta)$', '$\\theta = 0^\\circ, 30^\\circ, 60^\\circ \\to \\phi = 0^\\circ, 7.5^\\circ, 30^\\circ$'],
        ],
      },
    ],
    extraNotes: [
      {
        title: 'Connecting Distant Shafts & Full Design Validation Process',
        items: [
          'Timing belt: set ratio with teeth; check tension.',
          'Chain and sprockets: positive engagement; check wear.',
          'Gears and idlers: rigid drive; check backlash.',
          'Cranks and rods: simple linkage; check that full motion is possible without dead-centre jamming.',
          'Choose drive by distance, load, and synchronisation.',
          'Design process: define task & constraints → choose type, links & dimensions → check whole motion, clearance, load & torque → build, measure & improve.',
          'Validate across full range: mobility, collisions & singularities, actuator torque, tolerance & wear.',
        ],
      },
    ],
    workedExamples: [
      {
        id: 'l21-ex-err',
        title: 'Function-Generation Error Check',
        problem: 'A function generator targets $\\phi = f(\\theta)$ at $\\theta = 0^\\circ, 30^\\circ, 60^\\circ \\to 0^\\circ, 7.5^\\circ, 30^\\circ$. At $\\theta = 30^\\circ$, the real linkage reaches $\\phi_{\\text{actual}} = 8.1^\\circ$. Find the error.',
        steps: [
          {
            prompt: 'Apply $\\text{Error} = \\text{actual} - \\text{target}$',
            explanation: 'Subtract $7.5^\\circ$ from $8.1^\\circ$.',
            result: `$${roundTo(8.1 - 7.5, 2)}^\\circ$`,
          },
        ],
        finalAnswer: `$+${roundTo(8.1 - 7.5, 2)}^\\circ$`,
        numericValue: roundTo(8.1 - 7.5, 2),
        numericUnit: 'deg',
      },
      {
        id: 'l21-ex-classify',
        title: 'Identify the Linkage Task',
        problem: 'Classify (a) an automated paint nozzle tracing a car door edge, (b) a robotic forklift lifting a pallet horizontally, and (c) a steering linkage mapping wheel angle to steering column angle.',
        steps: [
          {
            prompt: 'Check what must be controlled in each case',
            explanation: '(a) Only nozzle tip trajectory matters → Path generation. (b) Pallet position AND level orientation matter → Motion generation. (c) Input angle $\\to$ output angle map → Function generation.',
            result: '(a) Path, (b) Motion, (c) Function',
          },
        ],
        finalAnswer: '(a) Path generation, (b) Motion generation, (c) Function generation',
      },
    ],
    traps: [
      {
        id: 'l21-trap-1',
        wrong: 'Path generation and Motion generation mean the same thing.',
        correct: 'Path generation controls ONLY a point’s trajectory; Motion generation controls the whole body’s pose (position AND orientation).',
        why: 'A tray that traces the right curve while tipping upside down succeeds at path generation but FAILS motion generation!',
      },
      {
        id: 'l21-trap-2',
        wrong: 'Gears are always the best way to connect two distant shafts 1 metre apart.',
        correct: 'Over large distances, timing belts, chains, or cranks/rods are lighter and cheaper than huge gear trains with idlers and backlash.',
        why: 'Choose connecting drives by distance, load, and synchronisation.',
      },
    ],
    practiceQuestions: [
      {
        id: 'l21-q1',
        chapterId: 'L21',
        type: 'mcq',
        difficulty: 'Easy',
        question: 'Moving a beverage tray from a counter to a shelf while keeping it completely level is an example of:',
        options: [
          { text: 'Path generation', isCorrect: false, explanation: 'Path generation ignores orientation.' },
          { text: 'Motion generation', isCorrect: true, explanation: 'Motion generation controls both position and orientation (pose) of a body.' },
          { text: 'Function generation', isCorrect: false, explanation: 'Function generation relates input to output crank angle.' },
          { text: 'Number synthesis', isCorrect: false, explanation: 'Number synthesis only counts links and joints.' },
        ],
      },
      {
        id: 'l21-q2',
        chapterId: 'L21',
        type: 'mcq',
        difficulty: 'Easy',
        question: 'Guiding a laser cutter tip along a D-shaped path without caring about the holder’s tilt angle is:',
        options: [
          { text: 'Path generation', isCorrect: true, explanation: 'Controlling a single point’s trajectory is path generation.' },
          { text: 'Motion generation', isCorrect: false, explanation: 'Motion generation controls full body pose.' },
          { text: 'Function generation', isCorrect: false, explanation: 'Function generation maps $\\phi = f(\\theta)$.' },
          { text: 'Topological synthesis', isCorrect: false, explanation: 'Topology is link connectivity.' },
        ],
      },
      {
        id: 'l21-q3',
        chapterId: 'L21',
        type: 'numerical',
        difficulty: 'Easy',
        question: 'A function generator aims for $\\phi_{\\text{target}} = 30^\\circ$ at $\\theta = 60^\\circ$, and actually outputs $28.5^\\circ$. What is the function-generation error (actual − target)?',
        correctValue: 28.5 - 30,
        unit: 'deg',
        tolerancePct: 2,
        solutionExplanation: '$\\text{Error} = \\text{actual} - \\text{target} = 28.5^\\circ - 30^\\circ = -1.5^\\circ$.',
      },
      {
        id: 'l21-q4',
        chapterId: 'L21',
        type: 'mcq',
        difficulty: 'Moderate',
        question: 'When connecting two distant shafts that must stay tightly synchronised with zero slip under medium load, what should you check for gears vs timing belts?',
        options: [
          { text: 'Backlash for gears; belt tension for timing belts', isCorrect: true, explanation: 'Matches notes.md: timing belt → check tension; gears and idlers → check backlash.' },
          { text: 'Belt slip for gears; backlash for chains', isCorrect: false, explanation: 'Gears don’t have belt slip.' },
          { text: 'Corrosion for timing belts only', isCorrect: false, explanation: 'Tension is the primary check for timing belts.' },
          { text: 'Nothing needs checking', isCorrect: false, explanation: 'Validation across full range is required.' },
        ],
      },
      {
        id: 'l21-q5',
        chapterId: 'L21',
        type: 'mcq',
        difficulty: 'Easy',
        question: 'What is the quick memory line for the three linkage design tasks?',
        options: [
          { text: 'Path = body, Motion = point, Function = force', isCorrect: false, explanation: 'Path and motion are swapped here.' },
          { text: 'Path = a point, Motion = a body, Function = a relationship', isCorrect: true, explanation: 'Exact memory line from notes.md.' },
          { text: 'Path = angle, Motion = speed, Function = torque', isCorrect: false, explanation: 'Incorrect mapping.' },
          { text: 'Path = torque, Motion = power, Function = energy', isCorrect: false, explanation: 'Incorrect mapping.' },
        ],
      },
      {
        id: 'l21-q6',
        chapterId: 'L21',
        type: 'numerical',
        difficulty: 'Moderate',
        question: 'A quadratic function generator follows $\\phi = \\theta^2 / 120$ (with $\\theta, \\phi$ in degrees). Check the target $\\phi$ at $\\theta = 30^\\circ$.',
        correctValue: (30 * 30) / 120,
        unit: 'deg',
        tolerancePct: 2,
        solutionExplanation: '$\\phi(30^\\circ) = 900 / 120 = 7.5^\\circ$, matching the exact notes.md example ($0^\\circ, 30^\\circ, 60^\\circ \\to 0^\\circ, 7.5^\\circ, 30^\\circ$).',
      },
      {
        id: 'l21-q7',
        chapterId: 'L21',
        type: 'mcq',
        difficulty: 'Moderate',
        question: 'Which item is NOT part of validating a mechanism design across its full operating range?',
        options: [
          { text: 'Checking collisions and singularities', isCorrect: false, explanation: 'Singularities and collisions must be checked.' },
          { text: 'Checking actuator torque and mobility', isCorrect: false, explanation: 'Both are essential validation checks.' },
          { text: 'Checking tolerance and wear', isCorrect: false, explanation: 'Both are explicitly listed in notes.md.' },
          { text: 'Assuming zero friction guarantees zero backlash', isCorrect: true, explanation: 'Backlash comes from clearance tolerances, not friction.' },
        ],
      },
      {
        id: 'l21-q8',
        chapterId: 'L21',
        type: 'short',
        difficulty: 'Easy',
        question: 'Define the three linkage design tasks (path, motion, function generation) with one concrete example of each.',
        modelAnswer:
          '1. Path generation: controlling the path of one point without specifying orientation (e.g. a pen tip or coupler point tracing a curve). 2. Motion generation: controlling the full pose—position plus orientation—of a rigid body (e.g. carrying a tray while keeping it level). 3. Function generation: producing a prescribed relationship $\\phi = f(\\theta)$ between input and output link angles (e.g. $0^\\circ, 30^\\circ, 60^\\circ \\to 0^\\circ, 7.5^\\circ, 30^\\circ$).',
        checklist: [
          'Path = one point trajectory + example.',
          'Motion = full body pose (position + orientation) + example.',
          'Function = input-output relation $\\phi = f(\\theta)$ + example.',
        ],
        explanation: 'Directly matches the top-priority definitions list in notes.md.',
      },
      {
        id: 'l21-q9',
        chapterId: 'L21',
        type: 'numerical',
        difficulty: 'Difficult',
        question: 'A function generator aims for $\\phi(\\theta) = 0.5\\theta + 0.005\\theta^2$ (in degrees). At $\\theta = 40^\\circ$, the real mechanism reaches $\\phi_{\\text{actual}} = 26.8^\\circ$. Find the function-generation error (actual − target).',
        correctValue: 26.8 - (0.5 * 40 + 0.005 * 40 * 40),
        unit: 'deg',
        tolerancePct: 2,
        solutionExplanation: 'Target $\\phi(40^\\circ) = 20 + 0.005(1600) = 28^\\circ$. Error $= 26.8^\\circ - 28^\\circ = -1.2^\\circ$.',
      },
      {
        id: 'l21-q10',
        chapterId: 'L21',
        type: 'mcq',
        difficulty: 'Difficult',
        question: 'A robotic gripper arm must move a glass beaker from $(0, 0)$ to $(0.4\\text{ m}, 0.3\\text{ m})$ while keeping its tilt angle fixed within $\\pm 1^\\circ$ at every instant. Which synthesis problem is this, and why does a standard crank-rocker coupler point alone not guarantee success?',
        options: [
          { text: 'Path generation; crank-rocker pins jam at $360^\\circ$', isCorrect: false, explanation: 'Keeping orientation fixed requires Motion generation, not just Path generation.' },
          { text: 'Motion generation; controlling a point path alone ignores the beaker’s orientation (pose)', isCorrect: true, explanation: 'Motion generation controls both position AND orientation (pose); a parallelogram 4-bar or tuned linkage is needed to hold tilt constant.' },
          { text: 'Function generation; only $\\phi = f(\\theta)$ matters', isCorrect: false, explanation: 'Function generation tracks crank angles, not a carried body’s pose.' },
          { text: 'Number synthesis; only $M=2$ can carry a glass', isCorrect: false, explanation: 'A 1-DOF parallelogram four-bar easily keeps a coupler horizontal!' },
        ],
      },
      {
        id: 'l21-q11',
        chapterId: 'L21',
        type: 'mcq',
        difficulty: 'Difficult',
        question: 'During full-range validation of a four-bar linkage driven by a crank, the coupler and follower temporarily line up straight ($180^\\circ$ apart), causing torque demand to spike to infinity. What validation failure did you just catch?',
        options: [
          { text: 'Belt slip', isCorrect: false, explanation: 'Four-bars have pin joints, not belts.' },
          { text: 'A kinematic singularity (dead-centre / toggle position)', isCorrect: true, explanation: 'Validating across the full range checks for singularities where mechanical advantage vanishes and torque spikes.' },
          { text: 'Fatigue fracture', isCorrect: false, explanation: 'Fatigue is cyclic material cracking, not geometric collinear locking.' },
          { text: 'Plastic creep', isCorrect: false, explanation: 'That is a material issue, not a linkage singularity.' },
        ],
      },
    ],
    summary: {
      takeaway:
        'Memory line: Path = a point, Motion = a body (pose), Function = a relationship $\\phi = f(\\theta)$. Validate mobility, singularities, collisions, torque, clearance, and wear across the whole stroke.',
      definitions: [
        'Function-generation error = actual output − target output.',
        'Distant shafts: timing belt (tension), chain (wear), gears/idlers (backlash), cranks/rods (full motion).',
      ],
      formulas: [{ label: 'Function error', latex: '\\text{Error} = \\phi_{\\text{actual}} - \\phi_{\\text{target}}' }],
    },
  },
  {
    id: 'L22',
    code: 'L22',
    title: 'Stress, Strain and Elastic Moduli',
    shortTitle: 'Stress, Strain & Moduli',
    unit: 'D',
    whyThisMatters:
      'Every robot link bends or stretches slightly under payload. If you confuse material stiffness ($E$) with part stiffness ($k = EA/L_0$), you might waste money switching to exotic alloys when simply thickening the beam solves the deflection.',
    intuition: [
      'Zoom into a metal bar and every atom sits connected to neighbours by tiny spring-like chemical bonds. Pull gently and the springs stretch elastically and snap right back when you let go.',
      'To compare steel vs aluminium fairly regardless of bar size, divide force by cross-sectional area ($\\text{stress } \\sigma = F/A$) and divide stretch by original length ($\\text{strain } \\varepsilon = \\Delta L/L_0$). Their ratio $E = \\sigma/\\varepsilon$ is an intrinsic material fingerprint!',
      'Crucially, $E$ belongs to the material (steel is always $\\sim 200\\text{ GPa}$), while component stiffness $k = EA/L_0$ belongs to your part shape—doubling cross-section area $A$ keeps $E$ identical and cuts stretch $\\Delta L$ in half.',
    ],
    definitions: [
      {
        id: 'l22-bonds',
        term: 'Atomic Bonds & Microstructure (Crystalline vs Amorphous)',
        definition:
          'Atomic bonds (ionic, covalent, metallic, plus secondary bonds in polymers) act like tiny springs near equilibrium. Crystalline solids have repeating atomic order (aluminium); amorphous solids lack long-range order (glass).',
      },
      {
        id: 'l22-elastic',
        term: 'Elastic vs Plastic Deformation & Elastic Limit',
        definition:
          'Elastic deformation returns to original shape after unloading. Plastic deformation leaves a permanent shape change. The elastic limit is the stress beyond which permanent deformation begins.',
      },
      {
        id: 'l22-stress-strain',
        term: 'Stress ($\\sigma$) & Strain ($\\varepsilon$)',
        definition:
          'Stress is internal force per unit area, in pascals ($\\text{Pa} = \\text{N/m}^2$). Strain is fractional change in dimension ($\\Delta L/L_0$), with NO units. Tension is positive; compression is negative.',
      },
      {
        id: 'l22-hooke',
        term: "Hooke's Law (Materials) & Linearity",
        definition:
          'Stress $\\propto$ strain ($\\sigma = E\\varepsilon$), valid ONLY in the linear-elastic range below the proportional limit. Elastic does NOT always mean linear (e.g. rubber is elastic but nonlinear).',
      },
      {
        id: 'l22-stiffness',
        term: 'Material Stiffness ($E$) vs Component Stiffness ($k$)',
        definition:
          'Material stiffness is Young’s modulus $E$. Component stiffness is $k = EA/L_0$. Changing geometry ($A$ or $L_0$) changes $k$, NEVER $E$.',
      },
    ],
    formulas: [
      {
        id: 'l22-f-axial',
        name: "Tensile/Compressive Stress, Strain, Young's Modulus & Extension",
        latex: '\\sigma = \\frac{F}{A}, \\quad \\varepsilon = \\frac{\\Delta L}{L_0}, \\quad E = \\frac{\\sigma}{\\varepsilon}, \\quad \\Delta L = \\frac{FL_0}{AE}, \\quad k = \\frac{EA}{L_0}',
        symbols: [
          { symbol: '$\\sigma$', meaning: 'Normal stress ($1\\text{ MPa} = 10^6\\text{ Pa}$)', unit: 'Pa' },
          { symbol: '$\\varepsilon$', meaning: 'Axial strain', unit: 'dimensionless' },
          { symbol: '$E$', meaning: "Young's modulus (Al $\\approx 70\\text{ GPa}$, steel $\\approx 200\\text{ GPa}$)", unit: 'Pa' },
          { symbol: '$\\Delta L$', meaning: 'Change in length', unit: 'm' },
          { symbol: '$k$', meaning: 'Axial component stiffness ($F = k\\Delta L$)', unit: 'N/m' },
        ],
        whenApplies: 'Uniaxial tension/compression within the linear-elastic range.',
        whenNotApplies: 'Fails past proportional/elastic limit or under buckling in slender compression bars.',
        derivation:
          'Combine $E = \\sigma/\\varepsilon = (F/A)/(\\Delta L/L_0)$ and rearrange to $\\Delta L = FL_0/(AE)$ and $F = (EA/L_0)\\Delta L = k\\Delta L$.',
        dimensionalCheck: '$[FL_0/(AE)] = [\\text{N}\\cdot\\text{m} / (\\text{m}^2 \\cdot \\text{N/m}^2)] = [\\text{m}]$.',
      },
      {
        id: 'l22-f-shear',
        name: 'Shear Stress, Shear Strain & Shear Modulus',
        latex: '\\tau = \\frac{F_{\\parallel}}{A}, \\qquad \\gamma = \\frac{\\Delta x}{h} \\approx \\theta, \\qquad G = \\frac{\\tau}{\\gamma}',
        symbols: [
          { symbol: '$\\tau$', meaning: 'Shear stress parallel to face area $A$', unit: 'Pa' },
          { symbol: '$\\gamma$', meaning: 'Shear strain (angle change in rad)', unit: 'dimensionless (rad)' },
          { symbol: '$G$', meaning: 'Shear modulus (rigidity)', unit: 'Pa' },
        ],
        whenApplies: 'Parallel tangential shear forces skewing a block/pad of thickness $h$.',
        whenNotApplies: 'Not for uniform hydrostatic pressure or pure axial tension.',
        derivation: 'Dividing parallel force by sheared area gives $\\tau$; angle skew $\\tan\\gamma = \\Delta x/h \\approx \\gamma$ for small angles.',
        dimensionalCheck: '$[G] = [\\tau/\\gamma] = \\text{Pa}$.',
      },
      {
        id: 'l22-f-bulk',
        name: 'Volumetric Strain & Bulk Modulus',
        latex: '\\varepsilon_V = \\frac{\\Delta V}{V_0}, \\qquad K = -\\frac{\\Delta p}{\\Delta V / V_0}',
        symbols: [
          { symbol: '$\\Delta p$', meaning: 'Change in hydrostatic pressure', unit: 'Pa' },
          { symbol: '$\\Delta V / V_0$', meaning: 'Fractional volume change (negative when squeezed)', unit: 'dimensionless' },
          { symbol: '$K$', meaning: 'Bulk modulus (always positive)', unit: 'Pa' },
        ],
        whenApplies: 'Uniform all-around pressure on solids or fluids (e.g. hydraulic fluid compression).',
        whenNotApplies: 'Do not forget the minus sign: pressure up ($+\\Delta p$) drives volume down ($-\\Delta V$), keeping $K > 0$.',
        derivation: 'Measures resistance to volume change; minus sign compensates for negative $\\Delta V$ under positive pressure rise $\\Delta p$.',
        dimensionalCheck: '$[K] = [\\Delta p / \\text{dimensionless}] = \\text{Pa}$.',
      },
    ],
    extraTables: [
      {
        title: 'Comparison of the Three Elastic Moduli (all in Pa; Al ≈ 70 GPa, Steel ≈ 200 GPa)',
        headers: ['Modulus', 'Resists', 'Use For'],
        rows: [
          ["Young's $E = \\sigma/\\varepsilon$", 'Change in length', 'A tie link that stretches'],
          ['Shear $G = \\tau/\\gamma$', 'Change in shape (angle)', 'A bonded pad that skews'],
          ['Bulk $K = -\\Delta p / (\\Delta V/V_0)$', 'Change in volume', 'A fluid that compresses'],
        ],
      },
    ],
    workedExamples: [
      {
        id: 'l22-ex-link',
        title: 'Robot Link Axial Extension',
        problem: 'An aluminium robot link ($E = 70\\text{ GPa}$) has $L_0 = 0.5\\text{ m}$, $A = 20\\text{ mm}^2$, and carries $F = 200\\text{ N}$. Find $\\sigma$, $\\varepsilon$, and $\\Delta L$.',
        steps: [
          {
            prompt: 'Convert $A = 20\\text{ mm}^2$ to $\\text{m}^2$ and compute $\\sigma = F/A$',
            explanation: '$1\\text{ mm}^2 = 10^{-6}\\text{ m}^2$, so $A = 20 \\times 10^{-6}\\text{ m}^2$. $\\sigma = 200 / (20\\times 10^{-6}) = 10\\text{ MPa}$.',
            result: `$\\sigma = ${exL22Link.sigma / 1e6}\\text{ MPa}$`,
          },
          {
            prompt: 'Compute strain $\\varepsilon = \\sigma/E$ and extension $\\Delta L = \\varepsilon L_0$',
            explanation: '$\\varepsilon = 10^7 / (70\\times 10^9) \\approx 1.43\\times 10^{-4}$; $\\Delta L = 0.5 \\times 1.4286\\times 10^{-4}$.',
            result: `$\\varepsilon \\approx 1.43\\times 10^{-4}, \\ \\Delta L \\approx ${roundTo(exL22Link.deltaL * 1000, 3)}\\text{ mm}$`,
          },
        ],
        finalAnswer: `$\\sigma = 10\\text{ MPa}, \\ \\varepsilon = 1.43\\times 10^{-4}, \\ \\Delta L \\approx ${roundTo(exL22Link.deltaL * 1000, 3)}\\text{ mm}$`,
        numericValue: roundTo(exL22Link.deltaL * 1000, 3),
        numericUnit: 'mm',
      },
      {
        id: 'l22-ex-pad',
        title: 'Bonded Rubber Pad Shear',
        problem: 'A rubber pad of thickness $h = 10\\text{ mm}$ ($G = 0.50\\text{ MPa}$) experiences shear stress $\\tau = 0.010\\text{ MPa}$. Find shear strain $\\gamma$ and sideways shift $\\Delta x$.',
        steps: [
          {
            prompt: 'Compute $\\gamma = \\tau / G$',
            explanation: '$\\gamma = 0.010 / 0.50 = 0.02$.',
            result: `$\\gamma = ${exL22Pad.gamma}$`,
          },
          {
            prompt: 'Compute $\\Delta x = \\gamma h$',
            explanation: '$\\Delta x = 0.02 \\times 10\\text{ mm}$.',
            result: `$\\Delta x = ${exL22Pad.deltaX * 1000}\\text{ mm}$`,
          },
        ],
        finalAnswer: `$\\gamma = ${exL22Pad.gamma}, \\ \\Delta x = ${exL22Pad.deltaX * 1000}\\text{ mm}$`,
        numericValue: exL22Pad.deltaX * 1000,
        numericUnit: 'mm',
      },
      {
        id: 'l22-ex-fluid',
        title: 'Hydraulic Fluid Bulk Compression',
        problem: 'Hydraulic oil ($K = 2\\text{ GPa}$) experiences $\\Delta p = 2\\text{ MPa}$. Find the fractional volume change $\\Delta V/V_0$ (plus check strain $0.2\\text{ mm}$ on $200\\text{ mm}$).',
        steps: [
          {
            prompt: 'Compute $\\Delta V/V_0 = -\\Delta p / K$',
            explanation: '$-(2\\times 10^6) / (2\\times 10^9) = -0.001$ (a $0.1\\%$ volume decrease). Also $0.2\\text{ mm} / 200\\text{ mm} = 0.001 = 0.1\\%$.',
            result: `$\\Delta V/V_0 = ${exL22Fluid}$ ($-0.1\\%$), axial strain check = $${exL22Strain}$ ($0.1\\%$)`,
          },
        ],
        finalAnswer: `$\\Delta V/V_0 = ${exL22Fluid}$ (a $0.1\\%$ volume decrease)`,
        numericValue: exL22Fluid,
        numericUnit: '',
      },
    ],
    traps: [
      {
        id: 'l22-trap-1',
        wrong: 'Doubling the cross-sectional area $A$ of a bar doubles its Young’s modulus $E$.',
        correct: 'Doubling $A$ keeps $E$ unchanged and halves the extension $\\Delta L$ (doubling component stiffness $k = EA/L_0$).',
        why: '$E$ is a material property, whereas $k$ is a geometry + material property.',
      },
      {
        id: 'l22-trap-2',
        wrong: 'Forgetting to convert $\\text{mm}^2$ to $\\text{m}^2$ ($1\\text{ mm}^2 = 10^{-3}\\text{ m}^2$?).',
        correct: '$1\\text{ mm}^2 = (10^{-3}\\text{ m})^2 = 10^{-6}\\text{ m}^2$!',
        why: 'Missing the factor of $10^{-6}$ makes stress and extension off by $1000\\times$!',
      },
    ],
    practiceQuestions: [
      {
        id: 'l22-q1',
        chapterId: 'L22',
        type: 'numerical',
        difficulty: 'Easy',
        question: 'A steel rod ($E = 200\\text{ GPa}$) of area $A = 50\\text{ mm}^2$ and length $L_0 = 1.0\\text{ m}$ carries $F = 10\\text{ kN}$. Find the stress $\\sigma$ in MPa.',
        correctValue: 10e3 / 50e-6 / 1e6,
        unit: 'MPa',
        tolerancePct: 2,
        solutionExplanation: '$\\sigma = 10000 / (50\\times 10^{-6}) = 200\\times 10^6\\text{ Pa} = 200\\text{ MPa}$.',
      },
      {
        id: 'l22-q2',
        chapterId: 'L22',
        type: 'numerical',
        difficulty: 'Moderate',
        question: 'For the rod in Q1 ($F = 10\\text{ kN}, L_0 = 1.0\\text{ m}, A = 50\\text{ mm}^2, E = 200\\text{ GPa}$), find the extension $\\Delta L$ in mm.',
        correctValue: axialStressStrain(10e3, 1.0, 50e-6, 200e9).deltaL * 1000,
        unit: 'mm',
        tolerancePct: 2,
        solutionExplanation: '$\\Delta L = \\frac{10^4 \\times 1}{50\\times 10^{-6} \\times 200\\times 10^9} = 10^{-3}\\text{ m} = 1.0\\text{ mm}$.',
      },
      {
        id: 'l22-q3',
        chapterId: 'L22',
        type: 'numerical',
        difficulty: 'Easy',
        question: 'A $250\\text{ mm}$ bar stretches by $0.5\\text{ mm}$. What is its percentage strain?',
        correctValue: (0.5 / 250) * 100,
        unit: '%',
        tolerancePct: 2,
        solutionExplanation: '$\\varepsilon = 0.5 / 250 = 0.002 = 0.2\\%$.',
      },
      {
        id: 'l22-q4',
        chapterId: 'L22',
        type: 'numerical',
        difficulty: 'Moderate',
        question: 'Compute the axial stiffness $k = EA/L_0$ (in MN/m) of an aluminium tie rod with $E = 70\\text{ GPa}, A = 100\\text{ mm}^2, L_0 = 0.5\\text{ m}$.',
        correctValue: axialStressStrain(1, 0.5, 100e-6, 70e9).stiffnessK / 1e6,
        unit: 'MN/m',
        tolerancePct: 2,
        solutionExplanation: '$k = (70\\times 10^9 \\times 100\\times 10^{-6}) / 0.5 = 14\\times 10^6\\text{ N/m} = 14\\text{ MN/m}$.',
      },
      {
        id: 'l22-q5',
        chapterId: 'L22',
        type: 'numerical',
        difficulty: 'Moderate',
        question: 'A shear pad ($h = 20\\text{ mm}, G = 1\\text{ MPa}$) carries shear stress $\\tau = 0.05\\text{ MPa}$. Find sideways deflection $\\Delta x$ in mm.',
        correctValue: shearDeformation(0.05e6, 1e6, 0.02).deltaX * 1000,
        unit: 'mm',
        tolerancePct: 2,
        solutionExplanation: '$\\gamma = 0.05 / 1 = 0.05$. $\\Delta x = \\gamma h = 0.05 \\times 20\\text{ mm} = 1.0\\text{ mm}$.',
      },
      {
        id: 'l22-q6',
        chapterId: 'L22',
        type: 'mcq',
        difficulty: 'Easy',
        question: 'What are the SI units of Strain and Bulk Modulus $K$ respectively?',
        options: [
          { text: 'Pa and dimensionless', isCorrect: false, explanation: 'They are swapped.' },
          { text: 'Dimensionless and Pa', isCorrect: true, explanation: 'Strain $\\Delta L/L_0$ has no units; all moduli ($E, G, K$) have units of Pa.' },
          { text: 'mm and N', isCorrect: false, explanation: 'Strain is a ratio, not mm.' },
          { text: 'N/m and Pa', isCorrect: false, explanation: 'N/m is stiffness $k$.' },
        ],
      },
      {
        id: 'l22-q7',
        chapterId: 'L22',
        type: 'mcq',
        difficulty: 'Easy',
        question: 'Which statement about Hooke’s law and elasticity is TRUE?',
        options: [
          { text: 'Elastic always means linear', isCorrect: false, explanation: 'Rubber is elastic (returns to shape) without a linear stress–strain curve.' },
          { text: "Hooke's law holds only in the linear-elastic range below the proportional limit", isCorrect: true, explanation: 'Exact statement from notes.md.' },
          { text: 'Past the elastic limit, the part springs back completely', isCorrect: false, explanation: 'Beyond the elastic limit, permanent plastic deformation remains.' },
          { text: 'Amorphous solids like glass have repeating crystalline lattices', isCorrect: false, explanation: 'Amorphous solids lack long-range repeating order.' },
        ],
      },
      {
        id: 'l22-q8',
        chapterId: 'L22',
        type: 'short',
        difficulty: 'Easy',
        question: 'Distinguish material stiffness $E$ from component stiffness $k$, and explain what happens to both if you double the cross-sectional area $A$.',
        modelAnswer:
          'Material stiffness is Young’s modulus $E = \\sigma/\\varepsilon$, an intrinsic property of the material alone. Component stiffness is $k = EA/L_0$, which depends on both the material and the part’s geometry. If you double $A$, $E$ stays unchanged, $k$ doubles, and the extension $\\Delta L = FL_0/(AE)$ is halved.',
        checklist: [
          '$E$ is material stiffness (intrinsic).',
          '$k = EA/L_0$ is component stiffness (depends on geometry).',
          'Doubling $A$ keeps $E$ constant, doubles $k$, halves $\\Delta L$.',
        ],
        explanation: 'Core engineering design insight from L22.',
      },
      {
        id: 'l22-q9',
        chapterId: 'L22',
        type: 'numerical',
        difficulty: 'Difficult',
        question: 'A stepped tie-rod in series has Section 1 (steel: $L_1 = 0.5\\text{ m}, A_1 = 100\\text{ mm}^2, E_1 = 200\\text{ GPa}$) joined to Section 2 (aluminium: $L_2 = 0.7\\text{ m}, A_2 = 50\\text{ mm}^2, E_2 = 70\\text{ GPa}$), carrying $F = 10\\text{ kN}$. Find total extension $\\Delta L_{\\text{total}}$ in mm.',
        correctValue:
          (axialStressStrain(10e3, 0.5, 100e-6, 200e9).deltaL +
            axialStressStrain(10e3, 0.7, 50e-6, 70e9).deltaL) *
          1000,
        unit: 'mm',
        tolerancePct: 2,
        solutionExplanation: '$\\Delta L_1 = \\frac{10^4(0.5)}{(10^{-4})(2\\times 10^{11})} = 0.25\\text{ mm}$; $\\Delta L_2 = \\frac{10^4(0.7)}{(5\\times 10^{-5})(7\\times 10^{10})} = 2.0\\text{ mm}$. Total $= 2.25\\text{ mm}$.',
      },
      {
        id: 'l22-q10',
        chapterId: 'L22',
        type: 'numerical',
        difficulty: 'Difficult',
        question: 'A metal block of volume $V_0 = 2.0\\text{ L}$ ($0.002\\text{ m}^3$) with bulk modulus $K = 100\\text{ GPa}$ is compressed under $\\Delta p = 50\\text{ MPa}$. Find the magnitude of volume decrease $|\\Delta V|$ in $\\text{cm}^3$ ($1\\text{ m}^3 = 10^6\\text{ cm}^3$).',
        correctValue: Math.abs(bulkCompression(50e6, 100e9)) * 0.002 * 1e6,
        unit: 'cm³',
        tolerancePct: 2,
        solutionExplanation: '$|\\Delta V / V_0| = 50\\times 10^6 / 100\\times 10^9 = 5\\times 10^{-4}$. $|\\Delta V| = 5\\times 10^{-4} \\times 2000\\text{ cm}^3 = 1.0\\text{ cm}^3$.',
      },
      {
        id: 'l22-q11',
        chapterId: 'L22',
        type: 'numerical',
        difficulty: 'Difficult',
        question: 'Two identical aluminium rods ($E = 70\\text{ GPa}, L_0 = 0.5\\text{ m}, A = 50\\text{ mm}^2$) are placed in PARALLEL to share a load. What is their combined effective stiffness $k_{\\text{total}}$ in MN/m?',
        correctValue: (2 * axialStressStrain(1, 0.5, 50e-6, 70e9).stiffnessK) / 1e6,
        unit: 'MN/m',
        tolerancePct: 2,
        solutionExplanation: 'Each rod has $k = EA/L_0 = (70\\times 10^9 \\times 50\\times 10^{-6})/0.5 = 7\\text{ MN/m}$. In parallel, $k_{\\text{total}} = k_1 + k_2 = 14\\text{ MN/m}$.',
      },
    ],
    summary: {
      takeaway:
        'Use $\\Delta L = FL_0/(AE)$, $\\tau = G\\gamma$, $K = -\\Delta p/(\\Delta V/V_0)$. Remember $1\\text{ mm}^2 = 10^{-6}\\text{ m}^2$ and geometry changes $k = EA/L_0$, never $E$.',
      definitions: [
        'Stress in Pa; Strain is dimensionless.',
        'Elastic returns on unloading; Plastic stays permanently deformed.',
      ],
      formulas: [
        { label: 'Axial', latex: '\\sigma = \\frac{F}{A}, \\ \\varepsilon = \\frac{\\Delta L}{L_0}, \\ \\Delta L = \\frac{FL_0}{AE}, \\ k = \\frac{EA}{L_0}' },
        { label: 'Shear & Bulk', latex: 'G = \\frac{\\tau}{\\gamma}, \\quad K = -\\frac{\\Delta p}{\\Delta V / V_0}' },
      ],
    },
  },
  {
    id: 'L23',
    code: 'L23',
    title: 'Material Properties and Selection',
    shortTitle: 'Material Selection',
    unit: 'D',
    whyThisMatters:
      'Picking steel makes a robot arm super stiff but too heavy for small motors; picking nylon makes it feather-light but floppy. Systematic material selection screens out failures first (constraints) and ranks the survivors (goals).',
    intuition: [
      'A robot design requirement always splits into hard pass/fail limits (Constraints: "mass must be $\\le 0.200\\text{ kg}$ AND stretch $\\le 0.050\\text{ mm}$") and wish-list rankings (Goals: "as light or cheap as possible").',
      'Always screen with constraints FIRST. Steel stretches almost nothing ($0.0036\\text{ mm}$), yet it gets eliminated immediately if it blows past the $0.200\\text{ kg}$ mass cap!',
      'Watch out for two dangerous traps: melting point is NOT safe operating temperature (plastics soften far below melting), and cyclic shaking can snap a bracket by fatigue well BELOW its static yield strength.',
    ],
    definitions: [
      {
        id: 'l23-malleability',
        term: 'Malleability',
        definition:
          'Ability of a material to undergo plastic deformation under COMPRESSION without fracture (e.g. rolled into thin sheets).',
      },
      {
        id: 'l23-ductility',
        term: 'Ductility',
        definition:
          'Ability of a material to undergo plastic deformation under TENSION before fracture (e.g. drawn into wire). Both malleability and ductility are permanent plastic changes—ductile does NOT mean elastic.',
      },
      {
        id: 'l23-density',
        term: 'Density ($\\rho$)',
        definition: 'Mass per unit volume: $\\rho = m/V$, SI unit $\\text{kg/m}^3$. Conversion: $1\\text{ g/cm}^3 = 1000\\text{ kg/m}^3$.',
      },
      {
        id: 'l23-melting',
        term: 'Melting Point vs Service Temperature',
        definition:
          'Melting point is the solid-to-liquid transition temperature. It is NOT the operating limit; maximum service temperature is much lower (e.g. PA6 melts at $221^\\circ\\text{C}$ but is used only up to $\\approx 100^\\circ\\text{C}$).',
      },
      {
        id: 'l23-fatigue',
        term: 'Fatigue',
        definition:
          'Progressive failure under repeated cycles of stress, even BELOW yield stress. A crack initiates, grows cycle by cycle, and then fractures suddenly. Design for cycle count (S–N curve), not just peak static load.',
      },
      {
        id: 'l23-goal-cons',
        term: 'Goal vs Constraint',
        definition:
          'A constraint is a must-pass limit (screens candidates: decides what works). A goal is what you want to optimise—minimise mass, energy, or cost (ranks survivors: decides what wins).',
      },
    ],
    formulas: [
      {
        id: 'l23-f-mat',
        name: 'Elongation %, Mass & Deflection for Beam Screening',
        latex: '\\text{Elongation (\\%)} = 100\\times\\frac{L_f - L_0}{L_0}, \\qquad \\rho = \\frac{m}{V}, \\qquad m = \\rho A L, \\qquad \\delta = \\frac{FL}{AE}',
        symbols: [
          { symbol: '$L_0, L_f$', meaning: 'Initial and fractured gauge lengths', unit: 'm or mm' },
          { symbol: '$\\rho$', meaning: 'Material density', unit: 'kg/m³' },
          { symbol: '$m$', meaning: 'Bar mass', unit: 'kg' },
          { symbol: '$\\delta$', meaning: 'Axial elongation under load $F$', unit: 'm' },
        ],
        whenApplies: 'Screening uniform tension/compression bars of given $A, L, F$ against mass and stiffness constraints.',
        whenNotApplies: 'Bending beams depend on $I$ and $E$ differently than axial bars ($A$ and $E$).',
        derivation: 'Volume of a uniform bar is $V = AL$, so $m = \\rho AL$. Deflection $\\delta$ comes straight from Hooke’s law.',
        dimensionalCheck: '$[\\rho A L] = [(\\text{kg/m}^3)(\\text{m}^2)(\\text{m})] = \\text{kg}$.',
      },
    ],
    extraTables: [
      {
        title: 'Case Study ($F = 500\\text{ N}, L = 300\\text{ mm}, A = 200\\text{ mm}^2$; Limits: $m \\le 0.200\\text{ kg}, \\delta \\le 0.050\\text{ mm}$)',
        headers: ['Material', '$\\rho$ (kg/m³)', '$E$ (GPa)', 'Mass (kg)', '$\\delta$ (mm)', 'Result'],
        rows: [
          ['6061-T6 aluminium', '2700', '70', `${roundTo(exL23Al.mass, 3)}`, `${roundTo(exL23Al.delta * 1000, 4)}`, 'Keep'],
          ['S235 steel', '7850', '210', `${roundTo(exL23Steel.mass, 3)}`, `${roundTo(exL23Steel.delta * 1000, 4)}`, 'Fails mass'],
          ['PA6 nylon', '1140', '3.3', `${roundTo(exL23PA6.mass, 4)}`, `${roundTo(exL23PA6.delta * 1000, 3)}`, 'Fails stiffness'],
        ],
        note: 'If the mass limit is relaxed to $0.5\\text{ kg}$, aluminium wins on minimum mass and steel wins on minimum elongation. Steel is $2.91\\times$ heavier than aluminium for the same volume, needing $2.91\\times$ the inertial force at the same acceleration.',
      },
    ],
    extraNotes: [
      {
        title: '5-Step Selection Method (notes.md)',
        items: ['1. Define (requirements, constraints, goals) → 2. Screen → 3. Rank → 4. Validate → 5. Document.'],
      },
    ],
    workedExamples: [
      {
        id: 'l23-ex-elong',
        title: 'Percent Elongation (Ductility Test)',
        problem: 'A tensile specimen with gauge length $L_0 = 50\\text{ mm}$ fractures at $L_f = 60\\text{ mm}$. Find the percentage elongation.',
        steps: [
          {
            prompt: 'Apply $\\text{Elongation (\\%)} = 100 \\times (L_f - L_0)/L_0$',
            explanation: '$100 \\times (60 - 50)/50 = 100 \\times (10/50)$.',
            result: `${exL23Elong}%`,
          },
        ],
        finalAnswer: `${exL23Elong}%`,
        numericValue: exL23Elong,
        numericUnit: '%',
      },
      {
        id: 'l23-ex-case',
        title: 'Aluminium vs Steel vs PA6 Screening',
        problem: 'A link has $F = 500\\text{ N}, L = 300\\text{ mm}, A = 200\\text{ mm}^2$. Limits: $m \\le 0.200\\text{ kg}$ and $\\delta \\le 0.050\\text{ mm}$. Evaluate 6061-T6 Al ($\\rho=2700, E=70\\text{ GPa}$), S235 Steel ($7850, 210\\text{ GPa}$), and PA6 ($1140, 3.3\\text{ GPa}$).',
        steps: [
          {
            prompt: 'Compute volume $V = AL$ in $\\text{m}^3$',
            explanation: '$A = 200\\times 10^{-6}\\text{ m}^2$, $L = 0.3\\text{ m}$, so $V = 6\\times 10^{-5}\\text{ m}^3$.',
            result: '$V = 6\\times 10^{-5}\\text{ m}^3$',
          },
          {
            prompt: 'Compute mass $m = \\rho V$ and extension $\\delta = FL/(AE)$ for each material',
            explanation: 'Compare both against limits $0.200\\text{ kg}$ and $0.050\\text{ mm}$.',
            result: `Al: ${roundTo(exL23Al.mass, 3)} kg, ${roundTo(exL23Al.delta * 1000, 4)} mm (PASS); Steel: ${roundTo(exL23Steel.mass, 3)} kg (FAIL mass); PA6: ${roundTo(exL23PA6.delta * 1000, 3)} mm (FAIL stiffness)`,
          },
        ],
        finalAnswer: 'Keep 6061-T6 Aluminium (only one passing both mass and stiffness constraints)',
        numericValue: roundTo(exL23Al.mass, 3),
        numericUnit: 'kg',
      },
    ],
    traps: [
      {
        id: 'l23-trap-1',
        wrong: 'PA6 nylon melts at $221^\\circ\\text{C}$, so a robot link made of PA6 can safely operate at $200^\\circ\\text{C}$.',
        correct: 'Melting point is NOT the service temperature limit; PA6 is only used up to about $100^\\circ\\text{C}$.',
        why: 'Strength and stiffness collapse long before the material turns liquid.',
      },
      {
        id: 'l23-trap-2',
        wrong: 'If peak cyclic stress stays below yield stress, the part can never break.',
        correct: 'Fatigue can fracture a part under repeated cycles EVEN BELOW yield stress.',
        why: 'Microscopic cracks nucleate and grow every cycle; design using S–N curves.',
      },
      {
        id: 'l23-trap-3',
        wrong: 'A ductile material is very elastic (stretches and springs back).',
        correct: 'Ductility measures permanent PLASTIC deformation under tension before fracture.',
        why: 'Bending a paperclip permanently shows ductility, not elasticity.',
      },
    ],
    practiceQuestions: [
      {
        id: 'l23-q1',
        chapterId: 'L23',
        type: 'numerical',
        difficulty: 'Easy',
        question: 'A tensile bar has $L_0 = 40\\text{ mm}$ and fractures at $L_f = 46\\text{ mm}$. Find its percentage elongation.',
        correctValue: elongationPercent(40, 46),
        unit: '%',
        tolerancePct: 2,
        solutionExplanation: '$100 \\times (46 - 40)/40 = 100 \\times 6/40 = 15\\%$.',
      },
      {
        id: 'l23-q2',
        chapterId: 'L23',
        type: 'numerical',
        difficulty: 'Easy',
        question: 'Convert a polymer density of $1.2\\text{ g/cm}^3$ into SI units ($\\text{kg/m}^3$).',
        correctValue: 1.2 * 1000,
        unit: 'kg/m³',
        tolerancePct: 2,
        solutionExplanation: '$1\\text{ g/cm}^3 = 1000\\text{ kg/m}^3$, so $1.2 \\times 1000 = 1200\\text{ kg/m}^3$.',
      },
      {
        id: 'l23-q3',
        chapterId: 'L23',
        type: 'numerical',
        difficulty: 'Moderate',
        question: 'Find the mass of a $0.4\\text{ m}$ long aluminium bar ($\\rho = 2700\\text{ kg/m}^3$) with cross-sectional area $250\\text{ mm}^2$.',
        correctValue: 2700 * 250e-6 * 0.4,
        unit: 'kg',
        tolerancePct: 2,
        solutionExplanation: '$m = \\rho A L = 2700 \\times (250\\times 10^{-6}) \\times 0.4 = 0.27\\text{ kg}$.',
      },
      {
        id: 'l23-q4',
        chapterId: 'L23',
        type: 'numerical',
        difficulty: 'Moderate',
        question: 'For the same geometry, how many times heavier is S235 steel ($\\rho = 7850\\text{ kg/m}^3$) compared to 6061-T6 aluminium ($\\rho = 2700\\text{ kg/m}^3$)?',
        correctValue: 7850 / 2700,
        unit: '×',
        tolerancePct: 2,
        solutionExplanation: '$7850 / 2700 \\approx 2.91\\times$ (and it requires $2.91\\times$ more inertial force at the same acceleration).',
      },
      {
        id: 'l23-q5',
        chapterId: 'L23',
        type: 'mcq',
        difficulty: 'Easy',
        question: 'What is the difference between malleability and ductility?',
        options: [
          { text: 'Malleability is elastic; ductility is plastic', isCorrect: false, explanation: 'Both are permanent plastic deformations.' },
          { text: 'Malleability is plastic deformation under compression; ductility is under tension', isCorrect: true, explanation: 'Rolling into sheets = compression (malleability); drawing into wire = tension (ductility).' },
          { text: 'Malleability applies only to plastics', isCorrect: false, explanation: 'Metals like gold and aluminium are highly malleable.' },
          { text: 'They are identical', isCorrect: false, explanation: 'Compression vs tension behaviour can differ (e.g. cast iron/lead).' },
        ],
      },
      {
        id: 'l23-q6',
        chapterId: 'L23',
        type: 'mcq',
        difficulty: 'Easy',
        question: 'In material selection, what do Constraints and Goals do respectively?',
        options: [
          { text: 'Constraints rank; Goals screen', isCorrect: false, explanation: 'Reversed!' },
          { text: 'Constraints screen (must-pass limits); Goals rank (what to optimise)', isCorrect: true, explanation: 'Exact rule from notes.md.' },
          { text: 'Both just eliminate materials', isCorrect: false, explanation: 'Goals rank surviving candidates.' },
          { text: 'Goals set the melting point', isCorrect: false, explanation: 'Service temperature is a constraint.' },
        ],
      },
      {
        id: 'l23-q7',
        chapterId: 'L23',
        type: 'mcq',
        difficulty: 'Moderate',
        question: 'In the L23 case study ($m \\le 0.200\\text{ kg}, \\delta \\le 0.050\\text{ mm}$), why did PA6 nylon fail?',
        options: [
          { text: 'Too heavy ($m > 0.200\\text{ kg}$)', isCorrect: false, explanation: 'PA6 was the lightest at $0.0684\\text{ kg}$.' },
          { text: 'Too flexible ($\\delta = 0.227\\text{ mm} > 0.050\\text{ mm}$)', isCorrect: true, explanation: 'With low $E = 3.3\\text{ GPa}$, PA6 stretched $0.227\\text{ mm}$, failing the stiffness limit.' },
          { text: 'Melted at room temperature', isCorrect: false, explanation: 'PA6 melts at $221^\\circ\\text{C}$.' },
          { text: 'Too brittle', isCorrect: false, explanation: 'Nylon is tough/ductile, just low modulus.' },
        ],
      },
      {
        id: 'l23-q8',
        chapterId: 'L23',
        type: 'short',
        difficulty: 'Easy',
        question: 'Define Fatigue and explain why designing solely for static yield stress is unsafe for vibrating robot arms.',
        modelAnswer:
          'Fatigue is failure under repeated cycles of stress, even when the stress stays BELOW the static yield stress. A microscopic crack initiates, grows with each load cycle, and finally causes sudden fracture. Therefore, cyclic parts must be designed for the target number of cycles using an S–N curve, not just peak static load.',
        checklist: [
          'Failure under repeated cyclic stress.',
          'Occurs even below static yield stress.',
          'Crack initiates, grows, and fractures.',
          'Design for cycle count (S–N curve), not just peak load.',
        ],
        explanation: 'High-yield exam definition from notes.md.',
      },
      {
        id: 'l23-q9',
        chapterId: 'L23',
        type: 'numerical',
        difficulty: 'Difficult',
        question: 'In the L23 link case study ($F = 500\\text{ N}, L = 300\\text{ mm}$), you want to use PA6 nylon ($\\rho = 1140\\text{ kg/m}^3, E = 3.3\\text{ GPa}$) and meet $\\delta \\le 0.050\\text{ mm}$. What minimum area $A$ in $\\text{mm}^2$ is needed?',
        correctValue: ((500 * 0.3) / (3.3e9 * 0.05e-3)) * 1e6,
        unit: 'mm²',
        tolerancePct: 2,
        solutionExplanation: '$A \\ge \\frac{FL}{E\\delta_{\\max}} = \\frac{500 \\times 0.3}{3.3\\times 10^9 \\times 5\\times 10^{-5}} = 9.09\\times 10^{-4}\\text{ m}^2 \\approx 909.1\\text{ mm}^2$. (Wait—at $909.1\\text{ mm}^2$, PA6’s mass becomes $0.311\\text{ kg} > 0.200\\text{ kg}$, proving PA6 cannot satisfy both constraints simultaneously!)',
      },
      {
        id: 'l23-q10',
        chapterId: 'L23',
        type: 'numerical',
        difficulty: 'Difficult',
        question: 'At that enlarged area ($A = 909.09\\text{ mm}^2, L = 0.3\\text{ m}$), what would the PA6 nylon link’s mass be in kg ($\\rho = 1140\\text{ kg/m}^3$)?',
        correctValue: 1140 * (((500 * 0.3) / (3.3e9 * 0.05e-3))) * 0.3,
        unit: 'kg',
        tolerancePct: 2,
        solutionExplanation: '$m = \\rho A L = 1140 \\times (9.091\\times 10^{-4}) \\times 0.3 \\approx 0.311\\text{ kg}$ — heavier than 6061-T6 aluminium ($0.162\\text{ kg}$) for the same stiffness!',
      },
      {
        id: 'l23-q11',
        chapterId: 'L23',
        type: 'mcq',
        difficulty: 'Difficult',
        question: 'For a vibrating robot arm link where mass must be minimized for a fixed stiffness constraint ($k = EA/L$), which material performance index (goal) should you MAXIMIZE?',
        options: [
          { text: '$E \\cdot \\rho$', isCorrect: false, explanation: 'Maximizing $\\rho$ makes the arm heavy.' },
          { text: '$E / \\rho$ (specific stiffness)', isCorrect: true, explanation: 'Since $m = \\rho A L = \\rho (k L^2 / E) = k L^2 (\\rho / E)$, minimizing mass for fixed stiffness requires maximizing $E / \\rho$.' },
          { text: 'Melting temperature $T_m$', isCorrect: false, explanation: 'Melting temperature is not stiffness-to-weight.' },
          { text: 'Percentage elongation', isCorrect: false, explanation: 'Elongation measures ductility before fracture, not elastic stiffness per unit mass.' },
        ],
      },
    ],
    summary: {
      takeaway:
        'Screen with hard Constraints first, rank survivors by Goals. Remember: service limit < melting point, fatigue occurs below yield, and ductility/malleability are plastic (not elastic).',
      definitions: [
        'Selection order: define → screen → rank → validate → document.',
        'Ductility = plastic under tension; Malleability = plastic under compression.',
      ],
      formulas: [
        { label: 'Screening', latex: 'm = \\rho A L, \\quad \\delta = \\frac{FL}{AE}, \\quad \\text{Elongation (\\%)} = 100\\frac{L_f - L_0}{L_0}' },
      ],
    },
  },
  {
    id: 'L27',
    code: 'L27',
    title: 'Mechanisms Recap & Manipulators',
    shortTitle: 'Mechanisms Recap',
    unit: 'D',
    verifyBadge: {
      label: 'Verify against class notes (s + l = p + q conflict with L17)',
      detail:
        'L27 states that $s + l = p + q$ gives "only double rocker", whereas L17 calls $s + l = p + q$ a "change point" where links can become collinear. In exams, write "change-point mechanism" and mention the collinear (branch) position.',
    },
    whyThisMatters:
      'L27 pulls the whole mechanisms unit together for the end-sem exam and draws the crisp boundary between a passive mechanical linkage ("mechanism") and an intelligent robotic arm ("manipulator").',
    intuition: [
      'A windscreen-wiper linkage just converts motor spin into sweeping motion—it has no brain, no sensors, and no idea where the glass is. That is a mechanism.',
      'Give that skeleton actuators, a wrist, an end-effector, sensors, and a control algorithm to move objects cleanly from point A to point B in space, and it becomes a robotic manipulator.',
      'This recap also highlights clever classic linkages worth knowing: Peaucellier–Lipkin draws an EXACT straight line using only pin joints (no sliding rail!), and the Trammel of Archimedes draws an ellipse using a double slider.',
    ],
    definitions: [
      {
        id: 'l27-mech-vs-manip',
        term: 'Mechanism vs Manipulator',
        definition:
          'A mechanism consists of links and joints that turn an input motion or force into an output motion/force; its aim is a path or motion. A manipulator adds actuators, a control system, and algorithms; its aim is moving an object from one position to another.',
      },
      {
        id: 'l27-higher-red',
        term: 'Higher Pairs & Redundancies in DOF Counting',
        definition:
          'Subtract 1 DOF for each higher pair ($J_2$) in $M = 3(n-1) - 2J_1 - J_2$, and ignore redundant links and redundant joints when counting physical mobility.',
      },
      {
        id: 'l27-explore',
        term: 'Classic Mechanisms Named for Exploring',
        definition:
          'Peaucellier–Lipkin linkage (generates an exact straight line using only revolute pins), Slider-crank (R2T engine/pump), and Trammel of Archimedes (RRPP double slider tracing an exact ellipse).',
      },
    ],
    formulas: [
      {
        id: 'l27-f-recap',
        name: 'Recap Core Equations (Kutzbach & Grashof)',
        latex: 'M = 3(n - 1) - 2J_1 - J_2, \\qquad s + l < p + q \\ (\\text{Grashof})',
        symbols: [
          { symbol: '$M$', meaning: 'Planar mobility', unit: 'DOF' },
          { symbol: '$s, l, p, q$', meaning: 'Shortest, longest, and other two links of a four-bar', unit: 'm or mm' },
        ],
        whenApplies: 'Planar mechanisms and 4R Grashof loops.',
        whenNotApplies: 'Ignore redundant constraints/links when determining real physical mobility.',
        derivation: 'Consolidates L15–L20 rules.',
        dimensionalCheck: 'Counts are dimensionless; $s, l, p, q$ share length units.',
        teacherCheckNote:
          'Possible conflict between lectures: L27 says $s + l = p + q$ gives "only double rocker", while L17 calls it a "change point" where links become collinear. Check with your teacher; if asked, answer "change-point mechanism" and note the collinear branch position.',
      },
    ],
    workedExamples: [
      {
        id: 'l27-ex-red',
        title: 'Counting DOF with a Redundant Link',
        problem: 'A parallel-bar linkage has two identical cranks of equal length $r$ and a third parallel equal crank added in the middle so all 3 stay parallel. Using Kutzbach blindly vs ignoring the redundant link, find real mobility.',
        steps: [
          {
            prompt: 'Apply Kutzbach blindly with the redundant middle bar ($n = 5$, $J_1 = 6$)',
            explanation: 'Frame + 3 cranks + coupler = 5 links, 6 pins: $M = 3(5-1) - 2(6) = 12 - 12 = 0$.',
            result: '$M_{\\text{formula}} = 0$ (misleading due to parallel redundancy!)',
          },
          {
            prompt: 'Ignore the redundant link + its 2 pins (leaving standard 4-bar)',
            explanation: 'Wait—ignoring the 1 redundant link and 2 joints leaves $n = 4, J_1 = 4$.',
            result: `Real $M = ${kutzbachDOF(4, 4, 0).M}$`,
          },
        ],
        finalAnswer: 'Blind formula gives 0; ignoring the redundant parallel link gives real mobility $M = 1$',
        numericValue: kutzbachDOF(4, 4, 0).M,
        numericUnit: 'DOF',
      },
      {
        id: 'l27-ex-compare',
        title: 'Classify Mechanism vs Manipulator in a Factory Cell',
        problem: 'A factory cell uses (a) a cam-and-rocker to stamp parts on a press and (b) a 6-axis robot arm with camera vision picking boxes onto a pallet. Classify each.',
        steps: [
          {
            prompt: 'Evaluate components and goal of each',
            explanation: '(a) Links + cam pair turning motor rotation into stamping motion → Mechanism. (b) Links + joints + servo actuators + sensors + control algorithms moving objects between positions → Manipulator.',
            result: '(a) Mechanism, (b) Manipulator',
          },
        ],
        finalAnswer: '(a) Mechanism; (b) Manipulator',
      },
    ],
    traps: [
      {
        id: 'l27-trap-1',
        wrong: 'Mechanism and manipulator are synonyms.',
        correct: 'A mechanism transforms input motion/force via links & joints; a manipulator adds actuators, sensors, wrist, end-effector, and control algorithms to move objects.',
        why: 'Every manipulator contains mechanisms, but a mechanism lacks sensing/control intelligence.',
      },
      {
        id: 'l27-trap-2',
        wrong: 'In L27, $s + l = p + q$ has zero ambiguity.',
        correct: 'L27 says "only double rocker" while L17 calls $s+l=p+q$ a "change point"; mention change-point + collinear branch in exams.',
        why: 'Resolving lecture discrepancies clearly guarantees full marks.',
      },
    ],
    practiceQuestions: [
      {
        id: 'l27-q1',
        chapterId: 'L27',
        type: 'mcq',
        difficulty: 'Easy',
        question: 'Which famous linkage generates an EXACT straight line using only revolute (pin) joints?',
        options: [
          { text: 'Trammel of Archimedes', isCorrect: false, explanation: 'The Trammel of Archimedes draws an ellipse (using sliders).' },
          { text: 'Peaucellier–Lipkin linkage', isCorrect: true, explanation: 'Peaucellier–Lipkin is the classic pin-jointed exact straight-line mechanism.' },
          { text: 'Slider-crank', isCorrect: false, explanation: 'Slider-crank uses a sliding prismatic rail to go straight.' },
          { text: 'Oldham coupling', isCorrect: false, explanation: 'Oldham coupling connects misaligned parallel rotating shafts.' },
        ],
      },
      {
        id: 'l27-q2',
        chapterId: 'L27',
        type: 'mcq',
        difficulty: 'Easy',
        question: 'What curve does the Trammel of Archimedes (an RRPP double-slider inversion) trace?',
        options: [
          { text: 'Parabola', isCorrect: false, explanation: 'Projectiles trace parabolas.' },
          { text: 'Ellipse', isCorrect: true, explanation: 'Any point on the coupler bar between the two perpendicular sliders traces an ellipse.' },
          { text: 'Hyperbola', isCorrect: false, explanation: 'Not a hyperbola.' },
          { text: 'Exact square', isCorrect: false, explanation: 'It traces a smooth ellipse.' },
        ],
      },
      {
        id: 'l27-q3',
        chapterId: 'L27',
        type: 'mcq',
        difficulty: 'Easy',
        question: 'What distinguishes a manipulator from a simple mechanism?',
        options: [
          { text: 'It uses only higher pairs', isCorrect: false, explanation: 'Manipulators mostly use revolute/prismatic lower pairs.' },
          { text: 'It adds actuators, a control system, sensors, and algorithms to move objects', isCorrect: true, explanation: 'Exact distinction from notes.md.' },
          { text: 'It must have $M = 0$', isCorrect: false, explanation: '$M = 0$ is a rigid structure.' },
          { text: 'It has no fixed base link', isCorrect: false, explanation: 'Industrial arms have a fixed base frame.' },
        ],
      },
      {
        id: 'l27-q4',
        chapterId: 'L27',
        type: 'numerical',
        difficulty: 'Easy',
        question: 'In Kutzbach’s equation $M = 3(n-1) - 2J_1 - J_2$, what is $M$ for a mechanism with $n = 4, J_1 = 3, J_2 = 1$ (e.g. rolling cam linkage)?',
        correctValue: kutzbachDOF(4, 3, 1).M,
        unit: 'DOF',
        tolerancePct: 0.1,
        solutionExplanation: '$M = 3(4 - 1) - 2(3) - 1 = 9 - 6 - 1 = 2$.',
      },
      {
        id: 'l27-q5',
        chapterId: 'L27',
        type: 'numerical',
        difficulty: 'Moderate',
        question: 'A 4-bar has lengths $10, 20, 30, 40\\text{ cm}$. Compute $(s+l) - (p+q)$.',
        correctValue: 10 + 40 - (20 + 30),
        unit: 'cm',
        tolerancePct: 0.1,
        solutionExplanation: '$(10+40) - (20+30) = 50 - 50 = 0\\text{ cm}$ (change-point case; L27 vs L17 conflict).',
      },
      {
        id: 'l27-q6',
        chapterId: 'L27',
        type: 'mcq',
        difficulty: 'Moderate',
        question: 'When counting DOF of a planar linkage with redundant parallel links, what does L27 advise?',
        options: [
          { text: 'Keep $M < 0$ and claim negative DOF', isCorrect: false, explanation: 'Negative real DOF does not exist.' },
          { text: 'Ignore redundant links and joints when counting physical DOF', isCorrect: true, explanation: 'L27 states: subtract 1 per higher pair, and ignore redundant links and joints.' },
          { text: 'Double $J_2$', isCorrect: false, explanation: 'Each higher pair subtracts 1, not 2.' },
          { text: 'Multiply $n$ by 6', isCorrect: false, explanation: '6 is for 3D space, not planar linkages.' },
        ],
      },
      {
        id: 'l27-q7',
        chapterId: 'L27',
        type: 'mcq',
        difficulty: 'Easy',
        question: 'Which four-bar type corresponds to RRRP?',
        options: [
          { text: 'Four-bar RRRR', isCorrect: false, explanation: 'RRRR has 4 revolute joints.' },
          { text: 'Slider-crank', isCorrect: true, explanation: '3 revolute (R) + 1 prismatic slider (P) = RRRP.' },
          { text: 'Elliptical trammel', isCorrect: false, explanation: 'Elliptical trammel is RRPP (double slider).' },
          { text: 'Epicyclic gear', isCorrect: false, explanation: 'Gears use higher pairs.' },
        ],
      },
      {
        id: 'l27-q8',
        chapterId: 'L27',
        type: 'short',
        difficulty: 'Easy',
        question: 'Compare Mechanism vs Manipulator clearly as a word-perfect exam answer.',
        modelAnswer:
          'A mechanism is a kinematic chain of links and joints (with one link fixed) that turns an input motion or force into a desired output path or motion. A manipulator adds actuators, a wrist, an end-effector, sensors, a control system, and algorithms; its aim is to position and orient—and move—an object from one place to another.',
        checklist: [
          'Mechanism: links + joints turning input motion/force into output path/motion.',
          'Manipulator: adds actuators, control system, sensors, algorithms.',
          'Manipulator aim: moving/positioning an object in workspace.',
        ],
        explanation: 'Explicitly listed as a word-perfect exam definition in notes.md.',
      },
      {
        id: 'l27-q9',
        chapterId: 'L27',
        type: 'numerical',
        difficulty: 'Difficult',
        question: 'A planar mechanism has $n = 6$ links (including frame), $J_1 = 6$ lower pairs, and $J_2 = 1$ higher pair. Compute its Kutzbach mobility $M$.',
        correctValue: kutzbachDOF(6, 6, 1).M,
        unit: 'DOF',
        tolerancePct: 0.1,
        solutionExplanation: '$M = 3(6 - 1) - 2(6) - 1 = 15 - 12 - 1 = 2$ DOF.',
      },
      {
        id: 'l27-q10',
        chapterId: 'L27',
        type: 'mcq',
        difficulty: 'Difficult',
        question: 'How does the Peaucellier–Lipkin linkage achieve an exact straight-line path when a four-bar linkage only approximates one?',
        options: [
          { text: 'It uses a hidden prismatic sliding rail', isCorrect: false, explanation: 'Peaucellier–Lipkin uses ONLY revolute (pin) joints.' },
          { text: 'It uses an 8-link pin-jointed geometric inversion cell ($n=8, J_1=10$) that maps circular motion into an exact line', isCorrect: true, explanation: 'A 4R coupler traces curved paths that only approximate straight lines, whereas Peaucellier–Lipkin converts a circle passing through the inversion centre into an exact straight line using pins alone.' },
          { text: 'It relies on flexible belt links', isCorrect: false, explanation: 'All links are rigid.' },
          { text: 'It uses a cam and spring', isCorrect: false, explanation: 'It is a pure pin-jointed linkage.' },
        ],
      },
      {
        id: 'l27-q11',
        chapterId: 'L27',
        type: 'mcq',
        difficulty: 'Difficult',
        question: 'Suppose a student builds a parallelogram linkage with THREE identical equal-length cranks ($n = 5, J_1 = 6$) and gets $M = 0$ from Kutzbach, yet the linkage still swings freely. Why?',
        options: [
          { text: 'Because Kutzbach fails for all 5-link mechanisms', isCorrect: false, explanation: 'Kutzbach works when constraints are independent.' },
          { text: 'The 3rd parallel crank is geometrically redundant—ignoring the redundant link and its 2 joints leaves $n = 4, J_1 = 4, M = 1$', isCorrect: true, explanation: 'L27 explicitly warns: ignore redundant links and joints when counting real physical mobility.' },
          { text: 'Because parallel cranks have $J_2 = 2$', isCorrect: false, explanation: 'All joints are revolute lower pairs.' },
          { text: 'Because negative/zero $M$ means 1 DOF', isCorrect: false, explanation: 'Normally $M = 0$ is rigid; only special geometric redundancy lets this move.' },
        ],
      },
    ],
    summary: {
      takeaway:
        'Mechanism = links + joints for path/motion; Manipulator adds actuators, sensors & control to move objects. Remember Peaucellier–Lipkin (straight line), Trammel of Archimedes (ellipse), and the L17/L27 change-point note.',
      definitions: [
        'Ignore redundant links/joints when counting physical DOF.',
        'Four synthesis stages: Type → Number → Topology → Dimensional.',
      ],
      formulas: [{ label: 'Kutzbach & Grashof', latex: 'M = 3(n-1) - 2J_1 - J_2, \\quad s + l < p + q' }],
    },
  },
];
