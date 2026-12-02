import { describe, expect, it } from 'vitest';
import { exercises } from '../src/lib/data';
import { MORPHOLOGY_GUIDES, morphologyGuide } from '../src/lib/morphology';

describe('conseils de morphologie', () => {
  it('chaque famille correspond à des exercices du catalogue et a des conseils complets', () => {
    for (const guide of MORPHOLOGY_GUIDES) {
      expect(exercises.some((e) => guide.match.test(e.name.toLowerCase())), guide.id).toBe(true);
      expect(guide.tips.length).toBeGreaterThanOrEqual(2);
      for (const tip of guide.tips) {
        expect(tip.trait.length).toBeGreaterThan(5);
        expect(tip.advice.length).toBeGreaterThan(20);
      }
    }
  });

  it('associe un exercice à une seule famille et ignore les autres', () => {
    expect(morphologyGuide('Squat gobelet')?.id).toBe('squat');
    expect(morphologyGuide('Pompes classiques')?.id).toBe('developpe');
    expect(morphologyGuide('Curl biceps à la barre')).toBeUndefined();
  });
});
