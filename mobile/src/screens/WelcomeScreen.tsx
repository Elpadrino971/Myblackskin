import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types';

type WelcomeScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Welcome'>;

interface Props {
  navigation: WelcomeScreenNavigationProp;
}

export default function WelcomeScreen({ navigation }: Props) {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.emoji}>✨</Text>
          <Text style={styles.title}>MyBlackSkin</Text>
          <Text style={styles.subtitle}>
            Soins beauté adaptés aux peaux métissées et climat tropical
          </Text>
        </View>

        {/* Features */}
        <View style={styles.features}>
          <FeatureItem
            emoji="🌺"
            title="Expertise locale"
            description="Recommandations adaptées au climat tropical des Antilles-Guyane"
          />
          <FeatureItem
            emoji="💆🏾‍♀️"
            title="Spécial peaux foncées"
            description="Focus sur les problématiques des peaux de type IV à VI (Fitzpatrick)"
          />
          <FeatureItem
            emoji="💇🏾‍♀️"
            title="Cheveux texturés"
            description="Conseils pour cheveux bouclés, frisés et crépus (3A-4C)"
          />
          <FeatureItem
            emoji="🥭"
            title="Nutrition tropicale"
            description="Recommandations alimentaires avec fruits et produits locaux"
          />
        </View>

        {/* CTA */}
        <View style={styles.ctaContainer}>
          <TouchableOpacity
            style={styles.primaryButton}
            onPress={() => navigation.navigate('Quiz')}
            activeOpacity={0.8}
          >
            <Text style={styles.primaryButtonText}>Commencer mon diagnostic</Text>
          </TouchableOpacity>

          <Text style={styles.disclaimer}>
            Durée : 2-3 minutes • Gratuit • Aucune donnée médicale
          </Text>
        </View>

        {/* Info */}
        <View style={styles.infoBox}>
          <Text style={styles.infoTitle}>Comment ça marche ?</Text>
          <Text style={styles.infoText}>
            1. Répondez à 8 questions sur votre peau et vos cheveux{'\n'}
            2. Recevez des recommandations personnalisées{'\n'}
            3. Découvrez les meilleurs produits adaptés à votre profil{'\n'}
            4. Obtenez des conseils nutrition avec fruits tropicaux
          </Text>
        </View>

        <Text style={styles.footer}>
          Pas de diagnostic médical • Consultez un dermatologue en cas de doute
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

// Composant Feature Item
interface FeatureItemProps {
  emoji: string;
  title: string;
  description: string;
}

function FeatureItem({ emoji, title, description }: FeatureItemProps) {
  return (
    <View style={styles.featureItem}>
      <Text style={styles.featureEmoji}>{emoji}</Text>
      <View style={styles.featureText}>
        <Text style={styles.featureTitle}>{title}</Text>
        <Text style={styles.featureDescription}>{description}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAFAFA',
  },
  content: {
    padding: 24,
  },
  header: {
    alignItems: 'center',
    marginBottom: 32,
    marginTop: 20,
  },
  emoji: {
    fontSize: 64,
    marginBottom: 16,
  },
  title: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#1A1A1A',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    lineHeight: 24,
    paddingHorizontal: 20,
  },
  features: {
    marginBottom: 32,
  },
  featureItem: {
    flexDirection: 'row',
    marginBottom: 20,
    backgroundColor: '#FFF',
    padding: 16,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  featureEmoji: {
    fontSize: 32,
    marginRight: 16,
  },
  featureText: {
    flex: 1,
  },
  featureTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1A1A1A',
    marginBottom: 4,
  },
  featureDescription: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
  ctaContainer: {
    marginBottom: 24,
  },
  primaryButton: {
    backgroundColor: '#8B4789',
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: '#8B4789',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  primaryButtonText: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  disclaimer: {
    fontSize: 13,
    color: '#999',
    textAlign: 'center',
    marginTop: 12,
  },
  infoBox: {
    backgroundColor: '#F0E6F0',
    padding: 16,
    borderRadius: 12,
    marginBottom: 24,
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#8B4789',
    marginBottom: 12,
  },
  infoText: {
    fontSize: 14,
    color: '#555',
    lineHeight: 22,
  },
  footer: {
    fontSize: 12,
    color: '#999',
    textAlign: 'center',
    fontStyle: 'italic',
  },
});
