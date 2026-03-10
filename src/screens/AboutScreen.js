import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, Linking, TouchableOpacity } from 'react-native';
import { contactInfo } from '../data/prospectusData';
import { colors } from '../utils/colors';
import { Ionicons } from '@expo/vector-icons';

export default function AboutScreen() {
  const openWebsite = () => {
    Linking.openURL(`https://${contactInfo.website}`);
  };

  const makeCall = () => {
    Linking.openURL(`tel:${contactInfo.phone}`);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Contact Us</Text>
        <Text style={styles.subtitle}>Limkokwing University of Creative Technology</Text>
        
        <View style={styles.infoRow}>
          <Ionicons name="call" size={24} color={colors.primary} />
          <Text style={styles.infoText}>{contactInfo.phone}</Text>
        </View>
        
        <View style={styles.infoRow}>
          <Ionicons name="call-outline" size={24} color={colors.primary} />
          <Text style={styles.infoText}>Toll Free: {contactInfo.tollFree}</Text>
        </View>

        <View style={styles.infoRow}>
          <Ionicons name="globe" size={24} color={colors.primary} />
          <Text style={styles.infoText}>{contactInfo.website}</Text>
        </View>

        <View style={styles.infoRow}>
          <Ionicons name="location" size={24} color={colors.primary} />
          <Text style={styles.infoText}>{contactInfo.address}</Text>
        </View>

        <TouchableOpacity style={styles.webBtn} onPress={openWebsite}>
          <Text style={styles.webBtnText}>Visit Website</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.callBtn} onPress={makeCall}>
          <Text style={styles.callBtnText}>Call Now</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.gray,
    padding: 20,
    justifyContent: 'center',
  },
  card: {
    backgroundColor: colors.white,
    padding: 30,
    borderRadius: 15,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: colors.primary,
    textAlign: 'center',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: colors.lightText,
    textAlign: 'center',
    marginBottom: 30,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: colors.gray,
    paddingBottom: 10,
  },
  infoText: {
    fontSize: 16,
    color: colors.text,
    marginLeft: 15,
    flex: 1,
  },
  webBtn: {
    backgroundColor: colors.secondary,
    paddingVertical: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },
  webBtnText: {
    color: colors.white,
    fontWeight: 'bold',
    fontSize: 16,
  },
  callBtn: {
    backgroundColor: colors.primary,
    paddingVertical: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },
  callBtnText: {
    color: colors.white,
    fontWeight: 'bold',
    fontSize: 16,
  },
});