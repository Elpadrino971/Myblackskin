import {
  QuizAnswers,
  AnalysisResult,
  Routine,
  NutritionAdvice,
  SkinConcern,
  HairConcern,
  BudgetRange,
  ClimateType,
  FitzpatrickType,
} from '../types';
import { getRecommendedProducts } from '../data/products';

// Générateur de recommandations basé sur le quiz
export function generateRecommendations(answers: QuizAnswers): AnalysisResult {
  const maxPrice = getMaxPriceFromBudget(answers.budget);

  // Récupérer les produits recommandés
  const recommendedProducts = getRecommendedProducts(
    answers.skinType,
    answers.hairType,
    answers.skinConcerns,
    answers.hairConcerns,
    maxPrice
  );

  // Générer les analyses
  const skinAnalysis = generateSkinAnalysis(answers);
  const hairAnalysis = answers.hairType ? generateHairAnalysis(answers) : undefined;

  // Générer les routines
  const routines = generateRoutines(answers, recommendedProducts);

  // Conseils nutrition
  const nutritionAdvice = generateNutritionAdvice(answers);

  // Alertes spécifiques
  const warnings = generateWarnings(answers);

  return {
    profile: answers,
    skinAnalysis,
    hairAnalysis,
    routines,
    topProducts: recommendedProducts.slice(0, 8), // Top 8 produits
    nutritionAdvice,
    warnings,
  };
}

// Analyse de la peau
function generateSkinAnalysis(answers: QuizAnswers) {
  const recommendations: string[] = [];

  // Recommandations basées sur le type de peau
  if (answers.skinType === FitzpatrickType.TYPE_VI) {
    recommendations.push(
      'Protection solaire quotidienne essentielle même avec peau foncée (risque hyperpigmentation)',
      'Privilégier des formules sans effet blanc ou traces grises'
    );
  }

  // Recommandations basées sur les préoccupations
  if (answers.skinConcerns.includes(SkinConcern.HYPERPIGMENTATION)) {
    recommendations.push(
      'Utiliser des actifs éclaircissants doux : niacinamide, vitamine C, alpha-arbutine',
      'Éviter les produits irritants qui peuvent aggraver les taches post-inflammatoires',
      'La patience est clé : résultats visibles après 8-12 semaines minimum'
    );
  }

  if (answers.skinConcerns.includes(SkinConcern.ACNE)) {
    recommendations.push(
      'Nettoyer 2x/jour sans décaper (éviter les savons agressifs)',
      'Acide salicylique ou acide azélaïque pour prévenir marques post-acné',
      'Ne jamais percer les boutons (risque cicatrices foncées sur peaux pigmentées)'
    );
  }

  if (answers.climate === ClimateType.TROPICAL_HUMID) {
    recommendations.push(
      'Privilégier les textures légères (gels, lotions) qui ne graissent pas',
      'Routine minimaliste matin : nettoyage léger + hydratant SPF',
      'Brumiser de l\'eau thermale pour rafraîchir sans surcharger'
    );
  }

  if (answers.skinConcerns.includes(SkinConcern.OILINESS)) {
    recommendations.push(
      'Hydratation légère OBLIGATOIRE même pour peaux grasses',
      'Matifier avec des poudres minérales plutôt que des produits occlusifs',
      'Nettoyage doux : trop décaper = surproduction de sébum'
    );
  }

  return {
    type: answers.skinType!,
    concerns: answers.skinConcerns,
    recommendations,
  };
}

// Analyse des cheveux
function generateHairAnalysis(answers: QuizAnswers) {
  const recommendations: string[] = [];

  // Recommandations générales cheveux crépus/bouclés
  if (answers.hairType?.startsWith('4')) {
    recommendations.push(
      'Hydratation INTENSIVE : vos cheveux sont naturellement très secs',
      'Méthode LOC (Liquid-Oil-Cream) pour sceller l\'hydratation',
      'Éviter les shampooings fréquents (1x/semaine max), privilégier co-wash',
      'Protéger la nuit avec bonnet satin ou taie d\'oreiller satin'
    );
  }

  if (answers.hairConcerns.includes(HairConcern.BREAKAGE)) {
    recommendations.push(
      'Démêler UNIQUEMENT sur cheveux mouillés avec beaucoup de conditionneur',
      'Couper les pointes tous les 3 mois (même quelques mm)',
      'Éviter la chaleur excessive et les coiffures trop serrées'
    );
  }

  if (answers.hairConcerns.includes(HairConcern.LACK_OF_DEFINITION)) {
    recommendations.push(
      'Appliquer les produits sur cheveux très mouillés (technique "soaking wet")',
      'Méthode "scrunching" pour former les boucles',
      'Gel ou crème coiffante pour fixer la définition'
    );
  }

  if (answers.climate === ClimateType.TROPICAL_HUMID) {
    recommendations.push(
      'Humidité tropicale = avantage pour hydratation naturelle',
      'Utiliser des produits anti-humidity pour contrôler frisottis',
      'Protéger du soleil intense (huiles avec SPF, chapeaux)'
    );
  }

  return {
    type: answers.hairType!,
    concerns: answers.hairConcerns,
    recommendations,
  };
}

