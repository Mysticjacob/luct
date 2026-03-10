import React from 'react';
import { View, Text, FlatList, StyleSheet, SafeAreaView } from 'react-native';
import CourseCard from '../components/CourseCard';
import { colors } from '../utils/colors';

export default function FacultyScreen({ route, navigation }) {
  const { faculty } = route.params;

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.facultyName}>{faculty.name}</Text>
        <Text style={styles.facultyDesc}>{faculty.description}</Text>
      </View>
      
      <FlatList
        data={faculty.courses}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <CourseCard 
            course={item} 
            onPress={() => navigation.navigate('Course', { course: item, facultyName: faculty.name })} 
          />
        )}
        contentContainerStyle={{ paddingBottom: 20 }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.gray,
  },
  header: {
    padding: 16,
    backgroundColor: colors.white,
    marginBottom: 10,
    elevation: 2,
  },
  facultyName: {
    fontSize: 22,
    fontWeight: 'bold',
    color: colors.primary,
    marginBottom: 5,
  },
  facultyDesc: {
    fontSize: 14,
    color: colors.lightText,
  },
});