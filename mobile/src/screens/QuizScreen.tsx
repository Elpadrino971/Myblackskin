import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
  Alert,
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import {
  RootStackParamList,
  QuizAnswers,
  SkinConcern,
  HairConcern,
  FitzpatrickType,
  HairType,
  ClimateType,
  BudgetRange,
  ProductPreference,
} from '../types';
import { quizQuestions } from '../data/quizQuestions';
import { generateRecommendations } from '../utils/recommendationEngine';

type QuizScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Quiz'>;

interface Props {
  navigation: QuizScreenNavigationProp;
}

export default function QuizScreen({ navigation }: Props) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Partial<QuizAnswers>>({
    skinConcerns: [],
    hairConcerns: [],
    preferences: [],
    climate: ClimateType.TROPICAL_HUMID,
    budget: BudgetRange.MEDIUM,
    lifestyle: {
      sunExposure: 'medium',
      exerciseFrequency: 'sometimes',
      sleepQuality: 'average',
    },
  });

  const currentQuestion = quizQuestions[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / quizQuestions.length) * 100;

  // Sélectionner une réponse
  const handleSelectAnswer = (questionId: string, value: string) => {
    const question = quizQuestions.find(q => q.id === questionId);

    if (!question) return;

    if (question.type === 'multiple') {
      // Multiple choice - toggle selection
      handleMultipleChoice(questionId, value);
    } else {
      // Single choice
      handleSingleChoice(questionId, value);
    }
  };

  const handleSingleChoice = (questionId: string, value: string) => {
    const updates: Partial<QuizAnswers> = {};

    switch (questionId) {
      case 'skin_tone':
        updates.skinType = value as FitzpatrickType;
        break;
      case 'hair_type':
        updates.hairType = value as HairType;
        break;
      case 'climate':
        updates.climate = value as ClimateType;
        break;
      case 'sun_exposure':
        updates.lifestyle = {
          ...answers.lifestyle!,
          sunExposure: value as 'low' | 'medium' | 'high',
        };
        break;
      case 'budget':
        updates.budget = value as BudgetRange;
        break;
    }

    setAnswers({ ...answers, ...updates });

    // Auto-advance après sélection single choice
    setTimeout(() => handleNext(), 300);
  };

  const handleMultipleChoice = (questionId: string, value: string) => {
    if (questionId === 'skin_concerns') {
      const current = answers.skinConcerns || [];
      const updated = current.includes(value as SkinConcern)
        ? current.filter(c => c !== value)
        : [...current, value as SkinConcern];
      setAnswers({ ...answers, skinConcerns: updated });
    } else if (questionId === 'hair_concerns') {
      const current = answers.hairConcerns || [];
      const updated = current.includes(value as HairConcern)
        ? current.filter(c => c !== value)
        : [...current, value as HairConcern];
      setAnswers({ ...answers, hairConcerns: updated });
    } else if (questionId === 'preferences') {
      const current = answers.preferences || [];
      const updated = current.includes(value as ProductPreference)
        ? current.filter(p => p !== value)
        : [...current, value as ProductPreference];
      setAnswers({ ...answers, preferences: updated });
    }
  };

  // Vérifier si une option est sélectionnée
  const isSelected = (questionId: string, value: string): boolean => {
    switch (questionId) {
      case 'skin_tone':
        return answers.skinType === value;
      case 'hair_type':
        return answers.hairType === value;
      case 'climate':
        return answers.climate === value;
      case 'budget':
        return answers.budget === value;
      case 'sun_exposure':
        return answers.lifestyle?.sunExposure === value;
      case 'skin_concerns':
        return (answers.skinConcerns || []).includes(value as SkinConcern);
      case 'hair_concerns':
        return (answers.hairConcerns || []).includes(value as HairConcern);
      case 'preferences':
        return (answers.preferences || []).includes(value as ProductPreference);
      default:
        return false;
    }
  };

  // Navigation
  const handleNext = () => {
    // Validation
    if (currentQuestion.required && !hasAnswer(currentQuestion.id)) {
      Alert.alert('Question obligatoire', 'Veuillez sélectionner au moins une option');
      return;
    }

    if (currentQuestionIndex < quizQuestions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      // Quiz terminé - générer les recommandations
      handleSubmit();
    }
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  const hasAnswer = (questionId: string): boolean => {
    const question = quizQuestions.find(q => q.id === questionId);
    if (!question) return false;

    if (question.type === 'multiple') {
      if (questionId === 'skin_concerns') return (answers.skinConcerns || []).length > 0;
      if (questionId === 'hair_concerns') return (answers.hairConcerns || []).length > 0;
      if (questionId === 'preferences') return (answers.preferences || []).length > 0;
    }

    return isSelected(questionId, ''); // Check if any value is selected
  };

  const handleSubmit = () => {
    try {
      // Générer les recommandations
      const result = generateRecommendations(answers as QuizAnswers);

      // Naviguer vers l'écran de résultats
      navigation.navigate('Results', { result });
    } catch (error) {
      Alert.alert('Erreur', 'Une erreur est survenue lors de la génération des recommandations');
      console.error(error);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Progress bar */}
      <View style={styles.progressContainer}>
        <View style={styles.progressBar}>
          <View style={[styles.progressFill, { width: `${progress}%` }]} />
        </View>
        <Text style={styles.progressText}>
          Question {currentQuestionIndex + 1} / {quizQuestions.length}
        </Text>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {/* Question */}
        <Text style={styles.question}>{currentQuestion.question}</Text>

        {currentQuestion.type === 'multiple' && (
          <Text style={styles.hint}>Plusieurs choix possibles</Text>
        )}

        {/* Options */}
        <View style={styles.options}>
          {currentQuestion.options.map(option => (
            <TouchableOpacity
              key={option.id}
              style={[
                styles.option,
                isSelected(currentQuestion.id, option.value) && styles.optionSelected,
              ]}
              onPress={() => handleSelectAnswer(currentQuestion.id, option.value)}
              activeOpacity={0.7}
            >
              <View style={styles.optionContent}>
                <Text
                  style={[
                    styles.optionLabel,
                    isSelected(currentQuestion.id, option.value) && styles.optionLabelSelected,
                  ]}
                >
                  {option.label}
                </Text>
                {option.description && (
                  <Text
                    style={[
                      styles.optionDescription,
                      isSelected(currentQuestion.id, option.value) &&
                        styles.optionDescriptionSelected,
                    ]}
                  >
                    {option.description}
                  </Text>
                )}
              </View>
              {isSelected(currentQuestion.id, option.value) && (
                <Text style={styles.checkmark}>✓</Text>
              )}
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      {/* Navigation buttons */}
      <View style={styles.navigation}>
        <TouchableOpacity
          style={[styles.navButton, styles.navButtonSecondary]}
          onPress={handlePrevious}
          disabled={currentQuestionIndex === 0}
        >
          <Text
            style={[
              styles.navButtonText,
              currentQuestionIndex === 0 && styles.navButtonTextDisabled,
            ]}
          >
            Précédent
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.navButton, styles.navButtonPrimary]}
          onPress={handleNext}
        >
          <Text style={[styles.navButtonText, styles.navButtonTextPrimary]}>
            {currentQuestionIndex === quizQuestions.length - 1 ? 'Terminer' : 'Suivant'}
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAFAFA',
  },
  progressContainer: {
    padding: 20,
    paddingBottom: 10,
  },
  progressBar: {
    height: 6,
    backgroundColor: '#E0E0E0',
    borderRadius: 3,
    overflow: 'hidden',
    marginBottom: 8,
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#8B4789',
    borderRadius: 3,
  },
  progressText: {
    fontSize: 13,
    color: '#666',
    textAlign: 'center',
  },
  content: {
    padding: 20,
  },
  question: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1A1A1A',
    marginBottom: 8,
    lineHeight: 30,
  },
  hint: {
    fontSize: 14,
    color: '#8B4789',
    marginBottom: 20,
    fontStyle: 'italic',
  },
  options: {
    marginBottom: 20,
  },
  option: {
    backgroundColor: '#FFF',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 2,
    borderColor: '#E0E0E0',
    flexDirection: 'row',
    alignItems: 'center',
  },
  optionSelected: {
    borderColor: '#8B4789',
    backgroundColor: '#F8F4F8',
  },
  optionContent: {
    flex: 1,
  },
  optionLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1A1A1A',
    marginBottom: 4,
  },
  optionLabelSelected: {
    color: '#8B4789',
  },
  optionDescription: {
    fontSize: 13,
    color: '#666',
    lineHeight: 18,
  },
  optionDescriptionSelected: {
    color: '#8B4789',
  },
  checkmark: {
    fontSize: 24,
    color: '#8B4789',
    fontWeight: 'bold',
  },
  navigation: {
    flexDirection: 'row',
    padding: 20,
    paddingTop: 10,
    gap: 12,
  },
  navButton: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  navButtonSecondary: {
    backgroundColor: '#FFF',
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  navButtonPrimary: {
    backgroundColor: '#8B4789',
  },
  navButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#666',
  },
  navButtonTextPrimary: {
    color: '#FFF',
  },
  navButtonTextDisabled: {
    color: '#CCC',
  },
});
