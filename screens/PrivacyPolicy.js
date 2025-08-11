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

const PrivacyPolicy = () => {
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
          <Text style={styles.title}>Privacy Policy — Umang Voice Chat Room</Text>
          <Text style={styles.content}>
            Effective Date: [15/08/2025]
            {"\n\n"}
            ---
            {"\n\n"}
            1. Introduction
            {"\n\n"}
            Umang Voice Chat Room ("we", "our", or "us") respects your privacy and is committed to protecting your personal data. This Privacy Policy explains how we collect, use, and disclose information when you use our mobile application ("App").
            {"\n\n"}
            By using the App, you agree to the collection and use of information as described here.
            {"\n\n"}
            2. Information We Collect
            {"\n\n"}
            2.1 Personal Information:
            When you register or use the App, we may collect information you provide such as your name, username, profile picture, email address, and payment details.
            {"\n\n"}
            2.2 Usage Data:
            We collect data about how you use the App, including interactions with other users, voice chat logs metadata (not content), and app usage statistics.
            {"\n\n"}
            2.3 Device Information:
            Information about your device, such as device type, operating system version, unique device identifiers, IP address, and mobile network information.
            {"\n\n"}
            3. How We Use Your Information
            {"\n\n"}
            • To provide and maintain the App's features, including voice calls and chat services.
            • To process payments and manage your account.
            • To communicate with you regarding updates, promotions, and support.
            • To improve our App and develop new features.
            • To detect and prevent fraudulent or illegal activities.
            {"\n\n"}
            4. Data Sharing and Disclosure
            {"\n\n"}
            • We do not sell your personal information to third parties.
            • We may share your information with trusted service providers who assist in operating the App, subject to confidentiality agreements.
            • We may disclose your data if required by law or to protect our rights.
            {"\n\n"}
            5. In-App Purchases and Payments
            {"\n\n"}
            All payments are processed securely through the app store's payment system. We do not store your payment details directly.
            {"\n\n"}
            6. Your Rights and Choices
            {"\n\n"}
            • You can access, update, or delete your personal information through the App settings or by contacting support.
            • You may opt-out of receiving promotional communications at any time.
            • You can delete your account anytime via the App.
            {"\n\n"}
            7. Data Security
            {"\n\n"}
            We implement industry-standard technical and organizational measures to protect your information from unauthorized access, alteration, disclosure, or destruction.
            {"\n\n"}
            8. Children's Privacy
            {"\n\n"}
            Our App is not intended for children under 18 years. We do not knowingly collect data from anyone under 18.
            {"\n\n"}
            9. Changes to This Privacy Policy
            {"\n\n"}
            We may update this Privacy Policy occasionally. We will notify you of any changes by posting the new Privacy Policy on this page. Continued use of the App after changes means you accept the updated policy.
            {"\n\n"}
            10. Contact Us
            {"\n\n"}
            For any questions about this Privacy Policy or your data, please contact us via the Support section in the App.
            {"\n\n"}
            By using Umang Voice Chat Room, you acknowledge that you have read and agreed to this Privacy Policy.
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
    marginTop:30,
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

export default PrivacyPolicy;