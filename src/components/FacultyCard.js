import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { Ionicons } from '@expo/vector-icons';

export default function FacultyCard({ faculty, onPress }) {
  const { colors } = useTheme();

  return (
    <TouchableOpacity 
      style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]} 
      onPress={onPress}
      activeOpacity={0.7}
    >
      {/* Image Section - Simple approach */}
      <View style={[styles.imageContainer, { backgroundColor: colors.primary }]}>
        <Image 
          source={faculty.image}
          style={styles.image}
          resizeMode="cover"
        />
        <View style={styles.courseBadge}>
          <Ionicons name="book" size={14} color="#FFFFFF" />
          <Text style={styles.courseCount}>
            {faculty.courses?.length || 5} Courses
          </Text>
        </View>
      </View>
      
      {/* Content Section */}
      <View style={styles.content}>
        <Text style={[styles.title, { color: colors.text }]}>{faculty.name}</Text>
        <Text style={[styles.description, { color: colors.textSecondary }]} numberOfLines={2}>
          {faculty.description}
        </Text>
        <View style={styles.footer}>
          <Text style={[styles.exploreText, { color: colors.primary }]}>
            Explore Faculty
          </Text>
          <Ionicons name="arrow-forward" size={20} color={colors.primary} />
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 16,
    marginVertical: 8,
    marginHorizontal: 16,
    overflow: 'hidden',
    borderWidth: 1,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  imageContainer: {
    height: 120,
    position: 'relative',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  courseBadge: {
    position: 'absolute',
    bottom: 10,
    right: 10,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.7)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 15,
    gap: 5,
  },
  courseCount: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },
  content: {
    padding: 15,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  description: {
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 12,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    gap: 5,
  },
  exploreText: {
    fontSize: 14,
    fontWeight: '600',
  },
});