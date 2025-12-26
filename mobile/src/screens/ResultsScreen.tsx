import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Linking,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList, Product, Routine } from '../types';

type Props = NativeStackScreenProps<RootStackParamList, 'Results'>;

export default function ResultsScreen({ route, navigation }: Props) {
  const { result } = route.params;

  const handleOpenProduct = (product: Product) => {
    if (product.affiliateUrl) {
      Linking.openURL(product.affiliateUrl);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerEmoji}>✨</Text>
          <Text style={styles.headerTitle}>Votre profil beauté</Text>
          <Text style={styles.headerSubtitle}>Recommandations personnalisées</Text>
        </View>

        {/* Skin Analysis */}
        <Section title="🌟 Analyse de votre peau">
          <Text style={styles.analysisType}>
            Type de peau : <Text style={styles.bold}>Fitzpatrick {result.skinAnalysis.type}</Text>
          </Text>
          <Text style={styles.sectionSubtitle}>Vos préoccupations :</Text>
          <View style={styles.tagContainer}>
            {result.skinAnalysis.concerns.map(concern => (
              <View key={concern} style={styles.tag}>
                <Text style={styles.tagText}>{concern.replace('_', ' ')}</Text>
              </View>
            ))}
          </View>

          <Text style={styles.recommendationsTitle}>Recommandations clés :</Text>
          {result.skinAnalysis.recommendations.map((rec, index) => (
            <View key={index} style={styles.recommendationItem}>
              <Text style={styles.bullet}>•</Text>
              <Text style={styles.recommendationText}>{rec}</Text>
            </View>
          ))}
        </Section>

        {/* Hair Analysis */}
        {result.hairAnalysis && (
          <Section title="💇🏾‍♀️ Analyse de vos cheveux">
            <Text style={styles.analysisType}>
              Type de cheveux : <Text style={styles.bold}>{result.hairAnalysis.type}</Text>
            </Text>
            <Text style={styles.sectionSubtitle}>Vos préoccupations :</Text>
            <View style={styles.tagContainer}>
              {result.hairAnalysis.concerns.map(concern => (
                <View key={concern} style={styles.tag}>
                  <Text style={styles.tagText}>{concern.replace('_', ' ')}</Text>
                </View>
              ))}
            </View>

            <Text style={styles.recommendationsTitle}>Recommandations clés :</Text>
            {result.hairAnalysis.recommendations.map((rec, index) => (
              <View key={index} style={styles.recommendationItem}>
                <Text style={styles.bullet}>•</Text>
                <Text style={styles.recommendationText}>{rec}</Text>
              </View>
            ))}
          </Section>
        )}

        {/* Warnings */}
        {result.warnings && result.warnings.length > 0 && (
          <View style={styles.warningsBox}>
            {result.warnings.map((warning, index) => (
              <Text key={index} style={styles.warningText}>
                {warning}
              </Text>
            ))}
          </View>
        )}

        {/* Morning Routine */}
        <Section title="🌅 Routine du matin">
          <RoutineSteps routine={result.routines.morning} />
        </Section>

        {/* Evening Routine */}
        <Section title="🌙 Routine du soir">
          <RoutineSteps routine={result.routines.evening} />
        </Section>

        {/* Weekly Routine */}
        {result.routines.weekly && (
          <Section title="📅 Routine hebdomadaire (cheveux)">
            <RoutineSteps routine={result.routines.weekly} />
          </Section>
        )}

        {/* Top Products */}
        <Section title="🛍️ Produits recommandés">
          {result.topProducts.slice(0, 6).map(product => (
            <ProductCard
              key={product.id}
              product={product}
              onPress={() => handleOpenProduct(product)}
            />
          ))}
        </Section>

        {/* Nutrition Advice */}
        <Section title="🥭 Conseils nutrition">
          {result.nutritionAdvice.map((advice, index) => (
            <View key={index} style={styles.nutritionCard}>
              <Text style={styles.nutritionTitle}>{advice.title}</Text>
              <Text style={styles.nutritionDescription}>{advice.description}</Text>
              {advice.foods.map((food, foodIndex) => (
                <View key={foodIndex} style={styles.foodItem}>
                  <Text style={styles.foodName}>
                    {food.name} {food.isLocalTropical && '🌴'}
                  </Text>
                  <Text style={styles.foodBenefit}>{food.benefit}</Text>
                </View>
              ))}
            </View>
          ))}
        </Section>

        {/* CTA */}
        <View style={styles.ctaContainer}>
          <TouchableOpacity
            style={styles.primaryButton}
            onPress={() => navigation.navigate('Welcome')}
          >
            <Text style={styles.primaryButtonText}>Refaire le diagnostic</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.footer}>
          Ces recommandations sont basées sur vos réponses et des principes dermatologiques
          généraux. Pour des problèmes persistants, consultez un dermatologue.
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

// Section Component
interface SectionProps {
  title: string;
  children: React.ReactNode;
}

function Section({ title, children }: SectionProps) {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>{title}</Text>
      {children}
    </View>
  );
}

// Routine Steps Component
interface RoutineStepsProps {
  routine: Routine;
}

function RoutineSteps({ routine }: RoutineStepsProps) {
  return (
    <View>
      {routine.steps.map(step => (
        <View key={step.order} style={styles.routineStep}>
          <View style={styles.stepHeader}>
            <View style={styles.stepNumber}>
              <Text style={styles.stepNumberText}>{step.order}</Text>
            </View>
            <View style={styles.stepContent}>
              <Text style={styles.stepName}>{step.name}</Text>
              <Text style={styles.stepDescription}>{step.description}</Text>
              {step.frequency && (
                <Text style={styles.stepFrequency}>Fréquence : {step.frequency}</Text>
              )}
            </View>
          </View>
          {step.tips && step.tips.length > 0 && (
            <View style={styles.tipsContainer}>
              <Text style={styles.tipsTitle}>💡 Astuces :</Text>
              {step.tips.map((tip, index) => (
                <Text key={index} style={styles.tipText}>
                  • {tip}
                </Text>
              ))}
            </View>
          )}
        </View>
      ))}
    </View>
  );
}