// Génération des routines
function generateRoutines(answers: QuizAnswers, products: any[]): any {
  const skinProducts = products.filter(p => p.category !== 'hair_care');
  const hairProducts = products.filter(p => p.category === 'hair_care');

  // Routine matin (peau)
  const morningRoutine: Routine = {
    period: 'morning',
    steps: [
      {
        order: 1,
        name: 'Nettoyage',
        description: 'Nettoyer le visage à l\'eau tiède',
        products: skinProducts.filter(p => p.category === 'cleanser'),
        tips: ['Éviter l\'eau trop chaude qui assèche', 'Masser doucement 30 secondes'],
      },
      {
        order: 2,
        name: 'Sérum/Traitement',
        description: 'Appliquer sur peau humide',
        products: skinProducts.filter(p => p.category === 'serum' || p.category === 'treatment'),
        tips: ['Quelques gouttes suffisent', 'Tapoter pour faire pénétrer'],
      },
      {
        order: 3,
        name: 'Hydratation + SPF',
        description: 'Crème hydratante avec protection solaire',
        products: skinProducts.filter(p => p.category === 'moisturizer' || p.category === 'sunscreen'),
        frequency: 'Tous les jours SANS EXCEPTION',
        tips: ['SPF 30 minimum même par temps nuageux', 'Réappliquer toutes les 2h si exposition'],
      },
    ],
  };

  // Routine soir (peau)
  const eveningRoutine: Routine = {
    period: 'evening',
    steps: [
      {
        order: 1,
        name: 'Double nettoyage',
        description: 'Enlever maquillage/SPF puis nettoyer',
        products: skinProducts.filter(p => p.category === 'cleanser'),
        tips: ['Huile démaquillante d\'abord si maquillage', 'Puis nettoyant doux'],
      },
      {
        order: 2,
        name: 'Sérum actif',
        description: 'Soin ciblé anti-taches ou anti-acné',
        products: skinProducts.filter(p => p.category === 'serum' || p.category === 'treatment'),
        tips: ['Les actifs agissent mieux la nuit', 'Introduire progressivement (3x/semaine puis quotidien)'],
      },
      {
        order: 3,
        name: 'Hydratation nuit',
        description: 'Crème ou huile nourrissante',
        products: skinProducts.filter(p => p.category === 'moisturizer'),
        tips: ['Texture plus riche que le matin OK', 'Masser en mouvements ascendants'],
      },
    ],
  };

  // Routine cheveux (hebdomadaire)
  const weeklyRoutine: Routine = {
    period: 'weekly',
    steps: [
      {
        order: 1,
        name: 'Shampooing',
        description: 'Laver le cuir chevelu en douceur',
        products: hairProducts,
        frequency: '1-2x par semaine max',
        tips: [
          'Masser le cuir chevelu, pas les longueurs',
          'Eau tiède, rinçage final à l\'eau froide pour refermer les cuticules',
        ],
      },
      {
        order: 2,
        name: 'Masque profond',
        description: 'Nutrition intensive sous chaleur',
        products: hairProducts.filter(p => p.name.toLowerCase().includes('masque')),
        frequency: '1x par semaine',
        tips: [
          'Appliquer généreusement sur cheveux humides',
          'Laisser poser 30min sous bonnet chauffant ou serviette chaude',
        ],
      },
      {
        order: 3,
        name: 'Leave-in + Coiffage',
        description: 'Hydrater et définir',
        products: hairProducts.filter(p => p.name.toLowerCase().includes('leave-in') || p.name.toLowerCase().includes('gel')),
        frequency: 'À chaque lavage',
        tips: [
          'Appliquer sur cheveux très mouillés',
          'Technique "praying hands" puis scrunching',
          'Laisser sécher à l\'air ou diffuseur basse température',
        ],
      },
    ],
  };

  return {
    morning: morningRoutine,
    evening: eveningRoutine,
    weekly: weeklyRoutine,
  };
}

