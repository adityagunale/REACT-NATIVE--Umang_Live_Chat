import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  Dimensions,
  SafeAreaView,
} from 'react-native';
import BackgroundColor from './BackgroundColor';
import { useNavigation } from '@react-navigation/native';

const { width, height } = Dimensions.get('window');

const GenderSelectionScreen = () => {
  const navigation = useNavigation();
  const [selectedGender, setSelectedGender] = useState(null); 

  const handleGenderSelect = (gender) => { 
    setSelectedGender(gender);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#17096b" />

      <BackgroundColor style={styles.gradient}>

        {/* Title */}
        <Text style={styles.title}>Select Your Gender</Text>

        {/* Gender Options */}
        <View style={styles.genderContainer}>

          {/* Male Option */}
          <TouchableOpacity
            style={[styles.genderOption, selectedGender === 'male' && styles.selectedGender]}
            onPress={() => navigation.navigate('SelectLanguage')}
            activeOpacity={0.8}
          >
            <View style={styles.avatarContainer}>
              <View style={[styles.avatar, styles.maleAvatar]}>
                <View style={styles.avatarInner}>
                  <View style={styles.maleAvatarPlaceholder}>
                    <Text style={styles.avatarEmoji}>👨</Text>
                  </View>
                </View>
              </View>
            </View>
            <Text style={styles.genderText}>Male</Text>
          </TouchableOpacity>

          {/* Female Option */}
          <TouchableOpacity
            style={[styles.genderOption, selectedGender === 'female' && styles.selectedGender]}
            onPress={() => navigation.navigate('SelectLanguage')}
            activeOpacity={0.8}
          >
            <View style={styles.avatarContainer}>
              <View style={[styles.avatar, styles.femaleAvatar]}>
                <View style={styles.avatarInner}>
                  <View style={styles.femaleAvatarPlaceholder}>
                    <Text style={styles.avatarEmoji}>👩</Text>
                  </View>
                </View>
              </View>
            </View>
            <Text style={styles.genderText}>Female</Text>
          </TouchableOpacity>

        </View>

      </BackgroundColor>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#17096b',
  },
  gradient: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 0,
    position: 'relative',
  },
  starsContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  star: {
    position: 'absolute',
    width: 4,
    height: 4,
    backgroundColor: '#ffffff',
    borderRadius: 2,
    opacity: 0.8,
  },
  title: {
    fontSize: 26,
    
    fontWeight: 'bold',
    color: '#4fc3f7',
    textAlign: 'center',
    marginBottom: 20,
    marginTop: 10,
  },
  genderContainer: {
    flex: 1,
    justifyContent: 'space-evenly',
    alignItems: 'center',
    paddingBottom: 30,
  },
  genderOption: {
    alignItems: 'center',
    justifyContent: 'center',
    height: '40%',
    minHeight: 180,
    width: '100%',
    marginVertical: 10,
  },
  selectedGender: {
    transform: [{ scale: 1.1 }],
  },
  avatarContainer: {
    marginBottom: 10,
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 3,
    borderColor: '#4fc3f7',
    padding: 5,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  maleAvatar: {
    shadowColor: '#4fc3f7',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 15,
    elevation: 15,
  },
  femaleAvatar: {
    shadowColor: '#e91e63',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 15,
    elevation: 15,
  },
  avatarInner: {
    flex: 1,
    backgroundColor: '#1a1a2e',
    borderRadius: 62,
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  maleAvatarPlaceholder: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  femaleAvatarPlaceholder: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarEmoji: {
    fontSize: 50,
  },
  genderText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#4fc3f7',
    textAlign: 'center',
  },
});

export default GenderSelectionScreen;