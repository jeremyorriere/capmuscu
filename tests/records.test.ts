import { describe, it, expect } from 'vitest';
import { findNewRecords } from '../src/lib/history';
import type { HistoryEntry } from '../src/lib/history';

const entry = (id: string, weight: number): HistoryEntry => ({
  id,
  date: '2026-01-01T10:00:00.000Z',
  title: 't',
  items: [{ exerciseId: 'squat', name: 'Squat', muscle: 'Quadriceps', sets: 3, setsDone: 3, reps: '8', setDetails: [{ weight, reps: 8 }] }],
});

describe('findNewRecords', () => {
  it('détecte une charge supérieure à l\'historique', () => {
    expect(findNewRecords([entry('a', 60)], entry('b', 65))).toEqual([{ exerciseId: 'squat', name: 'Squat', weight: 65, reps: 8 }]);
  });
  it('ignore une charge égale ou inférieure', () => {
    expect(findNewRecords([entry('a', 60)], entry('b', 60))).toEqual([]);
  });
  it('ne signale pas un premier enregistrement', () => {
    expect(findNewRecords([], entry('b', 40))).toEqual([]);
  });
});
