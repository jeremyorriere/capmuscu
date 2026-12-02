import { describe, expect, it } from 'vitest';
import { exercises, muscleBySlug, zones } from '../src/lib/data';
import { JOINTS, isJointFriendly, parseJoints } from '../src/lib/joints';
import { createRng, generateSession, targetMuscles } from '../src/lib/session';
import type { SessionParams } from '../src/lib/session';

describe('filtre articulations fragiles', () => {
  it('ignore les valeurs inconnues et les doublons', () => {
    expect(parseJoints('genoux,xx,genoux,dos')).toEqual(['genoux', 'dos']);
    expect(parseJoints(null)).toEqual([]);
  });

  it('écarte squats et fentes pour les genoux, mais pas le reste', () => {
    const squat = exercises.find((e) => /squat/i.test(e.name))!;
    expect(isJointFriendly(squat, ['genoux'])).toBe(false);
    expect(isJointFriendly(squat, [])).toBe(true);
  });

  for (const joint of JOINTS.map((j) => j.v)) {
    it(`génère une séance complète sans mouvement à risque pour : ${joint}`, () => {
      for (const zone of [[], ...zones.map((z) => [z.slug])]) {
        const params: SessionParams = { goal: 'muscle', zones: zone, equipment: 'salle', duration: 45, joints: [joint] };
        const names = targetMuscles(zones, zone).map((slug) => muscleBySlug(slug)?.name ?? slug);
        const items = generateSession(exercises, names, params, createRng(7));
        expect(items.length, `zone ${zone.join() || 'complète'}`).toBeGreaterThanOrEqual(3);
        for (const item of items) expect(isJointFriendly(exercises.find((e) => e.id === item.exerciseId)!, [joint])).toBe(true);
      }
    });
  }
});
