// Échelle de Fitzpatrick adaptée pour peaux foncées (focus IV-VI)
export enum FitzpatrickType {
  TYPE_I = '1',
  TYPE_II = '2',
  TYPE_III = '3',
  TYPE_IV = '4',  // Méditerranéen, Latino, Asiatique
  TYPE_V = '5',   // Moyen-Orient, Latino foncé, Indien
  TYPE_VI = '6',  // Africain, Afro-Caribéen
}

// Classification André Walker pour cheveux (focus 3-4)
export enum HairType {
  TYPE_1A = '1A', // Raides fins
  TYPE_1B = '1B', // Raides moyens
  TYPE_1C = '1C', // Raides épais
  TYPE_2A = '2A', // Ondulés fins
  TYPE_2B = '2B', // Ondulés moyens
  TYPE_2C = '2C', // Ondulés épais
  TYPE_3A = '3A', // Bouclés larges
  TYPE_3B = '3B', // Bouclés moyens
  TYPE_3C = '3C', // Bouclés serrés
  TYPE_4A = '4A', // Crépus en S
  TYPE_4B = '4B', // Crépus en Z
  TYPE_4C = '4C', // Crépus très serrés
}

// Problématiques peau spécifiques climat tropical
export enum SkinConcern {
  HYPERPIGMENTATION = 'hyperpigmentation',
  ACNE = 'acne',
  DRYNESS = 'dryness',
  OILINESS = 'oiliness',
  SENSITIVITY = 'sensitivity',
  DARK_SPOTS = 'dark_spots',
  UNEVEN_TONE = 'uneven_tone',
  REDNESS = 'redness',
  LARGE_PORES = 'large_pores',
  FINE_LINES = 'fine_lines',
}

// Problématiques cheveux
export enum HairConcern {
  DRYNESS = 'dryness',
  BREAKAGE = 'breakage',
  FRIZZ = 'frizz',
  LACK_OF_DEFINITION = 'lack_of_definition',
  SCALP_ISSUES = 'scalp_issues',
  SLOW_GROWTH = 'slow_growth',
  THINNING = 'thinning',
  DANDRUFF = 'dandruff',
}

// Conditions climatiques
export enum ClimateType {
  TROPICAL_HUMID = 'tropical_humid',      // Guyane, Caraïbes
  TROPICAL_DRY = 'tropical_dry',          // Saison sèche
  TEMPERATE = 'temperate',
  ARID = 'arid',
}

// Budget utilisateur
export enum BudgetRange {
  LOW = 'low',        // < 30€/mois
  MEDIUM = 'medium',  // 30-70€/mois
  HIGH = 'high',      // > 70€/mois
}

// Préférences produits
export enum ProductPreference {
  NATURAL = 'natural',
  VEGAN = 'vegan',
  ORGANIC = 'organic',
  CRUELTY_FREE = 'cruelty_free',
  NO_PREFERENCE = 'no_preference',
}

// Question du quiz
export interface QuizQuestion {
  id: string;
  type: 'single' | 'multiple' | 'scale';
  category: 'skin' | 'hair' | 'lifestyle' | 'preferences';
  question: string;
  options: QuizOption[];
  required: boolean;
}

export interface QuizOption {
  id: string;
  label: string;
  value: string;
  image?: string;
  description?: string;
}

// Réponses utilisateur
export interface QuizAnswers {
  skinType?: FitzpatrickType;
  skinConcerns: SkinConcern[];
  hairType?: HairType;
  hairConcerns: HairConcern[];
  climate: ClimateType;
  budget: BudgetRange;
  preferences: ProductPreference[];
  age?: number;
  lifestyle?: {
    sunExposure: 'low' | 'medium' | 'high';
    exerciseFrequency: 'rarely' | 'sometimes' | 'often';
    sleepQuality: 'poor' | 'average' | 'good';
  };
}

// Produit recommandé
export interface Product {
  id: string;
  name: string;
  brand: string;
  category: 'cleanser' | 'moisturizer' | 'serum' | 'sunscreen' | 'treatment' | 'hair_care';
  description: string;
  price: number;
  currency: string;
  affiliateUrl?: string;
  imageUrl?: string;
  suitableFor: {
    skinTypes?: FitzpatrickType[];
    hairTypes?: HairType[];
    concerns?: (SkinConcern | HairConcern)[];
  };
  ingredients?: string[];
  isNatural?: boolean;
  isLocal?: boolean; // Produit disponible localement (Antilles-Guyane)
}

// Routine recommandée
export interface Routine {
  period: 'morning' | 'evening' | 'weekly';
  steps: RoutineStep[];
}

export interface RoutineStep {
  order: number;
  name: string;
  description: string;
  products: Product[];
  frequency?: string;
  tips?: string[];
}

// Conseil nutrition
export interface NutritionAdvice {
  category: 'hydration' | 'vitamins' | 'minerals' | 'antioxidants';
  title: string;
  description: string;
  foods: {
    name: string;
    benefit: string;
    isLocalTropical?: boolean; // Fruits tropicaux disponibles localement
  }[];
}

// Résultat complet de l'analyse
export interface AnalysisResult {
  profile: QuizAnswers;
  skinAnalysis: {
    type: FitzpatrickType;
    concerns: SkinConcern[];
    recommendations: string[];
  };
  hairAnalysis?: {
    type: HairType;
    concerns: HairConcern[];
    recommendations: string[];
  };
  routines: {
    morning: Routine;
    evening: Routine;
    weekly?: Routine;
  };
  topProducts: Product[];
  nutritionAdvice: NutritionAdvice[];
  warnings?: string[]; // Alertes spécifiques (ex: consulter dermato)
}

// Navigation types
export type RootStackParamList = {
  Welcome: undefined;
  Quiz: undefined;
  Results: { result: AnalysisResult };
  Profile: undefined;
  ProductDetails: { product: Product };
};
