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

const TermOfUse = () => {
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
          <Text style={styles.title}>Terms of Use – Umang Voice Chat Room</Text>
          <Text style={styles.content}>
            1. Introduction:
            Welcome to Umang Voice Chat Room, a social voice chat and voice calling application. By using this app, you agree to abide by the following terms and conditions.
            {"\n\n"}
            2. User Eligibility:
            You must be at least 18 years old to use this app. By using this app, you confirm that you meet the eligibility criteria.
            {"\n\n"}
            3. Use of the App:
            - This app allows you to join public and private voice chat rooms and make voice calls to other users.
            - You agree to use the app only for lawful and respectful communication.
            - Any form of abuse, harassment, or objectionable content is strictly prohibited.
            {"\n\n"}
            4. Account Responsibility:
            - You are responsible for maintaining the confidentiality of your account.
            - You must not share your login credentials with anyone.
            - If you suspect any unauthorized access, please report it through the app support section.
            {"\n\n"}
            5. Privacy & Data:
            - We value your privacy. Your personal data will be handled securely and used only to improve the app experience.
            - Voice data and chat interactions are not shared publicly or with third parties, unless required by law.
            {"\n\n"}
            6. Payments & Coins:
            - The app may offer in-app purchases like coins or premium features.
            - All purchases are final and non-refundable unless stated otherwise by app store policies.
            {"\n\n"}
            7. Termination of Account:
            - Umang Voice Chat Room reserves the right to suspend or terminate your account if you violate any terms.
            - You may also delete your account anytime from the app's settings.
            {"\n\n"}
            8. App Content:
            - Some visuals, avatars, or icons may be generated using artificial intelligence (AI).
            - These do not represent real individuals. Any similarity is purely coincidental.
            {"\n\n"}
            9. Changes to Terms:
            We may update these terms from time to time. Continued use of the app means you accept the updated terms.
            {"\n\n"}
            10. Support:
            If you have questions, concerns, or complaints, please reach out to us from the Support section in the app.
            {"\n\n"}
            Note: These Terms of Use are a general guideline and do not replace any legal rules under applicable laws, including the Indian Penal Code or IT Act.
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

export default TermOfUse;