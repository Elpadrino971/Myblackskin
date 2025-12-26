import {
  QuizQuestion,
  FitzpatrickType,
  HairType,
  SkinConcern,
  HairConcern,
  ClimateType,
  BudgetRange,
  ProductPreference,
} from '../types';

export const quizQuestions: QuizQuestion[] = [
  // SECTION 1: TYPE DE PEAU (Fitzpatrick)
  {
    id: 'skin_tone',
    type: 'single',
    category: 'skin',
    question: 'Quelle est la couleur naturelle de votre peau ?',
    required: true,
    options: [
      {
        id: 'type_4',
        label: 'Peau mate',
        value: FitzpatrickType.TYPE_IV,
        description: 'Bronze facilement, rarement de coups de soleil',
      },
      {
        id: 'type_5',
        label: 'Peau brun clair',
        value: FitzpatrickType.TYPE_V,
        description: 'Peau naturellement brune, bronze très facilement',
      },
      {
        id: 'type_6',
        label: 'Peau noire/très foncée',
        value: FitzpatrickType.TYPE_VI,
        description: 'Peau noire, jamais de coups de soleil',
      },
    ],
  },

  // SECTION 2: PRÉOCCUPATIONS PEAU
  {
    id: 'skin_concerns',
    type: 'multiple',
    category: 'skin',
    question: 'Quelles sont vos préoccupations concernant votre peau ? (Plusieurs choix possibles)',
    required: true,
    options: [
      {
        id: 'hyperpigmentation',
        label: 'Hyperpigmentation/Taches sombres',
        value: SkinConcern.HYPERPIGMENTATION,
        description: 'Zones plus foncées, marques post-acné',
      },
      {
        id: 'acne',
        label: 'Acné/Boutons',
        value: SkinConcern.ACNE,
        description: 'Points noirs, boutons inflammatoires',
      },
      {
        id: 'dryness',
        label: 'Sécheresse',
        value: SkinConcern.DRYNESS,
        description: 'Peau qui tiraille, desquamation',
      },
      {
        id: 'oiliness',
        label: 'Peau grasse/Brillance',
        value: SkinConcern.OILINESS,
        description: 'Zone T brillante, excès de sébum',
      },
      {
        id: 'uneven_tone',
        label: 'Teint irrégulier',
        value: SkinConcern.UNEVEN_TONE,
        description: 'Différences de pigmentation',
      },
      {
        id: 'dark_spots',
        label: 'Taches brunes/Melasma',
        value: SkinConcern.DARK_SPOTS,
        description: 'Taches foncées persistantes',
      },
      {
        id: 'sensitivity',
        label: 'Sensibilité/Irritations',
        value: SkinConcern.SENSITIVITY,
        description: 'Réactions aux produits, rougeurs',
      },
      {
        id: 'large_pores',
        label: 'Pores dilatés',
        value: SkinConcern.LARGE_PORES,
      },
    ],
  },

  // SECTION 3: TYPE DE CHEVEUX
  {
    id: 'hair_type',
    type: 'single',
    category: 'hair',
    question: 'Quel est votre type de cheveux ?',
    required: true,
    options: [
      {
        id: 'type_2c',
        label: '2C - Ondulés épais',
        value: HairType.TYPE_2C,
        description: 'Ondulations en forme de S, volume',
      },
      {
        id: 'type_3a',
        label: '3A - Bouclés larges',
        value: HairType.TYPE_3A,
        description: 'Boucles souples et définies',
      },
      {
        id: 'type_3b',
        label: '3B - Bouclés moyens',
        value: HairType.TYPE_3B,
        description: 'Boucles ressort bien définies',
      },
      {
        id: 'type_3c',
        label: '3C - Bouclés serrés',
        value: HairType.TYPE_3C,
        description: 'Boucles très serrées, volume',
      },
      {
        id: 'type_4a',
        label: '4A - Crépus en S',
        value: HairType.TYPE_4A,
        description: 'Pattern en S serré, bonne définition',
      },
      {
        id: 'type_4b',
        label: '4B - Crépus en Z',
        value: HairType.TYPE_4B,
        description: 'Pattern en zigzag, fragile',
      },
      {
        id: 'type_4c',
        label: '4C - Crépus très serrés',
        value: HairType.TYPE_4C,
        description: 'Très peu de définition, très fragile',
      },
    ],
  },

  // SECTION 4: PRÉOCCUPATIONS CHEVEUX
  {
    id: 'hair_concerns',
    type: 'multiple',
    category: 'hair',
    question: 'Quelles sont vos préoccupations concernant vos cheveux ?',
    required: true,
    options: [
      {
        id: 'dryness',
        label: 'Sécheresse',
        value: HairConcern.DRYNESS,
        description: 'Cheveux rêches, manque d\'hydratation',
      },
      {
        id: 'breakage',
        label: 'Casse/Fragilité',
        value: HairConcern.BREAKAGE,
        description: 'Cheveux qui cassent facilement',
      },
      {
        id: 'frizz',
        label: 'Frisottis',
        value: HairConcern.FRIZZ,
        description: 'Cheveux indisciplinés, gonflent',
      },
      {
        id: 'definition',
        label: 'Manque de définition',
        value: HairConcern.LACK_OF_DEFINITION,
        description: 'Boucles pas bien formées',
      },
      {
        id: 'scalp',
        label: 'Problèmes de cuir chevelu',
        value: HairConcern.SCALP_ISSUES,
        description: 'Démangeaisons, irritations',
      },
      {
        id: 'growth',
        label: 'Pousse lente',
        value: HairConcern.SLOW_GROWTH,
      },
      {
        id: 'dandruff',
        label: 'Pellicules',
        value: HairConcern.DANDRUFF,
      },
    ],
  },

  // SECTION 5: CLIMAT
  {
    id: 'climate',
    type: 'single',
    category: 'lifestyle',
    question: 'Dans quel type de climat vivez-vous ?',
    required: true,
    options: [
      {
        id: 'tropical_humid',
        label: 'Tropical humide',
        value: ClimateType.TROPICAL_HUMID,
        description: 'Guyane, Martinique, Guadeloupe, Réunion...',
      },
      {
        id: 'tropical_dry',
        label: 'Tropical sec',
        value: ClimateType.TROPICAL_DRY,
        description: 'Saison sèche, chaleur sans humidité',
      },
      {
        id: 'temperate',
        label: 'Tempéré',
        value: ClimateType.TEMPERATE,
        description: 'Europe, Amérique du Nord',
      },
      {
        id: 'arid',
        label: 'Aride/Sec',
        value: ClimateType.ARID,
        description: 'Moyen-Orient, Afrique du Nord',
      },
    ],
  },

  // SECTION 6: EXPOSITION SOLEIL
  {
    id: 'sun_exposure',
    type: 'single',
    category: 'lifestyle',
    question: 'Quelle est votre exposition quotidienne au soleil ?',
    required: true,
    options: [
      {
        id: 'low',
        label: 'Faible',
        value: 'low',
        description: 'Principalement à l\'intérieur',
      },
      {
        id: 'medium',
        label: 'Moyenne',
        value: 'medium',
        description: 'Quelques heures par jour',
      },
      {
        id: 'high',
        label: 'Élevée',
        value: 'high',
        description: 'Plusieurs heures en extérieur',
      },
    ],
  },

  // SECTION 7: BUDGET
  {
    id: 'budget',
    type: 'single',
    category: 'preferences',
    question: 'Quel est votre budget mensuel pour les soins beauté ?',
    required: true,
    options: [
      {
        id: 'low',
        label: 'Moins de 30€/mois',
        value: BudgetRange.LOW,
      },
      {
        id: 'medium',
        label: '30€ - 70€/mois',
        value: BudgetRange.MEDIUM,
      },
      {
        id: 'high',
        label: 'Plus de 70€/mois',
        value: BudgetRange.HIGH,
      },
    ],
  },

  // SECTION 8: PRÉFÉRENCES PRODUITS
  {
    id: 'preferences',
    type: 'multiple',
    category: 'preferences',
    question: 'Quelles sont vos préférences pour les produits ?',
    required: false,
    options: [
      {
        id: 'natural',
        label: 'Naturel',
        value: ProductPreference.NATURAL,
        description: 'Ingrédients d\'origine naturelle',
      },
      {
        id: 'vegan',
        label: 'Végan',
        value: ProductPreference.VEGAN,
        description: 'Sans ingrédients d\'origine animale',
      },
      {
        id: 'organic',
        label: 'Bio',
        value: ProductPreference.ORGANIC,
        description: 'Certifié biologique',
      },
      {
        id: 'cruelty_free',
        label: 'Non testé sur les animaux',
        value: ProductPreference.CRUELTY_FREE,
      },
      {
        id: 'no_pref',
        label: 'Pas de préférence',
        value: ProductPreference.NO_PREFERENCE,
      },
    ],
  },
];
