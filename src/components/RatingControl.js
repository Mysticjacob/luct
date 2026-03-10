import React, { useState } from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { Ionicons } from '@expo/vector-icons';

export default function RatingControl({ courseId }) {
  const { colors } = useTheme();
  const [rating, setRating] = useState(0);

  const handlePress = () => {
    if (rating < 6) {
      setRating(rating + 1);
    }
  };

  const renderStars = () => {
    const stars = [];
    for (let i = 1; i <= 6; i++) {
      stars.push(
        <Ionicons
          key={i}
          name={i <= rating ? "star" : "star-outline"}
          size={28}
          color={i <= rating ? colors.warning : colors.border}
          style={styles.star}
        />
      );
    }
    return stars;
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.surface, borderColor: colors.border }]}>
      <Text style={[styles.label, { color: colors.text }]}>Rate This Course</Text>
      <View style={styles.starsContainer}>
        {renderStars()}
      </View>
      <View style={styles.scoreBox}>
        <Text style={[styles.score, { color: colors.primary }]}>{rating}</Text>
        <Text style={[styles.max, { color: colors.textSecondary }]}>/ 6</Text>
      </View>
      <Button 
        title={rating >= 6 ? "Maximum Rating Reached" : "Increase Rating"} 
        onPress={handlePress}
        disabled={rating >= 6}
        color={rating >= 6 ? colors.border : colors.primary}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    marginVertical: 20,
    padding: 20,
    borderRadius: 12,
    width: '100%',
    borderWidth: 1,
  },
  label: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  starsContainer: {
    flexDirection: 'row',
    marginBottom: 15,
  },
  star: {
    marginHorizontal: 3,
  },
  scoreBox: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginBottom: 15,
  },
  score: {
    fontSize: 40,
    fontWeight: 'bold',
  },
  max: {
    fontSize: 20,
    marginLeft: 5,
  },
});