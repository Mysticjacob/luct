import React from 'react';
import { View, Text, ScrollView, StyleSheet, SafeAreaView, Image } from 'react-native';
import VideoPlayer from '../components/VideoPlayer';
import RatingControl from '../components/RatingControl';
import { colors } from '../utils/colors';

export default function CourseScreen({ route }) {
  const { course, facultyName } = route.params;

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Image source={course.image} style={styles.heroImage} />
        
        <View style={styles.content}>
          <Text style={styles.facultyLabel}>{facultyName}</Text>
          <Text style={styles.courseTitle}>{course.name}</Text>
          <Text style={styles.description}>{course.description}</Text>
          
          <Text style={styles.sectionHeader}>Course Overview</Text>
          <VideoPlayer source={course.video} />
          
          <Text style={styles.sectionHeader}>Entry Requirements</Text>
          <View style={styles.reqBox}>
            <Text style={styles.reqText}>{course.entryReq}</Text>
          </View>

          <Text style={styles.sectionHeader}>Rate This Course</Text>
          <RatingControl courseId={course.id} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.gray,
  },
  scrollContent: {
    paddingBottom: 40,
  },
  heroImage: {
    width: '100%',
    height: 200,
    backgroundColor: colors.lightText,
  },
  content: {
    padding: 16,
  },
  facultyLabel: {
    color: colors.primary,
    fontWeight: 'bold',
    textTransform: 'uppercase',
    fontSize: 12,
    marginBottom: 5,
  },
  courseTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.secondary,
    marginBottom: 10,
  },
  description: {
    fontSize: 16,
    color: colors.text,
    lineHeight: 24,
    marginBottom: 20,
  },
  sectionHeader: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.secondary,
    marginTop: 10,
    marginBottom: 10,
    borderBottomWidth: 2,
    borderBottomColor: colors.primary,
    alignSelf: 'flex-start',
  },
  reqBox: {
    backgroundColor: colors.white,
    padding: 15,
    borderRadius: 8,
    borderLeftWidth: 4,
    borderLeftColor: colors.primary,
    elevation: 2,
  },
  reqText: {
    fontSize: 14,
    color: colors.text,
    lineHeight: 20,
  },
});