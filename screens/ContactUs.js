import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  TouchableOpacity,
  Linking
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/Ionicons';
import BackgroundColor from './BackgroundColor';

const ContactUs = () => {
  const navigation = useNavigation();

  const handleEmailPress = () => {
    Linking.openURL('mailto:support@umangapp.live');
  };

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
          <Text style={styles.title}>Contact Us</Text>
          <Text style={styles.content}>
            At Umang, we are committed to providing a seamless and safe voice-calling experience for all users. If you have any questions, feedback, or concerns regarding the app, our services, or your account, feel free to contact us.
            {"\n\n"}
            📬 Support Email:
            {"\n"}
            <Text 
              style={styles.link}
              onPress={handleEmailPress}
            >
              support@umangapp.live
            </Text>
            {"\n"}
            We usually respond within 24–48 business hours.
            {"\n\n"}
            🛠 In-App Support:
            {"\n"}
            You can also reach us from within the app:
            {"\n\n"}
            1. Go to your Profile
            {"\n"}
            2. Tap on Help & Support
            {"\n"}
            3. Submit your issue or feedback directly
            {"\n\n"}
            🧑‍⚖ Legal & Policy Queries:
            {"\n"}
            For legal matters, privacy concerns, or terms of service inquiries, you can also email us at{" "}
            <Text 
              style={styles.link}
              onPress={handleEmailPress}
            >
              support@umangapp.live
            </Text>
            {" "}with the subject line clearly mentioning your concern (e.g., "Privacy Concern", "Terms of Service Question").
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
  link: {
    color: '#4DA8DA',
    textDecorationLine: 'underline',
  },
});

export default ContactUs;