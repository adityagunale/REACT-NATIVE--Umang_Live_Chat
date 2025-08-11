import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  StyleSheet,
  Image,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialIcons';
import BottomTab from './BottomTab';

const CallAppUI = () => {
  const [selectedTab, setSelectedTab] = useState('Trending');

  const users = [
    { id: 1, name: 'Khushi', languages: 'हिन्दी, English', online: true },
    { id: 2, name: 'Priya singh', languages: 'हिन्दी, English', online: true },
    { id: 3, name: 'Queen', languages: 'हिन्दी, English', online: true },
    { id: 4, name: 'Simar', languages: 'हिन्दी, English', online: true },
    { id: 5, name: 'Queen Muskan', languages: 'हिन्दी, English', online: true },
    { id: 6, name: 'Moon', languages: 'हिन्दी, English', online: true },
  ];

  const tabs = ['All', 'Star', 'Trending', 'New'];

  // Icon components using react-native-vector-icons
  const PhoneIcon = ({ color = '#fff', size = 16 }) => (
    <Icon name="phone" size={size} color={color} />
  );

  const PlusIcon = ({ color = '#000', size = 16 }) => (
    <Icon name="add" size={size} color={color} />
  );

  const PlayIcon = ({ color = '#4ade80', size = 12 }) => (
    <Icon name="play-arrow" size={size} color={color} />
  );

  const MenuIcon = ({ color = '#000', size = 16 }) => (
    <Icon name="menu" size={size} color={color} />
  );

  const renderAudioWaveform = () => (
    <View style={styles.waveformContainer}>
      <PlayIcon />
      <View style={styles.waveform}>
        {[2, 4, 3, 5, 2, 3, 4, 2].map((height, index) => (
          <View
            key={index}
            style={[
              styles.waveformBar,
              { height: height * 2 }
            ]}
          />
        ))}
      </View>
    </View>
  );

  const renderUserCard = (user) => (
    <View key={user.id} style={styles.cardWrapper}>
      {/* Gradient border overlay for the entire card */}
      <LinearGradient
        colors={['#360ead', '#09cded']}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 1 }}
        style={styles.borderOverlay}
      />
      
      {/* Shadow container with gradient shadow effect */}
      <View style={styles.shadowContainer}>
        <LinearGradient
          colors={['#0627fe', '#140691']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.userCard}
        >
          {/* User Image with gradient border */}
          <View style={styles.userImageContainer}>
            <LinearGradient
              colors={['#141fdd', '#21d6ff']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.userImageBorder}
            >
              <Image 
                source={require('../assets/avtar.jpg')} 
                style={styles.userImage} 
                resizeMode="cover"
              />
            </LinearGradient>
          </View>

          {/* User Info */}
          <View style={styles.userInfo}>
            <Text style={styles.userName}>{user.name}</Text>
            {renderAudioWaveform()}
            <Text style={styles.userLanguages}>{user.languages}</Text>
          </View>

          {/* Actions */}
          <View style={styles.actionsContainer}>
            <View style={styles.onlineStatus}>
              <View style={styles.onlineDot} />
              <Text style={styles.onlineText}>online</Text>
            </View>
            <LinearGradient
              colors={['#141fdd', '#21d6ff']}
              start={{ x: 0, y: 0 }}
              end={{ x: 0, y: 1 }}
              style={styles.callButton}
            >
              <PhoneIcon size={14} />
              <Text style={styles.callButtonText}>Call Now</Text>
            </LinearGradient>
          </View>
        </LinearGradient>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={['#17096b', '#17096b', '#083fe4']}
        locations={[0, 0.7, 1]}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 1 }}
        style={styles.gradient}
      >
        <ScrollView style={styles.scrollView} contentContainerStyle={{ paddingBottom: 100 }}>
          {/* Top Bar */}
          <View style={styles.topBar}>
            <TouchableOpacity style={styles.topButton}>
              <Text style={styles.topButtonText}>हिन्दी</Text>
              <MenuIcon />
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.topButton}>
              <Text style={styles.topButtonText}>₹ 30.25</Text>
              <PlusIcon />
            </TouchableOpacity>
          </View>

          {/* Promo Card */}
          <View style={styles.promoContainer}>
            <LinearGradient
              colors={['#9333ea', '#1e293b']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.promoCard}
            >
              {/* Left Icon Section */}
              <View style={styles.promoIconContainer}>
                <View style={styles.promoMainIcon}>
                  <PhoneIcon color="#fff" size={20} />
                </View>
                {/* Percentage Badge */}
                <View style={styles.percentageBadge}>
                  <Text style={styles.percentageText}>%</Text>
                </View>
                {/* Coin Icon */}
                <View style={styles.coinIcon}>
                  <View style={styles.coinInner} />
                </View>
              </View>

              {/* Center Content */}
              <View style={styles.promoContent}>
                <Text style={styles.promoTitle}>Talk for 20 mins</Text>
                <View style={styles.priceContainer}>
                  <Text style={styles.currentPrice}>₹89</Text>
                  <Text style={styles.originalPrice}>₹114</Text>
                  <Text style={styles.discount}>-22%</Text>
                </View>
              </View>

              {/* Recharge Button */}
              <TouchableOpacity style={styles.rechargeButton}>
                <Text style={styles.rechargeButtonText}>Recharge</Text>
              </TouchableOpacity>
            </LinearGradient>
          </View>

          {/* Tabs */}
          <View style={styles.tabsContainer}>
            {tabs.map((tab) => (
              <TouchableOpacity
                key={tab}
                style={[
                  styles.tab,
                  selectedTab === tab ? styles.activeTab : styles.inactiveTab
                ]}
                onPress={() => setSelectedTab(tab)}
              >
                <Text style={[
                  styles.tabText,
                  selectedTab === tab ? styles.activeTabText : styles.inactiveTabText
                ]}>
                  {tab}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* User List */}
          <View style={styles.userList}>
            {users.map(renderUserCard)}
          </View>
        </ScrollView>
        <BottomTab />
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
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 32,
    paddingBottom: 20,
  },
  topButton: {
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  topButtonText: {
    color: '#1e293b',
    fontWeight: 'bold',
  },
  promoContainer: {
    marginHorizontal: 20,
    marginBottom: 24,
  },
  promoCard: {
    borderRadius: 16,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  promoIconContainer: {
    position: 'relative',
  },
  promoMainIcon: {
    width: 48,
    height: 48,
    backgroundColor: '#22c55e',
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  percentageBadge: {
    position: 'absolute',
    top: -4,
    right: -4,
    width: 20,
    height: 20,
    backgroundColor: '#fff',
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  percentageText: {
    color: '#22c55e',
    fontSize: 10,
    fontWeight: 'bold',
  },
  coinIcon: {
    position: 'absolute',
    bottom: -4,
    left: -4,
    width: 16,
    height: 16,
    backgroundColor: '#fbbf24',
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  coinInner: {
    width: 8,
    height: 8,
    backgroundColor: '#d97706',
    borderRadius: 4,
  },
  promoContent: {
    flex: 1,
    marginLeft: 16,
  },
  promoTitle: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 18,
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginTop: 4,
  },
  currentPrice: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 18,
  },
  originalPrice: {
    color: '#9ca3af',
    fontSize: 14,
    textDecorationLine: 'line-through',
  },
  discount: {
    color: '#4ade80',
    fontSize: 14,
    fontWeight: 'bold',
  },
  rechargeButton: {
    backgroundColor: '#8b5cf6',
    paddingHorizontal: 24,
    paddingVertical: 10,
    borderRadius: 20,
  },
  rechargeButtonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  tabsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 8,
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  tab: {
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
  },
  activeTab: {
    backgroundColor: '#3b82f6',
    borderColor: '#3b82f6',
  },
  inactiveTab: {
    borderColor: '#3b82f6',
    backgroundColor: 'transparent',
  },
  tabText: {
    fontSize: 14,
    fontWeight: '500',
  },
  activeTabText: {
    color: '#fff',
  },
  inactiveTabText: {
    color: '#fff',
  },
  userList: {
    paddingHorizontal: 20,
    paddingBottom: 32,
   
  },
  // Enhanced card styling to match Figma design
  cardWrapper: {
    position: 'relative',
    marginBottom: 16,
  },
  shadowContainer: {
    borderRadius: 16,
    // Blue gradient shadow effect
    shadowColor: '#0627fe',
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.7,
    shadowRadius: 25,
    elevation: 25,
  },
  userCard: {
    borderRadius: 16,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    // Additional gradient shadow layer
    shadowColor: '#140691',
    shadowOffset: {
      width: 0,
      height: 12,
    },
    shadowOpacity: 0.5,
    shadowRadius: 30,
    elevation: 20,
  },
  borderOverlay: {
    position: 'absolute',
    top: -3,
    left: -3,
    right: -3,
    bottom: -3,
    borderRadius: 17,
    padding: 1,
    pointerEvents: 'none',
  },
  userImageContainer: {
    position: 'relative',
    marginRight: 16,
  },
  userImageBorder: {
    width: 80,
    height: 80,
    borderRadius: 40,
    padding: 4,
    alignItems: 'center',
    justifyContent: 'center',
  },
  userImage: {
    width: 72,
    height: 72,
    backgroundColor: '#fff',
    borderRadius: 36,
  },
  userInfo: {
    flex: 1,
  },
  userName: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 22,
    marginBottom: 4,
  },
  userLanguages: {
    color: '#d1d5db',
    fontSize: 16,
    marginTop: 4,
  },
  actionsContainer: {
    alignItems: 'flex-end',
  },
  onlineStatus: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginBottom: 8,
  },
  onlineDot: {
    width: 8,
    height: 8,
    backgroundColor: '#4ade80',
    borderRadius: 4,
  },
  onlineText: {
    color: '#4ade80',
    fontSize: 12,
  },
  callButton: {
    backgroundColor: '#0ea5e9',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  callButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '500',
  },
  waveformContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  waveform: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 2,
    height: 16,
  },
  waveformBar: {
    width: 2,
    backgroundColor: '#4ade80',
    borderRadius: 1,
  },
});

export default CallAppUI;