import { Product, FitzpatrickType, HairType, SkinConcern, HairConcern } from '../types';

// Base de produits recommandés (focus peaux métissées et climat tropical)
export const productsDatabase: Product[] = [
  // NETTOYANTS
  {
    id: 'cleanser_1',
    name: 'Gel Nettoyant Doux',
    brand: 'CeraVe',
    category: 'cleanser',
    description: 'Nettoyant sans savon, respecte le pH naturel des peaux foncées',
    price: 12.99,
    currency: 'EUR',
    suitableFor: {
      skinTypes: [FitzpatrickType.TYPE_IV, FitzpatrickType.TYPE_V, FitzpatrickType.TYPE_VI],
      concerns: [SkinConcern.ACNE, SkinConcern.OILINESS, SkinConcern.SENSITIVITY],
    },
    ingredients: ['Céramides', 'Niacinamide', 'Acide Hyaluronique'],
    isNatural: false,
  },
  {
    id: 'cleanser_2',
    name: 'Huile Nettoyante Naturelle',
    brand: 'The Ordinary',
    category: 'cleanser',
    description: 'Élimine le maquillage et impuretés sans assécher',
    price: 8.50,
    currency: 'EUR',
    suitableFor: {
      skinTypes: [FitzpatrickType.TYPE_IV, FitzpatrickType.TYPE_V, FitzpatrickType.TYPE_VI],
      concerns: [SkinConcern.DRYNESS, SkinConcern.SENSITIVITY],
    },
    isNatural: true,
  },

  // HYDRATANTS
  {
    id: 'moisturizer_1',
    name: 'Crème Hydratante Légère SPF 30',
    brand: 'Black Girl Sunscreen',
    category: 'moisturizer',
    description: 'Hydratation + protection solaire, pas d\'effet blanc sur peaux foncées',
    price: 18.99,
    currency: 'EUR',
    suitableFor: {
      skinTypes: [FitzpatrickType.TYPE_IV, FitzpatrickType.TYPE_V, FitzpatrickType.TYPE_VI],
      concerns: [SkinConcern.DRYNESS],
    },
  },
  {
    id: 'moisturizer_2',
    name: 'Gel Hydratant Matifiant',
    brand: 'La Roche-Posay',
    category: 'moisturizer',
    description: 'Parfait pour climat tropical humide, contrôle la brillance',
    price: 16.50,
    currency: 'EUR',
    suitableFor: {
      skinTypes: [FitzpatrickType.TYPE_IV, FitzpatrickType.TYPE_V, FitzpatrickType.TYPE_VI],
      concerns: [SkinConcern.OILINESS, SkinConcern.LARGE_PORES],
    },
  },

  // SÉRUMS ANTI-TACHES
  {
    id: 'serum_1',
    name: 'Sérum Vitamine C + Niacinamide',
    brand: 'Fenty Skin',
    category: 'serum',
    description: 'Unifie le teint, réduit l\'hyperpigmentation post-inflammatoire',
    price: 34.00,
    currency: 'EUR',
    suitableFor: {
      skinTypes: [FitzpatrickType.TYPE_IV, FitzpatrickType.TYPE_V, FitzpatrickType.TYPE_VI],
      concerns: [SkinConcern.HYPERPIGMENTATION, SkinConcern.DARK_SPOTS, SkinConcern.UNEVEN_TONE],
    },
  },
  {
    id: 'serum_2',
    name: 'Sérum Alpha Arbutine 2%',
    brand: 'The Ordinary',
    category: 'serum',
    description: 'Éclaircit les taches pigmentaires en douceur',
    price: 9.90,
    currency: 'EUR',
    suitableFor: {
      skinTypes: [FitzpatrickType.TYPE_IV, FitzpatrickType.TYPE_V, FitzpatrickType.TYPE_VI],
      concerns: [SkinConcern.HYPERPIGMENTATION, SkinConcern.DARK_SPOTS],
    },
    isNatural: true,
  },

  // TRAITEMENTS ACNÉ
  {
    id: 'treatment_1',
    name: 'Gel Acide Azélaïque 10%',
    brand: 'Paula\'s Choice',
    category: 'treatment',
    description: 'Traite l\'acné et réduit les marques post-inflammatoires',
    price: 28.00,
    currency: 'EUR',
    suitableFor: {
      skinTypes: [FitzpatrickType.TYPE_IV, FitzpatrickType.TYPE_V, FitzpatrickType.TYPE_VI],
      concerns: [SkinConcern.ACNE, SkinConcern.HYPERPIGMENTATION],
    },
  },

  // PROTECTION SOLAIRE
  {
    id: 'sunscreen_1',
    name: 'SPF 50 Invisible',
    brand: 'Unseen Sunscreen - Supergoop',
    category: 'sunscreen',
    description: 'Protection invisible pour toutes carnations, parfait climat tropical',
    price: 32.00,
    currency: 'EUR',
    suitableFor: {
      skinTypes: [FitzpatrickType.TYPE_IV, FitzpatrickType.TYPE_V, FitzpatrickType.TYPE_VI],
    },
  },

  // CHEVEUX - HYDRATATION
  {
    id: 'hair_1',
    name: 'Leave-In Hydratant',
    brand: 'Cantu',
    category: 'hair_care',
    description: 'Hydrate et définit les boucles, idéal types 3-4',
    price: 6.99,
    currency: 'EUR',
    suitableFor: {
      hairTypes: [HairType.TYPE_3A, HairType.TYPE_3B, HairType.TYPE_3C, HairType.TYPE_4A, HairType.TYPE_4B, HairType.TYPE_4C],
      concerns: [HairConcern.DRYNESS, HairConcern.FRIZZ, HairConcern.LACK_OF_DEFINITION],
    },
    isNatural: true,
    isLocal: true, // Disponible en Guyane/Antilles
  },
  {
    id: 'hair_2',
    name: 'Masque Karité & Huile Coco',
    brand: 'SheaMoisture',
    category: 'hair_care',
    description: 'Nutrition profonde pour cheveux crépus secs',
    price: 13.99,
    currency: 'EUR',
    suitableFor: {
      hairTypes: [HairType.TYPE_4A, HairType.TYPE_4B, HairType.TYPE_4C],
      concerns: [HairConcern.DRYNESS, HairConcern.BREAKAGE],
    },
    isNatural: true,
    isLocal: true,
  },
  {
    id: 'hair_3',
    name: 'Gel Définition Boucles',
    brand: 'Eco Styler',
    category: 'hair_care',
    description: 'Définit les boucles sans effet carton, tenue longue durée',
    price: 5.50,
    currency: 'EUR',
    suitableFor: {
      hairTypes: [HairType.TYPE_3A, HairType.TYPE_3B, HairType.TYPE_3C, HairType.TYPE_4A],
      concerns: [HairConcern.LACK_OF_DEFINITION, HairConcern.FRIZZ],
    },
    isLocal: true,
  },
  {
    id: 'hair_4',
    name: 'Huile Ricin Jamaïcain Bio',
    brand: 'Jamaican Mango & Lime',
    category: 'hair_care',
    description: 'Stimule la pousse, renforce les cheveux',
    price: 9.99,
    currency: 'EUR',
    suitableFor: {
      hairTypes: [HairType.TYPE_3A, HairType.TYPE_3B, HairType.TYPE_3C, HairType.TYPE_4A, HairType.TYPE_4B, HairType.TYPE_4C],
      concerns: [HairConcern.SLOW_GROWTH, HairConcern.BREAKAGE, HairConcern.THINNING],
    },
    isNatural: true,
    isLocal: true,
  },

  // PRODUITS NATURELS LOCAUX (exemple)
  {
    id: 'local_1',
    name: 'Gel Aloe Vera Pur',
    brand: 'Production Locale',
    category: 'treatment',
    description: 'Apaise, hydrate, cicatrisant naturel - cultivé en Guyane',
    price: 7.50,
    currency: 'EUR',
    suitableFor: {
      skinTypes: [FitzpatrickType.TYPE_IV, FitzpatrickType.TYPE_V, FitzpatrickType.TYPE_VI],
      concerns: [SkinConcern.SENSITIVITY, SkinConcern.HYPERPIGMENTATION, SkinConcern.ACNE],
    },
    isNatural: true,
    isLocal: true,
  },
];

