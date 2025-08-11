import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/Ionicons';

const Language = () => {
  const [selectedLanguage, setSelectedLanguage] = useState('English');

  const languageOptions = [
    {
      id: 'english',
      name: 'English',
    },
    {
      id: 'hindi',
      name: 'Hindi',
    },
    {
      id: 'bengali',
      name: 'Bengali',
    },
    {
      id: 'arabic',
      name: 'Arabic',
    },
    {
      id: 'urdu',
      name: 'Urdu',
    },
  ];

  const handleLanguageSelect = (language) => {
    setSelectedLanguage(language);
  };

  const handleSave = () => {
    console.log('Selected language:', selectedLanguage);
    // Add your save logic here
  };

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={['#17096b', '#17096b', '#083fe4']}
        style={styles.gradientBackground}
      >
        {/* Header */}
        <View style={styles.headerContainer}>
          <TouchableOpacity style={styles.backButton}>
            <Icon name="chevron-back" size={24} color="#fff" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Language</Text>
          <TouchableOpacity style={styles.checkButton} onPress={handleSave}>
            <Icon name="checkmark" size={24} color="#fff" />
          </TouchableOpacity>
        </View>

        {/* Language Options */}
        <View style={styles.languageContainer}>
          {languageOptions.map((option) => (
            <TouchableOpacity
              key={option.id}
              style={styles.languageItem}
              onPress={() => handleLanguageSelect(option.name)}
            >
              <Text style={styles.languageTitle}>{option.name}</Text>
              <View style={styles.radioContainer}>
                {selectedLanguage === option.name ? (
                  <View style={styles.radioSelected}>
                    <View style={styles.radioInner} />
                  </View>
                ) : (
                  <View style={styles.radioUnselected} />
                )}
              </View>
            </TouchableOpacity>
          ))}
        </View>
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
  headerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 50,
    paddingBottom: 20,
  },
  backButton: {
    width: 24,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    flex: 1,
    textAlign: 'center',
  },
  checkButton: {
    width: 24,
  },
  languageContainer: {
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  languageItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 20,
  },
  languageTitle: {
    fontSize: 18,
    color: '#fff',
    fontWeight: '500',
  },
  radioContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioSelected: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#00ff88',
    backgroundColor: '#00ff88',
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioInner: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#fff',
  },
  radioUnselected: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.5)',
    backgroundColor: 'transparent',
  },
});

export default Language;
