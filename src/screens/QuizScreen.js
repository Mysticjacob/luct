import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  Animated,
  SafeAreaView,
  ScrollView,
  Dimensions 
} from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { Ionicons } from '@expo/vector-icons';
import { faculties } from '../data/prospectusData';

const { width } = Dimensions.get('window');

const quizQuestions = [
  {
    id: 1,
    question: "🎨 What excites you most?",
    subtitle: "Choose what resonates with your passion",
    icon: "sparkles",
    options: [
      { 
        id: 'a', 
        text: "Creating stunning visuals and designs", 
        subtext: "Logos, graphics, fashion, ads",
        icon: "brush",
        facultyId: "design"
      },
      { 
        id: 'b', 
        text: "Building apps and tech solutions", 
        subtext: "Software, websites, AI",
        icon: "code-slash",
        facultyId: "ict"
      },
      { 
        id: 'c', 
        text: "Telling stories through media", 
        subtext: "Films, journalism, PR",
        icon: "videocam",
        facultyId: "communication"
      },
      { 
        id: 'd', 
        text: "Leading businesses and teams", 
        subtext: "Management, entrepreneurship",
        icon: "briefcase",
        facultyId: "business"
      },
      { 
        id: 'e', 
        text: "Creating memorable experiences", 
        subtext: "Tourism, hotels, events",
        icon: "airplane",
        facultyId: "tourism"
      }
    ]
  },
  {
    id: 2,
    question: "💡 How do you solve problems?",
    subtitle: "Your approach matters",
    icon: "lightbulb",
    options: [
      { 
        id: 'a', 
        text: "Through creative design thinking", 
        subtext: "Visual and artistic solutions",
        icon: "color-palette",
        facultyId: "design"
      },
      { 
        id: 'b', 
        text: "With logic and code", 
        subtext: "Technical and analytical",
        icon: "terminal",
        facultyId: "ict"
      },
      { 
        id: 'c', 
        text: "By communicating ideas clearly", 
        subtext: "Media and messaging",
        icon: "chatbubbles",
        facultyId: "communication"
      },
      { 
        id: 'd', 
        text: "Through strategic planning", 
        subtext: "Business and management",
        icon: "trending-up",
        facultyId: "business"
      },
      { 
        id: 'e', 
        text: "By understanding people's needs", 
        subtext: "Service and hospitality",
        icon: "people",
        facultyId: "tourism"
      }
    ]
  },
  {
    id: 3,
    question: "🌟 What's your dream career?",
    subtitle: "Think about your future",
    icon: "trophy",
    options: [
      { 
        id: 'a', 
        text: "Creative Director or Designer", 
        subtext: "Shape visual culture",
        icon: "star",
        facultyId: "design"
      },
      { 
        id: 'b', 
        text: "Software Engineer or Developer", 
        subtext: "Build the digital future",
        icon: "laptop",
        facultyId: "ict"
      },
      { 
        id: 'c', 
        text: "Journalist or Media Producer", 
        subtext: "Inform and inspire",
        icon: "newspaper",
        facultyId: "communication"
      },
      { 
        id: 'd', 
        text: "Entrepreneur or Manager", 
        subtext: "Lead and innovate",
        icon: "business",
        facultyId: "business"
      },
      { 
        id: 'e', 
        text: "Hotel Manager or Event Planner", 
        subtext: "Create unforgettable moments",
        icon: "restaurant",
        facultyId: "tourism"
      }
    ]
  },
  {
    id: 4,
    question: "🎯 What environment suits you?",
    subtitle: "Where do you thrive?",
    icon: "home",
    options: [
      { 
        id: 'a', 
        text: "Creative studio with design tools", 
        subtext: "Artistic and collaborative",
        icon: "apps",
        facultyId: "design"
      },
      { 
        id: 'b', 
        text: "Tech lab with latest gadgets", 
        subtext: "Innovation and coding",
        icon: "server",
        facultyId: "ict"
      },
      { 
        id: 'c', 
        text: "Media studio or newsroom", 
        subtext: "Fast-paced and dynamic",
        icon: "broadcast",
        facultyId: "communication"
      },
      { 
        id: 'd', 
        text: "Modern corporate office", 
        subtext: "Professional and strategic",
        icon: "building",
        facultyId: "business"
      },
      { 
        id: 'e', 
        text: "Hotels, resorts, or event venues", 
        subtext: "Diverse and exciting",
        icon: "location",
        facultyId: "tourism"
      }
    ]
  }
];

