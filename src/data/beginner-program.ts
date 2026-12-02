export interface BeginnerExercise {
  slug: string;
  sets: number;
  reps: string;
}

export interface BeginnerWorkout {
  id: 'A' | 'B';
  focus: string;
  exercises: BeginnerExercise[];
}

export interface BeginnerTrack {
  id: 'salle' | 'maison';
  label: string;
  workouts: BeginnerWorkout[];
}

const ex = (slug: string, reps = '8 à 12', sets = 3): BeginnerExercise => ({ slug, sets, reps });

// Full Body en alternance A/B : chaque séance sollicite jambes, poussée, tirage et gainage.
export const BEGINNER_TRACKS: BeginnerTrack[] = [
  {
    id: 'salle',
    label: 'À la salle',
    workouts: [
      {
        id: 'A',
        focus: 'Jambes, pectoraux, dos, épaules',
        exercises: [
          ex('presse-cuisses'), ex('developpe-couche-a-la-machine-guidee'), ex('tirage-vertical-poulie'),
          ex('developpe-machine-epaules'), ex('curl-halteres-alternes', '10 à 12'), ex('gainage-planche', '20 à 40 secondes'),
        ],
      },
      {
        id: 'B',
        focus: 'Fessiers, ischio-jambiers, dos, pectoraux',
        exercises: [
          ex('hip-thrust-machine'), ex('leg-curl-assis', '10 à 12'), ex('tirage-horizontal-machine'),
          ex('developpe-couche-halteres'), ex('elevations-laterales', '12 à 15'), ex('extension-poulie-haute', '10 à 12'),
        ],
      },
    ],
  },
  {
    id: 'maison',
    label: 'À la maison',
    workouts: [
      {
        id: 'A',
        focus: 'Jambes, pectoraux, dos, épaules',
        exercises: [
          ex('squat-gobelet'), ex('pompes-inclinees-mains-sur-banc', '6 à 12'), ex('rowing-un-bras-haltere'),
          ex('developpe-epaules-halteres'), ex('curl-halteres-alternes', '10 à 12'), ex('gainage-planche', '20 à 40 secondes'),
        ],
      },
      {
        id: 'B',
        focus: 'Fessiers, jambes, pectoraux, dos',
        exercises: [
          ex('hip-thrust-haltere'), ex('fentes-marchees-au-poids-du-corps', '8 à 12 par jambe'), ex('pompes', '5 à 10'),
          ex('rowing-un-bras-haltere'), ex('elevations-laterales', '12 à 15'), ex('extension-triceps-un-bras-haltere', '10 à 12'),
        ],
      },
    ],
  },
];
