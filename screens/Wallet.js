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
import Icon from 'react-native-vector-icons/Ionicons';

const Wallet = () => {
  const [activeTab, setActiveTab] = useState('online');

  const handleOfflineClick = () => {
    setActiveTab('offline');
  };

  const handleOnlineClick = () => {
    setActiveTab('online');
  };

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
          <Text style={styles.headerTitle}>Wallet</Text>
          <TouchableOpacity>
            <Text style={styles.recordText}>Record</Text>
          </TouchableOpacity>
        </View>

        <ScrollView contentContainerStyle={styles.content}>
          {/* Coin Balance Section */}
          <View style={styles.coinBalanceContainer}>
            <LinearGradient
              colors={['#d6a92d', '#b58024']}
              start={{x: 0, y: 0}}
              end={{x: 1, y: 0}}
              style={styles.coinBalanceCard}
            >
              <View style={styles.coinBalanceContent}>
                <View style={styles.coinBalanceLeft}>
                  <Text style={styles.myCoinsText}>My coins</Text>
                  <Text style={styles.coinAmount}>10089</Text>
                </View>
                <View style={styles.coinIconContainer}>
                  <Icon name="logo-bitcoin" size={40} color="#fff" />
                </View>
              </View>
            </LinearGradient>
          </View>

          {/* Online/Offline Tabs */}
          <View style={styles.tabContainer}>
            <TouchableOpacity 
              style={styles.tabItem} 
              onPress={handleOnlineClick}
            >
              <Text style={[styles.tabText, activeTab === 'online' && styles.activeTabText]}>Online</Text>
              {activeTab === 'online' && <View style={styles.tabUnderline} />}
            </TouchableOpacity>
            <TouchableOpacity 
              style={styles.tabItem} 
              onPress={handleOfflineClick}
            >
              <Text style={[styles.tabText, activeTab === 'offline' && styles.activeTabText]}>Offline</Text>
              {activeTab === 'offline' && <View style={styles.tabUnderline} />}
            </TouchableOpacity>
          </View>

          {/* Content based on active tab */}
          {activeTab === 'online' ? (
            // Grid of Coin Cards for Online tab
            <View style={styles.gridContainer}>
              {[...Array(9)].map((_, index) => (
                <View key={index} style={styles.cardContainer}>
                  <LinearGradient
                    colors={['#1e3a8a', '#1e40af', '#1d4ed8']}
                    start={{x: 0, y: 0}}
                    end={{x: 0, y: 1}}
                    style={styles.card}
                  >
                    <View style={styles.cardContent}>
                      <View style={styles.coinIconWrapper}>
                        <Icon name="business" size={24} color="#D4AF37" />
                      </View>
                      <Text style={styles.cardCoinAmount}>100</Text>
                      <View style={styles.cardCoinAmount1}>
                          <View style={styles.cardCoinAmount2}>
                      <Text style={styles.cardRupeeAmount}>₹ 100</Text>
                      </View>
                      </View>
                    </View>
                  </LinearGradient>
                </View>
              ))}
            </View>
          ) : (
            // Contact Card for Offline tab
            <View style={styles.offlineContainer}>
              <LinearGradient
                colors={['#1e3a8a', '#3b82f6', '#06b6d4']}
                start={{x: 0, y: 0}}
                end={{x: 1, y: 0}}
                style={styles.contactCard}
              >
                <View style={styles.contactCardContent}>
                  <View style={styles.contactInfo}>
                    <Text style={styles.contactName}>1. Deepak Kumar</Text>
                  </View>
                  <View style={styles.contactActions}>
                    <TouchableOpacity style={styles.actionButton}>
                      <Icon name="chatbubble-ellipses-outline" size={24} color="#fff" />
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.whatsappButton}>
                      <Icon name="logo-whatsapp" size={24} color="#25D366" />
                    </TouchableOpacity>
                  </View>
                </View>
              </LinearGradient>
            </View>
          )}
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
  },
  recordText: {
    fontSize: 16,
    color: '#fff',
    fontWeight: '500',
  },
  content: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  coinBalanceContainer: {
    marginBottom: 30,
  },
  coinBalanceCard: {
    borderRadius: 20,
    padding: 20,
    shadowColor: '#D4AF37',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  coinBalanceContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  coinBalanceLeft: {
    flex: 1,
  },
  myCoinsText: {
    fontSize: 16,
    color: '#fff',
    marginBottom: 8,
    fontWeight: '500',
  },
  coinAmount: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#fff',
  },
  coinIconContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabContainer: {
    flexDirection: 'row',
    marginBottom: 25,
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 10,
  },
  tabText: {
    fontSize: 18,
    color: '#fff',
    fontWeight: '600',
  },
  activeTabText: {
    color: '#21d6ff',
  },
  tabUnderline: {
    width: 30,
    height: 3,
    backgroundColor: '#21d6ff',
    borderRadius: 2,
    marginTop: 5,
  },
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  cardContainer: {
    width: '30%',
    marginBottom: 15,
  },
  card: {
    borderRadius: 15,
    padding: 15,
    borderWidth: 2,
    borderColor: '#21d6ff',
    shadowColor: '#21d6ff',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  cardContent: {
    alignItems: 'center',
  },
  coinIconWrapper: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(212, 175, 55, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  cardCoinAmount: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 4,
  },
  cardCoinAmount1: {
    backgroundColor:"#1810fe",
    width: 110, // Added width to feet container
   
    height: 30,
    marginBottom:-12,
    borderBottomLeftRadius:10,
    borderBottomRightRadius:10,
  },
  
  cardRupeeAmount: {
    fontSize: 18,
    color: '#fff',
    fontWeight: '500',
    textAlign: 'center',
    marginTop:6
  },
  // Offline tab styles
  offlineContainer: {
    marginTop: 20,
  },
  contactCard: {
    borderRadius: 15,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  contactCardContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  contactInfo: {
    flex: 1,
  },
  contactName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
  },
  contactActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 15,
  },
  actionButton: {
    padding: 8,
  },
  whatsappButton: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 8,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
});

export default Wallet;
