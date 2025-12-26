# MyBlackSkin 🌺

Application mobile de recommandations beauté spécialisée pour **peaux métissées/noires** et **climat tropical** (Antilles-Guyane).

## 🎯 Concept

Une application qui propose des conseils beauté personnalisés basés sur :
- **Type de peau Fitzpatrick** (focus types IV-VI)
- **Type de cheveux** (classification André Walker 2C-4C)
- **Climat tropical** (humidité, soleil intense)
- **Problématiques spécifiques** (hyperpigmentation, cheveux crépus, etc.)

**Différenciation clé** : Pas d'IA photo hasardeuse, mais un **quiz intelligent** validé par des principes dermatologiques adaptés aux peaux foncées.

## 🚀 Fonctionnalités MVP

### ✅ Implémenté
- [x] Quiz diagnostic 8 questions (peau + cheveux + lifestyle)
- [x] Analyse personnalisée du profil
- [x] Routines matin/soir/hebdomadaire
- [x] Recommandations produits adaptés
- [x] Conseils nutrition avec fruits tropicaux
- [x] Focus peaux métissées et climat tropical
- [x] Interface moderne React Native

### 📋 À venir (Phase 2)
- [ ] Système de compte utilisateur (Supabase)
- [ ] Sauvegarde du profil et suivi évolution
- [ ] Affiliation produits Amazon + marques locales
- [ ] Monétisation freemium (4,99€/mois)
- [ ] Communauté et partage de routines
- [ ] Consultation dermatologue intégrée

## 🏗️ Architecture Technique

### Stack
- **Frontend** : React Native + Expo
- **Language** : TypeScript
- **Navigation** : React Navigation (Native Stack)
- **Storage** : AsyncStorage (local, Phase 1)
- **Backend** (Phase 2) : Next.js + Supabase

### Structure
```
mobile/
├── src/
│   ├── screens/          # Écrans principaux
│   │   ├── WelcomeScreen.tsx
│   │   ├── QuizScreen.tsx
│   │   └── ResultsScreen.tsx
│   ├── components/       # Composants réutilisables
│   ├── navigation/       # Configuration navigation
│   │   └── AppNavigator.tsx
│   ├── data/            # Données statiques
│   │   ├── quizQuestions.ts
│   │   └── products.ts
│   ├── utils/           # Logique métier
│   │   └── recommendationEngine.ts
│   ├── types/           # Types TypeScript
│   │   └── index.ts
│   └── constants/       # Constantes app
├── App.tsx
└── package.json
```

## 🎨 Design System

### Couleurs
- **Primary** : `#8B4789` (Violet)
- **Background** : `#FAFAFA` (Gris clair)
- **Text** : `#1A1A1A` (Noir)
- **Accent** : `#F0E6F0` (Violet clair)

### Typographie
- **Titres** : Bold, 20-36px
- **Body** : Regular, 14-16px
- **Captions** : 12-13px

## 📱 Installation & Lancement

### Prérequis
- Node.js 18+
- npm ou yarn
- Expo Go app (iOS/Android) pour test mobile

### Installation
```bash
cd mobile
npm install
```

### Démarrage
```bash
npm start
# Puis scanner le QR code avec Expo Go
```

### Build pour production (Phase 2)
```bash
npm run build:android
npm run build:ios
```

## 🧪 Logique de Recommandation

### Moteur d'analyse
Le fichier `recommendationEngine.ts` contient la logique qui :
1. Analyse les réponses du quiz
2. Filtre les produits adaptés au profil
3. Génère des routines personnalisées
4. Propose des conseils nutrition

### Critères de filtrage produits
- Type de peau Fitzpatrick
- Type de cheveux André Walker
- Préoccupations principales
- Budget mensuel
- Préférences (naturel, végan, etc.)
- Climat (tropical humide/sec)

### Exemples de recommandations

