export interface Recipe {
  slug: string;
  name: string;
  moment: 'Petit-déjeuner' | 'Déjeuner / dîner' | 'Collation';
  minutes: number;
  servings: number;
  kcal: number;
  protein: number;
  ingredients: string[];
  steps: string[];
}

// Valeurs nutritionnelles approximatives, par portion.
export const recipes: Recipe[] = [
  {
    slug: 'porridge-proteine',
    name: 'Porridge protéiné aux fruits rouges',
    moment: 'Petit-déjeuner',
    minutes: 8,
    servings: 1,
    kcal: 430,
    protein: 32,
    ingredients: ['50 g de flocons d\'avoine', '200 ml de lait', '1 yaourt grec nature (125 g)', '1 mesure de whey vanille (facultatif)', '80 g de fruits rouges'],
    steps: ['Faites chauffer les flocons avec le lait 4 à 5 minutes en remuant.', 'Hors du feu, ajoutez la whey et mélangez.', 'Servez avec le yaourt et les fruits rouges.'],
  },
  {
    slug: 'omelette-legumes-fromage-blanc',
    name: 'Omelette aux légumes et fromage blanc',
    moment: 'Petit-déjeuner',
    minutes: 10,
    servings: 1,
    kcal: 380,
    protein: 33,
    ingredients: ['3 œufs', '100 g de fromage blanc 0 %', '1 poignée d\'épinards', '1/2 poivron', 'Sel, poivre, herbes'],
    steps: ['Battez les œufs avec le fromage blanc, salez et poivrez.', 'Faites revenir les légumes 3 minutes dans une poêle antiadhésive.', 'Versez les œufs et cuisez 3 à 4 minutes en repliant l\'omelette.'],
  },
  {
    slug: 'poulet-riz-brocolis',
    name: 'Poulet, riz et brocolis',
    moment: 'Déjeuner / dîner',
    minutes: 25,
    servings: 2,
    kcal: 520,
    protein: 45,
    ingredients: ['300 g de blanc de poulet', '150 g de riz cru', '400 g de brocolis', '1 c. à soupe d\'huile d\'olive', 'Ail, paprika, sel, poivre'],
    steps: ['Cuisez le riz selon les indications du paquet.', 'Coupez le poulet en dés et faites-le dorer 8 minutes avec l\'huile et les épices.', 'Ajoutez les brocolis en petits bouquets et cuisez 6 minutes à couvert.', 'Servez sur le riz.'],
  },
  {
    slug: 'chili-lentilles-thon',
    name: 'Chili de lentilles et thon',
    moment: 'Déjeuner / dîner',
    minutes: 30,
    servings: 3,
    kcal: 480,
    protein: 38,
    ingredients: ['250 g de lentilles corail', '1 boîte de tomates concassées', '2 boîtes de thon au naturel', '1 oignon', '1 c. à café de piment doux et de cumin'],
    steps: ['Faites revenir l\'oignon, ajoutez les épices puis les tomates.', 'Ajoutez les lentilles et 400 ml d\'eau, cuisez 15 minutes.', 'Incorporez le thon émietté, chauffez 3 minutes et servez.'],
  },
  {
    slug: 'saumon-patate-douce',
    name: 'Saumon et patate douce rôtie',
    moment: 'Déjeuner / dîner',
    minutes: 30,
    servings: 2,
    kcal: 560,
    protein: 36,
    ingredients: ['2 pavés de saumon', '2 patates douces', '200 g de haricots verts', '1 c. à soupe d\'huile d\'olive', 'Citron, sel, poivre'],
    steps: ['Coupez les patates douces en cubes et enfournez 20 minutes à 200 °C avec l\'huile.', 'Ajoutez le saumon et les haricots verts, enfournez encore 10 à 12 minutes.', 'Assaisonnez avec du citron, du sel et du poivre.'],
  },
  {
    slug: 'pates-dinde-tomate',
    name: 'Pâtes à la dinde et sauce tomate',
    moment: 'Déjeuner / dîner',
    minutes: 20,
    servings: 2,
    kcal: 600,
    protein: 42,
    ingredients: ['160 g de pâtes complètes crues', '300 g d\'escalopes de dinde', '300 g de coulis de tomate', '1 gousse d\'ail', 'Basilic, sel, poivre'],
    steps: ['Cuisez les pâtes.', 'Faites dorer la dinde en lanières avec l\'ail 5 minutes, ajoutez le coulis et laissez mijoter 8 minutes.', 'Mélangez aux pâtes et parsemez de basilic.'],
  },
  {
    slug: 'bol-skyr-banane',
    name: 'Bol de skyr, banane et amandes',
    moment: 'Collation',
    minutes: 3,
    servings: 1,
    kcal: 300,
    protein: 28,
    ingredients: ['200 g de skyr nature', '1 banane', '15 g d\'amandes concassées', 'Cannelle'],
    steps: ['Versez le skyr dans un bol.', 'Ajoutez la banane en rondelles, les amandes et la cannelle.'],
  },
  {
    slug: 'houmous-pois-chiches-croques',
    name: 'Pois chiches croustillants au paprika',
    moment: 'Collation',
    minutes: 30,
    servings: 2,
    kcal: 220,
    protein: 11,
    ingredients: ['1 boîte de pois chiches (240 g égouttés)', '1 c. à café d\'huile d\'olive', '1 c. à café de paprika', 'Sel'],
    steps: ['Égouttez, rincez et séchez bien les pois chiches.', 'Mélangez avec l\'huile et les épices.', 'Enfournez 25 minutes à 200 °C en remuant à mi-cuisson.'],
  },
];
