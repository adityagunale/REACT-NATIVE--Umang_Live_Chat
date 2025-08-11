import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  TextInput,
  ScrollView,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/Ionicons';

const HelpAndSupport = () => {
  const [reason, setReason] = useState('None');
  const [otherReason, setOtherReason] = useState('');
  const [query, setQuery] = useState('');
  const [showDropdown, setShowDropdown] = useState(false);

  const reasons = ['Add Coin Issue', 'User Report', 'Host Report', 'Withdraw Issue','Bank Account Issue', 'Other'];

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={['#17096b', '#17096b', '#083fe4']}
        style={styles.gradientBackground}
      >
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton}>
            <Icon name="chevron-back" size={28} color="#fff" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Help & Support</Text>
        </View>

        <View style={styles.divider} />

        {/* Main Content */}
        <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
          {/* Reason Dropdown */}
          <View style={styles.inputContainer}>
            <Text style={styles.label}>Reason</Text>
            <TouchableOpacity 
              style={styles.dropdownContainer}
              onPress={() => setShowDropdown(!showDropdown)}
            >
              <Text style={styles.dropdownText}>{reason}</Text>
              <Icon name="chevron-down" size={20} color="#fff" />
            </TouchableOpacity>
            
            {showDropdown && (
              <View style={styles.dropdownList}>
                {reasons.map((item, index) => (
                  <TouchableOpacity
                    key={index}
                    style={styles.dropdownItem}
                    onPress={() => {
                      setReason(item);
                      setShowDropdown(false);
                    }}
                  >
                    <Text style={styles.dropdownItemText}>{item}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            )}
          </View>

          {/* Your Reason Input */}
          <View style={styles.inputContainer}>
            <Text style={styles.label}>Your Reason</Text>
            <TextInput
              style={styles.textInput}
              placeholder="Other Reason"
              placeholderTextColor="#888"
              value={otherReason}
              onChangeText={setOtherReason}
            />
          </View>

          {/* Your Query Input */}
          <View style={styles.inputContainer}>
            <Text style={styles.label}>Your Query</Text>
            <View style={styles.textAreaContainer}>
              <TextInput
                style={styles.textArea}
                placeholder="Input"
                placeholderTextColor="#888"
                multiline
                numberOfLines={6}
                value={query}
                onChangeText={setQuery}
                textAlignVertical="top"
              />
              <Text style={styles.charCounter}>{query.length}/300</Text>
            </View>
          </View>

          {/* Upload Button */}
          <TouchableOpacity style={styles.uploadButton}>
            <Icon name="arrow-up" size={24} color="#fff" />
            <Text style={styles.uploadButtonText}>Upload Screenshot/Video Recording</Text>
          </TouchableOpacity>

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
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 50,
    paddingBottom: 20,
  },
  backButton: {
    padding: 8,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginLeft: 20,
  },
  divider: {
    height: 1,
    backgroundColor: '#fff',
    marginHorizontal: 20,
    opacity: 0.3,
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 30,
  },
  inputContainer: {
    marginBottom: 25,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 10,
  },
  dropdownContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: '#02c1e1',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  dropdownText: {
    fontSize: 16,
    color: '#fff',
  },
  dropdownList: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: '#02c1e1',
    borderRadius: 12,
    marginTop: 5,
  },
  dropdownItem: {
    paddingVertical: 12,
    paddingHorizontal: 15,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.1)',
  },
  dropdownItemText: {
    fontSize: 16,
    color: '#fff',
  },
  textInput: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: '#02c1e1',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    color: '#fff',
    fontSize: 16,
  },
  textAreaContainer: {
    position: 'relative',
  },
  textArea: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: '#02c1e1',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    paddingBottom: 40,
    fontSize: 16,
    color: '#fff',
    minHeight: 120,
  },
  charCounter: {
    position: 'absolute',
    bottom: 10,
    right: 16,
    fontSize: 14,
    color: '#9ca3af',
  },
  uploadButton: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: '#02c1e1',
    borderRadius: 12,
    paddingVertical: 15,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  uploadButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 10,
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

export default HelpAndSupport;
