import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
  TextInput,
  Image
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/Ionicons';

const Withdrawal = () => {
  const [activeTab, setActiveTab] = useState('bank');
  const [withdrawalAmount, setWithdrawalAmount] = useState('');
  const [bankDetails, setBankDetails] = useState({
    bankName: '',
    accountNumber: '',
    confirmAccountNumber: '',
    ifscCode: '',
    receiverName: ''
  });
  const [upiId, setUpiId] = useState('');

  const handleInputChange = (field, value) => {
    setBankDetails(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const renderBankAccountForm = () => (
    <View style={styles.section}>
      <TextInput
        style={[styles.input, styles.bankInput]}
        placeholder="Bank Name"
        placeholderTextColor="#aaa"
        value={bankDetails.bankName}
        onChangeText={(text) => handleInputChange('bankName', text)}
      />
      
      <TextInput
        style={[styles.input, styles.bankInput]}
        placeholder="Account Number"
        placeholderTextColor="#aaa"
        keyboardType="numeric"
        value={bankDetails.accountNumber}
        onChangeText={(text) => handleInputChange('accountNumber', text)}
      />
      
      <TextInput
        style={[styles.input, styles.bankInput]}
        placeholder="Confirm account number"
        placeholderTextColor="#aaa"
        keyboardType="numeric"
        value={bankDetails.confirmAccountNumber}
        onChangeText={(text) => handleInputChange('confirmAccountNumber', text)}
      />
      
      <TextInput
        style={[styles.input, styles.bankInput]}
        placeholder="IFSC CODE"
        placeholderTextColor="#aaa"
        value={bankDetails.ifscCode}
        onChangeText={(text) => handleInputChange('ifscCode', text)}
        autoCapitalize="characters"
      />
      
      <TextInput
        style={[styles.input, styles.bankInput]}
        placeholder="Receiver Name"
        placeholderTextColor="#aaa"
        value={bankDetails.receiverName}
        onChangeText={(text) => handleInputChange('receiverName', text)}
      />
    </View>
  );

  const renderUPIForm = () => (
    <View style={styles.section}>
      <View style={styles.upiInputContainer}>
        <TextInput
          style={[styles.input, styles.upiInput]}
          placeholder="Inter UPI ID"
          placeholderTextColor="#aaa"
          value={upiId}
          onChangeText={setUpiId}
        />
        <TouchableOpacity style={styles.verifyButton}>
          <Text style={styles.verifyButtonText}>Verify</Text>
        </TouchableOpacity>
      </View>
      <Text style={styles.savedUpiText}>Umang@oksbi</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={['#17096b', '#17096b', '#083fe4']}
        style={styles.gradientBackground}
      >
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton}>
            <Icon name="arrow-back" size={24} color="#fff" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Withdrawal</Text>
          <View style={{ width: 24 }} />
        </View>

        <ScrollView contentContainerStyle={styles.content}>
          {/* Total Coins Card */}
          <View style={styles.coinCard}>
            <LinearGradient
              colors={['#d6a92d', '#b58024']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.coinGradient}
            >
              <View style={styles.coinContent}>
                <View>
                  <Text style={styles.totalCoinsText}>Total Coins</Text>
                  <Text style={styles.coinAmount}>10089</Text>
                </View>
                <View style={styles.coinIconContainer}>
                  <Icon name="logo-bitcoin" size={40} color="#FFD700" />
                </View>
              </View>
            </LinearGradient>
          </View>

          {/* Rules Section */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Rule</Text>
            <View style={styles.ruleItem}>
              <Text style={styles.ruleNumber}>1.</Text>
              <Text style={styles.ruleText}>16.70 Coins = 1 INR</Text>
            </View>
            <View style={styles.ruleItem}>
              <Text style={styles.ruleNumber}>2.</Text>
              <Text style={styles.ruleText}>Transparent coin-to-cash conversion system.</Text>
            </View>
            <View style={styles.ruleItem}>
              <Text style={styles.ruleNumber}>3.</Text>
              <Text style={styles.ruleText}>Must be at least ₹ 200 to withdraw</Text>
            </View>
          </View>

          {/* KYC Banner */}
          <TouchableOpacity style={styles.kycBanner}>
            <Text style={styles.kycText}>Complete Your KYC</Text>
            <View style={{backgroundColor: '#02c1e1', borderRadius: 15, paddingHorizontal: 15, paddingVertical: 8, flexDirection: 'row', alignItems: 'center', justifyContent: 'center'}}>
              <Text style={styles.verifyText}>Verify</Text>
              <Icon name="chevron-forward" size={16} color="#fff" />
            </View>
          </TouchableOpacity>

          {/* Withdrawal Input */}
          <View style={styles.inputSection}>
            <View style={styles.inputRow}>
              <TextInput
                style={[styles.input, styles.coinInput]}
                placeholder="Input Withdrawal Coin"
                placeholderTextColor="#aaa"
                keyboardType="numeric"
                value={withdrawalAmount}
                onChangeText={setWithdrawalAmount}
              />
              <TouchableOpacity>
                <LinearGradient
                  colors={['#2911fe', '#03dcfe']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  style={styles.calculateButton}
                >
                  <Text style={styles.calculateText}>Calculate</Text>
                </LinearGradient>
              </TouchableOpacity>
            </View>
            <View style={styles.inrInputContainer}>
              <TextInput
                style={[styles.input, styles.inrInput]}
                placeholder="INR"
                placeholderTextColor="#fff"
                editable={false}
              />
            </View>
          </View>

          {/* Tabs */}
          <View style={styles.tabContainer}>
            <TouchableOpacity 
              style={[styles.tab, activeTab === 'bank' && styles.activeTab]}
              onPress={() => setActiveTab('bank')}
            >
              <Text style={[styles.tabText, activeTab === 'bank' && styles.activeTabText]}>
                Bank Account
              </Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={[styles.tab, activeTab === 'upi' && styles.activeTab]}
              onPress={() => setActiveTab('upi')}
            >
              <Text style={[styles.tabText, activeTab === 'upi' && styles.activeTabText]}>
                UPI
              </Text>
            </TouchableOpacity>
          </View>

          {activeTab === 'bank' ? renderBankAccountForm() : renderUPIForm()}

          {/* Withdrawal Button */}
          <TouchableOpacity style={styles.withdrawButton}>
            <LinearGradient
              colors={['#2911fe', '#03dcfe']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.withdrawButtonGradient}
            >
              <Text style={styles.withdrawButtonText}>Withdraw Now</Text>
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
    marginTop:30
  },
  backButton: {
    padding: 5,
  },
  headerTitle: {
    color: '#fff',
    fontSize: 25,
    fontWeight: 'bold',
  },
  content: {
    padding: 15,
    paddingBottom: 30,
  },
  coinCard: {
    borderRadius: 10,
    marginBottom: 20,
    overflow: 'hidden',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
  },
  coinGradient: {
    padding: 20,
  },
  coinContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  totalCoinsText: {
    color: '#fff',
    fontSize: 16,
    marginBottom: 5,
  },
  coinAmount: {
    color: '#fff',
    fontSize: 24,
    fontWeight: 'bold',
  },
  coinIconContainer: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  coinIcon: {
    width: 30,
    height: 30,
    tintColor: '#fff',
  },
  section: {
    backgroundColor: 'transparent',
    borderRadius: 10,
    padding: 15,
    marginBottom: 20,
    
  },
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 10,
    padding: 5,
    marginBottom: 20,
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    borderRadius: 8,
  },
  activeTab: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
  },
  tabText: {
    color: '#aaa',
    fontSize: 14,
    fontWeight: '500',
  },
  activeTabText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 10,
    padding: 5,
    marginBottom: 20,
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    borderRadius: 8,
  },
  activeTab: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
  },
  tabText: {
    color: '#aaa',
    fontSize: 14,
    fontWeight: '500',
  },
  activeTabText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
    paddingBottom: 10,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
  },
  upiText: {
    color: '#fff',
    fontSize: 14,
  },
  ruleItem: {
    flexDirection: 'row',
    marginBottom: 8,
    alignItems: 'flex-start',
  },
  ruleNumber: {
    color: '#fff',
    marginRight: 10,
    fontSize: 14,
  },
  ruleText: {
    color: '#fff',
    flex: 1,
    fontSize: 14,
    lineHeight: 20,
  },
  kycBanner: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#7b2cbf',
    borderRadius: 10,
    padding: 15,
    marginBottom: 20,
  },
  kycText: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '500',
  },
  verifyButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#5a189a',
    paddingVertical: 8,
    paddingHorizontal: 15,
    borderRadius: 15,
  },
  verifyText: {
    color: '#fff',
    fontSize: 12,
    marginRight: 5,
    fontWeight: '500',
    textAlign: 'center',
  },
  inputSection: {
    marginBottom: 20,
  },
  inputRow: {
    flexDirection: 'row',
    marginBottom: 10,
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
  coinInput: {
    flex: 1,
    marginRight: 10,
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: '#02c1e1',
  },
  calculateButton: {
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 12,
    minWidth: 100,
    elevation: 3,
  },
  calculateText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  inrInputContainer: {
    borderRadius: 8,
    overflow: 'hidden',
  },
  inrInput: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: '#02c1e1',
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  bankInput: {
    marginBottom: 12,
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: '#02c1e1',
  },
  upiInputContainer: {
    flexDirection: 'row',
    marginBottom: 10,
  },
  upiInput: {
    flex: 1,
    marginRight: 10,
  },
  verifyButton: {
    backgroundColor: '#02c1e1',
    borderRadius: 8,
    paddingHorizontal: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  verifyButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 14,
  },
  savedUpiText: {
    color: '#4CAF50',
    fontSize: 14,
    marginTop: 5,
  },
  upiInputContainer: {
    flexDirection: 'row',
    marginBottom: 10,
  },
  upiInput: {
    flex: 1,
    marginRight: 10,
  },
  verifyButton: {
    backgroundColor: '#02c1e1',
    borderRadius: 8,
    paddingHorizontal: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  verifyButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 14,
  },
  savedUpiText: {
    color: '#4CAF50',
    fontSize: 14,
    marginTop: 5,
  },
  withdrawButton: {
    borderRadius: 30,
    overflow: 'hidden',
    marginTop: 20,
    alignItems: 'center',
  },
  withdrawButtonGradient: {
    paddingHorizontal: 70,
    paddingVertical: 12,
    borderRadius: 30,
    minWidth: 200,
    alignItems: 'center',
  },
  withdrawButtonText: {
    color: '#fff',
    fontSize: 25,
    fontWeight: 'bold',
  },
});

export default Withdrawal;