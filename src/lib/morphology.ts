export interface MorphologyTip {
  trait: string;
  advice: string;
}

export interface MorphologyGuide {
  id: string;
  match: RegExp;
  tips: MorphologyTip[];
}

// Repères généraux, à tester avec une charge légère : chaque corps est différent.
export const MORPHOLOGY_GUIDES: MorphologyGuide[] = [
  {
    id: 'squat',
    match: /^(squat|presse [àa] cuisses|hack)/,
    tips: [
      { trait: 'Fémurs longs ou buste qui penche beaucoup', advice: "Écartez un peu les pieds, ouvrez légèrement les pointes et surélevez un peu les talons (chaussures à talon rigide ou petites cales). Un buste plus incliné est normal." },
      { trait: 'Fémurs courts ou buste long', advice: "Une position plus verticale et des pieds proches de la largeur du bassin conviennent souvent bien." },
      { trait: 'Chevilles raides', advice: "Surélevez les talons sur de petites cales ou travaillez avec des chaussures adaptées." },
      { trait: 'Gêne dans le creux de la hanche', advice: "Écartez les pieds et ouvrez davantage les pointes, puis réduisez l'amplitude si besoin." },
    ],
  },
  {
    id: 'developpe',
    match: /^(d[eé]velopp[eé] (couch[eé]|inclin[eé])|pompes)/,
    tips: [
      { trait: 'Bras longs', advice: "L'amplitude est plus grande : serrez les omoplates, gardez les pieds bien ancrés et prenez une prise un peu plus large pour raccourcir la course." },
      { trait: 'Bras courts', advice: "Une prise proche de la largeur naturelle des épaules convient souvent, pour un mouvement plus direct." },
      { trait: 'Épaules sensibles', advice: "Gardez les coudes à environ 45 à 70° du buste plutôt qu'écartés à 90°, et évitez une prise trop large." },
      { trait: 'Poignets qui plient', advice: "Alignez poignet et avant-bras, ou utilisez des haltères en prise neutre." },
    ],
  },
  {
    id: 'souleve',
    match: /^soulev[eé] de terre/,
    tips: [
      { trait: 'Buste long, jambes courtes', advice: "Le dos peut rester plus vertical et les hanches plus basses au départ." },
      { trait: 'Jambes longues, buste court', advice: "Les hanches seront plus hautes et le buste plus incliné : c'est normal, tant que le dos reste gainé." },
      { trait: 'Bras courts ou mobilité limitée', advice: "Raccourcissez la course en partant d'une barre surélevée sur des cales, ou choisissez une variante plus accessible." },
      { trait: 'Dos fatigué ou sensible', advice: "Réduisez la charge, gardez la barre contre les jambes et privilégiez la qualité plutôt que le poids." },
    ],
  },
  {
    id: 'tirage-vertical',
    match: /^(traction|tirage vertical)/,
    tips: [
      { trait: 'Bras longs', advice: "L'amplitude est plus grande : contrôlez la descente et gardez les épaules actives en bas du mouvement." },
      { trait: 'Épaules sensibles', advice: "Essayez une prise neutre (paumes face à face) ou une prise un peu plus étroite que le maximum." },
      { trait: 'Difficulté à sentir le dos', advice: "Pensez à amener les coudes vers les côtés du corps plutôt que tirer avec les mains." },
    ],
  },
  {
    id: 'tirage-horizontal',
    match: /^(rowing|tirage horizontal)/,
    tips: [
      { trait: 'Bras longs', advice: "L'amplitude d'étirement est importante : allez-y progressivement sans arrondir le dos." },
      { trait: 'Cibler le grand dorsal', advice: "Gardez les coudes près du corps." },
      { trait: 'Cibler le haut du dos et l\'arrière des épaules', advice: "Ouvrez un peu les coudes et rapprochez les omoplates en fin de mouvement." },
      { trait: 'Dos sensible', advice: "Choisissez une version avec appui (poitrine sur banc ou machine assise)." },
    ],
  },
  {
    id: 'developpe-epaules',
    match: /^d[eé]velopp[eé] ([eé]paules|militaire)/,
    tips: [
      { trait: 'Épaules raides ou sensibles', advice: "Placez les coudes légèrement en avant du buste plutôt qu'écartés sur les côtés, et préférez les haltères, plus libres que la barre." },
      { trait: 'Bras longs', advice: "L'amplitude est plus grande : abaissez la charge uniquement à la hauteur où vous restez confortable." },
      { trait: 'Tendance à cambrer', advice: "Contractez les abdominaux et les fessiers, ou faites l'exercice assis avec dossier." },
    ],
  },
  {
    id: 'fente',
    match: /^fente/,
    tips: [
      { trait: 'Fémurs longs', advice: "Faites un pas un peu plus long et acceptez un buste légèrement incliné." },
      { trait: 'Fémurs courts', advice: "Un pas plus court avec un buste vertical est souvent plus confortable." },
      { trait: 'Équilibre difficile', advice: "Écartez les pieds sur deux lignes (comme des rails) plutôt que sur une seule ligne." },
    ],
  },
  {
    id: 'fessiers',
    match: /^(hip thrust|pont fessier)/,
    tips: [
      { trait: 'Jambes longues ou courtes', advice: "Ajustez la distance des pieds pour que les tibias soient presque verticaux en haut du mouvement." },
      { trait: 'Douleur dans le bas du dos', advice: "Baissez les côtes, rentrez légèrement le bassin et ne cherchez pas à monter plus haut que l'alignement épaules-hanches-genoux." },
    ],
  },
];

export function morphologyGuide(exerciseName: string): MorphologyGuide | undefined {
  const name = exerciseName.toLowerCase();
  return MORPHOLOGY_GUIDES.find((guide) => guide.match.test(name));
}