**Profil** : Peau type VI, hyperpigmentation, climat tropical
- ✅ SPF quotidien sans effet blanc
- ✅ Niacinamide + Vitamine C pour taches
- ✅ Textures légères (gels, lotions)
- ✅ Nutrition : papaye, mangue, goyave (vitamine C)

**Profil** : Cheveux 4C, sécheresse, casse
- ✅ Méthode LOC (Liquid-Oil-Cream)
- ✅ Co-wash (shampooing 1x/semaine max)
- ✅ Masques hydratants karité/coco
- ✅ Protection nuit (bonnet satin)

## 📊 Données Produits

### Marques incluses (exemples)
- **Peau** : CeraVe, The Ordinary, Fenty Skin, Black Girl Sunscreen
- **Cheveux** : Cantu, SheaMoisture, Eco Styler, Jamaican Mango & Lime
- **Local** : Produits Guyane/Antilles (Aloe Vera, huiles tropicales)

### Catégories
- Nettoyants
- Hydratants
- Sérums anti-taches
- Protection solaire
- Soins cheveux (leave-in, masques, gels)
- Produits naturels locaux

## 🌴 Différenciation Marché

### Problème résolu
Les applications beauté classiques sont calibrées pour peaux caucasiennes et ignorent :
- Spécificités peaux foncées (hyperpigmentation post-inflammatoire)
- Climat tropical (humidité, soleil intense)
- Cheveux texturés types 3-4
- Produits locaux disponibles en Antilles-Guyane

### Notre approche
- **Quiz expert** (pas IA photo imprécise)
- **Focus géographique** : Guyane, Martinique, Guadeloupe, Réunion
- **Expertise locale** : Produits adaptés climat + disponibilité locale
- **Validation dermato** : Recommandations basées sur principes scientifiques

## 💰 Modèle économique (Phase 2)

### Freemium
- **Gratuit** : 1 diagnostic + recommandations basiques
- **Premium** (4,99€/mois) :
  - Diagnostics illimités
  - Suivi évolution peau/cheveux
  - Accès communauté
  - Alertes nouveaux produits

### Revenus additionnels
- Affiliation Amazon (15-20% commission)
- Partenariats marques locales
- Consultation dermatologue (9,99€)

## 🎯 Roadmap

### Phase 1 - MVP ✅ (3 semaines)
- Application mobile fonctionnelle
- Quiz + recommandations
- Design final
- Test beta utilisateurs locaux

### Phase 2 - Backend (4 semaines)
- API Next.js + Supabase
- Authentification utilisateurs
- Sauvegarde profils
- Affiliation produits

### Phase 3 - Monétisation (6 semaines)
- Stripe integration
- Système premium
- Communauté (partage routines)

### Phase 4 - Scale (3-6 mois)
- Partenariats dermatologues
- Expansion Caraïbes/Afrique
- IA custom (training sur vraies données)
- Marketplace produits locaux

## 👥 Public Cible

- **Géographique** : Guyane, Martinique, Guadeloupe, Réunion, puis Caraïbes/Afrique
- **Démographique** : Femmes 18-45 ans, peaux types IV-VI
- **Psychographique** : Recherchent conseils adaptés, frustrées par offre générique

## 📈 KPIs Clés

- Taux de complétion quiz
- Engagement recommandations
- Taux de conversion freemium → premium
- Taux de clic affiliation produits
- NPS (Net Promoter Score)

## ⚠️ Disclaimers

- **Pas de diagnostic médical** : Recommandations générales uniquement
- **Consulter dermatologue** : En cas de problèmes persistants
- **RGPD** : Aucune donnée biométrique collectée (pas de photos)

## 🤝 Contribution

Projet personnel de Jean Sebastien. Contributions futures possibles en Phase 2+.

## 📄 Licence

Propriétaire - Tous droits réservés

---

**Contact** : [contact@myblackskin.app]
**Version** : 1.0.0 (MVP Phase 1)
**Dernière mise à jour** : Décembre 2024
