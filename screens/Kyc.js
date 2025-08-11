import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  StyleSheet,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/Ionicons';

const Kyc = () => {
  const [panNumber, setPanNumber] = useState('');
  const [aadharNumber, setAadharNumber] = useState('');
  const [panFile, setPanFile] = useState('');
  const [aadharFrontFile, setAadharFrontFile] = useState('');
  const [aadharBackFile, setAadharBackFile] = useState('');

  const handleFilePick = (setFile) => {
    // This would be implemented with a file picker like react-native-document-picker
    // For now, we'll just set a placeholder
    setFile('image.jpeg');
  };

  const handleSubmit = () => {
    console.log('Submitting KYC form...');
  };

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={["#17096b", "#17096b", "#083fe4"]}
        style={styles.gradientBackground}
      >
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton}>
            <Icon name="arrow-back" size={24} color="#fff" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>KYC</Text>
          <View style={{ width: 24 }} />
        </View>

        <ScrollView contentContainerStyle={styles.content}>
          {/* Pan Card Section */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Pan Card</Text>
            
            <View style={styles.inputContainer}>
              <TextInput
                style={styles.input}
                placeholder="Inter Your Pan Number"
                placeholderTextColor="#9ca3af"
                value={panNumber}
                onChangeText={setPanNumber}
                width={'73%'}
               
              />
              <TouchableOpacity style={styles.verifyButton}>
                <Text style={styles.verifyButtonText}>Verify</Text>
              </TouchableOpacity>
            </View>
            
            <View style={styles.fileUploadContainer}>
              <Text style={styles.fileLabel}>Pan Card</Text>
              <View style={styles.fileInputRow}>
                <Text style={styles.fileName} numberOfLines={1}>
                  {panFile || 'image.jpeg'}
                </Text>
                <TouchableOpacity 
                  style={styles.chooseFileButton}
                  onPress={() => handleFilePick(setPanFile)}
                >
                  <Text style={styles.chooseFileText}>Choose File</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>

          {/* Aadhar Card Section */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Adhar Card</Text>
            
            <View style={styles.inputContainer}>
              <TextInput
                style={styles.input}
                placeholder="Adhar Number"
                placeholderTextColor="#9ca3af"
                value={aadharNumber}
                onChangeText={setAadharNumber}
                width={'73%'}
              />
              <TouchableOpacity style={styles.verifyButton}>
                <Text style={styles.verifyButtonText}>Verify</Text>
              </TouchableOpacity>
            </View>
            
            {/* Aadhar Front */}
            <View style={styles.fileUploadContainer}>
              <Text style={styles.fileLabel}>Adhar Card Front Side</Text>
              <View style={styles.fileInputRow}>
                <Text style={styles.fileName} numberOfLines={1}>
                  {aadharFrontFile || 'image.jpeg'}
                </Text>
                <TouchableOpacity 
                  style={styles.chooseFileButton}
                  onPress={() => handleFilePick(setAadharFrontFile)}
                >
                  <Text style={styles.chooseFileText}>Choose File</Text>
                </TouchableOpacity>
              </View>
            </View>
            
            {/* Aadhar Back */}
            <View style={[styles.fileUploadContainer, { marginTop: 15 }]}>
              <Text style={styles.fileLabel}>Adhar Card Back Side</Text>
              <View style={styles.fileInputRow}>
                <Text style={styles.fileName} numberOfLines={1}>
                  {aadharBackFile || 'image.jpeg'}
                </Text>
                <TouchableOpacity 
                  style={styles.chooseFileButton}
                  onPress={() => handleFilePick(setAadharBackFile)}
                >
                  <Text style={styles.chooseFileText}>Choose File</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>

          {/* Submit Button */}
          <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
            <LinearGradient
              colors={["#2911fe", "#03dcfe"]}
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
    justifyContent: 'space-between',
    padding: 15,
    paddingTop: 10,
    marginTop: 30,
  },
  backButton: {
    padding: 5,
  },
  headerTitle: {
    color: '#fff',
    fontSize: 22,
    fontWeight: 'bold',
  },
  content: {
    padding: 15,
    paddingBottom: 30,
  },
  section: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 12,
    padding: 15,
    marginBottom: 20,
  },
  sectionTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 15,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  input: {
    flex: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 8,
    padding: 12,
    color: '#fff',
    marginRight: 10,
  },
  verifyButton: {
    backgroundColor: '#02c1e1',
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 20,
    
  marginLeft: 20
  },
  verifyButtonText: {
    color: '#fff',
    fontWeight: '500',
  },
  fileUploadContainer: {
    marginBottom: 10,
  },
  fileLabel: {
    color: '#fff',
    marginBottom: 8,
    fontSize: 14,
  },
  fileInputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 8,
    padding: 12,
  },
  fileName: {
    flex: 1,
    color: '#9ca3af',
    marginRight: 10,
  },
  chooseFileButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 6,
    paddingVertical: 6,
    paddingHorizontal: 12,
  },
  chooseFileText: {
    color: '#fff',
    fontSize: 12,
  },
  submitButtonContainer: {
    marginTop: 20,
    marginBottom: 30,
    borderRadius: 8,
    overflow: 'hidden',
  },
  submitButton: {
    paddingVertical: 15,
    alignItems: 'center',
    borderRadius: 8,
  },
  submitButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  gradient: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 15,
    paddingTop: 10,
    marginTop: 30,
  },
  backButton: {
    padding: 5,
  },
  headerTitle: {
    color: '#fff',
    fontSize: 24,
    fontWeight: 'bold',
  },
  infoBanner: {
    marginHorizontal: 20,
    marginBottom: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    borderWidth: 1,
    borderColor: 'rgba(2, 193, 225, 0.4)',
    borderRadius: 12,
    padding: 16,
  },
  infoBannerTitle: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 6,
  },
  infoBannerText: {
    color: '#c7d2fe',
    fontSize: 13,
    lineHeight: 18,
  },
  formContainer: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  sectionHeader: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
    marginTop: 10,
    marginBottom: 10,
  },
  inputGroup: {
    marginBottom: 16,
  },
  label: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '500',
    marginBottom: 8,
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
  },
  row: {
    flexDirection: 'row',
    gap: 12,
  },
  rowItem: {
    flex: 1,
  },
  uploadRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 12,
  },
  uploadTile: {
    flex: 1,
    height: 120,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#02c1e1',
    backgroundColor: 'transparent',
    alignItems: 'center',
    justifyContent: 'center',
  },
  uploadTileSelected: {
    backgroundColor: 'rgba(33, 214, 255, 0.08)',
  },
  uploadInner: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  uploadSelectedInner: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  uploadLabel: {
    marginTop: 8,
    color: '#e5e7eb',
    fontSize: 13,
  },
  uploadSelectedText: {
    marginTop: 8,
    color: '#e5e7eb',
    fontSize: 13,
    fontWeight: '600',
  },
  submitButtonContainer: {
    marginTop: 20,
    alignItems: 'center',
  },
  submitButton: {
    paddingHorizontal: 70,
    paddingVertical: 12,
    borderRadius: 40,
    minWidth: 200,
    alignItems: 'center',
  },
  submitButtonText: {
    color: '#fff',
    fontSize: 25,
    fontWeight: '600',
  },
});

export default Kyc;