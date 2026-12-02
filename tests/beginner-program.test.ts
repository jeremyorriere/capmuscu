import { describe, expect, it } from 'vitest';
import { BEGINNER_TRACKS } from '../src/data/beginner-program';
import { exercises } from '../src/lib/data';

describe('programme débutant Full Body', () => {
  it('référence uniquement des exercices existants et exécutables', () => {
    for (const track of BEGINNER_TRACKS) {
      for (const workout of track.workouts) {
        expect(workout.exercises.length).toBeGreaterThanOrEqual(5);
        for (const item of workout.exercises) {
          const exercise = exercises.find((e) => e.slug === item.slug);
          expect(exercise, item.slug).toBeDefined();
          expect(exercise!.category).toBeUndefined();
          expect(exercise!.difficulty).not.toBe('Avancé');
        }
      }
    }
  });

  it('respecte le matériel de chaque parcours maison', () => {
    const home = BEGINNER_TRACKS.find((t) => t.id === 'maison')!;
    for (const workout of home.workouts) {
      for (const item of workout.exercises) {
        expect(exercises.find((e) => e.slug === item.slug)!.equipment).not.toBe('Salle de sport');
      }
    }
  });
});
