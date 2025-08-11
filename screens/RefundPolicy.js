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

const RefundPolicy = () => {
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
          <Text style={styles.title}>Refund Policy – Umang Voice Chat Room</Text>
          <Text style={styles.content}>
            Effective Date: [15/08/2025]
            {"\n\n"}
            1. General Policy
            {"\n\n"}
            All purchases made within Umang Voice Chat Room are considered final and non-refundable. We provide virtual content and services such as voice chat access, virtual coins, and premium features. Once purchased, these services are delivered instantly and cannot be reversed.
            {"\n\n"}
            2. In-App Purchases
            {"\n\n"}
            • Purchases made via Google Play Store are handled by Google Play's payment system.
            • We do not process or manage payments directly.
            • In rare cases, refunds may be considered if the user experiences technical issues or accidental purchases.
            {"\n\n"}
            3. Eligibility for Refund
            {"\n\n"}
            Refund requests will be reviewed on a case-by-case basis and may be approved only under the following conditions:
            {"\n\n"}
            • Duplicate purchase
            • Technical failure (purchase not delivered)
            • Unauthorized transaction (with valid proof)
            {"\n\n"}
            To be eligible for a refund, you must:
            {"\n\n"}
            • Contact us within 48 hours of the transaction
            • Provide the Order ID and relevant proof (e.g., screenshots, error messages)
            {"\n\n"}
            4. How to Request a Refund
            {"\n\n"}
            If you believe you are eligible for a refund, follow one of these options:
            {"\n\n"}
            Via Google Play:
            {"\n\n"}
            1. Open your Google Play account.
            2. Go to \"Order History\".
            3. Find the transaction and tap \"Report a Problem\".
            4. Select the appropriate reason and submit the form.
            {"\n\n"}
            Or Contact Us Directly:
            {"\n\n"}
            Email: [Your Support Email]
            Include:
            {"\n\n"}
            • Your Name
            • Google Order ID (starting with GPA.)
            • Reason for refund request
            • Screenshot (if applicable)
            {"\n\n"}
            5. Refund Timeframe
            {"\n\n"}
            If approved, refunds will be issued to the original payment method within 5–10 business days, depending on your bank or Google Play policy.
            {"\n\n"}
            6. No Refunds For:
            {"\n\n"}
            • Change of mind
            • Partially used services (e.g., consumed coins or completed chats)
            • Misuse or violation of terms
            • Requests after 48 hours of purchase
            {"\n\n"}
            7. Contact Us
            {"\n\n"}
            For support or refund requests, please contact us via:
            {"\n\n"}
            Support Email: [your email]
            In-App Support Section: Available in App Settings
            {"\n\n"}
            By purchasing in the app, you agree to this Refund Policy.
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

export default RefundPolicy;