export default function QuizScreen({ navigation }) {
  const { colors } = useTheme();
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [scores, setScores] = useState({});
  const [selectedOption, setSelectedOption] = useState(null);
  const [quizComplete, setQuizComplete] = useState(false);
  
  // Animation values
  const [fadeAnim] = useState(new Animated.Value(1));
  const [slideAnim] = useState(new Animated.Value(0));
  const [scaleAnim] = useState(new Animated.Value(1));

  const currentQuestion = quizQuestions[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / quizQuestions.length) * 100;

  const handleOptionSelect = (option) => {
    if (selectedOption !== null) return;
    
    setSelectedOption(option.id);

    setScores(prevScores => {
      const newScores = { ...prevScores };
      const facultyId = option.facultyId;
      newScores[facultyId] = (newScores[facultyId] || 0) + 1;
      return newScores;
    });

    setTimeout(() => {
      if (currentQuestionIndex < quizQuestions.length - 1) {
        Animated.parallel([
          Animated.timing(fadeAnim, {
            toValue: 0,
            duration: 200,
            useNativeDriver: true,
          }),
          Animated.timing(slideAnim, {
            toValue: -30,
            duration: 200,
            useNativeDriver: true,
          })
        ]).start(() => {
          fadeAnim.setValue(1);
          slideAnim.setValue(0);
          setCurrentQuestionIndex(prev => prev + 1);
          setSelectedOption(null);
        });
      } else {
        setQuizComplete(true);
      }
    }, 500);
  };

  const calculateResult = () => {
    const facultyScores = Object.entries(scores);
    
    if (facultyScores.length === 0) {
      return faculties[0];
    }
    
    facultyScores.sort((a, b) => b[1] - a[1]);
    const topFacultyId = facultyScores[0][0];
    
    return faculties.find(f => f.id === topFacultyId) || faculties[0];
  };

  const restartQuiz = () => {
    setCurrentQuestionIndex(0);
    setScores({});
    setSelectedOption(null);
    setQuizComplete(false);
    fadeAnim.setValue(1);
    slideAnim.setValue(0);
    scaleAnim.setValue(1);
  };

  // Result Screen
  if (quizComplete) {
    const recommendation = calculateResult();
    
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
        <ScrollView 
          contentContainerStyle={styles.resultScrollContent}
          showsVerticalScrollIndicator={false}
        >
          <Animated.View 
            style={[
              styles.resultContainer,
              { 
                backgroundColor: colors.card,
                borderColor: colors.border,
              }
            ]}
          >
            {/* Celebration Header */}
            <View style={[styles.celebrationHeader, { backgroundColor: colors.primary }]}>
              <Ionicons name="trophy" size={60} color="#FFFFFF" />
              <Text style={styles.celebrationTitle}>Perfect Match Found!</Text>
              <Text style={styles.celebrationSubtitle}>
                Based on your answers
              </Text>
            </View>
            
            {/* Recommended Faculty */}
            <View style={styles.recommendationSection}>
              <Text style={[styles.sectionTitle, { color: colors.text }]}>
                We Recommend:
              </Text>
              
              <TouchableOpacity 
                style={[styles.facultyCard, { backgroundColor: colors.primary }]}
                onPress={() => navigation.navigate('Faculty', { faculty: recommendation })}
                activeOpacity={0.9}
              >
                <View style={styles.facultyIconContainer}>
                  <Ionicons name="school" size={40} color="#FFFFFF" />
                </View>
                <View style={styles.facultyInfo}>
                  <Text style={styles.facultyName}>{recommendation.name}</Text>
                  <Text style={styles.facultyDescription} numberOfLines={2}>
                    {recommendation.description}
                  </Text>
                </View>
                <Ionicons name="arrow-forward-circle" size={36} color="#FFFFFF" />
              </TouchableOpacity>
            </View>
            
            {/* Top Courses */}
            <View style={styles.coursesSection}>
              <Text style={[styles.sectionTitle, { color: colors.text }]}>
                Top Courses in This Faculty:
              </Text>
              {recommendation.courses && recommendation.courses.slice(0, 3).map((course, index) => (
                <View 
                  key={index} 
                  style={[styles.courseItem, { backgroundColor: colors.surface, borderColor: colors.border }]}
                >
                  <View style={[styles.courseNumber, { backgroundColor: colors.primary }]}>
                    <Text style={styles.courseNumberText}>{index + 1}</Text>
                  </View>
                  <Text style={[styles.courseName, { color: colors.text }]} numberOfLines={2}>
                    {course.name}
                  </Text>
                </View>
              ))}
            </View>
            
            {/* Action Buttons */}
            <View style={styles.buttonSection}>
              <TouchableOpacity 
                style={[styles.primaryButton, { backgroundColor: colors.primary }]}
                onPress={() => navigation.navigate('Faculty', { faculty: recommendation })}
                activeOpacity={0.9}
              >
                <Ionicons name="book" size={20} color="#FFFFFF" />
                <Text style={styles.primaryButtonText}>Explore All Courses</Text>
                <Ionicons name="arrow-forward" size={20} color="#FFFFFF" />
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={[styles.secondaryButton, { borderColor: colors.border }]}
                onPress={restartQuiz}
                activeOpacity={0.7}
              >
                <Ionicons name="refresh" size={20} color={colors.text} />
                <Text style={[styles.secondaryButtonText, { color: colors.text }]}>
                  Retake Quiz
                </Text>
              </TouchableOpacity>
            </View>
            
            {/* Stats */}
            <View style={styles.statsContainer}>
              <View style={styles.statBox}>
                <Text style={[styles.statNumber, { color: colors.primary }]}>
                  {quizQuestions.length}
                </Text>
                <Text style={[styles.statLabel, { color: colors.textSecondary }]}>
                  Questions
                </Text>
              </View>
              <View style={styles.statDivider} />
              <View style={styles.statBox}>
                <Text style={[styles.statNumber, { color: colors.primary }]}>
                  {faculties.length}
                </Text>
                <Text style={[styles.statLabel, { color: colors.textSecondary }]}>
                  Faculties
                </Text>
              </View>
              <View style={styles.statDivider} />
              <View style={styles.statBox}>
                <Text style={[styles.statNumber, { color: colors.primary }]}>
                  {faculties.reduce((acc, f) => acc + (f.courses?.length || 0), 0)}+
                </Text>
                <Text style={[styles.statLabel, { color: colors.textSecondary }]}>
                  Courses
                </Text>
              </View>
            </View>
          </Animated.View>
        </ScrollView>
      </SafeAreaView>
    );
  }

  // Quiz Questions Screen
  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Header */}
      <View style={[styles.header, { backgroundColor: colors.surface, borderBottomColor: colors.border }]}>
        <TouchableOpacity 
          onPress={() => navigation.goBack()}
          style={styles.backButton}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <Ionicons name="arrow-back" size={24} color={colors.text} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: colors.text }]}>
          Career Quiz
        </Text>
        <View style={styles.placeholder} />
      </View>
      
      {/* Progress Bar */}
      <View style={styles.progressContainer}>
        <View style={[styles.progressBar, { backgroundColor: colors.border }]}>
          <Animated.View 
            style={[
              styles.progressFill,
              { 
                width: `${progress}%`,
                backgroundColor: colors.primary 
              }
            ]}
          />
        </View>
        <Text style={[styles.progressText, { color: colors.textSecondary }]}>
          Question {currentQuestionIndex + 1} of {quizQuestions.length}
        </Text>
      </View>
      
      {/* Question Card */}
      <Animated.View
        style={[
          styles.questionCard,
          { 
            backgroundColor: colors.card,
            borderColor: colors.border,
            opacity: fadeAnim,
            transform: [
              { translateY: slideAnim },
              { scale: scaleAnim }
            ]
          }
        ]}
      >
        {/* Question Header */}
        <View style={styles.questionHeader}>
          <View style={[styles.questionIconContainer, { backgroundColor: colors.primary }]}>
            <Ionicons name={currentQuestion.icon} size={32} color="#FFFFFF" />
          </View>
          <View style={styles.questionTextContainer}>
            <Text style={[styles.questionText, { color: colors.text }]}>
              {currentQuestion.question}
            </Text>
            <Text style={[styles.questionSubtitle, { color: colors.textSecondary }]}>
              {currentQuestion.subtitle}
            </Text>
          </View>
        </View>
        
        {/* Options */}
        <ScrollView 
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.optionsScrollContent}
        >
          {currentQuestion.options.map((option, index) => {
            const isSelected = selectedOption === option.id;
            const isDisabled = selectedOption !== null && !isSelected;
            
            return (
              <TouchableOpacity
                key={option.id}
                style={[
                  styles.optionButton,
                  { 
                    backgroundColor: isSelected ? colors.primary : colors.surface,
                    borderColor: isSelected ? colors.primary : colors.border,
                    opacity: isDisabled ? 0.4 : 1,
                    transform: [{ scale: isSelected ? 1.02 : 1 }]
                  }
                ]}
                onPress={() => handleOptionSelect(option)}
                disabled={isDisabled}
                activeOpacity={0.85}
              >
                <View style={[
                  styles.optionIconContainer,
                  { backgroundColor: isSelected ? '#FFFFFF' : colors.primary }
                ]}>
                  <Ionicons 
                    name={option.icon} 
                    size={22} 
                    color={isSelected ? colors.primary : '#FFFFFF'} 
                  />
                </View>
                <View style={styles.optionTextContainer}>
                  <Text 
                    style={[
                      styles.optionText,
                      { color: isSelected ? '#FFFFFF' : colors.text }
                    ]}
                  >
                    {option.text}
                  </Text>
                  <Text 
                    style={[
                      styles.optionSubtext,
                      { color: isSelected ? 'rgba(255,255,255,0.9)' : colors.textSecondary }
                    ]}
                  >
                    {option.subtext}
                  </Text>
                </View>
                {isSelected && (
                  <View style={styles.checkmarkContainer}>
                    <Ionicons name="checkmark-circle" size={28} color="#FFFFFF" />
                  </View>
                )}
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </Animated.View>
      
      {/* Help Text */}
      <View style={styles.helpContainer}>
        <Ionicons name="information-circle" size={16} color={colors.primary} />
        <Text style={[styles.helpText, { color: colors.textSecondary }]}>
          Select the option that best describes you
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  // Header Styles
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
    paddingVertical: 12,
    borderBottomWidth: 1,
    paddingTop: 40,
  },
  backButton: {
    padding: 5,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    flex: 1,
    textAlign: 'center',
  },
  placeholder: {
    width: 40,
  },
  
  // Progress Styles
  progressContainer: {
    paddingHorizontal: 20,
    paddingVertical: 15,
  },
  progressBar: {
    height: 6,
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 3,
  },
  progressText: {
    fontSize: 12,
    textAlign: 'right',
    marginTop: 6,
  },
  
  // Question Card Styles
  questionCard: {
    flex: 1,
    marginHorizontal: 16,
    marginBottom: 16,
    borderRadius: 20,
    borderWidth: 1,
    overflow: 'hidden',
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
  },
  questionHeader: {
    flexDirection: 'row',
    padding: 20,
    alignItems: 'flex-start',
    gap: 15,
  },
  questionIconContainer: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
  },
  questionTextContainer: {
    flex: 1,
  },
  questionText: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  questionSubtitle: {
    fontSize: 14,
  },
  
  // Options Styles
  optionsScrollContent: {
    padding: 16,
    gap: 12,
  },
  optionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 14,
    borderWidth: 2,
    gap: 14,
    minHeight: 80,
  },
  optionIconContainer: {
    width: 42,
    height: 42,
    borderRadius: 21,
    justifyContent: 'center',
    alignItems: 'center',
    flexShrink: 0,
  },
  optionTextContainer: {
    flex: 1,
  },
  optionText: {
    fontSize: 15,
    fontWeight: '600',
    marginBottom: 3,
  },
  optionSubtext: {
    fontSize: 13,
  },
  checkmarkContainer: {
    paddingLeft: 8,
  },
  
  // Result Screen Styles
  resultScrollContent: {
    flexGrow: 1,
    padding: 16,
  },
  resultContainer: {
    borderRadius: 24,
    borderWidth: 1,
    overflow: 'hidden',
    elevation: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.25,
    shadowRadius: 20,
  },
  celebrationHeader: {
    padding: 30,
    alignItems: 'center',
  },
  celebrationTitle: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginTop: 10,
    marginBottom: 5,
  },
  celebrationSubtitle: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.9)',
  },
  
  recommendationSection: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 12,
  },
  facultyCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 18,
    borderRadius: 16,
    gap: 15,
  },
  facultyIconContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  facultyInfo: {
    flex: 1,
  },
  facultyName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  facultyDescription: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.9)',
  },
  
  coursesSection: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  courseItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    borderRadius: 12,
    marginBottom: 10,
    borderWidth: 1,
    gap: 12,
  },
  courseNumber: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  courseNumberText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: 'bold',
  },
  courseName: {
    flex: 1,
    fontSize: 14,
    fontWeight: '500',
  },
  
  buttonSection: {
    paddingHorizontal: 20,
    paddingBottom: 20,
    gap: 12,
  },
  primaryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    borderRadius: 12,
    gap: 10,
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  secondaryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderRadius: 12,
    borderWidth: 2,
    gap: 8,
  },
  secondaryButtonText: {
    fontSize: 15,
    fontWeight: '600',
  },
  
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    padding: 20,
    borderTopWidth: 1,
  },
  statDivider: {
    width: 1,
    backgroundColor: '#E0E0E0',
  },
  statBox: {
    alignItems: 'center',
    paddingHorizontal: 15,
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  statLabel: {
    fontSize: 12,
    marginTop: 4,
  },
  
  // Help Text
  helpContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  helpText: {
    fontSize: 13,
    fontStyle: 'italic',
  },
});