import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useNavigation } from '@react-navigation/native';

const SelectLanguage = () => {
  const [selectedLanguages, setSelectedLanguages] = useState([]);
  const navigation = useNavigation();
  
  const languages = [
    'English',
    'हिंदी',
    '中文',
    'Español',
    'Français',
    'Deutsch',
    'العربية',
    'Português',
    'Русский',
    '日本語',
    'मराठी',
    'ગુજરાતી',
    'தமிழ்',
    'తెలుగు',
    'বাংলা'
  ];

  const toggleLanguage = (language) => {
    setSelectedLanguages(prev => {
      if (prev.includes(language)) {
        return prev.filter(lang => lang !== language);
      } else if (prev.length < 3) {
        return [...prev, language];
      }
      return prev;
    });
  };

  const renderLanguageChips = () => {
    return (
      <View style={styles.languageContainer}>
        {languages.map((language) => (
          <TouchableOpacity
            key={language}
            onPress={() => toggleLanguage(language)}
            disabled={!selectedLanguages.includes(language) && selectedLanguages.length >= 3}
          >
            {selectedLanguages.includes(language) ? (
              <LinearGradient
                colors={['#2c21fe', '#12a5fb']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={[styles.languageChip, styles.selectedLanguageChip]}
              >
                <Text style={[styles.languageChipText, styles.selectedLanguageChipText]}>
                  {language}
                </Text>
              </LinearGradient>
            ) : (
              <View style={[
                styles.languageChip,
                !selectedLanguages.includes(language) && selectedLanguages.length >= 3 && styles.disabledChip
              ]}>
                <Text style={[
                  styles.languageChipText,
                  !selectedLanguages.includes(language) && selectedLanguages.length >= 3 && styles.disabledChipText
                ]}>
                  {language}
                </Text>
              </View>
            )}
          </TouchableOpacity>
        ))}
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={['#17096b', '#17096b', '#083fe4']}
        locations={[0, 0.7, 1]}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 1 }}
        style={styles.gradientBackground}
      >
        <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
          {/* Main Content */}
          <View style={styles.content}>
            {/* Title Section */}
            <View style={styles.titleContainer}>
              <Text style={styles.title}>Select Language</Text>
              <View style={styles.underline} />
              <Text style={styles.subtitle}>
                Choose 3 languages ({selectedLanguages.length}/3)
              </Text>
            </View>

            {/* Language Selection */}
            <View style={styles.inputGroup}>
             
              {renderLanguageChips()}
            </View>

            {/* Submit Button - Only visible when 3 languages are selected */}
            {selectedLanguages.length === 3 && (
              <TouchableOpacity style={styles.submitButtonContainer} onPress={() => navigation.navigate('HomeScreen')}>
                <LinearGradient
                  colors={['#2911fe', '#03dcfe']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  style={styles.submitButton}
                >
                  <Text style={styles.submitButtonText}>Submit</Text>
                </LinearGradient>
              </TouchableOpacity>
            )}
          </View>
        </ScrollView>
      </LinearGradient>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  gradientBackground: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 60,
  },
  titleContainer: {
    alignItems: 'center',
    marginBottom: 40,
    marginTop:200
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#b0b0b0',
    marginTop: 10,
    textAlign: 'center',
  },
  underline: {
    width: 60,
    height: 3,
    backgroundColor: '#03dcfe',
    borderRadius: 2,
  },
  inputGroup: {
    marginBottom: 24,
  },
  languageContainer: {
    backgroundColor: 'transparent',
    
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 20,
  },
  languageChip: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
    marginBottom: 8,
  },
  selectedLanguageChip: {
    borderColor: 'transparent',
  },
  disabledChip: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  languageChipText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '500',
  },
  selectedLanguageChipText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  disabledChipText: {
    color: 'rgba(255, 255, 255, 0.4)',
  },
  submitButtonContainer: {
    marginTop: 30,
    alignItems: 'center',
    paddingBottom: 40,
  },
  submitButton: {
    paddingHorizontal: 70,
    paddingVertical: 12,
    borderRadius: 30,
    minWidth: 200,
    alignItems: 'center',
  },
  submitButtonText: {
    color: '#fff',
    fontSize: 25,
    fontWeight: '600',
  },
});

export default SelectLanguage;