// Fonction helper pour filtrer les produits par critères
export function getRecommendedProducts(
  skinType?: FitzpatrickType,
  hairType?: HairType,
  skinConcerns?: SkinConcern[],
  hairConcerns?: HairConcern[],
  maxPrice?: number
): Product[] {
  return productsDatabase.filter(product => {
    // Filtre par prix si spécifié
    if (maxPrice && product.price > maxPrice) return false;

    // Filtre par type de peau
    if (skinType && product.suitableFor.skinTypes) {
      if (!product.suitableFor.skinTypes.includes(skinType)) return false;
    }

    // Filtre par type de cheveux
    if (hairType && product.suitableFor.hairTypes) {
      if (!product.suitableFor.hairTypes.includes(hairType)) return false;
    }

    // Filtre par préoccupations peau
    if (skinConcerns && product.suitableFor.concerns) {
      const hasMatchingSkinConcern = skinConcerns.some(concern =>
        product.suitableFor.concerns?.includes(concern as any)
      );
      if (product.category !== 'hair_care' && !hasMatchingSkinConcern) return false;
    }

    // Filtre par préoccupations cheveux
    if (hairConcerns && product.suitableFor.concerns) {
      const hasMatchingHairConcern = hairConcerns.some(concern =>
        product.suitableFor.concerns?.includes(concern as any)
      );
      if (product.category === 'hair_care' && !hasMatchingHairConcern) return false;
    }

    return true;
  });
}
