import type { Exercise } from './types';

export type Joint = 'epaules' | 'genoux' | 'dos' | 'poignets' | 'coudes';

export const JOINTS: { v: Joint; l: string }[] = [
  { v: 'epaules', l: 'Épaules' },
  { v: 'genoux', l: 'Genoux' },
  { v: 'dos', l: 'Bas du dos' },
  { v: 'poignets', l: 'Poignets' },
  { v: 'coudes', l: 'Coudes' },
];

// Repères prudents basés sur le nom du mouvement ; ils ne remplacent pas un avis médical.
const STRESSORS: Record<Joint, RegExp> = {
  epaules: /nuque|derri[eè]re la|menton|militaire|arnold|\bdips\b|traction|muscle[- ]up|arrach|[eé]paul[eé]|pullover|poirier|handstand|overhead|au-dessus de la t[eê]te|jet[eé]|push press/,
  genoux: /squat|fente|fendu|pistol|saut|bond|presse|extension des jambes|hack|mont[eé]e|step|box|burpee|chaise|genou|lunge|nordic|sissy|patineur|corde [àa] sauter/,
  dos: /soulev[eé] de terre|good morning|bonjour|pench[eé]|lombaire|hyperextension|arrach|[eé]paul[eé]|squat|swing|balanc[eé]s? .*kettlebell|jet[eé]|t[- ]bar/,
  poignets: /pompe|planche|gainage|burpee|poirier|handstand|squat avant|front squat|arrach|[eé]paul[eé]|ours|crabe|grimpeur|mountain/,
  coudes: /barre au front|skull|nuque|\bdips\b|traction|serr[eé]|[eé]cras|diamant|poirier|muscle[- ]up|arrach|jet[eé]/,
};

export const isJoint = (value: string): value is Joint => value in STRESSORS;

export function parseJoints(raw: string | null | undefined): Joint[] {
  return [...new Set((raw ?? '').split(',').filter(isJoint))];
}

export function isJointFriendly(exercise: Exercise, joints: readonly Joint[] | undefined): boolean {
  if (!joints || joints.length === 0) return true;
  if (exercise.difficulty === 'Avancé') return false;
  const name = exercise.name.toLowerCase();
  return !joints.some((joint) => STRESSORS[joint].test(name));
}
