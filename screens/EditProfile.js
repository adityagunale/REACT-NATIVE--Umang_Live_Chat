import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  StyleSheet,
  Image,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialIcons';

const EditProfile = () => {
  const [name, setName] = useState('Your Name');
  const [username, setUsername] = useState('Fixed Username');
  const [userId, setUserId] = useState('Id Number In Counting');
  const [bio, setBio] = useState('Hi I Am Naruto');
  const [selectedLanguages, setSelectedLanguages] = useState(['हिन्दी', 'English', 'मराठी']);

  const languages = ['हिन्दी', 'English', 'मराठी', 'ગુજરાતી', 'தமிழ்'];

  const EditIcon = ({ color = '#fff', size = 16 }) => (
    <Icon name="edit" size={size} color={color} />
  );

  const toggleLanguage = (language) => {
    setSelectedLanguages(prev => {
      if (prev.includes(language)) {
        return prev.filter(lang => lang !== language);
      } else {
        return [...prev, language];
      }
    });
  };

  const renderLanguageChips = () => {
    return (
      <View style={styles.languageContainer}>
        {languages.map((language) => (
          <TouchableOpacity
            key={language}
            onPress={() => toggleLanguage(language)}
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
              <View style={styles.languageChip}>
                <Text style={styles.languageChipText}>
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
        style={styles.gradient}
      >
        <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
          {/* Profile Image Section */}
          <View style={styles.profileImageSection}>
            <View style={styles.profileImageContainer}>
              <LinearGradient
                colors={['#141fdd', '#21d6ff']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.profileImageBorder}
              >
                <Image 
                  source={require('../assets/avtar.jpg')} 
                  style={styles.profileImage} 
                  resizeMode="cover"
                />
              </LinearGradient>
              
              {/* Edit Icon */}
              <TouchableOpacity style={styles.editIconContainer}>
                <LinearGradient
                  colors={['#141fdd', '#21d6ff']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.editIconBackground}
                >
                  <EditIcon size={20} />
                </LinearGradient>
              </TouchableOpacity>
            </View>
            
            <Text style={styles.editImageText}>Edit Image</Text>
          </View>

          {/* Form Fields */}
          <View style={styles.formContainer}>
            {/* Your Name */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Your Name</Text>
              <View style={styles.inputContainer}>
                <TextInput
                  style={styles.input}
                  value={name}
                  onChangeText={setName}
                  placeholderTextColor="#9ca3af"
                />
                <View style={styles.inputIconContainer}>
                  <LinearGradient
                    colors={['#141fdd', '#21d6ff']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={styles.inputIcon}
                  >
                    <EditIcon size={16} />
                  </LinearGradient>
                </View>
              </View>
              <Text style={styles.charCount}>14/30</Text>
            </View>

            {/* Username */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Username</Text>
              <TextInput
                style={styles.input}
                value={username}
                onChangeText={setUsername}
                placeholderTextColor="#9ca3af"
              />
            </View>

            {/* User ID */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>User ID</Text>
              <TextInput
                style={styles.input}
                value={userId}
                onChangeText={setUserId}
                placeholderTextColor="#9ca3af"
              />
            </View>

            {/* Bio */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Bio</Text>
              <TextInput
                style={[styles.input, styles.bioInput]}
                value={bio}
                onChangeText={setBio}
                multiline={true}
                numberOfLines={4}
                textAlignVertical="top"
                placeholderTextColor="#9ca3af"
              />
              <Text style={styles.charCount}>14/100</Text>
            </View>

            {/* Language */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Language</Text>
              {renderLanguageChips()}
            </View>

            {/* Submit Button */}
            <TouchableOpacity style={styles.submitButtonContainer}>
              <LinearGradient
                colors={['#2911fe', '#03dcfe']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.submitButton}
              >
                <Text style={styles.submitButtonText}>Submit</Text>
              </LinearGradient>
            </TouchableOpacity>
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
  gradient: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  profileImageSection: {
    alignItems: 'center',
    paddingTop: 40,
    paddingBottom: 30,
  },
  profileImageContainer: {
    position: 'relative',
    marginBottom: 16,
  },
  profileImageBorder: {
    width: 120,
    height: 120,
    borderRadius: 60,
    padding: 4,
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileImage: {
    width: 112,
    height: 112,
    backgroundColor: '#fff',
    borderRadius: 56,
  },
  editIconContainer: {
    position: 'absolute',
    bottom: 8,
    right: 8,
  },
  editIconBackground: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  editImageText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '500',
  },
  formContainer: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  inputGroup: {
    marginBottom: 24,
  },
  label: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 8,
  },
  inputContainer: {
    position: 'relative',
  },
  input: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: '#02c1e1',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    color: '#fff',
    fontSize: 16,
    paddingRight: 50,
  },
  bioInput: {
    height: 100,
    paddingTop: 12,
  },
  inputIconContainer: {
    position: 'absolute',
    right: 12,
    top: 12,
  },
  inputIcon: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  charCount: {
    color: '#9ca3af',
    fontSize: 14,
    alignSelf: 'flex-end',
    marginTop: 4,
  },
  languageContainer: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: '#02c1e1',
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  languageChip: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },
  selectedLanguageChip: {
    borderColor: 'transparent',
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
  submitButtonContainer: {
    marginTop: 20,
    alignItems: 'center',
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
    fontWeight: 'Bold',
    fontWeight:600
  },
});

export default EditProfile;