import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';

export default function VideoPlayer({ source }) {
  const { colors } = useTheme();

  if (!source) {
    return (
      <View style={[styles.container, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        <Ionicons name="videocam-off-outline" size={56} color={colors.primary} />
        <Text style={[styles.title, { color: colors.text }]}>Course Video</Text>
        <Text style={[styles.subtitle, { color: colors.textSecondary }]}>Video coming soon</Text>
        <Text style={[styles.description, { color: colors.textSecondary }]}>
          This course video will be available shortly.
        </Text>
      </View>
    );
  }

  try {
    const { Video, ResizeMode } = require('expo-av');
    return (
      <View style={[styles.container, { backgroundColor: colors.surface }]}>
        <Video
          source={source}
          rate={1.0}
          volume={1.0}
          isMuted={false}
          resizeMode={ResizeMode.COVER}
          shouldPlay
          useNativeControls
          style={styles.video}
        />
      </View>
    );
  } catch (error) {
    return (
      <View style={[styles.container, { backgroundColor: colors.surface }]}>
        <Ionicons name="warning-outline" size={48} color={colors.warning} />
        <Text style={[styles.text, { color: colors.text }]}>Video player not available</Text>
      </View>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    height: 220,
    marginBottom: 20,
    borderRadius: 12,
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    borderWidth: 2,
  },
  video: {
    width: '100%',
    height: '100%',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 15,
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 10,
  },
  description: {
    fontSize: 14,
    textAlign: 'center',
  },
  text: {
    fontSize: 16,
    marginTop: 10,
  },
});