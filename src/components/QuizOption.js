 import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { colors } from '../utils/colors';

export default function QuizOption({ option, onSelect }) {
  return (
    <TouchableOpacity 
      style={styles.button} 
      onPress={() => onSelect(option)}
      activeOpacity={0.7}
    >
      <Text style={styles.text}>{option.text}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: colors.white,
    border: 1,
    borderColor: colors.primary,
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderRadius: 8,
    marginVertical: 5,
    width: '100%',
    alignItems: 'center',
    borderWidth: 1,
  },
  text: {
    color: colors.primary,
    fontSize: 16,
    fontWeight: '600',
  },
});