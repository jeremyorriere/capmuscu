import { describe, it, expect } from 'vitest';
import { computeBmi, computeMacros, estimateBodyFat } from '../src/lib/tools';

describe('computeMacros / computeBmi', () => {
  it('répartit les macros en conservant les calories', () => {
    const m = computeMacros(2400, 140);
    expect(m.fat).toBe(72);
    expect(m.carbs).toBe(Math.round((2400 - 140 * 4 - 72 * 9) / 4));
  });
  it('classe l\'IMC', () => {
    expect(computeBmi(70, 175)).toEqual({ bmi: 22.9, category: 'normal' });
    expect(computeBmi(95, 175)?.category).toBe('obesite');
    expect(computeBmi(0, 175)).toBeNull();
  });
});

describe('estimateBodyFat', () => {
  it('donne une valeur plausible pour un homme', () => {
    const pct = estimateBodyFat({ sex: 'homme', heightCm: 178, neckCm: 38, waistCm: 85 });
    expect(pct).not.toBeNull();
    expect(pct!).toBeGreaterThan(10);
    expect(pct!).toBeLessThan(25);
  });

  it('donne une valeur plausible pour une femme', () => {
    const pct = estimateBodyFat({ sex: 'femme', heightCm: 165, neckCm: 32, waistCm: 74, hipCm: 98 });
    expect(pct!).toBeGreaterThan(18);
    expect(pct!).toBeLessThan(40);
  });

  it('refuse des mesures incohérentes', () => {
    expect(estimateBodyFat({ sex: 'homme', heightCm: 175, neckCm: 50, waistCm: 40 })).toBeNull();
  });
});
