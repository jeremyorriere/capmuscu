export type Sex = 'femme' | 'homme';
export type Activity = 'sedentaire' | 'leger' | 'modere' | 'intense';
export type NutritionGoal = 'perte' | 'maintien' | 'prise';

export const ACTIVITY_FACTORS: Record<Activity, number> = { sedentaire: 1.2, leger: 1.375, modere: 1.55, intense: 1.725 };

export interface NutritionInput {
  sex: Sex;
  age: number;
  weightKg: number;
  heightCm: number;
  activity: Activity;
  goal: NutritionGoal;
}

/** Formule de Mifflin-St Jeor. */
export function computeNutrition(i: NutritionInput) {
  const base = 10 * i.weightKg + 6.25 * i.heightCm - 5 * i.age + (i.sex === 'homme' ? 5 : -161);
  const maintenance = base * ACTIVITY_FACTORS[i.activity];
  const adjust = i.goal === 'perte' ? -0.15 : i.goal === 'prise' ? 0.1 : 0;
  const calories = Math.round((maintenance * (1 + adjust)) / 10) * 10;
  // Les besoins en protéines sont un peu plus élevés après 60 ans.
  const perKg = i.age >= 60 ? (i.goal === 'prise' ? 1.6 : 1.3) : i.goal === 'prise' ? 1.8 : i.goal === 'perte' ? 1.8 : i.activity === 'sedentaire' ? 1.0 : 1.4;
  const protein = Math.round(perKg * i.weightKg);
  return { calories, maintenance: Math.round(maintenance / 10) * 10, protein, proteinPerKg: perKg };
}

export interface BodyFatInput {
  sex: Sex;
  heightCm: number;
  neckCm: number;
  waistCm: number;
  hipCm?: number;
}

/** Méthode de l'US Navy (mensurations) ; retourne null si les mesures sont incohérentes. */
export function estimateBodyFat(i: BodyFatInput): number | null {
  const { heightCm: h, neckCm: n, waistCm: w } = i;
  let pct: number;
  if (i.sex === 'homme') {
    if (!(w > n)) return null;
    pct = 495 / (1.0324 - 0.19077 * Math.log10(w - n) + 0.15456 * Math.log10(h)) - 450;
  } else {
    const hip = i.hipCm ?? 0;
    if (!(w + hip > n)) return null;
    pct = 495 / (1.29579 - 0.35004 * Math.log10(w + hip - n) + 0.221 * Math.log10(h)) - 450;
  }
  if (!Number.isFinite(pct) || pct < 2 || pct > 60) return null;
  return Math.round(pct * 10) / 10;
}

/** Formule d'Epley. */
export function estimate1RM(weight: number, reps: number): number {
  if (reps <= 1) return weight;
  return weight * (1 + reps / 30);
}

export const WORK_PERCENTS = [
  { pct: 60, reps: '15 à 20', use: 'Échauffement, endurance musculaire' },
  { pct: 70, reps: '10 à 12', use: 'Tonification, santé' },
  { pct: 75, reps: '8 à 10', use: 'Prise de muscle' },
  { pct: 80, reps: '6 à 8', use: 'Prise de muscle et force' },
  { pct: 85, reps: '4 à 6', use: 'Force' },
  { pct: 90, reps: '2 à 4', use: 'Force maximale' },
  { pct: 95, reps: '1 à 2', use: 'Tentative proche du maximum' },
];

export function roundLoad(kg: number, step = 0.5): number {
  return Math.round(kg / step) * step;
}

/** Répartition indicative : protéines déjà calculées, lipides à ~27 % des calories, glucides pour le reste. */
export function computeMacros(calories: number, protein: number) {
  const fat = Math.round((calories * 0.27) / 9);
  const carbs = Math.max(0, Math.round((calories - protein * 4 - fat * 9) / 4));
  return { protein, fat, carbs };
}

export type BmiCategory = 'maigreur' | 'normal' | 'surpoids' | 'obesite';

/** Indice de masse corporelle (poids / taille²) et catégorie OMS. */
export function computeBmi(weightKg: number, heightCm: number): { bmi: number; category: BmiCategory } | null {
  if (!(weightKg > 0) || !(heightCm > 0)) return null;
  const m = heightCm / 100;
  const bmi = Math.round((weightKg / (m * m)) * 10) / 10;
  const category: BmiCategory = bmi < 18.5 ? 'maigreur' : bmi < 25 ? 'normal' : bmi < 30 ? 'surpoids' : 'obesite';
  return { bmi, category };
}
