import { UnitMeta } from '../types/course';

export const UNITS: UnitMeta[] = [
  {
    id: 'A',
    title: 'Unit A — Measurement, Vectors & Kinematics',
    subtitle: 'L1–L4: Units, dimensions, vectors, 1D motion, projectiles & relative velocity',
    chapterIds: ['L1', 'L2', 'L3', 'L4'],
    accent: 'indigo',
  },
  {
    id: 'B',
    title: 'Unit B — Dynamics',
    subtitle: 'L5–L10: Newton’s laws, friction, circular motion, work-energy, COM & collisions',
    chapterIds: ['L5', 'L6', 'L7', 'L8', 'L9', 'L10'],
    accent: 'emerald',
  },
  {
    id: 'C',
    title: 'Unit C — Rotation',
    subtitle: 'L11–L12: Rotational kinematics, torque & moment of inertia',
    chapterIds: ['L11-12'],
    accent: 'amber',
  },
  {
    id: 'D',
    title: 'Unit D — Mechanisms & Materials',
    subtitle: 'L15–L23, L27: Links, DOF, Grashof, gears, cams, synthesis, stress-strain & materials',
    chapterIds: ['L15', 'L15-16', 'L17', 'L18', 'L19', 'L20', 'L21', 'L22', 'L23', 'L27'],
    accent: 'rose',
  },
];
