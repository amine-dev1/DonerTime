export type Category = 'Signature' | 'Döner' | 'Shawarma' | 'Assiettes' | 'Extras'

export interface Dish {
  slug: string
  name: string
  category: Category
  price: number
  /** Tailwind gradient classes */
  gradient: string
  description: string
  ingredients: string[]
  allergens: string[]
  sauce: string
  /** 0 to 3 */
  spice: number
  kcal: string
  time: string
  vegetarian?: boolean
  /** image name when it differs from the slug */
  image?: string
}

export const DISHES: Dish[] = [
 { slug: 'le-berlinois', name: 'Le Berlinois', category: 'Signature', price: 40, gradient: 'from-red-700 to-red-950', description: "Notre hommage aux snacks de Kreuzberg. Un pain turc moelleux grillé à la plancha, garni généreusement de viande taillée minute, de crudités croquantes et de notre sauce blanche aux herbes.", ingredients: ['Pain turc grillé','Veau et bœuf marinés 12 h','Chou rouge','Tomate, oignon, salade','Sauce blanche aux herbes'], allergens: ['Gluten','Lait'], sauce: 'Blanche', spice: 1, kcal: '680 kcal', time: '5 min'},
 { slug: 'le-damascene', name: 'Le Damascène', category: 'Signature', price: 35, gradient: 'from-green-700 to-green-950', description: "Le shawarma comme dans les ruelles de Damas : poulet mariné au yaourt et aux sept épices, roulé serré dans un pain saj fin puis toasté jusqu'à ce qu'il croustille.", ingredients: ['Pain saj','Poulet mariné aux 7 épices','Cornichons maison','Toum à l’ail','Frites dans le roulé'], allergens: ['Gluten','Lait'], sauce: 'Toum', spice: 1, kcal: '590 kcal', time: '4 min'},
 { slug: 'le-mix-time', name: 'Le Mix Time', category: 'Signature', price: 70, gradient: 'from-yellow-500 to-amber-800', description: "Impossible de choisir ? Ne choisissez pas. L'assiette des deux mondes réunit döner et shawarma, avec frites, salade et nos trois sauces pour tout goûter.", ingredients: ['Döner taillé minute','Shawarma poulet','Frites','Salade fraîche','Trio de sauces'], allergens: ['Gluten','Lait','Sésame'], sauce: 'Les trois', spice: 2, kcal: '1 050 kcal', time: '7 min'},
 { slug: 'le-vert', name: 'Le Vert', category: 'Signature', price: 30, gradient: 'from-stone-600 to-stone-900', description: "Notre option sans viande. Des falafels frits minute, croustillants dehors et fondants dedans, avec houmous, crudités et tahini dans un pain bien chaud.", ingredients: ['Pain chaud','Falafels maison','Houmous','Crudités','Tahini citronné'], allergens: ['Gluten','Sésame'], sauce: 'Tahini', spice: 0, kcal: '520 kcal', time: '5 min', vegetarian: true},
 { slug: 'doner-classique', name: 'Döner classique', category: 'Döner', price: 35, gradient: 'from-red-700 to-red-950', description: "Le grand classique, simple et efficace : pain grillé, viande à la broche, crudités et la sauce de votre choix.", ingredients: ['Pain turc','Viande à la broche','Salade, tomate, oignon','Sauce au choix'], allergens: ['Gluten'], sauce: 'Au choix', spice: 0, kcal: '620 kcal', time: '4 min'},
 { slug: 'doner-fromage', name: 'Döner fromage', category: 'Döner', price: 40, gradient: 'from-yellow-600 to-red-900', description: "Le classique, avec en plus de la feta émiettée ou du cheddar fondu qui file à chaque bouchée.", ingredients: ['Pain turc','Viande à la broche','Feta ou cheddar','Crudités','Sauce au choix'], allergens: ['Gluten','Lait'], sauce: 'Blanche', spice: 0, kcal: '720 kcal', time: '5 min'},
 { slug: 'durum-doner', name: 'Dürüm döner', category: 'Döner', price: 42, gradient: 'from-orange-600 to-red-950', description: "La version roulée : une galette yufka fine enveloppe la viande et les crudités, puis passe sur la plancha pour un extérieur doré.", ingredients: ['Galette yufka','Viande à la broche','Crudités','Sauce au choix'], allergens: ['Gluten'], sauce: 'Piquante', spice: 2, kcal: '650 kcal', time: '5 min'},
 { slug: 'doner-box', name: 'Döner box', category: 'Döner', price: 38, gradient: 'from-amber-500 to-red-900', description: "Tout le goût du döner sans le pain : viande et frites dans une boîte, nappées de sauce. Parfait à emporter.", ingredients: ['Frites','Viande à la broche','Oignons','Sauce au choix'], allergens: ['Lait'], sauce: 'Blanche + piquante', spice: 1, kcal: '780 kcal', time: '4 min'},
 { slug: 'shawarma-poulet', name: 'Shawarma poulet', category: 'Shawarma', price: 30, gradient: 'from-green-700 to-green-950', description: "Le shawarma de rue syrien : poulet mariné, toum généreux et cornichons dans un pain saj toasté.", ingredients: ['Pain saj','Poulet mariné','Toum','Cornichons'], allergens: ['Gluten'], sauce: 'Toum', spice: 0, kcal: '540 kcal', time: '4 min'},
 { slug: 'shawarma-viande', name: 'Shawarma viande', category: 'Shawarma', price: 38, gradient: 'from-emerald-800 to-stone-950', description: "Bœuf mariné au vinaigre et aux épices, oignons au sumac et tahini. Plus corsé, plus parfumé.", ingredients: ['Pain saj','Bœuf mariné','Oignons au sumac','Tahini','Persil'], allergens: ['Gluten','Sésame'], sauce: 'Tahini', spice: 1, kcal: '610 kcal', time: '4 min'},
 { slug: 'shawarma-arabi', name: 'Shawarma arabi', category: 'Shawarma', price: 55, gradient: 'from-green-600 to-emerald-950', description: "Le shawarma toasté puis coupé en bouchées, servi avec frites, toum et cornichons. À partager… ou pas.", ingredients: ['Shawarma toasté en bouchées','Frites','Toum','Cornichons','Salade de chou'], allergens: ['Gluten'], sauce: 'Toum', spice: 0, kcal: '890 kcal', time: '6 min'},
 { slug: 'assiette-doner', name: 'Assiette döner', category: 'Assiettes', price: 60, gradient: 'from-red-800 to-stone-950', description: "Une assiette complète : viande à la broche, riz ou frites, salade fraîche et sauce.", ingredients: ['Viande à la broche','Riz ou frites','Salade','Pain','Sauce au choix'], allergens: ['Gluten','Lait'], sauce: 'Blanche', spice: 0, kcal: '880 kcal', time: '6 min'},
 { slug: 'assiette-shawarma', name: 'Assiette shawarma', category: 'Assiettes', price: 60, gradient: 'from-green-800 to-stone-950', description: "Poulet shawarma, frites, houmous et salade, avec du pain pour saucer.", ingredients: ['Poulet shawarma','Frites','Houmous','Salade','Pain'], allergens: ['Gluten','Sésame'], sauce: 'Toum', spice: 0, kcal: '860 kcal', time: '6 min'},
 { slug: 'assiette-mix-time', image: 'le-mix-time', name: 'Assiette Mix\u00a0Time', category: 'Assiettes', price: 70, gradient: 'from-yellow-600 to-red-950', description: "Les deux viandes dans la même assiette, avec notre trio de sauces. La meilleure façon de découvrir la maison.", ingredients: ['Döner','Shawarma poulet','Frites ou riz','Salade','Trio de sauces'], allergens: ['Gluten','Lait','Sésame'], sauce: 'Les trois', spice: 1, kcal: '1 050 kcal', time: '7 min'},
 { slug: 'frites', name: 'Frites', category: 'Extras', price: 15, gradient: 'from-yellow-500 to-amber-900', description: "Coupées épaisses, croustillantes, salées juste ce qu'il faut. Avec la sauce de votre choix.", ingredients: ['Pommes de terre','Sel','Sauce au choix'], allergens: [], sauce: 'Au choix', spice: 0, kcal: '380 kcal', time: '3 min', vegetarian: true},
 { slug: 'falafel', name: 'Falafel (6\u00a0pièces)', category: 'Extras', price: 20, gradient: 'from-lime-700 to-stone-950', description: "Pois chiches, herbes fraîches et épices, frits minute. Servis avec du tahini.", ingredients: ['Pois chiches','Persil, coriandre','Cumin','Tahini'], allergens: ['Sésame'], sauce: 'Tahini', spice: 0, kcal: '330 kcal', time: '4 min', vegetarian: true},
 { slug: 'houmous', name: 'Houmous', category: 'Extras', price: 15, gradient: 'from-amber-300 to-amber-900', description: "Crème de pois chiches au tahini et au citron, filet d'huile d'olive et paprika.", ingredients: ['Pois chiches','Tahini','Citron','Huile d’olive'], allergens: ['Sésame'], sauce: '—', spice: 0, kcal: '250 kcal', time: '1 min', vegetarian: true},
 { slug: 'boisson', name: 'Boisson', category: 'Extras', price: 10, gradient: 'from-sky-600 to-stone-950', description: "Sodas, eau ou ayran bien frais pour accompagner votre repas.", ingredients: ['Soda 33 cl','Eau','Ayran'], allergens: ['Lait (ayran)'], sauce: '—', spice: 0, kcal: '—', time: '—', vegetarian: true}
]
