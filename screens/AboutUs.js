import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  TouchableOpacity
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/Ionicons';
import BackgroundColor from './BackgroundColor';

const AboutUs = () => {
  const navigation = useNavigation();

  return (
    <BackgroundColor>
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity 
            style={styles.backButton} 
            onPress={() => navigation.goBack()}
          >
            <Icon name="arrow-back" size={24} color="#FFFFFF" />
          </TouchableOpacity>
        </View>
        <ScrollView contentContainerStyle={styles.scrollContainer}>
          <Text style={styles.title}>About Us – Umang Voice Chat Room</Text>
          <Text style={styles.content}>
            Welcome to Umang – A Private 1-on-1 Voice Calling and Friendship App!
            {"\n\n"}
            Umang Voice Chat Room is a social voice platform that helps users connect through real-time 1-on-1 voice calls. Whether you're looking to talk, make new friends, or just pass the time, Umang offers a safe and engaging space for meaningful voice conversations.
            {"\n\n"}
            🎯 Key Features:
            {"\n\n"}
            • 1-on-1 Real-Time Voice Calling
            • Coin-Based Calling System (with easy recharge)
            • Profile Customization (avatars, bios)
            • Smart Matchmaking to Meet New People
            • Full Privacy Controls – Block, Report, etc.
            {"\n\n"}
            🔒 Safe and Respectful Environment
            {"\n\n"}
            We prioritize user safety. Our platform includes strict moderation tools, reporting features, and user controls to maintain a respectful and abuse-free experience.
            {"\n\n"}
            🌍 Who We Are
            {"\n\n"}
            Umang is developed by an India-based team passionate about building secure and voice-focused social experiences.
            {"\n\n"}
            📱 App Availability:
            {"\n\n"}
            Available on the Google Play Store
            [Insert your Play Store link here]
            {"\n\n"}
            📬 Contact Us:
            {"\n\n"}
            Email: support@umangapp.live
            In-App: Go to Profile → Help & Support
          </Text>
        </ScrollView>
      </SafeAreaView>
    </BackgroundColor>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 10,
  },
  backButton: {
    padding: 8,
    borderRadius: 20,
    marginTop: 30,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
  },
  scrollContainer: {
    padding: 20,
    paddingBottom: 40,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 30,
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  content: {
    fontSize: 16,
    lineHeight: 24,
    color: '#FFFFFF',
    textAlign: 'justify',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    padding: 20,
    borderRadius: 10,
    textShadowColor: 'rgba(0, 0, 0, 0.2)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 1,
  },
});

export default AboutUs;