// Product Card Component
interface ProductCardProps {
  product: Product;
  onPress: () => void;
}

function ProductCard({ product, onPress }: ProductCardProps) {
  return (
    <TouchableOpacity style={styles.productCard} onPress={onPress} activeOpacity={0.7}>
      <View style={styles.productHeader}>
        <Text style={styles.productName}>{product.name}</Text>
        {product.isLocal && <Text style={styles.localBadge}>🌴 Local</Text>}
        {product.isNatural && <Text style={styles.naturalBadge}>🌿 Naturel</Text>}
      </View>
      <Text style={styles.productBrand}>{product.brand}</Text>
      <Text style={styles.productDescription}>{product.description}</Text>
      <View style={styles.productFooter}>
        <Text style={styles.productPrice}>
          {product.price.toFixed(2)} {product.currency}
        </Text>
        {product.affiliateUrl && (
          <Text style={styles.productLink}>Voir le produit →</Text>
        )}
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAFAFA',
  },
  content: {
    padding: 20,
  },
  header: {
    alignItems: 'center',
    marginBottom: 24,
    paddingTop: 10,
  },
  headerEmoji: {
    fontSize: 48,
    marginBottom: 12,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1A1A1A',
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 15,
    color: '#666',
  },
  section: {
    marginBottom: 28,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1A1A1A',
    marginBottom: 16,
  },
  sectionSubtitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#555',
    marginTop: 12,
    marginBottom: 8,
  },
  analysisType: {
    fontSize: 16,
    color: '#333',
    marginBottom: 8,
  },
  bold: {
    fontWeight: 'bold',
    color: '#8B4789',
  },
  tagContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 16,
  },
  tag: {
    backgroundColor: '#F0E6F0',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  tagText: {
    fontSize: 13,
    color: '#8B4789',
    textTransform: 'capitalize',
  },
  recommendationsTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  recommendationItem: {
    flexDirection: 'row',
    marginBottom: 8,
    paddingLeft: 4,
  },
  bullet: {
    fontSize: 16,
    color: '#8B4789',
    marginRight: 8,
    fontWeight: 'bold',
  },
  recommendationText: {
    flex: 1,
    fontSize: 14,
    color: '#555',
    lineHeight: 20,
  },
  warningsBox: {
    backgroundColor: '#FFF4E6',
    padding: 16,
    borderRadius: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#FF9800',
    marginBottom: 20,
  },
  warningText: {
    fontSize: 14,
    color: '#E65100',
    lineHeight: 20,
    marginBottom: 8,
  },
  routineStep: {
    backgroundColor: '#FFF',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 1,
  },
  stepHeader: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  stepNumber: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#8B4789',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  stepNumberText: {
    color: '#FFF',
    fontWeight: 'bold',
    fontSize: 16,
  },
  stepContent: {
    flex: 1,
  },
  stepName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1A1A1A',
    marginBottom: 4,
  },
  stepDescription: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
  },
  stepFrequency: {
    fontSize: 13,
    color: '#8B4789',
    fontStyle: 'italic',
  },
  tipsContainer: {
    marginTop: 8,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
  },
  tipsTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: '#666',
    marginBottom: 6,
  },
  tipText: {
    fontSize: 13,
    color: '#666',
    lineHeight: 18,
    marginBottom: 3,
  },
  productCard: {
    backgroundColor: '#FFF',
    padding: 14,
    borderRadius: 12,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  productHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
    flexWrap: 'wrap',
    gap: 6,
  },
  productName: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1A1A1A',
  },
  localBadge: {
    fontSize: 11,
    color: '#2E7D32',
    backgroundColor: '#E8F5E9',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  naturalBadge: {
    fontSize: 11,
    color: '#558B2F',
    backgroundColor: '#F1F8E9',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  productBrand: {
    fontSize: 13,
    color: '#888',
    marginBottom: 6,
  },
  productDescription: {
    fontSize: 13,
    color: '#666',
    lineHeight: 18,
    marginBottom: 8,
  },
  productFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  productPrice: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#8B4789',
  },
  productLink: {
    fontSize: 13,
    color: '#8B4789',
    fontWeight: '600',
  },
  nutritionCard: {
    backgroundColor: '#F5FFF5',
    padding: 14,
    borderRadius: 12,
    marginBottom: 12,
    borderLeftWidth: 3,
    borderLeftColor: '#4CAF50',
  },
  nutritionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2E7D32',
    marginBottom: 4,
  },
  nutritionDescription: {
    fontSize: 13,
    color: '#555',
    marginBottom: 10,
  },
  foodItem: {
    marginBottom: 8,
  },
  foodName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 2,
  },
  foodBenefit: {
    fontSize: 13,
    color: '#666',
    fontStyle: 'italic',
  },
  ctaContainer: {
    marginTop: 20,
    marginBottom: 16,
  },
  primaryButton: {
    backgroundColor: '#8B4789',
    paddingVertical: 14,
    paddingHorizontal: 32,
    borderRadius: 12,
    alignItems: 'center',
  },
  primaryButtonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  footer: {
    fontSize: 12,
    color: '#999',
    textAlign: 'center',
    lineHeight: 18,
    fontStyle: 'italic',
    marginBottom: 20,
  },
});