// Conseils nutrition
function generateNutritionAdvice(answers: QuizAnswers): NutritionAdvice[] {
  const advice: NutritionAdvice[] = [];

  // Hydratation
  advice.push({
    category: 'hydration',
    title: 'Hydratation de l\'intérieur',
    description: 'L\'eau est le premier soin beauté, surtout en climat tropical',
    foods: [
      {
        name: 'Eau de coco',
        benefit: 'Réhydrate et apporte des électrolytes',
        isLocalTropical: true,
      },
      {
        name: 'Concombre',
        benefit: 'Riche en eau, effet détox',
        isLocalTropical: true,
      },
      {
        name: 'Pastèque',
        benefit: '92% d\'eau + lycopène antioxydant',
        isLocalTropical: true,
      },
    ],
  });

  // Antioxydants pour peau
  if (answers.skinConcerns.includes(SkinConcern.HYPERPIGMENTATION) ||
      answers.skinConcerns.includes(SkinConcern.UNEVEN_TONE)) {
    advice.push({
      category: 'antioxidants',
      title: 'Antioxydants anti-taches',
      description: 'Protègent contre les dommages et éclaircissent le teint',
      foods: [
        {
          name: 'Papaye',
          benefit: 'Vitamine C + enzymes exfoliantes naturelles',
          isLocalTropical: true,
        },
        {
          name: 'Mangue',
          benefit: 'Bêta-carotène pour éclat du teint',
          isLocalTropical: true,
        },
        {
          name: 'Goyave',
          benefit: '4x plus de vitamine C que l\'orange',
          isLocalTropical: true,
        },
        {
          name: 'Açaï',
          benefit: 'Super antioxydant, anti-âge puissant',
          isLocalTropical: true,
        },
      ],
    });
  }

  // Oméga-3 pour cheveux
  if (answers.hairConcerns.includes(HairConcern.DRYNESS) ||
      answers.hairConcerns.includes(HairConcern.BREAKAGE)) {
    advice.push({
      category: 'vitamins',
      title: 'Nutrition pour cheveux forts',
      description: 'Renforcer de l\'intérieur',
      foods: [
        {
          name: 'Avocat',
          benefit: 'Graisses saines + vitamine E',
          isLocalTropical: true,
        },
        {
          name: 'Noix du Brésil',
          benefit: 'Sélénium pour cuir chevelu sain',
        },
        {
          name: 'Poissons gras',
          benefit: 'Oméga-3 anti-casse',
        },
        {
          name: 'Œufs',
          benefit: 'Biotine + protéines pour pousse',
        },
      ],
    });
  }

  return advice;
}

// Alertes et warnings
function generateWarnings(answers: QuizAnswers): string[] {
  const warnings: string[] = [];

  // Cas nécessitant consultation dermato
  if (answers.skinConcerns.includes(SkinConcern.ACNE) &&
      answers.skinConcerns.includes(SkinConcern.HYPERPIGMENTATION)) {
    warnings.push(
      '⚠️ Pour les cas d\'acné sévère avec hyperpigmentation importante, consultez un dermatologue spécialisé en peaux pigmentées.'
    );
  }

  // Rappel SPF
  if (answers.climate === ClimateType.TROPICAL_HUMID ||
      answers.lifestyle?.sunExposure === 'high') {
    warnings.push(
      '☀️ SPF QUOTIDIEN NON NÉGOCIABLE : Les peaux foncées sont protégées contre les coups de soleil mais PAS contre l\'hyperpigmentation et le vieillissement.'
    );
  }

  // Produits à éviter
  if (answers.skinType === FitzpatrickType.TYPE_VI) {
    warnings.push(
      '🚫 Éviter : hydroquinone forte (risque ochronose), gommages agressifs, produits parfumés irritants.'
    );
  }

  return warnings;
}

// Helper: Budget max par produit
function getMaxPriceFromBudget(budget: BudgetRange): number {
  switch (budget) {
    case BudgetRange.LOW:
      return 15; // Produits à max 15€
    case BudgetRange.MEDIUM:
      return 35; // Produits à max 35€
    case BudgetRange.HIGH:
      return 100; // Pas de limite stricte
    default:
      return 25;
  }
}
